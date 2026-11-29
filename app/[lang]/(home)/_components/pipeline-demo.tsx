'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Circle, CircleX, LoaderCircle } from 'lucide-react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { docsRoute } from '@/lib/shared';
import { workflowSectionCopy } from '@/lib/workflow-section-copy';
import { useDemoClock } from './use-demo-clock';
import { useWorkflowPlayback } from './use-workflow-playback';

export function PipelineDemo({ locale }: { locale: Locale }) {
  const copy = workflowSectionCopy[locale].cli;
  const { ref, playing, reduced } = useWorkflowPlayback();
  const [replayKey, setReplayKey] = useState(0);
  const time = useDemoClock({ duration: 5400, playing, reducedMotion: reduced, resetKey: replayKey });
  const replay = () => setReplayKey(value => value + 1);
  const jobs = [
    { id: 'clone', name: copy.clone, tool: 'git', start: 0, end: 800, duration: '2s' },
    { id: 'sast', name: 'SAST scan', tool: 'runtz', start: 800, end: 2500, duration: '8s' },
    { id: 'sca', name: 'SCA scan', tool: 'runtz', start: 2500, end: 4300, duration: '6s' },
  ];
  const failed = time >= jobs[2].end;

  return (
    <figure ref={ref} data-playing={playing} className="rz-pipeline-demo mt-auto pt-7" onPointerEnter={event => { if (event.pointerType === 'mouse') replay(); }}>
      <figcaption>
        <Link href={localizedPath(locale, `${docsRoute}/cicd/github-actions`)} onFocus={replay} className="rounded-sm text-sm font-medium text-[#345d89] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f7eff] dark:text-[#b8cbe4]">{copy.automation}</Link>
        <span className="sr-only"> {copy.caption}</span>
      </figcaption>
      <div aria-hidden="true" className="mt-5 flex min-w-0 items-center py-1">
        {jobs.map((job, index) => {
          const done = time >= job.end;
          const running = time >= job.start && !done;
          const rejected = job.id === 'sca' && failed;
          const Icon = rejected ? CircleX : done ? Check : running ? LoaderCircle : Circle;
          return (
            <div key={job.id} className="contents">
              {index > 0 && <div className={`relative h-0.5 w-3 shrink-0 transition-colors duration-300 motion-reduce:transition-none sm:w-5 ${time >= job.start ? 'bg-[#1f6feb]' : 'bg-[#303d50]'}`}>
                <span className={`absolute -left-1 top-1/2 size-2 -translate-y-1/2 rounded-full ring-4 ring-[#0d1420] ${time >= job.start ? 'bg-[#2f81f7]' : 'bg-[#53657d]'}`} />
                <span className={`absolute -right-1 top-1/2 size-2 -translate-y-1/2 rounded-full ring-4 ring-[#0d1420] ${rejected ? 'bg-[#f85149]' : time >= job.start ? 'bg-[#2f81f7]' : 'bg-[#53657d]'}`} />
              </div>}
              <div className={`flex min-h-[76px] min-w-0 flex-1 items-center gap-1.5 rounded-md border bg-[#1c2128] px-2 py-2.5 transition-colors duration-300 motion-reduce:transition-none sm:min-h-14 ${rejected ? 'border-[#f85149]/60' : 'border-[#3d444d]'}`}>
                <Icon className={`size-3.5 shrink-0 ${rejected ? 'text-[#f85149]' : done ? 'rounded-full bg-[#3fb950] p-0.5 text-[#0d1117]' : running ? 'animate-spin text-[#d29922] motion-reduce:animate-none' : 'text-[#768390]'}`} strokeWidth={done && !rejected ? 3 : 2} />
                <div className="min-w-0"><p className="font-mono text-[10px] leading-4 text-[#9198a1]">{job.tool}</p><p className={`text-xs leading-5 sm:text-[13px] ${rejected ? 'text-[#ffb5b5]' : 'text-[#e6edf3]'}`}>{job.name}</p></div>
                <span className="ml-auto hidden font-mono text-[11px] text-[#9198a1] xl:block">{done ? job.duration : '—'}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" className={`mt-3 flex min-h-8 flex-wrap items-center gap-x-2 gap-y-1 text-[10px] transition-opacity duration-300 motion-reduce:transition-none ${failed ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-[#bd3f3f] dark:text-[#ff9b9b]">{copy.threshold}</span><code className="text-[#63758e] dark:text-[#8da7c8]">--critical-threshold 1</code>
      </div>
    </figure>
  );
}
