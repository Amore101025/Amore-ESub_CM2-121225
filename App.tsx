import React, { useState, useEffect, useMemo } from 'react';
import { i18n, painterPalettes, Language, Theme } from './data';
import {
  InfographicTimeline,
  InfographicFlow,
  InfographicMode,
  InfographicPayment,
  InfographicQA
} from './components/Infographics';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('zh');
  const [theme, setTheme] = useState<Theme>('light');
  const [painter, setPainter] = useState<string>('monet');

  const dict = i18n[lang];

  // Apply Painter Styles and Theme Variables to Root
  useEffect(() => {
    const palette = painterPalettes[painter] || painterPalettes['monet'];
    const root = document.documentElement;

    // Theme colors (Light vs Dark)
    if (theme === 'light') {
      root.style.setProperty('--bg', '#fdfdfd');
      root.style.setProperty('--bg-alt', '#f3f3f8');
      root.style.setProperty('--bg-card', '#ffffff');
      root.style.setProperty('--text', '#222222');
      root.style.setProperty('--muted', '#666666');
      root.style.setProperty('--border', '#dddddd');
      root.classList.remove('dark');
    } else {
      root.style.setProperty('--bg', '#111216');
      root.style.setProperty('--bg-alt', '#181a21');
      root.style.setProperty('--bg-card', '#1f222b');
      root.style.setProperty('--text', '#f6f6f6');
      root.style.setProperty('--muted', '#a0a4b8');
      root.style.setProperty('--border', '#2f3440');
      root.classList.add('dark');
    }

    // Painter Palette colors
    root.style.setProperty('--accent', palette.accent);
    root.style.setProperty('--accent-strong', palette.accentStrong);
    root.style.setProperty('--accent-soft', palette.soft);

    // Apply background gradient dynamically based on accent
    document.body.style.background = `radial-gradient(circle at top left, ${palette.soft}, transparent 55%), var(--bg)`;
    document.body.style.color = `var(--text)`;
  }, [theme, painter]);

  return (
    <div className="max-w-[1200px] mx-auto p-4 pb-10 font-sans">
      {/* Header */}
      <header className="flex flex-wrap gap-4 justify-between items-start p-5 mb-5 rounded-[18px] bg-background-card border border-border shadow-md backdrop-blur-sm bg-opacity-90">
        <div>
          <h1 className="m-0 mb-1.5 text-2xl font-bold tracking-wide text-primary">
            {dict.title}
          </h1>
          <p className="m-0 text-sm text-muted">{dict.subtitle}</p>
          <div className="flex flex-wrap gap-2 mt-3 text-xs text-muted">
            <span className="flex items-center gap-1">
              <strong>{dict.versionLabel}</strong> {dict.version}
            </span>
            <span>｜</span>
            <span>{dict.date}</span>
            <span>｜</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {dict.scopeTag}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 items-center">
          {/* Theme Control */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-background-alt border border-border">
            <label className="text-[10px] uppercase tracking-wider text-muted mr-1">
              {dict.themeLabel}
            </label>
            <button
              onClick={() => setTheme('light')}
              className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                theme === 'light'
                  ? 'bg-accent-soft text-accent-strong font-medium shadow-sm'
                  : 'text-muted hover:text-primary'
              }`}
            >
              Light
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                theme === 'dark'
                  ? 'bg-accent-soft text-accent-strong font-medium shadow-sm'
                  : 'text-muted hover:text-primary'
              }`}
            >
              Dark
            </button>
          </div>

          {/* Lang Control */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-background-alt border border-border">
            <label className="text-[10px] uppercase tracking-wider text-muted mr-1">
              {dict.langLabel}
            </label>
            <button
              onClick={() => setLang('zh')}
              className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                lang === 'zh'
                  ? 'bg-accent-soft text-accent-strong font-medium shadow-sm'
                  : 'text-muted hover:text-primary'
              }`}
            >
              繁中
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                lang === 'en'
                  ? 'bg-accent-soft text-accent-strong font-medium shadow-sm'
                  : 'text-muted hover:text-primary'
              }`}
            >
              EN
            </button>
          </div>

          {/* Style Control */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-background-alt border border-border">
            <label className="text-[10px] uppercase tracking-wider text-muted mr-1">
              {dict.styleLabel}
            </label>
            <select
              value={painter}
              onChange={(e) => setPainter(e.target.value)}
              className="bg-background-card text-primary text-xs py-1 px-2 rounded-full border border-border outline-none focus:border-accent-strong"
            >
              {Object.keys(painterPalettes).map((key) => (
                <option key={key} value={key}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
        {/* Left Column: Interactive Infographics */}
        <section className="flex flex-col gap-4">
          
          <Card>
            <CardHeader title={dict.overviewTitle} badge={dict.badgeWorkshop} />
            <p className="text-sm mb-2 leading-relaxed">{dict.overviewLead}</p>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>{dict.agenda1}</li>
              <li>{dict.agenda2}</li>
              <li>{dict.agenda3}</li>
            </ul>
          </Card>

          <InfographicTimeline dict={dict} />
          <InfographicFlow dict={dict} />
          <InfographicMode dict={dict} />
          <InfographicPayment dict={dict} />
          <InfographicQA dict={dict} />

        </section>

        {/* Right Column: Quick Reference */}
        <aside className="flex flex-col gap-4">
          <Card>
            <h2 className="text-base font-bold mb-2 text-primary">{dict.scopeTitle}</h2>
            <div className="flex flex-wrap gap-1 mb-3">
              {[dict.scopeChip1, dict.scopeChip2, dict.scopeChip3].map((chip, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full border border-border text-muted bg-background-alt">
                  {chip}
                </span>
              ))}
            </div>
            <ul className="list-disc pl-5 text-sm space-y-1 text-primary">
              <li>{dict.scopeItem1}</li>
              <li>{dict.scopeItem2}</li>
              <li>{dict.scopeItem3}</li>
              <li>{dict.scopeItem4}</li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-base font-bold mb-2 text-primary">{dict.fileTitle}</h2>
            <ul className="list-disc pl-5 text-sm space-y-1 text-primary">
              <li>{dict.fileItem1}</li>
              <li>{dict.fileItem2}</li>
              <li>{dict.fileItem3}</li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-base font-bold mb-2 text-primary">{dict.updateTitle}</h2>
            <ul className="list-disc pl-5 text-sm space-y-1 text-primary">
              <li>{dict.updateItem1}</li>
              <li>{dict.updateItem2}</li>
              <li>{dict.updateItem3}</li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-base font-bold mb-2 text-primary">{dict.contactTitle}</h2>
            <ul className="text-sm space-y-2 text-primary">
              <li>
                <span className="font-semibold">{dict.contactPortal}</span>:
                <br />
                <a
                  href="https://tinyurl.com/465s37w8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-strong hover:underline break-all"
                >
                  https://tinyurl.com/465s37w8
                </a>
              </li>
              <li>
                <span className="font-semibold">{dict.contactLaw}</span>:
                <br />
                03-5732043 / <code className="bg-background-alt px-1 rounded text-xs">jywu6@itri.org.tw</code>
              </li>
              <li>
                <span className="font-semibold">{dict.contactSystem}</span>:
                <br />
                0800-035-125 / <code className="bg-background-alt px-1 rounded text-xs">service.fda@hgiga.com</code>
              </li>
            </ul>
          </Card>
        </aside>
      </main>
    </div>
  );
};

// Reusable Layout Components
export const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <article className="bg-background-card rounded-[18px] p-5 border border-border shadow-md transition-all">
    {children}
  </article>
);

export const CardHeader: React.FC<{ title: string; badge?: string; badgeNum?: string }> = ({ title, badge, badgeNum }) => (
  <h2 className="m-0 mb-3 text-lg font-bold flex items-center gap-2 text-primary">
    {title}
    {badge && (
      <span className="rounded-full px-2 py-0.5 text-[0.7rem] uppercase tracking-wide bg-accent-soft text-accent-strong">
        {badge}
      </span>
    )}
    {badgeNum && (
      <span className="rounded-full px-2 py-0.5 text-[0.7rem] uppercase tracking-wide bg-accent-soft text-accent-strong">
        {badgeNum}
      </span>
    )}
  </h2>
);

export default App;