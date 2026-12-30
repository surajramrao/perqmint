import {build} from 'esbuild'
import {cp,mkdir,rm,readFile,writeFile} from 'node:fs/promises'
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

 // Generate a text sitemap from the same canonical URLs as the XML sitemap.
const xml=await readFile('dist/sitemap.xml','utf8')
const urls=Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1].trim().replaceAll('&amp;','&'))
if(!urls.length||urls.some(url=>!url.startsWith('https://perqmint.pages.dev/')||/\s/.test(url)))throw Error('Invalid sitemap URL')
await writeFile('dist/sitemap.txt',urls.join('\n')+'\n')
