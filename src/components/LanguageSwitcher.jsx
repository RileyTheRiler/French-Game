import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './ui/Button';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.resolvedLanguage === 'en' ? 'fr' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 min-h-11 text-slate-300 hover:text-white transition-colors"
            aria-label={i18n.resolvedLanguage === 'en' ? 'Show French menu labels' : 'Show English menu labels'}
            title="Menu language"
        >
            <Globe size={18} />
            <span className="uppercase font-medium text-xs tracking-wider">
                {i18n.resolvedLanguage === 'en' ? 'EN' : 'FR'}
            </span>
        </Button>
    );
};

export default LanguageSwitcher;
