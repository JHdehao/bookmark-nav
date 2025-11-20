import { useState, useEffect } from 'react';
import { initialBookmarks } from '../data/bookmarks';
import { useLanguage } from '../context/LanguageContext';
import AddBookmarkModal from './AddBookmarkModal';
import { bookmarkService } from '../services/bookmarkService';

const BookmarkGrid = () => {
    const { t } = useLanguage();
    const [bookmarks, setBookmarks] = useState(initialBookmarks);
    const [activeCategory, setActiveCategory] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadBookmarks = async () => {
            try {
                const data = await bookmarkService.getBookmarks();
                if (data && data.length > 0) {
                    setBookmarks(data);
                }
            } catch (error) {
                console.error('Failed to load bookmarks', error);
            } finally {
                setIsLoading(false);
            }
        };
        loadBookmarks();
    }, []);

    const categories = ['All', ...new Set(bookmarks.map(b => b.category))];

    const filteredBookmarks = activeCategory === 'All'
        ? bookmarks
        : bookmarks.filter(b => b.category === activeCategory);

    const getCategoryName = (cat) => {
        return t(`categories.${cat}`) || cat;
    };

    const handleAddBookmark = async (newBookmark) => {
        // Optimistic update
        setBookmarks(prev => {
            const categoryExists = prev.find(b => b.category === newBookmark.category);
            if (categoryExists) {
                return prev.map(b => {
                    if (b.category === newBookmark.category) {
                        return { ...b, links: [...b.links, newBookmark] };
                    }
                    return b;
                });
            } else {
                return [...prev, { category: newBookmark.category, links: [newBookmark] }];
            }
        });

        // Persist to Supabase
        try {
            await bookmarkService.addBookmark(newBookmark);
        } catch (error) {
            console.error('Failed to save bookmark to Supabase', error);
            alert(t('syncError'));
        }
    };

    return (
        <div>
            {/* Category Tabs & Add Button */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '3rem',
                flexWrap: 'wrap'
            }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        style={{
                            padding: '0.6rem 1.5rem',
                            borderRadius: '100px',
                            background: activeCategory === cat ? 'var(--accent-color)' : 'rgba(255,255,255,0.05)',
                            color: activeCategory === cat ? 'white' : 'var(--text-secondary)',
                            border: activeCategory === cat ? 'none' : '1px solid transparent',
                            fontWeight: '600',
                            fontSize: '0.95rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: activeCategory === cat ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none',
                        }}
                        onMouseOver={(e) => {
                            if (activeCategory !== cat) {
                                e.currentTarget.style.background = 'rgba(128,128,128,0.1)';
                                e.currentTarget.style.color = 'var(--text-primary)';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (activeCategory !== cat) {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                e.currentTarget.style.color = 'var(--text-secondary)';
                            }
                        }}
                    >
                        {getCategoryName(cat)}
                    </button>
                ))}

                <button
                    onClick={() => setIsModalOpen(true)}
                    style={{
                        padding: '0.6rem',
                        borderRadius: '50%',
                        background: 'var(--card-bg)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--card-border)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginLeft: '0.5rem'
                    }}
                    title={t('addBookmark')}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </div>

            <AddBookmarkModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddBookmark}
                categories={categories.filter(c => c !== 'All')}
            />

            {/* Grid Layout */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem',
                paddingBottom: '2rem'
            }}>
                {filteredBookmarks.map((category) => (
                    <div
                        key={category.category}
                        className="glass-panel"
                        style={{
                            padding: '1.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%'
                        }}
                    >
                        <h3 style={{
                            marginBottom: '1.25rem',
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            color: 'var(--text-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <span style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                background: 'var(--accent-color)',
                                display: 'inline-block'
                            }}></span>
                            {getCategoryName(category.category)}
                        </h3>

                        <div style={{ display: 'grid', gap: '0.75rem' }}>
                            {category.links.map((link) => (
                                <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        textDecoration: 'none',
                                        color: 'var(--text-secondary)',
                                        padding: '0.75rem',
                                        borderRadius: '1rem',
                                        transition: 'all 0.2s ease',
                                        background: 'transparent',
                                        border: '1px solid transparent'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.background = 'rgba(128,128,128,0.05)';
                                        e.currentTarget.style.transform = 'translateX(4px)';
                                        e.currentTarget.style.color = 'var(--text-primary)';
                                        e.currentTarget.style.borderColor = 'var(--card-border)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                        e.currentTarget.style.color = 'var(--text-secondary)';
                                        e.currentTarget.style.borderColor = 'transparent';
                                    }}
                                >
                                    <span style={{
                                        marginRight: '1rem',
                                        fontSize: '1.25rem',
                                        width: '40px',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: 'var(--bg-color)',
                                        borderRadius: '10px',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}>
                                        {link.icon || '🔗'}
                                    </span>
                                    <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{link.title}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookmarkGrid;
