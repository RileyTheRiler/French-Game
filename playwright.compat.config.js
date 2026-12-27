import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './compatibility',
    outputDir: 'test-results/compatibility',
    reporter: process.env.GITHUB_ACTIONS ? [['list'],['github']] : 'list',
    workers: 2,
    retries: process.env.CI ? 1 : 0,
    timeout: 45_000,
    use: {
        baseURL: 'http://localhost:4192',
        serviceWorkers: 'block',
        reducedMotion: 'reduce',
        trace: 'retain-on-failure'
    },
    projects: [
        {
            name: 'Chromium phone',
            use: {...devices['Pixel 7'], launchOptions:{executablePath:process.env.CHROMIUM_PATH}}
        },
        { name:'WebKit phone', use:devices['iPhone 13'] },
        { name:'Firefox desktop', use:devices['Desktop Firefox'] }
    ],
    webServer: {
        command: 'npm run preview -- --port 4192 --strictPort',
        url: 'http://localhost:4192',
        reuseExistingServer:false
    }
});
