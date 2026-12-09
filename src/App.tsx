import React, { useState } from 'react';
import { RentalForm } from './components/RentalForm';
import { getUiCopy } from './lib/i18n';
import type { UiLanguage } from './types/rentalAgreement';
import './styles.css';

const App: React.FC = () => {
  const [uiLang, setUiLang] = useState<UiLanguage>('en');
  const [largeText, setLargeText] = useState<boolean>(false);

  const copy = getUiCopy(uiLang);

  return (
    <div className={`app-root ${largeText ? 'large-text-mode' : ''}`}>
      <div className="app-container">
        <header className="app-header">
          {/* Top Accessibility & Language Controls */}
          <div className="top-controls-bar">
            <div className="segmented-control" role="group" aria-label="Screen Language">
              <button
                type="button"
                className={`seg-btn ${uiLang === 'en' ? 'seg-btn-active' : ''}`}
                onClick={() => setUiLang('en')}
              >
                English
              </button>
              <button
                type="button"
                className={`seg-btn ${uiLang === 'ta' ? 'seg-btn-active' : ''}`}
                onClick={() => setUiLang('ta')}
              >
                தமிழ்
              </button>
            </div>

            <div className="segmented-control" role="group" aria-label={copy.textSizeLabel}>
              <button
                type="button"
                className={`seg-btn ${!largeText ? 'seg-btn-active' : ''}`}
                onClick={() => setLargeText(false)}
                title="Normal Text"
              >
                A
              </button>
              <button
                type="button"
                className={`seg-btn ${largeText ? 'seg-btn-active' : ''}`}
                onClick={() => setLargeText(true)}
                title="Larger Text"
              >
                A+
              </button>
            </div>
          </div>

          <h1 className="app-title">{copy.appTitle}</h1>
          <p className="app-subtitle">{copy.appSubtitle}</p>

          <div className="privacy-badge">
            <span aria-hidden="true">🔒</span>
            <span>{copy.privacyNote}</span>
          </div>
        </header>

        <main>
          <RentalForm uiLang={uiLang} copy={copy} />
        </main>

        <footer className="app-footer">
          <p>{copy.footerNote}</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
