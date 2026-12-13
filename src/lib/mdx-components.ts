import type { MDXComponents } from 'mdx/types';
import Callout from '@/components/Callout';
import CommandTabs from '@/components/CommandTabs';
import CheckYourself from '@/components/CheckYourself';
import FileSystemExplorer from '@/components/FileSystemExplorer';
import ComputerSimulator from '@/components/learning/ComputerSimulator';
import ProgramStepper from '@/components/learning/ProgramStepper';
import LocalhostSimulator from '@/components/learning/LocalhostSimulator';
import Quiz from '@/components/learning/Quiz';
import ApiPlayground from '@/components/learning/ApiPlayground';
import DatabaseExplorer from '@/components/learning/DatabaseExplorer';
import WorkflowExplorer from '@/components/learning/WorkflowExplorer';

/**
 * Components available globally inside any .mdx file in /content.
 *
 * Passed to `compileMDX` in src/lib/content.ts, so authors use them by name
 * with no import statement. See AGENTS.md for the authoring contract.
 */
export const mdxComponents: MDXComponents = {
  Callout,
  CommandTabs,
  CheckYourself,
  FileSystemExplorer,
  ComputerSimulator,
  ProgramStepper,
  LocalhostSimulator,
  Quiz,
  ApiPlayground,
  DatabaseExplorer,
  WorkflowExplorer,
};

export default mdxComponents;
