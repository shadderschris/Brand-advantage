import asyncio, json, sys
from playwright.async_api import async_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3100'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); errs = []
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}); pg = await ctx.new_page()
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
        await pg.goto(BASE + '/app'); await pg.wait_for_selector('#open-demo'); await pg.wait_for_timeout(500)
        print('save line:', await pg.inner_text('#save'))
        await pg.click('#new-inv'); await pg.fill('#f-name-subject', 'Acme'); await pg.dispatch_event('#f-name-subject', 'change')
        await pg.click('#tab-evidence')
        for t in ['Automate the close. Save hours every month.', 'We are simply the nicest people. Call us today.']:
            if not await pg.query_selector('#p-text'): await pg.click('#add-open')
            await pg.fill('#p-text', t); await pg.click('#add-paste'); await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(1200)
        cases = await (await ctx.request.get(BASE + '/api/cases')).json()
        cid = cases[0]['id']; srcs = await (await ctx.request.get(f'{BASE}/api/cases/{cid}/sources')).json()
        print('server has cases:', len(cases), 'sources:', len(srcs), 'name:', cases[0]['data'].get('name'))
        await pg.reload(); await pg.wait_for_selector('#open-demo'); await pg.wait_for_timeout(600)
        print('after reload, case listed:', 'Acme' in await pg.inner_text('main'))
        r = await ctx.request.put(f'{BASE}/api/cases/x1', data=json.dumps({'a': 1}), headers={'content-type': 'application/json'})
        print('write without site header:', r.status)
        r = await ctx.request.put(f'{BASE}/api/cases/x1', data=json.dumps({'a': 1}), headers={'content-type': 'application/json', 'x-ba-request': '1', 'origin': 'https://evil.example'})
        print('write from another origin:', r.status)
        r = await ctx.request.put(f'{BASE}/api/cases/bad%20id!', data='{}', headers={'content-type': 'application/json', 'x-ba-request': '1'})
        print('bad id:', r.status)
        r = await ctx.request.post(f'{BASE}/api/ai', data=json.dumps({'input': 'hi'}), headers={'content-type': 'application/json', 'x-ba-request': '1'})
        print('ai without key:', r.status, (await r.json()).get('code'))
        h = (await ctx.request.get(BASE + '/app')).headers
        print('csp set:', 'nonce-' in h.get('content-security-policy', ''), '| frame:', h.get('x-frame-options'))
        print('ERRORS', errs); await b.close()
asyncio.run(main())
