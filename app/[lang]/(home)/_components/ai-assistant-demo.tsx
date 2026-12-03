'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import type { AiAssistantDemoCopy } from '@/lib/landing-workflow-copy';
import { useDemoClock } from './use-demo-clock';

const ANSWER_START = 3500;
const steps = [
  { name: 'runtz_get_vulnerabilities', detail: 'app=payments-api severity=critical', start: 1550, done: 2200 },
  { name: 'runtz_suggest_fix', detail: 'axios 1.7.4 → 1.8.2', start: 2500, done: 3150 },
];

export function AiAssistantDemo({ copy }: {
  copy: AiAssistantDemoCopy;
}) {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const duration = ANSWER_START + copy.answer.length * 18 + 700;
  const playing = visible && !hidden;
  const time = useDemoClock({ duration, playing, reducedMotion: reduced });
  const question = copy.question.slice(0, Math.max(0, Math.floor((time - 180) / 23)));
  const answer = copy.answer.slice(0, Math.max(0, Math.floor((time - ANSWER_START) / 18)));
  const questionComplete = question.length === copy.question.length;

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(media.matches);
    const updateHidden = () => setHidden(document.hidden);
    updateMotion(); updateHidden();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(element);
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateHidden);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateHidden);
    };
  }, []);

  return (
    <figure ref={root} className="rz-ai-conversation flex min-w-0 flex-1 flex-col">
      <figcaption className="sr-only">{copy.label} {copy.question} {copy.answer}</figcaption>
      <div className="relative flex-1 overflow-hidden rounded-xl border border-[#071222]/10 bg-[#f7fbff] text-[#071222] shadow-[0_12px_32px_-24px_rgba(0,0,0,0.6)] dark:border-[#33445d] dark:bg-[#0b111c] dark:text-[#d9e5f6]">
        <div className="rz-ai-window-bar flex min-h-9 items-center border-b border-[#071222]/10 bg-[#e5f0fb] px-3 dark:border-white/7 dark:bg-white/[0.025]">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-1.5 rounded-full bg-[#b56665]" />
            <span className="size-1.5 rounded-full bg-[#5d8ab9]" />
            <span className="size-1.5 rounded-full bg-[#55a58c]" />
          </span>
        </div>

        {/* Fixed text reserves the final layout; only the overlay is typed. */}
        <div aria-hidden="true" className="space-y-3 p-4 text-[13px] leading-5">
          <div>
            <div className="ml-auto w-fit max-w-full rounded-lg border border-[#2f7eff]/20 bg-[#e5f0fb] px-3 py-2 dark:border-[#6db5ff]/15 dark:bg-[#6db5ff]/7">
              <p className="relative"><span className="invisible">{copy.question}</span><span className="absolute inset-0">{question}{!questionComplete && <span className="rz-terminal-cursor ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#1d5fc7] dark:bg-[#6db5ff]" style={{ animationPlayState: playing ? 'running' : 'paused' }} />}</span></p>
            </div>
          </div>

          <div className="space-y-2">
            {steps.map(step => {
              const shown = time >= step.start;
              const done = time >= step.done;
              return <div key={step.name} className={`flex min-h-9 flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md border border-[#071222]/10 bg-white px-3 py-1.5 font-mono leading-5 transition-[opacity,transform] duration-300 motion-reduce:transition-none dark:border-white/5 dark:bg-white/[0.02] ${shown ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}>
                {done ? <Check className="size-3.5 shrink-0 text-[#15803d] dark:text-[#73dfac]" /> : <LoaderCircle className="size-3.5 shrink-0 animate-spin text-[#53657d] motion-reduce:animate-none dark:text-[#7f96b3]" style={{ animationPlayState: playing ? 'running' : 'paused' }} />}
                <span className="min-w-0 break-all text-xs text-[#1d5fc7] dark:text-[#88bcff]">{step.name}</span>
                <span className="ml-auto hidden text-[11px] text-[#53657d] dark:text-[#7f96b3] xl:block">{step.detail}</span>
              </div>;
            })}
          </div>

          <div className={`rounded-lg border border-[#071222]/10 bg-white px-3 py-2 text-[#102238] transition-opacity duration-300 motion-reduce:transition-none dark:border-white/6 dark:bg-white/[0.035] dark:text-[#d3deee] ${time >= ANSWER_START ? 'opacity-100' : 'opacity-0'}`}>
            <p className="relative"><span className="invisible">{copy.answer}</span><span className="absolute inset-0">{answer}</span></p>
          </div>
        </div>
      </div>
    </figure>
  );
}
