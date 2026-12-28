// Small cut-paper illustrations for the four festival locations.
export default function Stamp({scene}) {
    const paper={cup:'#fae6b7',map:'#d6eddb',stage:'#d8e6f4',sign:'#fbe2d7'}[scene];
    return <svg className="sp-stamp" viewBox="0 0 124 120" aria-hidden="true">
        <g transform="rotate(-6 62 60)" strokeLinecap="round" strokeLinejoin="round">
            <rect x="11" y="12" width="104" height="101" rx="8" fill="#d9d4c0"/>
            <rect x="9" y="8" width="104" height="101" rx="8" fill={paper} stroke={paper} strokeWidth="7" strokeDasharray="1 9"/>
            <rect x="15" y="14" width="92" height="89" rx="4" fill="none" stroke="#1b6054" opacity=".3"/>
            {scene==='cup'&&<>
                <ellipse cx="63" cy="85" rx="38" ry="7" fill="#d49b50"/>
                <path d="M75 53C111 43 102 83 80 74" fill="none" stroke="#a94b2c" strokeWidth="7"/>
                <path d="M31 49H84Q85 79 70 84H47Q34 80 31 49" fill="#d35632"/>
                <path d="M35 55L40 72Q44 80 50 80" fill="none" stroke="#f68248" strokeWidth="6"/>
                <path d="M53 62l6-6 7 6-7 8Z" fill="#ffefc3"/>
                <ellipse cx="57.5" cy="49" rx="27" ry="7" fill="#6c3e2d" stroke="#fff9df" strokeWidth="4"/>
                <path d="M51 40C39 33 55 31 48 24M66 38C60 32 73 28 66 21" fill="none" stroke="#fffefa" strokeWidth="4"/>
            </>}
            {scene==='map'&&<>
                <path d="M24 37L49 28 75 37 97 28V82L75 91 49 82 24 92Z" fill="#fffdf3"/>
                <path d="M49 28V82L75 91V37Z" fill="#e7e1b5"/>
                <path d="M24 53L40 45 63 68 79 71 97 61" stroke="#78b8cf" strokeWidth="7" fill="none"/>
                <path d="M34 79Q37 64 54 68T76 56" fill="none" stroke="#16594c" strokeWidth="3" strokeDasharray="3 6"/>
                <path d="M77 60Q48 32 67 22A17 17 0 0 1 92 37Q92 45 77 60Z" fill="#d35236"/>
                <circle cx="76" cy="35" r="6.8" fill="#fff9d1"/>
                <circle cx="34" cy="79" r="4" fill="#185549"/>
            </>}
            {scene==='stage'&&<>
                <path d="M23 25H99V87H23Z" fill="#25495d"/>
                <path d="M40 23L28 87H80L51 23Z" fill="#ffdf8a" opacity=".26"/>
                <path d="M23 25H46Q44 52 30 55Q37 71 34 87H23ZM99 25H78Q80 52 92 55Q85 71 88 87H99" fill="#de583f"/>
                <path d="M20 24H102V31Q91 47 79 32Q61 47 44 32Q32 47 20 31Z" fill="#f57b4e"/>
                <path d="M44 78l6-14 3 6c3-10 15-10 19-4Q78 77 65 80Q57 81 53 73Z" fill="#ffc461"/>
                <path d="M65 70L71 46 62 49M59 72L65 48" stroke="#ffc461" strokeWidth="3" fill="none"/>
                <path d="M21 88H101" stroke="#816149" strokeWidth="6"/>
                <path d="M46 40L49 47 56 50 49 53 46 60 43 53 36 50 43 47Z" fill="#fce6a0"/>
            </>}
            {scene==='sign'&&<>
                <path d="M59 28H67V97H59Z" fill="#9d6040"/>
                <path d="M24 30H83L99 42 83 55H24Z" fill="#228374"/>
                <path d="M97 61H41L26 72 41 83H97Z" fill="#d67832"/>
                <path d="M38 43H78M50 72H84" stroke="#fff9dd" strokeWidth="5"/>
                <circle cx="34" cy="88" r="5" fill="#f5a735"/>
                <path d="M18 98Q19 81 28 97Q36 79 47 98M78 98Q86 75 89 92Q92 87 101 98" fill="#46815c"/>
            </>}
        </g>
    </svg>;
}
