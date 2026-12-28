// The inspector and the offline dictionary comparison share the same reading.
export function formatIPA(parts) {
    return parts.map(part => {
        const stress = part.secondary ? 'ˌ' : part.accent ? 'ˈ' : '';
        // The x stays on one spelling tile even when its /k/ and /s/
        // belong to different syllables, as in conexión.
        return stress && part.sound === 'ks' ? 'k' + stress + 's' : stress + part.sound;
    }).join('');
}
