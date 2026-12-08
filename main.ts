import { fileURLToPath } from 'node:url';
import * as fs from 'node:fs';
import * as path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const line = "Three stars. He waters me every Sunday, like clockwork, and like clockwork I am thirsty by Tuesday. The light is lovely. The commitment is seasonal.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? path.join(__dirname, 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), line, 'utf8');
