import { useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import SearchBar from './components/SearchBar'
import BookmarkGrid from './components/BookmarkGrid'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import LanguageToggle from './components/LanguageToggle'

function AppContent() {
  const { t } = useLanguage();

  return (
    <>
      <header style={{ padding: '1.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.03em' }}>
            {t('title')}<span className="text-gradient">{t('titleSuffix')}</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="container" style={{ flex: 1 }}>
        <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '3rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem', fontWeight: '700' }}>
            {t('welcome')} <span className="text-gradient">{t('welcomeSuffix')}</span>
          </h2>
          <p style={{ fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
            {t('subtitle')}
          </p>
        </div>

        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <SearchBar />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <BookmarkGrid />
        </div>

      </main>

      <footer style={{ padding: '2rem 0', textAlign: 'center', opacity: 0.6, fontSize: '0.875rem' }}>
        <div className="container">
          &copy; {new Date().getFullYear()} {t('footer')}
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App
