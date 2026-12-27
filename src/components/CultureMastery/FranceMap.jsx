import { useState, useLayoutEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, MapPin, Check, ChevronRight } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { GameLayout } from '../layout/GameLayout';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import Words from '../../pronunciation/Words';
import { REGIONS, getUnlockedRegions, getNextRegionToUnlock } from '../../data/regionData';
import geography from '../../data/france-map.json';
import RegionExplorer from './RegionExplorer';

// Label centres in the SVG viewport. Lines point to the projected cities
// so that Paris and Orléans remain separate touch targets on a phone.
const labels = {
    paris: [195, 55],
    provence: [306, 417],
    brittany: [83, 227],
    alsace: [379, 61],
    loire: [261, 237],
    bordeaux: [102, 365]
};

function MapPanel({ open, visit, progress }) {
    const [preview, setPreview] = useState(null);
    const active = preview ?? REGIONS[0];
    return (
        <Card initial={false} className="p-3 sm:p-5 self-start bg-slate-900" data-explicit-words>
            <h2 className="font-bold text-lg">Choose a city</h2>
            <div className="relative my-3 w-full rounded-xl overflow-hidden bg-sky-950">
                <svg className="w-full block" viewBox="0 0 480 464" aria-hidden="true">
                    <defs>
                        <pattern id="atlas-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="1.2" fill="#7dd3fc" opacity=".23" />
                        </pattern>
                    </defs>
                    <rect width="480" height="464" fill="url(#atlas-dots)" />
                    <path
                        d={geography.outline}
                        fill="#263f59"
                        stroke="#9cbad2"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    {REGIONS.map((region) => (
                        <path
                            key={region.id}
                            d={geography[region.id].path}
                            fill={region.color}
                            opacity={active === region ? 1 : open(region) ? 0.85 : 0.4}
                            stroke="#e0f2fe"
                            strokeWidth={active === region ? 2 : 1}
                            strokeLinejoin="round"
                        />
                    ))}
                    {REGIONS.map((region) => {
                        const [x, y] = geography[region.id].city;
                        const [labelX, labelY] = labels[region.id];
                        return (
                            <g key={region.id}>
                                <path
                                    d={`M${x},${y}L${labelX},${labelY}`}
                                    stroke="#e0f2fe"
                                    strokeWidth="2"
                                    strokeDasharray={open(region) ? undefined : '5 4'}
                                />
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={active === region ? 8 : 6}
                                    fill="#fff"
                                    stroke="#172554"
                                    strokeWidth="3"
                                />
                            </g>
                        );
                    })}
                </svg>
                <div role="group" aria-label="Cities in metropolitan France">
                    {REGIONS.map((region) => {
                        const [x, y] = labels[region.id];
                        const unlocked = open(region);
                        const Icon = unlocked ? MapPin : Lock;
                        return (
                            <button
                                key={region.id}
                                type="button"
                                id={'city-' + region.id}
                                aria-label={(unlocked ? 'Visit ' : 'Preview ') + region.capital}
                                onFocus={() => setPreview(region)}
                                onPointerEnter={(event) => {
                                    if (event.pointerType === 'mouse') setPreview(region);
                                }}
                                onClick={() => (unlocked ? visit(region, 'city') : setPreview(region))}
                                className={`absolute inline-flex gap-1 justify-center items-center min-h-9 sm:min-h-11
                            -translate-x-1/2 -translate-y-1/2 border rounded-full px-2 sm:px-3 cursor-pointer
                            text-[.71rem] font-bold sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2
                            focus-visible:outline-white ${unlocked ? 'text-slate-950 bg-teal-200 border-teal-100' : 'bg-slate-950 text-slate-100 border-slate-400'}`}
                                style={{ left: (100 * x) / 480 + '%', top: (100 * y) / 464 + '%' }}
                            >
                                <Icon size={13} aria-hidden="true" />
                                <Words interactive={false}>{region.capital}</Words>
                            </button>
                        );
                    })}
                </div>
            </div>
            <div role="status" className="text-sm text-slate-300">
                <div className="flex flex-wrap gap-x-3 gap-y-1 items-center">
                    <strong className="text-base text-white">
                        <Words>{active.name}</Words>
                    </strong>
                    {open(active) ? (
                        <span className="text-teal-200">Open · {progress(active)}% reviewed</span>
                    ) : (
                        <span className="text-amber-200">Opens at collection level {active.unlockLevel}</span>
                    )}
                </div>
                <p className="mt-1">{active.description}</p>
            </div>
        </Card>
    );
}

