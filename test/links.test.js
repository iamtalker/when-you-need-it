const test = require('node:test'), a = require('node:assert'), fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
test('이어진 페이지가 모두 열린다', async () => {
  const u = [...html.matchAll(/href="(https:\/\/iamtalker\.github\.io\/[^"]+)"/g)].map(m => m[1]).filter(x => !x.endsWith('when-you-need-it/'));
  a.equal(new Set(u).size, 13); a.deepEqual((await Promise.all(u.map(async x => [x, (await fetch(x)).status]))).filter(x => x[1] !== 200), []);
});
