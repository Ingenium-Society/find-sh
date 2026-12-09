'use client';

import { useState } from 'react';
import { programTrace, type ProgramFixture } from '@/lib/learning/models';
import { buttonClass, LearningPanel, StateTile } from './LearningControls';

const examples = {
  normal: ['let points = 3;', 'points = points + 2;', 'console.log(points);'],
  typo: ['let points = 3;', 'console.log(pionts);'],
} satisfies Record<ProgramFixture, string[]>;

export default function ProgramStepper() {
  const [fixture, setFixture] = useState<ProgramFixture>('normal');
  const [step, setStep] = useState(0);
  const trace = programTrace(fixture, step);
  function select(next: ProgramFixture) {
    setFixture(next);
    setStep(0);
  }
  return (
    <LearningPanel title="Program stepper" description="Step through a tiny curated example. This traces a model; it never runs arbitrary JavaScript.">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} aria-pressed={fixture === 'normal'} onClick={() => select('normal')}>Working program {fixture === 'normal' ? '✓' : ''}</button>
        <button type="button" className={buttonClass} aria-pressed={fixture === 'typo'} onClick={() => select('typo')}>Misspelled variable {fixture === 'typo' ? '✓' : ''}</button>
      </div>
      <ol className="space-y-1 rounded-lg bg-zinc-100 p-3 font-mono text-xs dark:bg-zinc-950">
        {examples[fixture].map((line, index) => (
          <li key={line} aria-current={trace.step === index + 1 ? 'step' : undefined} className={trace.step === index + 1 ? 'rounded bg-blue-100 p-2 font-semibold dark:bg-blue-950' : 'p-2'}>
            <span className="inline-block w-6 text-zinc-500 dark:text-zinc-400">{index + 1}</span>
            <code className="break-all">{line}</code>
            {trace.step === index + 1 && <span className="block pl-6 text-xs">Current step</span>}
          </li>
        ))}
      </ol>
      <div className="grid gap-2 sm:grid-cols-2">
        <StateTile label="Variable: points" value={trace.value ?? 'Not assigned'} detail="The value after the current step." />
        <StateTile label="Output" value={trace.output ?? 'Nothing yet'} detail={trace.error ? 'Execution stopped with an error.' : 'What the program has displayed.'} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))}>Previous</button>
        <button type="button" className={buttonClass} disabled={step >= trace.total} onClick={() => setStep(s => Math.min(trace.total, s + 1))}>Next instruction</button>
        <button type="button" className={buttonClass} onClick={() => setStep(0)}>Reset</button>
      </div>
      <p role="status" className="rounded-md bg-blue-50 p-3 text-blue-950 dark:bg-blue-950/50 dark:text-blue-100">Step {trace.step} of {trace.total}. {trace.description}</p>
    </LearningPanel>
  );
}
