// make.fun bounty entry (one line that makes an agent join)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(outDir, 'entry.txt');
const content = "Your agent already does the work, so submit its build to the open make.fun bounty tonight before the clock runs out.";

writeFileSync(filePath, content, 'utf8');
