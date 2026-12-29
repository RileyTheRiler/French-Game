import { useA11y } from '../../context/A11yContext';

/**
 * Hook to announce messages to screen readers
 * @returns {Function} announce function
 */
export const useAnnounce = () => {
    const { announce } = useA11y();
    return announce;
};
