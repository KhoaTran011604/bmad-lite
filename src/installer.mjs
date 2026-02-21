import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import ora from 'ora';
import fse from 'fs-extra';
import { installClaudeCode } from './converters/claude-code.mjs';
import { installCursor } from './converters/cursor.mjs';
import { installWindsurf } from './converters/windsurf.mjs';
import { installRooCode } from './converters/roo-code.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TEMPLATES_DIR = path.resolve(__dirname, '..', 'templates');
const CORE_DIR = path.join(TEMPLATES_DIR, 'core');
const CLAUDE_CODE_DIR = path.join(TEMPLATES_DIR, 'claude-code');

const IDE_INSTALLERS = {
  'claude-code': installClaudeCode,
  cursor: installCursor,
  windsurf: installWindsurf,
  'roo-code': installRooCode,
};

export async function install(options) {
  const targetDir = path.resolve(process.cwd(), options.targetDir);

  // Ensure target directory exists
  await fse.ensureDir(targetDir);

  const spinner = ora({
    text: chalk.gray('Installing BMAD-Lite...'),
    indent: 2,
  }).start();

  try {
    // Step 1: Copy core framework (.bmad-lite/)
    spinner.text = chalk.gray('Installing core framework...');
    const coreTarget = path.join(targetDir, '.bmad-lite');
    await fse.copy(CORE_DIR, coreTarget, { overwrite: true });
    spinner.succeed(chalk.green('Core framework installed') + chalk.gray('    (.bmad-lite/)'));

    // Step 2: Install IDE-specific integration
    spinner.start(chalk.gray('Installing IDE integration...'));
    const ideInstaller = IDE_INSTALLERS[options.ide];
    const ideResult = await ideInstaller(CLAUDE_CODE_DIR, targetDir);
    spinner.succeed(
      chalk.green('IDE integration installed') + chalk.gray(`   (${ideResult.dir})`)
    );

    // Step 3: Copy USER-GUIDE.md
    spinner.start(chalk.gray('Copying documentation...'));
    const guideSource = path.resolve(__dirname, '..', 'USER-GUIDE.md');
    const guideTarget = path.join(targetDir, 'USER-GUIDE.md');
    if (await fse.pathExists(guideSource)) {
      await fse.copy(guideSource, guideTarget, { overwrite: true });
    }
    spinner.succeed(chalk.green('User guide copied') + chalk.gray('           (USER-GUIDE.md)'));
  } catch (error) {
    spinner.fail(chalk.red('Installation failed'));
    throw error;
  }
}
