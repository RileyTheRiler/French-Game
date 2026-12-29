import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { gamesFile, sheetFile, downloadPath } from '../../src/learning/portable.js';
import { recordings } from './audio.mjs';

const here = new URL('./', import.meta.url);
const root = new URL('../../', here);
const read = (file, base = here, encoding = 'utf8') => readFileSync(new URL(file, base), encoding);
const sha = (input) => createHash('sha256').update(input).digest('base64');
const escape = (input) => input.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const credits = (files) =>
    files.map((name) => name.replace('node_modules/', '') + '\n\n' + read(name, root)).join('\n\n');
const fonts = ['manrope', 'fraunces'];
const fontLicences = fonts.map((name) => 'node_modules/@fontsource-variable/' + name + '/LICENSE');
const font = (name) =>
    read(`node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`, root, 'base64');

function fill(file, tokens) {
    return read(file).replace(/@@([A-Z_]+)@@/g, (_, key) => {
        if (typeof tokens[key] !== 'string') throw new Error('No value for ' + key + ' in ' + file);
        return tokens[key];
    });
}

function sheet(version) {
    const SCRIPT = read('note.js').replace('@@VERSION@@', version);
    const STYLES = fonts.reduce(
        (css, name) => css.replace(name.toUpperCase() + '_WOFF', font(name)),
        read('note.css')
    );
    return fill('note.html', {
        LOGO: read('public/lingolift.svg', root).replace('<svg ', '<svg aria-hidden="true" '),
        FONT_NOTICES: credits(fontLicences).replaceAll('-->', '--&gt;'),
        SCRIPT,
        STYLES,
        CSS_SUM: sha(STYLES),
        JS_SUM: sha(SCRIPT)
    });
}

// Build a separate entry point with the real game components. This is the
// only bundle that replaces the router, user profile and network audio.
async function games(ref, version) {
    const shim = fileURLToPath(new URL('offline.js', here));
    const result = await build({
        absWorkingDir: fileURLToPath(here),
        entryPoints: ['main.jsx'],
        loader: { '.svg': 'dataurl' },
        outfile: 'player.js',
        target: 'es2021',
        bundle: true,
        format: 'iife',
        platform: 'browser',
        charset: 'utf8',
        jsx: 'automatic',
        write: false,
        minify: true,
        legalComments: 'inline',
        define: { 'process.env.NODE_ENV': '"production"', 'window.speechSynthesis': 'undefined' },
        plugins: [
            {
                name: 'embedded-speech',
                setup(b) {
                    b.onResolve(
                        {
                            filter: /^react-router-dom$|\/(?:useLearner|deviceSpeech|speechPacks|lookup)(?:\.js)?$/
                        },
                        () => ({ path: shim })
                    );
                    b.onResolve({ filter: /^embedded-speech$/ }, () => ({
                        path: 'recordings',
                        namespace: 'audio'
                    }));
                    b.onLoad({ filter: /.*/, namespace: 'audio' }, () => {
                        const { banks, sources } = recordings(root);
                        return {
                            contents: `export const banks=${JSON.stringify(banks)}, sources=${JSON.stringify(sources)};`
                        };
                    });
                }
            }
        ]
    });
    const output = (ext) => result.outputFiles.find((f) => f.path.endsWith(ext)).text;
    const SCRIPT = output('.js').replace(/<\/script/gi, '<\\/script');
    const faces = fonts.map(
        (name) =>
            `@font-face{font-family:${name};src:url(data:font/woff2;base64,${font(name)}) format("woff2");font-weight:${name === 'manrope' ? '200 800' : '100 900'};font-display:swap}`
    );
    const STYLES = [...faces, read('reset.css'), output('.css'), read('style.css')].join('\n');
    const NOTICES = escape(
        credits([
            'public/speech-credits.txt',
            'public/ipa-dict-LICENSE.txt',
            ...fontLicences,
            ...['react', 'react-dom', 'scheduler', 'lucide-react'].map(
                (name) => 'node_modules/' + name + '/LICENSE'
            )
        ])
    );
    return fill('games.html', { SCRIPT, STYLES, JS_SUM: sha(SCRIPT), REF: ref, VERSION: version, NOTICES });
}

async function render(name) {
    const revision = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA;
    const ref = /^[0-9a-f]{40}$/.test(revision || '') ? revision : 'main';
    const version = ref === 'main' ? 'local build' : ref.slice(0, 7);
    if (name === sheetFile) return sheet(version);
    if (name === gamesFile) return games(ref, version);
    throw new Error('Unknown portable file');
}

const downloads = [gamesFile, sheetFile];
function attachHeaders(res, name) {
    res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
}

export function portableFiles() {
    return {
        name: 'lingolift-portable',
        async generateBundle() {
            for (const name of downloads) {
                const source = await render(name);
                this.emitFile({ type: 'asset', fileName: downloadPath(name).slice(1), source });
            }
        },
        configureServer(server) {
            // Generate only on explicit request in development, without
            // writing to public/ or triggering a Vite rebuild.
            server.middlewares.use(async (req, res, next) => {
                const name = downloads.find((n) => downloadPath(n) === req.url?.split('?')[0]);
                if (!name || !['GET', 'HEAD'].includes(req.method)) return next();
                try {
                    const page = await render(name);
                    attachHeaders(res, name);
                    res.setHeader('Cache-Control', 'no-store');
                    res.end(req.method === 'HEAD' ? undefined : page);
                } catch (error) {
                    next(error);
                }
            });
        },
        configurePreviewServer(server) {
            server.middlewares.use((req, res, next) => {
                const name = downloads.find((n) => downloadPath(n) === req.url?.split('?')[0]);
                if (name) attachHeaders(res, name);
                next();
            });
        }
    };
}
