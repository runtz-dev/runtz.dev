'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { LandingCopy } from '@/lib/landing-copy';
import { localizedPath, type Locale } from '@/lib/i18n';
import { docsRoute } from '@/lib/shared';
import { workflowSectionCopy } from '@/lib/workflow-section-copy';
import { CopyCommandButton } from './copy-command-button';
import { WorkflowCard } from './workflow-card';
import { PipelineDemo } from './pipeline-demo';

const targets = [
  { id: 'unix', label: 'Linux & macOS' },
  { id: 'windows', label: 'Windows' },
] as const;

export function InstallJourney({ labels, locale }: {
  labels: LandingCopy['developerWorkflow'];
  locale: Locale;
}) {
  const [target, setTarget] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const copy = workflowSectionCopy[locale].cli;
  const selected = targets[target];
  const command = selected.id === 'windows'
    ? 'irm https://runtz.dev/install.ps1 | iex'
    : 'curl -fsSL https://runtz.dev/install.sh | bash';

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % targets.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + targets.length) % targets.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = targets.length - 1;
    else return;
    event.preventDefault();
    setTarget(next);
    tabs.current[next]?.focus();
  }

  return (
    <WorkflowCard {...copy} href={localizedPath(locale, `${docsRoute}/install-cli`)}>
      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className="text-base font-medium">{copy.install}</h4>
        <div className="mt-4 mb-3">
          <div role="tablist" aria-label={labels.installMethodLabel} className="flex gap-2">
            {targets.map((item, index) => {
              return (
                <button
                  key={item.id}
                  ref={node => { tabs.current[index] = node; }}
                  type="button"
                  role="tab"
                  id={`${id}-${item.id}`}
                  aria-controls={`${id}-command`}
                  aria-selected={target === index}
                  tabIndex={target === index ? 0 : -1}
                  onClick={() => setTarget(index)}
                  onKeyDown={event => navigate(event, index)}
                  className={`inline-flex min-h-10 items-center rounded-sm border-b px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f7eff] ${target === index ? 'border-current font-medium text-[#071222] dark:text-[#eaf4ff]' : 'border-transparent text-[#53657d] hover:text-[#071222] dark:text-[#8f9bab] dark:hover:text-white'}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div role="tabpanel" id={`${id}-command`} aria-labelledby={`${id}-${selected.id}`} tabIndex={0} className="flex min-h-16 items-center gap-3 rounded-lg border border-[#071222]/10 bg-[#f7fbff]/95 px-4 py-4 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f7eff] dark:border-white/15 dark:bg-black sm:px-5">
          <pre className="min-w-0 flex-1 whitespace-pre-wrap break-all font-mono text-sm leading-6 text-[#071222] dark:text-[#ededed]"><code><span aria-hidden="true" className="select-none text-[#1d5fc7] dark:text-[#7d8793]">{selected.id === 'windows' ? '> ' : '$ '}</span>{command}</code></pre>
          <CopyCommandButton key={selected.id} value={command} label={labels.copyCommand} copiedLabel={labels.copied} className="!text-[#53657d] hover:!bg-[#2f7eff]/10 hover:!text-[#1d5fc7] dark:!text-[#a8b5c6] dark:hover:!bg-[#6db5ff]/10 dark:hover:!text-[#d9e9ff]" />
        </div>
        <PipelineDemo locale={locale} />
      </div>
    </WorkflowCard>
  );
}
