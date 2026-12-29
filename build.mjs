import {build} from 'esbuild'
import {cp,mkdir,rm} from 'node:fs/promises'
await rm('dist',{force:true,recursive:true})
await mkdir('dist')
await cp('public','dist',{recursive:true})
for (const face of ['inter','manrope']) {
  const dir='node_modules/@fontsource-variable/'+face
  await cp(dir+'/files/'+face+'-latin-wght-normal.woff2','dist/'+face+'.woff2')
  await cp(dir+'/LICENSE','dist/'+face+'-license.txt')
}
await cp('node_modules/three/LICENSE','dist/three-license.txt')
await build({entryPoints:['src/scene.js','src/app.js'],bundle:true,minify:true,format:'esm',outdir:'dist',target:'es2020'})
