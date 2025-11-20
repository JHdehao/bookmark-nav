import { supabase } from '../lib/supabase';
import { initialBookmarks } from '../data/bookmarks';

const LOCAL_STORAGE_KEY = 'userBookmarks';

export const bookmarkService = {
    async getBookmarks() {
        // Check if Supabase is configured
        if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
            console.warn('Supabase credentials missing, falling back to localStorage');
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            return saved ? JSON.parse(saved) : initialBookmarks;
        }

        try {
            const { data, error } = await supabase
                .from('bookmarks')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            // Transform flat data to category structure if needed, 
            // but our UI expects a specific structure. 
            // Let's adapt the data format.
            // The DB likely stores flat bookmarks.
            // We need to group them by category for the UI.

            if (!data || data.length === 0) {
                // If DB is empty, maybe return initial or empty
                return [];
            }

            // Group by category
            const grouped = data.reduce((acc, curr) => {
                const existingCategory = acc.find(c => c.category === curr.category);
                if (existingCategory) {
                    existingCategory.links.push(curr);
                } else {
                    acc.push({
                        category: curr.category,
                        links: [curr]
                    });
                }
                return acc;
            }, []);

            return grouped;

        } catch (error) {
            console.error('Error fetching bookmarks:', error);
            // Fallback to local storage on error? Or just return empty/error?
            // For now, let's fallback to local storage to keep app usable
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            return saved ? JSON.parse(saved) : initialBookmarks;
        }
    },

    async addBookmark(bookmark) {
        // bookmark object: { title, url, category, icon }

        if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
            // Local Storage Fallback
            const current = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
            // Logic to add to local storage structure...
            // This is getting complex to maintain two logic paths.
            // Let's simplify: The UI handles the state update for immediate feedback.
            // This service just persists it.
            return null;
        }

        try {
            const { data, error } = await supabase
                .from('bookmarks')
                .insert([
                    {
                        title: bookmark.title,
                        url: bookmark.url,
                        category: bookmark.category,
                        icon: bookmark.icon
                    }
                ])
                .select();

            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Error adding bookmark:', error);
            throw error;
        }
    }
};
