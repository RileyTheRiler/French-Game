import { useState } from 'react';
import { Download } from 'lucide-react';
import { legacySlot } from '../utils/legacyStorage';

const threeDays = 3 * 24 * 60 * 60 * 1000;
const dismissal = () => legacySlot('pwa-install-dismissed', 0);

// Keep the original collection preference separate from the install
// control in Progress. Never float an invitation over an activity.
export default function InstallPrompt({ installation }) {
    const [hidden, setHidden] = useState(() => Date.now() - Number(dismissal().initial) < threeDays);
    function dismiss() {
        setHidden(true);
        dismissal().save(Date.now());
    }
    if (hidden || !installation.showOffer) return null;
    return <aside aria-label="Add LingoLift" className="bg-slate-900 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
            <p className="text-slate-200 flex-1 basis-60" role="status">
                {installation.message || 'Open LingoLift from your home screen.'}
            </p>
            {installation.install && <button type="button" onClick={installation.install}
                className="bg-teal-200 text-slate-950 font-semibold inline-flex items-center gap-2 px-3 py-3 rounded-xl">
                <Download size={17} aria-hidden="true"/> Install LingoLift
            </button>}
            {!installation.waiting && <button type="button" className="text-slate-200 underline px-3 py-3" onClick={dismiss}>
                Not now
            </button>}
        </div>
    </aside>;
}
