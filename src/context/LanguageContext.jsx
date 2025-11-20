import { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
    en: {
        title: 'Start',
        titleSuffix: 'Page',
        welcome: 'Welcome',
        welcomeSuffix: 'Back',
        subtitle: 'Your personal gateway to the web.',
        searchPlaceholder: {
            Google: 'Search Google...',
            Baidu: 'Search Baidu...',
            Bing: 'Search Bing...'
        },
        categories: {
            All: 'All',
            Development: 'Development',
            Design: 'Design',
            Tools: 'Tools',
            News: 'News'
        },
        footer: 'Bookmark Nav. Built with Vite & React.',
        addBookmark: 'Add New Bookmark',
        formTitle: 'Title',
        formUrl: 'URL',
        formCategory: 'Category',
        cancel: 'Cancel',
        save: 'Save',
        syncError: 'Sync failed. Please check your connection.',
        syncSuccess: 'Synced successfully!'
    },
    zh: {
        title: '起始',
        titleSuffix: '页',
        welcome: '欢迎',
        welcomeSuffix: '回来',
        subtitle: '您的个人网络门户。',
        searchPlaceholder: {
            Google: '搜索 Google...',
            Baidu: '搜索百度...',
            Bing: '搜索必应...'
        },
        categories: {
            All: '全部',
            Development: '开发',
            Design: '设计',
            Tools: '工具',
            News: '资讯'
        },
        footer: '书签导航。基于 Vite & React 构建。',
        addBookmark: '添加新书签',
        formTitle: '标题',
        formUrl: '链接地址',
        formCategory: '分类',
        cancel: '取消',
        save: '保存',
        syncError: '同步失败，请检查网络连接。',
        syncSuccess: '同步成功！'
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('language') || 'en';
        }
        return 'en';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.setAttribute('lang', language);
    }, [language]);

    const t = (key) => {
        const keys = key.split('.');
        let value = translations[language];
        for (const k of keys) {
            value = value?.[k];
        }
        return value || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
