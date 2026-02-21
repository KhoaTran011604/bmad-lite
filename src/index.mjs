import chalk from 'chalk';
import { promptUser } from './prompts.mjs';
import { install } from './installer.mjs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

function showBanner() {
  console.log('');
  console.log(chalk.cyan('  ╔══════════════════════════════════════════════╗'));
  console.log(chalk.cyan('  ║                                              ║'));
  console.log(chalk.cyan('  ║') + chalk.bold.white('            BMAD-Lite Setup                   ') + chalk.cyan('║'));
  console.log(chalk.cyan('  ║') + chalk.gray('     AI-Driven Development Framework          ') + chalk.cyan('║'));
  console.log(chalk.cyan('  ║                                              ║'));
  console.log(chalk.cyan('  ╚══════════════════════════════════════════════╝'));
  console.log('');
  console.log(chalk.gray(`  Package: ${pkg.name}@${pkg.version}`));
  console.log('');
}

export async function run() {
  showBanner();

  const options = await promptUser(pkg.version);

  if (!options) {
    console.log(chalk.yellow('\n  Installation cancelled.\n'));
    process.exit(0);
  }

  await install(options);

  showSuccess(options);
}

function showSuccess(options) {
  const ideGuide = {
    'claude-code': {
      dir: '.claude/',
      commands: [
        '/bmad-plan brainstorm    Start planning',
        '/bmad-execute develop    Start coding',
        '/bmad-status             Check progress',
      ],
    },
    cursor: {
      dir: '.cursor/rules/',
      commands: [
        'Ask AI: "Use BMAD planning workflow"',
        'Ask AI: "Create a PRD for my project"',
        'Ask AI: "Check BMAD project status"',
      ],
    },
    windsurf: {
      dir: '.windsurf/rules/',
      commands: [
        'Ask Cascade: "Use BMAD planning workflow"',
        'Ask Cascade: "Create a PRD for my project"',
        'Ask Cascade: "Check BMAD project status"',
      ],
    },
    'roo-code': {
      dir: '.roo/rules/',
      commands: [
        'Ask AI: "Use BMAD planning workflow"',
        'Ask AI: "Create a PRD for my project"',
        'Ask AI: "Check BMAD project status"',
      ],
    },
  };

  const guide = ideGuide[options.ide];
  const ideName = {
    'claude-code': 'Claude Code',
    cursor: 'Cursor',
    windsurf: 'Windsurf',
    'roo-code': 'Roo Code',
  }[options.ide];

  console.log('');
  console.log(chalk.gray('  ────────────────────────────────────────────'));
  console.log(chalk.green.bold(`  BMAD-Lite v${options.version} installed successfully!`));
  console.log(chalk.gray('  ────────────────────────────────────────────'));
  console.log('');
  console.log(chalk.bold('  Quick Start:'));
  console.log(chalk.gray(`    1. Open project in ${ideName}`));
  guide.commands.forEach((cmd, i) => {
    console.log(chalk.gray(`    ${i + 2}. ${cmd}`));
  });
  console.log('');
  console.log(chalk.gray('  Installed:'));
  console.log(chalk.gray(`    Core framework:    .bmad-lite/`));
  console.log(chalk.gray(`    IDE integration:   ${guide.dir}`));
  console.log(chalk.gray(`    Documentation:     USER-GUIDE.md`));
  console.log('');
  console.log(chalk.gray('  Full documentation: USER-GUIDE.md'));
  console.log(chalk.gray('  ────────────────────────────────────────────'));
  console.log('');
}
