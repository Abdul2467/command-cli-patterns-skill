import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const skillMeta = {
  name: '@abdul2467/command-cli-patterns-skill',
  repo: 'command-cli-patterns-skill',
  title: 'CLI Command & Flag Architecture Skill',
  description: 'Universal multi-agent skill for Commander/Yargs flag parsing, subcommand hierarchies, POSIX arguments, and CLI exit codes.',
  version: '1.0.0',
  author: 'Abdul Malik',
  license: 'MIT',
};

export function getSkillContent() {
  const skillFile = path.join(__dirname, 'SKILL.md');
  return fs.existsSync(skillFile) ? fs.readFileSync(skillFile, 'utf-8') : '';
}

export function installToWorkspace(targetDir = process.cwd()) {
  const destDir = path.join(targetDir, '.agents', 'skills', 'command-cli-patterns');
  fs.mkdirSync(destDir, { recursive: true });
  
  const skillSrc = path.join(__dirname, 'SKILL.md');
  if (fs.existsSync(skillSrc)) {
    fs.copyFileSync(skillSrc, path.join(destDir, 'SKILL.md'));
  }
  
  // Claude Code support
  const claudeDir = path.join(targetDir, '.claude', 'skills', 'command-cli-patterns');
  fs.mkdirSync(claudeDir, { recursive: true });
  if (fs.existsSync(skillSrc)) {
    fs.copyFileSync(skillSrc, path.join(claudeDir, 'SKILL.md'));
  }

  console.log('✔ Installed CLI Command & Flag Architecture Skill into ' + targetDir);
}
