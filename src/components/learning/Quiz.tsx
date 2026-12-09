'use client';

import { useId, useState } from 'react';
import { gradeQuiz, quizIssues, type QuizQuestion } from '@/lib/learning/models';
import { buttonClass, LearningPanel } from './LearningControls';

export default function Quiz({ questions, title = 'Module quiz' }: { questions: readonly QuizQuestion[]; title?: string }) {
  const id = useId();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const issues = quizIssues(questions);
  const grade = gradeQuiz(questions, answers);
  if (issues.length) return <p role="alert">This quiz is unavailable because its question data is invalid. Use the text-only self-check below.</p>;
  return (
    <LearningPanel title={title} description="Choose an answer to each question, then check your understanding. Retrying is free and scores never block navigation.">
      <form className="space-y-4" onSubmit={e => { e.preventDefault(); if (grade.complete) setSubmitted(true); }}>
        {questions.map((question, index) => (
          <fieldset key={question.id} disabled={submitted} className="space-y-2 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <legend className="px-1 font-medium">Question {index + 1}: {question.prompt}</legend>
            {question.options.map(option => (
              <label key={option.id} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-zinc-200 px-3 py-2 focus-within:outline-2 focus-within:outline-blue-600 dark:border-zinc-700 dark:focus-within:outline-blue-400">
                <input type="radio" required className="mt-1 h-4 w-4 shrink-0 accent-blue-600" name={id + '-' + question.id} value={option.id} checked={answers[question.id] === option.id} onChange={() => setAnswers(old => ({ ...old, [question.id]: option.id }))} />
                <span>{option.label}</span>
              </label>
            ))}
            {submitted && (
              <div className="space-y-1 rounded-md bg-zinc-100 p-3 dark:bg-zinc-800">
                <p className="font-semibold">{answers[question.id] === question.answerId ? 'Correct' : 'Review this concept'}</p>
                <p>Answer: {question.options.find(o => o.id === question.answerId)?.label}</p>
                <p>{question.explanation}</p>
                {question.reviewHref && <a href={question.reviewHref} className="font-medium text-blue-700 underline underline-offset-2 dark:text-blue-300">Review the lesson</a>}
              </div>
            )}
          </fieldset>
        ))}
        <p className="text-xs text-zinc-600 dark:text-zinc-400">{questions.filter(q => Boolean(answers[q.id])).length} of {questions.length} answered</p>
        <div className="flex flex-wrap gap-2">
          <button type="submit" className={buttonClass} disabled={!grade.complete || submitted}>Check answers</button>
          <button type="button" className={buttonClass} onClick={() => { setAnswers({}); setSubmitted(false); }}>{submitted ? 'Try again' : 'Reset answers'}</button>
        </div>
        <div role="status" aria-atomic="true">
          {submitted && <div className="space-y-1 rounded-md bg-blue-50 p-3 text-blue-950 dark:bg-blue-950/50 dark:text-blue-100"><p className="font-semibold">{grade.correct} / {grade.total} correct</p><p>{grade.mastered ? 'You reached the suggested self-check target.' : `Review the explanations and retry if you wish. The suggested target is ${grade.needed} correct.`}</p><p>Your practical checkpoint matters more than the score.</p></div>}
        </div>
      </form>
    </LearningPanel>
  );
}
