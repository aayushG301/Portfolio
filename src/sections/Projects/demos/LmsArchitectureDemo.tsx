import { useState } from 'react';
import type { ArchitectureModule } from '@/types/content';
import s from './LmsArchitectureDemo.module.css';

interface LmsArchitectureDemoProps {
  modules: ArchitectureModule[];
}

const REQUEST_FLOW = ['Client', 'Validation', 'Auth Guard', 'Controller', 'Service', 'MongoDB'];

export function LmsArchitectureDemo({ modules }: LmsArchitectureDemoProps) {
  const [selectedId, setSelectedId] = useState(modules[0]?.id ?? '');
  const active = modules.find((m) => m.id === selectedId) ?? modules[0];

  if (!active) return null;

  return (
    <div className={s.wrap} aria-label="Interactive LMS architecture explorer">
      <div className={s.topBar}>
        <span className="t-meta">Interactive Architecture Explorer · Select a module</span>
        <div className={s.flow} aria-label="Backend request pipeline">
          {REQUEST_FLOW.map((step, i) => (
            <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span className={s.flowStep}>{step}</span>
              {i < REQUEST_FLOW.length - 1 ? <span className={s.flowArrow}>→</span> : null}
            </span>
          ))}
        </div>
      </div>

      <div className={s.grid}>
        <div className={s.moduleList} role="tablist" aria-label="LMS backend modules">
          {modules.map((mod) => {
            const isSelected = mod.id === active.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${s.moduleBtn}${isSelected ? ` ${s.moduleBtnActive}` : ''}`}
                onClick={() => setSelectedId(mod.id)}
              >
                <span className={`t-meta ${s.moduleLayer}`}>{mod.layer}</span>
                <span className={s.moduleTitle}>{mod.title}</span>
                <span className={s.moduleSummary}>{mod.summary}</span>
              </button>
            );
          })}
        </div>

        <div className={s.inspector} role="tabpanel" aria-label={active.title}>
          <div>
            <span className={`t-meta ${s.moduleLayer}`}>Module Inspection</span>
            <h4 className="t-subhead" style={{ marginTop: 4 }}>
              {active.title}
            </h4>
          </div>

          <div className={s.inspectorGroup}>
            <span className={`t-meta ${s.groupLabel}`}>Responsibilities</span>
            <ul className={s.respList}>
              {active.responsibilities.map((item) => (
                <li key={item} className={s.respItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {active.endpoints && active.endpoints.length > 0 ? (
            <div className={s.inspectorGroup}>
              <span className={`t-meta ${s.groupLabel}`}>REST Endpoints</span>
              <div className={s.codeChips}>
                {active.endpoints.map((ep) => (
                  <code key={ep} className={s.codeChip}>
                    {ep}
                  </code>
                ))}
              </div>
            </div>
          ) : null}

          {active.files && active.files.length > 0 ? (
            <div className={s.inspectorGroup}>
              <span className={`t-meta ${s.groupLabel}`}>Feature Module Structure</span>
              <div className={s.codeChips}>
                {active.files.map((file) => (
                  <code key={file} className={s.codeChip}>
                    {file}
                  </code>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