export default function FranceMap() {
    const navigate = useNavigate();
    const { level, stats } = useProgress();
    const [selected, setSelected] = useState(null);
    const previous = useRef('');
    useLayoutEffect(() => {
        if (selected || !previous.current) return;
        document.getElementById(previous.current)?.focus();
        previous.current = '';
    }, [selected]);

    const unlocked = getUnlockedRegions(level);
    const next = getNextRegionToUnlock(level);
    const open = (region) => unlocked.includes(region);
    const progress = (region) => stats.regionProgress?.[region.id] || 0;
    function visit(region, origin) {
        if (!open(region)) return;
        previous.current = origin + '-' + region.id;
        setSelected(region);
    }
    if (selected) return <RegionExplorer region={selected} onBack={() => setSelected(null)} />;

    return (
        <GameLayout
            title="Explore France"
            subtitle="Local words, food and daily life"
            onBack={() => navigate('/french')}
            headerRight={
                <Badge variant="success">
                    {unlocked.length} of {REGIONS.length} open
                </Badge>
            }
        >
            <div data-explicit-words className="max-w-6xl mx-auto pb-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
                <MapPanel open={open} visit={visit} progress={progress} />
                <div className="space-y-3">
                    <h2 className="text-xl font-bold">Six destinations</h2>
                    {REGIONS.map((region) => {
                        const available = open(region);
                        const amount = progress(region);
                        const Icon = !available ? Lock : amount === 100 ? Check : MapPin;
                        return (
                            <Card
                                key={region.id}
                                initial={false}
                                id={'visit-' + region.id}
                                disabled={!available}
                                className={`p-3 sm:p-4 [overflow-wrap:anywhere] ${
                                    available
                                        ? 'bg-slate-800/60 hover:bg-slate-700/60 cursor-pointer border-slate-600'
                                        : 'border-slate-700 cursor-not-allowed'
                                }`}
                                onClick={() => visit(region, 'visit')}
                            >
                                <span className="flex gap-2 items-center">
                                    <span
                                        className="flex items-center justify-center rounded-full shrink-0 w-9 h-9"
                                        style={{ backgroundColor: available ? region.color : '#334155' }}
                                    >
                                        <Icon size={18} />
                                    </span>
                                    <span className="flex-1 min-w-0">
                                        <strong className="block text-white">
                                            <Words interactive={false}>{region.name}</Words>
                                        </strong>
                                        <span className="text-sm text-slate-300">
                                            <Words interactive={false}>{region.capital}</Words>
                                            {available
                                                ? ` · ${amount}% reviewed`
                                                : ` · Collection level ${region.unlockLevel}`}
                                        </span>
                                    </span>
                                    {available && <ChevronRight size={20} className="shrink-0" />}
                                </span>
                                {available && (
                                    <span className="mt-2 block h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                        <span
                                            className="block h-full bg-teal-300"
                                            style={{ width: amount + '%' }}
                                        />
                                    </span>
                                )}
                            </Card>
                        );
                    })}
                    {next && (
                        <p className="text-sm text-slate-300">
                            Collection level {level} · Reach level {next.unlockLevel} to visit{' '}
                            <Words>{next.capital}</Words>.
                        </p>
                    )}
                </div>
            </div>
        </GameLayout>
    );
}
