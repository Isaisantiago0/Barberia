// Ejecuta las pruebas de la función de disponibilidad definidas en index.html (sin duplicar código).
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const a = html.indexOf('const SVC='), b = html.indexOf('/* ===== Base de datos');
if (a < 0 || b < 0) { console.error('No se encontró el código a probar en index.html'); process.exit(1); }
const ctx = {}; vm.createContext(ctx);
vm.runInContext(html.slice(a, b) + ';this.TESTS=TESTS', ctx);
let fail = 0;
for (const [nombre, fn] of ctx.TESTS) {
  let ok = false; try { ok = !!fn(); } catch (e) { console.error(e); }
  console.log((ok ? '✔ ' : '✘ ') + nombre); if (!ok) fail++;
}
console.log(`\n${ctx.TESTS.length - fail}/${ctx.TESTS.length} pruebas correctas`);
process.exit(fail ? 1 : 0);
