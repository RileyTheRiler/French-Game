import { useA11y } from '../../context/A11yContext';
import { useLibrary } from '../../context/LibraryPreferencesContext';
import { thinkTimes, readingProfile } from '../../data/libraryPreferences';

export default function ThinkTime() {
    const { setThinkTime } = useA11y();
    const { libraryPreferences } = useLibrary();
    const pace = readingProfile(libraryPreferences).pace;
    return <label className="lib-think">
        <span><strong>Think time</strong><small>How long your partner waits after you pause.</small></span>
        <select value={libraryPreferences.thinkTimeOverride ?? ''} aria-label="Think time"
            onChange={event => setThinkTime(event.target.value || null)}>
            <option value="">Auto · {thinkTimes.find(option => option.id === pace).label}</option>
            {thinkTimes.map(option => <option value={option.id} key={option.id}>{option.label}</option>)}
        </select>
    </label>;
}
