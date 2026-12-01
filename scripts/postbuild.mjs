import { copyFile, writeFile } from 'node:fs/promises'

// GitHub Pages devuelve 404 en rutas internas (ej: /EduCam/tutoriales)
// al recargar. Copiar index.html como 404.html hace que la SPA las resuelva.
const outDir = 'docs'

await copyFile(`${outDir}/index.html`, `${outDir}/404.html`)
await writeFile(`${outDir}/.nojekyll`, '')

console.log('postbuild: docs/404.html y docs/.nojekyll generados')
