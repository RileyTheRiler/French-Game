/**
 * Component that renders live regions for screen reader announcements.
 * This is included in A11yProvider, so you typically don't need to use this directly.
 * However, you can use this if you need additional live regions in specific contexts.
 */
export const LiveRegion = ({
    children,
    priority = 'polite', // 'polite' or 'assertive'
    atomic = true
}) => {
    return (
        <div
            role={priority === 'assertive' ? 'alert' : 'status'}
            aria-live={priority}
            aria-atomic={atomic}
            className="sr-only"
        >
            {children}
        </div>
    );
};

export default LiveRegion;
