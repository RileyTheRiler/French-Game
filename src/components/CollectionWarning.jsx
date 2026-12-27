import { useEffect, useState } from 'react';
import { saveWarning } from '../utils/legacyStorage';

export default function CollectionWarning() {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        function notify() { setVisible(true); }
        window.addEventListener(saveWarning, notify);
        return () => window.removeEventListener(saveWarning, notify);
    }, []);
    return visible && <p role="alert" className="mx-auto max-w-4xl bg-amber-100 text-slate-900 px-5 py-3">
        Some French collection changes are temporary. An existing save changed in another tab,
        could not be read or could not be updated. Your previous data is preserved.
    </p>;
}
