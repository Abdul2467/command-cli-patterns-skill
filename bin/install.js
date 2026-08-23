#!/usr/bin/env node
import { installToWorkspace, skillMeta } from '../index.js';

console.log('\n⚡ Installing ' + skillMeta.title + ' into current workspace...');
installToWorkspace(process.cwd());
console.log('🎉 Ready for Gemini, Claude Code, Cursor, and Kilo Code!\n');
