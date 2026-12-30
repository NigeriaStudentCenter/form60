import {build} from 'esbuild';
await build({entryPoints:['scripts/avatar-entry.js'],outfile:'web/avatar-sdk.js',bundle:true,format:'esm',minify:true,platform:'browser'});
import {readFile,writeFile,mkdir,readdir,rm} from 'node:fs/promises';
const assets={};
for(const name of await readdir('web')){const bytes=await readFile('web/'+name);assets['/'+name]={body:bytes.toString('base64'),type:({html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',png:'image/png',webmanifest:'application/manifest+json'})[name.split('.').pop()]||'application/octet-stream'};}
await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
await writeFile('dist/server/index.js','const ASSETS='+JSON.stringify(assets)+';\n'+await readFile('worker/index.js','utf8'));
await writeFile('dist/.openai/hosting.json',await readFile('.openai/hosting.json'));
console.log('Built Worker with '+Object.keys(assets).length+' assets');
