'use client';

import { useState } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { aiAssistantDemoCopy, landingWorkflowCopy } from '@/lib/landing-workflow-copy';
import { docsRoute } from '@/lib/shared';
import { AiAssistantDemo } from './ai-assistant-demo';
import { WorkflowCard } from './workflow-card';

export function AiWorkflowPanel({ locale }: { locale: Locale }) {
  const copy = landingWorkflowCopy[locale].ai;
  const [replayKey, setReplayKey] = useState(0);

  return (
    <WorkflowCard title={copy.title} accent={copy.titleAccent} body={copy.body} subtle href={localizedPath(locale, `${docsRoute}/mcp`)} onFocus={() => setReplayKey(value => value + 1)} onPointerEnter={event => { if (event.pointerType === 'mouse') setReplayKey(value => value + 1); }}>
      <AiAssistantDemo key={replayKey} copy={aiAssistantDemoCopy[locale]} />
    </WorkflowCard>
  );
}
