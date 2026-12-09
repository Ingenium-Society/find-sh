'use client';

import { useState } from 'react';
import { computerInitial, computerNext, type ComputerAction } from '@/lib/learning/models';
import { buttonClass, LearningPanel, StateTile } from './LearningControls';

export default function ComputerSimulator() {
  const [state, setState] = useState(computerInitial);
  const act = (action: ComputerAction) => setState(previous => computerNext(previous, action));
  const open = state.draft !== null;
  return (
    <LearningPanel title="Computer simulator" description="Predict what happens to a saved file and a working copy. This is a simplified model, not your real computer.">
      <div className="grid gap-2 sm:grid-cols-3">
        <StateTile label="CPU" value={open ? 'Editor open' : 'Editor closed'} detail="Executes instructions as needed; it is not the place where files are permanently saved." />
        <StateTile label="RAM · working copy" value={state.draft ?? 'No open copy'} detail="Volatile working state. The simulated power loss clears it." />
        <StateTile label="Storage · saved file" value={state.saved} detail="Persistent saved data. Real storage can still fail." />
      </div>
      <p className="text-center text-xs text-zinc-600 dark:text-zinc-400">Open: storage → RAM · Edit: RAM changes · Save: RAM → storage</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={() => act('open')} disabled={open}>Open file</button>
        <button type="button" className={buttonClass} onClick={() => act('edit')} disabled={!open || state.draft === 'Hello Ingenium Club'}>Add “Club”</button>
        <button type="button" className={buttonClass} onClick={() => act('save')} disabled={!open || state.draft === state.saved}>Save</button>
        <button type="button" className={buttonClass} onClick={() => act('discard')} disabled={!open}>Close without saving</button>
        <button type="button" className={buttonClass} onClick={() => act('power')} disabled={!open}>Simulate power loss</button>
        <button type="button" className={buttonClass} onClick={() => act('reset')}>Reset</button>
      </div>
      <p role="status" className="rounded-md bg-blue-50 p-3 text-blue-950 dark:bg-blue-950/50 dark:text-blue-100">{state.message}</p>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Try losing power once before saving and once after saving. Never cut power to a real computer to test this.</p>
    </LearningPanel>
  );
}
