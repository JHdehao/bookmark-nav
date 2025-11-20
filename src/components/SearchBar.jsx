import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const engines = [
    { name: 'Google', url: 'https://www.google.com/search?q=' },
    { name: 'Baidu', url: 'https://www.baidu.com/s?wd=' },
    { name: 'Bing', url: 'https://www.bing.com/search?q=' },
];

const SearchBar = () => {
    const { t } = useLanguage();
    const [query, setQuery] = useState('');
    const [activeEngine, setActiveEngine] = useState(engines[0]);
    const [isFocused, setIsFocused] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        window.location.href = `${activeEngine.url}${encodeURIComponent(query)}`;
    };

    const getPlaceholder = (engineName) => {
        return t(`searchPlaceholder.${engineName}`);
    };

    return (
        <div style={{ maxWidth: '640px', margin: '0 auto 4rem', position: 'relative', zIndex: 20 }}>
            <div
                className="glass-panel"
                style={{
                    padding: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    transform: isFocused ? 'scale(1.01) translateY(-2px)' : 'scale(1)',
                    boxShadow: isFocused ? 'var(--shadow-lg)' : 'var(--shadow-md)',
                    border: isFocused ? '1px solid var(--accent-color)' : '1px solid var(--card-border)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
            >
                <div style={{ position: 'relative' }}>
                    <select
                        value={activeEngine.name}
                        onChange={(e) => setActiveEngine(engines.find(eng => eng.name === e.target.value))}
                        style={{
                            appearance: 'none',
                            background: 'transparent',
                            border: 'none',
                            padding: '0.75rem 1.25rem',
                            color: 'var(--text-primary)',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '0.95rem',
                            borderRadius: '1rem',
                            transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(128,128,128,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                        {engines.map(eng => (
                            <option key={eng.name} value={eng.name} style={{ background: 'var(--bg-color)', color: 'var(--text-primary)' }}>
                                {eng.name}
                            </option>
                        ))}
                    </select>
                    {/* Custom Arrow Indicator could go here */}
                </div>

                <div style={{ width: '1px', height: '24px', background: 'var(--card-border)', margin: '0 0.5rem' }}></div>

                <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex' }}>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder={getPlaceholder(activeEngine.name)}
                        style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            padding: '0.75rem 0.5rem',
                            fontSize: '1.1rem',
                            color: 'var(--text-primary)',
                            fontWeight: '500'
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            background: 'var(--accent-gradient)',
                            color: 'white',
                            border: 'none',
                            width: '48px',
                            height: '48px',
                            borderRadius: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            marginLeft: '0.5rem',
                            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                            transition: 'transform 0.2s, box-shadow 0.2s'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 6px 16px rgba(99, 102, 241, 0.4)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.3)';
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SearchBar;
