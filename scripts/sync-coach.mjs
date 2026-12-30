// Keeps the chat server's coaching rules identical to the ones in worker/index.js.
import {writeFile} from 'node:fs/promises';import {INSTRUCTIONS} from '../worker/index.js';
await writeFile(new URL('../coach-api/src/instructions.json',import.meta.url),JSON.stringify({text:INSTRUCTIONS},null,1)+'\n');
