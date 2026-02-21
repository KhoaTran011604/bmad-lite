import path from 'path';
import fse from 'fs-extra';

/**
 * Roo Code converter - transforms Claude Code commands and skills
 * into .roo/rules/*.md (global) and .roo/rules-code/*.md (code mode) format.
 * Uses numbered prefixes for ordering.
 */
export async function installRooCode(sourceDir, targetDir) {
  const globalRulesDir = path.join(targetDir, '.roo', 'rules');
  const codeRulesDir = path.join(targetDir, '.roo', 'rules-code');

  await fse.ensureDir(globalRulesDir);
  await fse.ensureDir(codeRulesDir);

  // Global rules: workflow, agents, commands
  await createWorkflowRule(sourceDir, globalRulesDir);
  await createAgentsRule(targetDir, globalRulesDir);
  await convertCommands(sourceDir, globalRulesDir);

  // Code mode rules: skills
  await convertSkills(sourceDir, codeRulesDir);

  return { dir: '.roo/rules/' };
}

async function createWorkflowRule(sourceDir, rulesDir) {
  const coreDir = path.resolve(sourceDir, '..', 'core');
  let content = '# BMAD-Lite Workflow & Configuration\n\n';

  const workflowFile = path.join(coreDir, 'workflow.yaml');
  if (await fse.pathExists(workflowFile)) {
    const workflow = await fse.readFile(workflowFile, 'utf-8');
    content += `## Workflow\n\n\`\`\`yaml\n${workflow}\n\`\`\`\n\n`;
  }

  const configFile = path.join(coreDir, 'config.yaml');
  if (await fse.pathExists(configFile)) {
    const config = await fse.readFile(configFile, 'utf-8');
    content += `## Configuration\n\n\`\`\`yaml\n${config}\n\`\`\`\n\n`;
  }

  const guideFile = path.join(coreDir, 'guide.md');
  if (await fse.pathExists(guideFile)) {
    const guide = await fse.readFile(guideFile, 'utf-8');
    content += `## Guide\n\n${guide}\n`;
  }

  await fse.writeFile(path.join(rulesDir, '01-bmad-workflow.md'), content, 'utf-8');
}

async function createAgentsRule(targetDir, rulesDir) {
  const agentsDir = path.join(targetDir, '.bmad-lite', 'agents');

  if (!(await fse.pathExists(agentsDir))) return;

  const agentFiles = await fse.readdir(agentsDir);
  let content = '# BMAD-Lite Agents\n\n';

  for (const file of agentFiles) {
    if (!file.endsWith('.md')) continue;
    const agentContent = await fse.readFile(path.join(agentsDir, file), 'utf-8');
    content += `${agentContent}\n\n---\n\n`;
  }

  await fse.writeFile(path.join(rulesDir, '02-bmad-agents.md'), content.trim(), 'utf-8');
}

async function convertCommands(sourceDir, rulesDir) {
  const commandsDir = path.join(sourceDir, 'commands', 'BMad-Lite');
  const commandFiles = await fse.readdir(commandsDir);

  // Sort files for consistent ordering
  const sorted = commandFiles.filter((f) => f.endsWith('.md')).sort();
  let counter = 3; // Start after workflow (01) and agents (02)

  for (const file of sorted) {
    const content = await fse.readFile(path.join(commandsDir, file), 'utf-8');
    const baseName = file.replace('.md', '');
    const prefix = String(counter).padStart(2, '0');

    await fse.writeFile(path.join(rulesDir, `${prefix}-${baseName}.md`), content, 'utf-8');
    counter++;
  }
}

async function convertSkills(sourceDir, rulesDir) {
  const skillsDir = path.join(sourceDir, 'skills');

  if (!(await fse.pathExists(skillsDir))) return;

  const skillDirs = await fse.readdir(skillsDir);
  let counter = 1;

  for (const skillName of skillDirs.sort()) {
    const skillPath = path.join(skillsDir, skillName);
    const stat = await fse.stat(skillPath);
    if (!stat.isDirectory()) continue;

    const skillFile = path.join(skillPath, 'SKILL.md');
    if (!(await fse.pathExists(skillFile))) continue;

    const content = await fse.readFile(skillFile, 'utf-8');
    const prefix = String(counter).padStart(2, '0');

    // Write main skill file
    await fse.writeFile(
      path.join(rulesDir, `${prefix}-skill-${skillName}.md`),
      content,
      'utf-8'
    );

    // Combine sub-resources
    await copySkillResources(skillPath, rulesDir, skillName, counter);
    counter++;
  }
}

async function copySkillResources(skillPath, rulesDir, skillName, counter) {
  const subDirs = ['references', 'resources', 'rules'];

  for (const subDir of subDirs) {
    const subPath = path.join(skillPath, subDir);
    if (!(await fse.pathExists(subPath))) continue;

    const files = await fse.readdir(subPath);
    const mdFiles = files.filter((f) => f.endsWith('.md') && !f.startsWith('_'));

    if (mdFiles.length === 0) continue;

    let combined = `# ${formatName(skillName)} - ${formatName(subDir)}\n\n`;
    for (const file of mdFiles) {
      const fileContent = await fse.readFile(path.join(subPath, file), 'utf-8');
      combined += `${fileContent}\n\n---\n\n`;
    }

    const prefix = String(counter).padStart(2, '0');
    await fse.writeFile(
      path.join(rulesDir, `${prefix}-skill-${skillName}-${subDir}.md`),
      combined.trim(),
      'utf-8'
    );
  }
}

function formatName(str) {
  return str
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}
