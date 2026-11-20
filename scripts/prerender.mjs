import {readFile,writeFile,rm} from 'node:fs/promises';
import {render} from '../.ssr/entry-server.js';
const file=new URL('../dist/index.html',import.meta.url);
const html=await readFile(file,'utf8');
if(!html.includes('<template id="sysapp-prerender"></template>')) throw new Error('Falta el marcador de prerenderizado');
await writeFile(file,html.replace('<template id="sysapp-prerender"></template>',render()));
await rm(new URL('../.ssr/',import.meta.url),{recursive:true,force:true});
console.log('SysApp: HTML prerenderizado correctamente.');
