'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Cloud, Monitor, MousePointer2, Terminal, X } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { workflowSectionCopy } from '@/lib/workflow-section-copy';
import { platformUrl } from '@/lib/shared';
import { useDemoClock } from './use-demo-clock';
import { useWorkflowPlayback } from './use-workflow-playback';
import { WorkflowCard } from './workflow-card';

type PointerGeometry = { startX: number; startY: number; targetX: number; targetY: number };

function IntegrationDemo({ locale }: { locale: Locale }) {
  const copy = workflowSectionCopy[locale].integration;
  const { ref, playing, reduced } = useWorkflowPlayback();
  const canvas = useRef<HTMLDivElement>(null);
  const siteContinue = useRef<HTMLSpanElement>(null);
  const [geometry, setGeometry] = useState<PointerGeometry>();
  const time = useDemoClock({ duration: 4200, playing: playing && !!geometry, reducedMotion: reduced });
  const hovered = time >= 1800;
  const selected = time >= 2450;
  const progress = Math.min(1, Math.max(0, (time - 650) / 1600));
  const eased = 1 - (1 - progress) ** 3;
  const clickProgress = Math.min(1, Math.max(0, (time - 2450) / 550));
  const pointerOpacity = time < 650 || time > 3250 ? 0 : Math.min(1, (time - 650) / 200, (3250 - time) / 250);

  useEffect(() => {
    const element = canvas.current;
    const target = siteContinue.current;
    if (!element || !target) return;
    function measure() {
      if (!element || !target) return;
      const bounds = element.getBoundingClientRect();
      const action = target.getBoundingClientRect();
      setGeometry({
        startX: element.clientWidth - 32,
        startY: element.clientHeight * 0.28,
        targetX: action.left - bounds.left - element.clientLeft + action.width * 0.75,
        targetY: action.top - bounds.top - element.clientTop + action.height * 0.6,
      });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className="rz-workspace-demo flex min-w-0 flex-1 flex-col" data-playing={playing}>
      <figcaption className="sr-only">{copy.caption}</figcaption>
      <div ref={canvas} aria-hidden="true" className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#071222]/10 bg-[#f7fbff] text-[#071222] dark:border-[#33445d] dark:bg-[#151c26] dark:text-[#d9e5f6]">
        <div className="relative border-b border-[#071222]/10 p-4 dark:border-[#2b394c] sm:p-5">
          <div className="mb-4 flex items-center gap-2 text-[11px] text-[#53657d] dark:text-[#b8cbe4]"><Cloud className="size-4" />Google Cloud</div>
          <X className="absolute top-3 right-3 size-3.5 text-[#53657d] dark:text-[#b8cbe4]" />
          <p className="text-base font-medium leading-6 sm:text-lg">{copy.title}</p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-3 p-4 sm:p-5">
          {[{ id: 'site', Icon: Monitor, title: copy.site, body: copy.siteBody }, { id: 'cli', Icon: Terminal, title: copy.cli, body: copy.cliBody }].map(option => {
            const active = option.id === 'site' && hovered;
            return (
              <div key={option.id} className={`flex min-w-0 flex-col items-start rounded-xl border p-3 transition-[border-color,background-color] duration-300 motion-reduce:transition-none sm:p-4 ${active ? 'border-[#2f7eff]/60 bg-[#e5f0fb] dark:border-[#5795cb] dark:bg-[#1a2635]' : 'border-[#071222]/12 bg-white dark:border-[#2b394c] dark:bg-[#151c26]'}`}>
                <span className="mb-4 flex size-8 items-center justify-center rounded-lg border border-[#071222]/12 bg-[#eef6ff] text-[#1d5fc7] dark:border-[#26394d] dark:bg-[#0b121c] dark:text-[#6db5ff]"><option.Icon className="size-4" /></span>
                <p className="text-xs font-medium leading-5">{option.title}</p>
                <p className="mt-2 hidden text-[11px] leading-5 text-[#53657d] dark:text-[#b8cbe4] sm:block">{option.body}</p>
                <span ref={option.id === 'site' ? siteContinue : undefined} className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-medium text-[#1d5fc7] dark:text-[#6db5ff]">{copy.continue}{option.id === 'site' && selected ? <Check className="size-3.5" /> : <ArrowRight className="size-3.5" />}</span>
              </div>
            );
          })}
        </div>
        {geometry && !reduced && <>
          <span className="pointer-events-none absolute z-20 size-7 rounded-full border-2 border-[#2f7eff] bg-[#2f7eff]/15 dark:border-[#9fd6ff] dark:bg-[#6db5ff]/15" style={{ left: geometry.targetX, top: geometry.targetY, opacity: selected ? 1 - clickProgress : 0, transform: `translate(-50%, -50%) scale(${0.5 + clickProgress * 1.3})` }} />
          <MousePointer2 className="pointer-events-none absolute top-0 left-0 z-30 size-6 fill-white text-[#101827] drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]" strokeWidth={1.4} style={{ opacity: pointerOpacity, transform: `translate(${geometry.startX + (geometry.targetX - geometry.startX) * eased}px, ${geometry.startY + (geometry.targetY - geometry.startY) * eased}px)` }} />
        </>}
      </div>
    </figure>
  );
}

export function WebWorkflowPanel({ locale }: { locale: Locale }) {
  const [replayKey, setReplayKey] = useState(0);
  const copy = workflowSectionCopy[locale].web;
  const replay = () => setReplayKey(value => value + 1);

  return (
    <WorkflowCard {...copy} href={platformUrl} onFocus={replay} onPointerEnter={event => { if (event.pointerType === 'mouse') replay(); }}>
      <IntegrationDemo key={replayKey} locale={locale} />
    </WorkflowCard>
  );
}
