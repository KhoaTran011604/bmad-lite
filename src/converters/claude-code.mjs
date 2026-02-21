import path from 'path';
import fse from 'fs-extra';

/**
 * Claude Code installer - copies .claude/ directory as-is.
 * This is the native format, no conversion needed.
 */
export async function installClaudeCode(sourceDir, targetDir) {
  const target = path.join(targetDir, '.claude');
  await fse.copy(sourceDir, target, { overwrite: true });

  return { dir: '.claude/' };
}
