import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { fetchVersions, getLatestTag } from './version-manager.mjs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

const IDE_OPTIONS = [
  {
    name: `${chalk.bold('Claude Code')}      ${chalk.gray('- Full integration (commands + skills)')}`,
    value: 'claude-code',
    short: 'Claude Code',
  },
  {
    name: `${chalk.bold('Cursor')}            ${chalk.gray('- Rules-based integration (.mdc)')}`,
    value: 'cursor',
    short: 'Cursor',
  },
  {
    name: `${chalk.bold('Windsurf')}          ${chalk.gray('- Cascade rules integration')}`,
    value: 'windsurf',
    short: 'Windsurf',
  },
  {
    name: `${chalk.bold('Roo Code')}          ${chalk.gray('- Mode-based rules integration')}`,
    value: 'roo-code',
    short: 'Roo Code',
  },
];

export async function promptUser(currentVersion) {
  // Fetch available versions
  const spinner = ora({
    text: chalk.gray('  Checking available versions...'),
    indent: 2,
  }).start();

  let versions;
  let latestTag;

  try {
    [versions, latestTag] = await Promise.all([
      fetchVersions(pkg.name, currentVersion),
      getLatestTag(pkg.name),
    ]);
  } catch {
    versions = [currentVersion];
    latestTag = null;
  }

  spinner.stop();

  // Build version choices
  const versionChoices = versions.map((v) => {
    const labels = [];
    if (v === currentVersion) labels.push('installed');
    if (v === latestTag || (!latestTag && v === versions[0])) labels.push('latest');

    const suffix = labels.length > 0 ? chalk.green(` (${labels.join(', ')})`) : '';
    return {
      name: `v${v}${suffix}`,
      value: v,
      short: `v${v}`,
    };
  });

  // Version selection
  const { version } = await inquirer.prompt([
    {
      type: 'list',
      name: 'version',
      message: 'Select BMAD-Lite version:',
      choices: versionChoices,
      default: currentVersion,
    },
  ]);

  // Check if selected version differs from installed
  if (version !== currentVersion) {
    console.log('');
    console.log(
      chalk.yellow(
        `  Note: You selected v${version} but v${currentVersion} is currently installed.`
      )
    );
    console.log(
      chalk.yellow(
        `  Run: ${chalk.bold(`npx @ktran-1604/bmad-lite@${version}`)} to use that version.`
      )
    );
    console.log('');

    const { continueAnyway } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'continueAnyway',
        message: `Continue with v${currentVersion} instead?`,
        default: true,
      },
    ]);

    if (!continueAnyway) {
      return null;
    }
  }

  // IDE selection
  const { ide } = await inquirer.prompt([
    {
      type: 'list',
      name: 'ide',
      message: 'Select your AI IDE:',
      choices: IDE_OPTIONS,
    },
  ]);

  // Target directory
  const { targetDir } = await inquirer.prompt([
    {
      type: 'input',
      name: 'targetDir',
      message: 'Target directory:',
      default: './',
    },
  ]);

  const ideName = {
    'claude-code': 'Claude Code',
    cursor: 'Cursor',
    windsurf: 'Windsurf',
    'roo-code': 'Roo Code',
  }[ide];

  // Confirmation
  console.log('');
  console.log(chalk.bold('  Installation Summary:'));
  console.log(chalk.gray(`    Version:   v${currentVersion}`));
  console.log(chalk.gray(`    IDE:       ${ideName}`));
  console.log(chalk.gray(`    Directory: ${targetDir}`));
  console.log('');

  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: 'Proceed with installation?',
      default: true,
    },
  ]);

  if (!confirm) {
    return null;
  }

  return {
    version: currentVersion,
    ide,
    targetDir,
  };
}
