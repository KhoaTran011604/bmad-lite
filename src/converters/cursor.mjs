import path from 'path';
import fse from 'fs-extra';

/**
 * Cursor converter - transforms Claude Code commands and skills
 * into .cursor/rules/*.mdc format with YAML frontmatter.
 */
export async function installCursor(sourceDir, targetDir) {
  const rulesDir = path.join(targetDir, '.cursor', 'rules');
  await fse.ensureDir(rulesDir);

  // Convert commands
  await convertCommands(sourceDir, rulesDir);

  // Convert skills
  await convertSkills(sourceDir, rulesDir);

  // Create workflow overview rule
  await createWorkflowRule(sourceDir, rulesDir);

  // Create agents rule
  await createAgentsRule(targetDir, rulesDir);

  return { dir: '.cursor/rules/' };
}

async function convertCommands(sourceDir, rulesDir) {
  const commandsDir = path.join(sourceDir, 'commands', 'BMad-Lite');
  const commandFiles = await fse.readdir(commandsDir);

  for (const file of commandFiles) {
    if (!file.endsWith('.md')) continue;

    const content = await fse.readFile(path.join(commandsDir, file), 'utf-8');
    const baseName = file.replace('.md', '');
    const description = extractDescription(content, baseName);

    const mdcContent = createMdcFile({
      description: `BMAD-Lite: ${description}`,
      alwaysApply: true,
      content,
    });

    await fse.writeFile(path.join(rulesDir, `${baseName}.mdc`), mdcContent, 'utf-8');
  }
}

async function convertSkills(sourceDir, rulesDir) {
  const skillsDir = path.join(sourceDir, 'skills');

  if (!(await fse.pathExists(skillsDir))) return;

  const skillDirs = await fse.readdir(skillsDir);

  for (const skillName of skillDirs) {
    const skillPath = path.join(skillsDir, skillName);
    const stat = await fse.stat(skillPath);
    if (!stat.isDirectory()) continue;

    const skillFile = path.join(skillPath, 'SKILL.md');
    if (!(await fse.pathExists(skillFile))) continue;

    const content = await fse.readFile(skillFile, 'utf-8');
    const globs = getGlobsForSkill(skillName);
    const description = extractSkillDescription(content, skillName);

    const mdcContent = createMdcFile({
      description: `BMAD Skill: ${description}`,
      globs,
      alwaysApply: false,
      content,
    });

    await fse.writeFile(path.join(rulesDir, `skill-${skillName}.mdc`), mdcContent, 'utf-8');

    // Also copy sub-resources if they exist
    await copySkillResources(skillPath, rulesDir, skillName);
  }
}

async function copySkillResources(skillPath, rulesDir, skillName) {
  const subDirs = ['references', 'resources', 'rules'];

  for (const subDir of subDirs) {
    const subPath = path.join(skillPath, subDir);
    if (!(await fse.pathExists(subPath))) continue;

    const files = await fse.readdir(subPath);
    const mdFiles = files.filter((f) => f.endsWith('.md'));

    if (mdFiles.length === 0) continue;

    // Combine all sub-resource markdown files into one supplementary rule
    let combined = `# ${skillName} - ${subDir}\n\n`;
    for (const file of mdFiles) {
      if (file.startsWith('_')) continue; // Skip template/section files
      const fileContent = await fse.readFile(path.join(subPath, file), 'utf-8');
      combined += `${fileContent}\n\n---\n\n`;
    }

    const globs = getGlobsForSkill(skillName);
    const mdcContent = createMdcFile({
      description: `BMAD Skill ${skillName}: ${subDir} reference`,
      globs,
      alwaysApply: false,
      content: combined.trim(),
    });

    await fse.writeFile(
      path.join(rulesDir, `skill-${skillName}-${subDir}.mdc`),
      mdcContent,
      'utf-8'
    );
  }
}

async function createWorkflowRule(sourceDir, rulesDir) {
  // Read workflow and config from core templates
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

  const mdcContent = createMdcFile({
    description: 'BMAD-Lite: Workflow overview, configuration, and user guide',
    alwaysApply: true,
    content,
  });

  await fse.writeFile(path.join(rulesDir, 'bmad-workflow.mdc'), mdcContent, 'utf-8');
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

  const mdcContent = createMdcFile({
    description: 'BMAD-Lite: Agent definitions (Planner, Executor, Reviewer)',
    alwaysApply: true,
    content: content.trim(),
  });

  await fse.writeFile(path.join(rulesDir, 'bmad-agents.mdc'), mdcContent, 'utf-8');
}

function createMdcFile({ description, globs, alwaysApply, content }) {
  let frontmatter = '---\n';
  frontmatter += `description: "${description}"\n`;
  if (globs) {
    frontmatter += `globs: "${globs}"\n`;
  }
  frontmatter += `alwaysApply: ${alwaysApply ? 'true' : 'false'}\n`;
  frontmatter += '---\n\n';

  return frontmatter + content;
}

function extractDescription(content, baseName) {
  // Try to extract from first heading or first line
  const match = content.match(/^#\s+(.+)/m);
  if (match) {
    return match[1].replace(/^\//, '').trim();
  }
  return baseName.replace(/-/g, ' ');
}

function extractSkillDescription(content, skillName) {
  const match = content.match(/^#\s+(.+)/m);
  if (match) {
    return match[1].trim();
  }
  return skillName.replace(/-/g, ' ');
}

function getGlobsForSkill(skillName) {
  const skillGlobs = {
    'react-best-practices': '*.tsx,*.jsx,*.ts,*.js',
    'react-state-management': '*.tsx,*.jsx,*.ts,*.js',
    'react-ui-patterns': '*.tsx,*.jsx,*.ts,*.js',
    'frontend-developer': '*.tsx,*.jsx,*.ts,*.js,*.css,*.scss',
    'frontend-design': '*.tsx,*.jsx,*.css,*.scss,*.html',
    'frontend-dev-guidelines': '*.tsx,*.jsx,*.ts,*.js',
    'api-design-principles': '*.ts,*.js,*.py,*.go,*.java',
    'senior-fullstack': '',
    'test-driven-development': '*.test.*,*.spec.*,*.ts,*.js',
    'systematic-debugging': '',
  };

  return skillGlobs[skillName] || '';
}
