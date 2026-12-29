import { Component } from 'react';
import { Link } from 'react-router-dom';

// An older page can request an activity file after a deployment replaces
// it. Keep the world reachable even if service workers are unavailable.
export default class ActivityBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        if (!this.state.failed) return this.props.children;
        const message = <section className="ll-panel">
            <div className="ll-heading" role="alert">
                <div>
                    <h1>This activity couldn’t open</h1>
                    <p>Check your connection and reload the activity. You can also go back to the world and try another one.</p>
                </div>
            </div>
            <div className="ll-row">
                <button type="button" className="ll-btn" onClick={() => window.location.reload()}>Reload activity</button>
                <Link to="/" className="ll-link">Back to the world</Link>
            </div>
        </section>;
        // Older French routes have their own layout, outside the world shell.
        if (this.props.standalone) {
            return <div className="ll-app"><main className="ll-main ll-wrap">{message}</main></div>;
        }
        return message;
    }
}
