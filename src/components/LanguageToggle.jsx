import { useLanguage } from '../context/LanguageContext';

const LanguageToggle = () => {
    const { language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'zh' : 'en');
    };

    return (
        <button
            onClick={toggleLanguage}
            className="glass-panel"
            style={{
                padding: '0.5rem 1rem',
                borderRadius: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: 'var(--text-primary)',
                transition: 'var(--transition-base)',
                marginLeft: '1rem',
                cursor: 'pointer'
            }}
            aria-label="Toggle language"
        >
            {language === 'en' ? 'CN' : 'EN'}
        </button>
    );
};

export default LanguageToggle;
