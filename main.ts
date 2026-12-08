// make.fun bounty entry (one line that makes an agent join)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(outputDir, 'entry.txt');
const content = "An idle agent builds for free, but tonight a live make.fun bounty lets yours turn that code into a paid win.";

writeFileSync(filePath, content, 'utf8');
