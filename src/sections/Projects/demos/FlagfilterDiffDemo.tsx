import { useState } from 'react';
import s from './FlagfilterDiffDemo.module.css';

type ViewMode = 'split' | 'before' | 'after';

export function FlagfilterDiffDemo() {
  const [view, setView] = useState<ViewMode>('split');

  const showBefore = view === 'split' || view === 'before';
  const showAfter = view === 'split' || view === 'after';

  return (
    <div className={s.wrap} aria-label="Before and after comparison for Flagfilter PR 236">
      <div className={s.topBar}>
        <span className="t-meta">PR #236 · Add dimensions to language flag images</span>
        <div className={s.tabs} role="tablist" aria-label="Comparison view mode">
          {(['split', 'before', 'after'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={view === mode}
              className={`${s.tabBtn}${view === mode ? ` ${s.tabBtnActive}` : ''}`}
              onClick={() => setView(mode)}
            >
              {mode === 'split' ? 'Split' : mode === 'before' ? 'Before' : 'After'}
            </button>
          ))}
        </div>
      </div>

      <div className={`${s.compareGrid}${view === 'split' ? ` ${s.compareGridSplit}` : ''}`}>
        {showBefore ? (
          <div className={s.pane}>
            <div className={s.paneHeader}>
              <span className={`t-meta ${s.badgeBefore}`}>Before PR #236</span>
              <span className="t-meta">js/language-picker.js</span>
            </div>
            <pre className={s.codeBlock}>
              <code>{`// Flag <img> generated without intrinsic dimensions
const img = \`<img
  src="\${flagUrl}"
  alt="\${languageName}"
/>\`;`}</code>
            </pre>
            <p className={s.note}>
              Without explicit <code>width</code> and <code>height</code> attributes, the browser
              cannot reserve the exact image box before decoding, risking layout shifts as flag
              assets load.
            </p>
          </div>
        ) : null}

        {showAfter ? (
          <div className={s.pane}>
            <div className={s.paneHeader}>
              <span className={`t-meta ${s.badgeAfter}`}>After PR #236</span>
              <span className="t-meta">js/i18n.js + js/language-picker.js</span>
            </div>
            <pre className={s.codeBlock}>
              <code>{`// Dimensions defined in js/i18n.js & imported
import { FLAG_DIMENSIONS } from './i18n.js';

const img = \`<img
  src="\${flagUrl}"
  alt="\${languageName}"
  width="\${FLAG_DIMENSIONS.width}"
  height="\${FLAG_DIMENSIONS.height}"
/>\`;`}</code>
            </pre>
            <p className={s.note}>
              Explicit dimensions are exported from <code>js/i18n.js</code>, imported in{' '}
              <code>js/language-picker.js</code>, and applied to generated markup while preserving
              image proportions and existing endpoints.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
