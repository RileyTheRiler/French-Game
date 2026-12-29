import { WifiOff } from 'lucide-react';

export default function OfflineBanner() {
    return (
        <div className="bg-slate-800 border-b border-slate-700 text-slate-200" role="status">
            <div className="max-w-md mx-auto px-4 py-2 flex items-center justify-center gap-2 text-sm font-medium">
                <WifiOff className="w-4 h-4 shrink-0 text-rose-400" aria-hidden="true" />
                <span>You are currently offline. Some features may be unavailable.</span>
            </div>
        </div>
    );
}
