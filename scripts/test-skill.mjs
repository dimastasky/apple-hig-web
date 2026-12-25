import { strict as assert } from 'node:assert'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { promisify } from 'node:util'

// A real browser sees three independent defects plus a clipped skip link.
// No external requests or persistent changes to the site are required.
const server = createServer((_, res) => {
  res.setHeader('content-type', 'text/html; charset=utf-8')
  res.end(`<!doctype html>
    <html lang="ru"><meta name="viewport" content="width=device-width, initial-scale=1">
    <a id="skip" href="#heading" style="position:absolute;clip-path:inset(50%);width:1px;height:1px">Далее</a>
    <h1 id="heading" style="width: 2500px">Заголовок</h1>
    <button id="too-small" style="padding:0;border:0;width:10px;height:12px">x</button>
    <img id="missing-alt" width="70" height="70" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==">
    </html>`)
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
try {
  const url = 'http://127.0.0.1:' + server.address().port
  for (const browser of ['chromium', 'webkit']) {
    const { stdout } = await promisify(execFile)(process.execPath, [
      'skills/apple-hig-web/scripts/measure-ui.mjs', url, browser,
    ])
    const report = JSON.parse(stdout)
    assert.equal(report.engine, browser)
    assert.equal(report.scenarios.length, 6)
    for (const scenario of report.scenarios) {
      assert.ok(scenario.horizontalOverflowPx > 0)
      assert.deepEqual(scenario.missingAlt, ['#missing-alt'])
      assert.deepEqual(scenario.under24.map(item => item.selector), ['#too-small'])
    }
    console.log(browser, 'Detected all three test defects in six scenarios')
  }
} finally {
  server.close()
}
