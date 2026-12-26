import { useState, useEffect } from 'react';
import './App.css';
import { getCurrentLocale, initI18n, Locale, localeNames, setLocale, supportedLocales, t } from '../../i18n';

const LENS_ICON = (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="10.5" cy="10.5" r="6.5" />
    <line x1="15.6" y1="15.6" x2="21" y2="21" />
    <circle cx="10.5" cy="7.8" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="8.1" cy="12.6" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="12.9" cy="12.6" r="1.3" fill="currentColor" stroke="none" />
    <line x1="9.9" y1="9" x2="8.6" y2="11.4" />
    <line x1="11.1" y1="9" x2="12.4" y2="11.4" />
  </svg>
);

function FlagIcon({ code }: { code: Locale }) {
  if (code === 'ru') {
    return (
      <svg viewBox="0 0 20 14" width="24" height="16.8" aria-hidden="true">
        <defs>
          <clipPath id="repolens-flag-ru">
            <rect width="20" height="14" rx="2" />
          </clipPath>
        </defs>
        <g clipPath="url(#repolens-flag-ru)">
          <rect width="20" height="14" fill="#ffffff" />
          <rect y="4.67" width="20" height="4.66" fill="#0039a6" />
          <rect y="9.33" width="20" height="4.67" fill="#d52b1e" />
        </g>
      </svg>
    );
  }
  const redStripes = [0, 2, 4, 6, 8, 10, 12];
  const starX = [1.6, 4.3, 7];
  const starY = [1.3, 3.8, 6.3];
  return (
    <svg viewBox="0 0 20 14" width="24" height="16.8" aria-hidden="true">
      <defs>
        <clipPath id="repolens-flag-en">
          <rect width="20" height="14" rx="2" />
        </clipPath>
      </defs>
      <g clipPath="url(#repolens-flag-en)">
        <rect width="20" height="14" fill="#ffffff" />
        {redStripes.map(i => (
          <rect key={i} y={(i * 14) / 13} width="20" height={14 / 13} fill="#b22234" />
        ))}
        <rect width="8.6" height={(7 * 14) / 13} fill="#3c3b6e" />
        {starX.flatMap(x =>
          starY.map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.55" fill="#ffffff" />)
        )}
      </g>
    </svg>
  );
}

function App() {
  const [showDeepWiki, setShowDeepWiki] = useState(true);
  const [showGitDiagram, setShowGitDiagram] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [locale, setLocaleState] = useState<Locale>(getCurrentLocale());

  useEffect(() => {
    const loadSettings = async () => {
      setIsLoading(true);
      try {
        await initI18n();
        setLocaleState(getCurrentLocale());

        const result = await browser.storage.sync.get({
          showDeepWiki: true,
          showGitDiagram: true
        });

        setShowDeepWiki(result.showDeepWiki !== false);
        setShowGitDiagram(result.showGitDiagram !== false);
      } catch (error) {
        console.error('Failed to load settings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, []);

  const saveSettings = async (newShowDeepWiki: boolean, newShowGitDiagram: boolean) => {
    try {
      await browser.storage.sync.set({
        showDeepWiki: newShowDeepWiki,
        showGitDiagram: newShowGitDiagram
      });
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const handleDeepWikiChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.checked;
    setShowDeepWiki(newValue);
    saveSettings(newValue, showGitDiagram);
  };

  const handleGitDiagramChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.checked;
    setShowGitDiagram(newValue);
    saveSettings(showDeepWiki, newValue);
  };

  const handleFlagClick = async (code: Locale) => {
    await setLocale(code);
    setLocaleState(code);
  };

  if (isLoading) {
    return (
      <div className="popup-container">
        <div className="loading">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="popup-container">
      <header className="popup-header">
        <div className="popup-logo">{LENS_ICON}</div>
        <div className="popup-title">
          <h1>{t('app.title')}</h1>
          <span className="popup-subtitle">DeepWiki · GitDiagram</span>
        </div>
        <div className="lang-switch">
          {supportedLocales.map(code => (
            <button
              key={code}
              type="button"
              className={`flag-btn${locale === code ? ' active' : ''}`}
              title={localeNames[code]}
              aria-label={localeNames[code]}
              aria-pressed={locale === code}
              onClick={() => handleFlagClick(code)}
            >
              <FlagIcon code={code} />
            </button>
          ))}
        </div>
      </header>

      <section className="settings-container">
        <div className="setting-item">
          <label htmlFor="deepwiki-checkbox">
            <div className="label-content">
              <span className="button-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
                  <path fill="#0969da" d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z"></path>
                </svg>
              </span>
              {t('settings.showDeepWiki')}
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                id="deepwiki-checkbox"
                checked={showDeepWiki}
                onChange={handleDeepWikiChange}
              />
              <span className="toggle-slider"></span>
            </div>
          </label>
        </div>

        <div className="setting-item">
          <label htmlFor="gitdiagram-checkbox">
            <div className="label-content">
              <span className="button-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
                  <path fill="#0969da" d="M1.5 1.75V13.5h13.75a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1-.75-.75V1.75a.75.75 0 0 1 1.5 0Zm14.28 2.53-5.25 5.25a.75.75 0 0 1-1.06 0L7 7.06 4.28 9.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.25-3.25a.75.75 0 0 1 1.06 0L10 7.94l4.72-4.72a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z"></path>
                </svg>
              </span>
              {t('settings.showGitDiagram')}
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                id="gitdiagram-checkbox"
                checked={showGitDiagram}
                onChange={handleGitDiagramChange}
              />
              <span className="toggle-slider"></span>
            </div>
          </label>
        </div>
      </section>

      <footer className="footer">
        <p>{t('settings.autoSave')}</p>
        <p className="author-info">
          <span>{t('author.createdBy')} </span>
          <a href="https://github.com/ArpeksMenethil" target="_blank" rel="noopener noreferrer">
            Arpeks
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;