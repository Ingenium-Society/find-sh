// Pure, deterministic models for the Phase 0 learning components.
// These functions have no browser APIs, network access or code evaluation.
export interface ComputerState {
  saved: string;
  draft: string | null;
  message: string;
}
export type ComputerAction = 'open' | 'edit' | 'save' | 'discard' | 'power' | 'reset';
export type ProgramFixture = 'normal' | 'typo';
export interface ProgramState {
  step: number;
  total: number;
  value: number | null;
  output: string | null;
  description: string;
  error: boolean;
}
export interface RequestResult {
  kind: 'connection' | 'http';
  label: string;
  detail: string;
}
export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly { id: string; label: string }[];
  answerId: string;
  explanation: string;
  reviewHref?: string;
}
export interface QuizGrade {
  complete: boolean;
  correct: number;
  needed: number;
  total: number;
  mastered: boolean;
}

export function computerInitial(): ComputerState{return {saved:'Hello Ingenium',draft:null,message:'The editor is closed. The saved file remains in storage.'}}

export function computerNext(state: ComputerState, action: ComputerAction): ComputerState{switch(action){case 'open':return state.draft===null?{...state,draft:state.saved,message:'Opened the saved file in working memory.'}:state;case 'edit':return state.draft===null?state:{...state,draft:'Hello Ingenium Club',message:'Edited the working copy. Storage has not changed.'};case 'save':return state.draft===null?state:{...state,saved:state.draft,message:'Saved the working copy to persistent storage.'};case 'discard':return state.draft===null?state:{...state,draft:null,message:'Closed without saving. The last saved file remains.'};case 'power':return state.draft===null?state:{...state,draft:null,message:'Simulated power loss. Working memory is gone; the saved file remains in this model.'};case 'reset':return computerInitial();}}

export function programTrace(fixture: ProgramFixture, step: number): ProgramState{const last=fixture==='typo'?2:3;const s=Math.max(0,Math.min(last,step));if(fixture==='typo'){return {step:s,total:last,value:s>=1?3:null,output:s===2?'ReferenceError: pionts is not defined':null,description:['Ready. Predict the output.','Assigned 3 to points.','Stopped: pionts is not a declared name. Compare it with points.'][s],error:s===2}}return {step:s,total:last,value:s===0?null:s===1?3:5,output:s===3?'5':null,description:['Ready. Predict the output.','Assigned 3 to points.','Added 2 to the current value.','Printed the value 5.'][s],error:false}}

export function requestResult(running: boolean, port: number, path: string): RequestResult{if(!running||port!==3000)return {kind:'connection',label:'Connection refused (simulated)',detail:'No server is listening at this address and port in our model.'};if(path==='/missing')return {kind:'http',label:'404 Not Found',detail:'The server responded, but the requested resource is missing.'};return {kind:'http',label:'200 OK',detail:'The server responded with: Hello from Ingenium!'}}

export function quizIssues(questions: readonly QuizQuestion[]): string[]{const issues=[];const ids=new Set();for(const q of questions){if(!q.id.trim()||ids.has(q.id))issues.push('Duplicate or empty question ID');ids.add(q.id);if(!q.prompt.trim()||!q.explanation.trim())issues.push('Missing prompt or explanation: '+q.id);if(q.options.length<2)issues.push('Too few options: '+q.id);const optionIds=new Set();for(const o of q.options){if(!o.id.trim()||!o.label.trim()||optionIds.has(o.id))issues.push('Invalid option: '+q.id);optionIds.add(o.id)}if(!optionIds.has(q.answerId))issues.push('Invalid answer ID: '+q.id)}if(!questions.length)issues.push('No questions');return issues}

export function gradeQuiz(questions: readonly QuizQuestion[], answers: Readonly<Record<string, string>>): QuizGrade{const complete=questions.length>0&&questions.every(q=>q.options.some(o=>o.id===answers[q.id]));const correct=questions.filter(q=>answers[q.id]===q.answerId).length;const needed=Math.ceil(questions.length*0.8);return {complete,correct,needed,total:questions.length,mastered:complete&&correct>=needed}}

// MDX is a data-only boundary: next-mdx-remote v6 strips JS expression
// attributes by default. Decode literal JSON without evaluating any code.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonemptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isQuizQuestion(value: unknown): value is QuizQuestion {
  if (!isRecord(value)) return false;
  if (!isNonemptyString(value.id) ||
      !isNonemptyString(value.prompt) ||
      !isNonemptyString(value.answerId) ||
      !isNonemptyString(value.explanation) ||
      !Array.isArray(value.options) ||
      !value.options.every(option => isRecord(option) &&
        isNonemptyString(option.id) && isNonemptyString(option.label))) return false;
  // Only internal lesson links are accepted in feedback.
  return value.reviewHref === undefined ||
    (typeof value.reviewHref === 'string' &&
      /^\/tutorials(?:\/[a-z0-9-]+)*\/?$/.test(value.reviewHref));
}

/** Returns null for missing, malformed or semantically invalid quiz data. */
export function parseQuizQuestions(input: unknown): QuizQuestion[] | null {
  if (typeof input !== 'string') return null;
  let decoded: unknown;
  try {
    decoded = JSON.parse(input);
  } catch {
    return null;
  }
  if (!Array.isArray(decoded) || !decoded.every(isQuizQuestion)) return null;
  if (quizIssues(decoded).length > 0) return null;
  return decoded;
}
