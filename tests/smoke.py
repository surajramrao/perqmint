import threading,http.server,os
from playwright.sync_api import sync_playwright
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),lambda *a,**kw:http.server.SimpleHTTPRequestHandler(*a,directory="dist",**kw))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-webgl'])
    page=browser.new_page(reduced_motion="reduce")
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.set_default_timeout(4500)
    page.goto(os.getenv('SITE',f'http://127.0.0.1:{server.server_port}/'))
    for w,h in [(1440,900),(390,844),(320,640),(768,1024)]:
        page.set_viewport_size({'width':w,'height':h})
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path='/tmp/screen'+str(w)+'.png')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert page.locator('#catalog button').filter(has_text='ERP software').count()
        assert {'Footwear','Plumbing & field services','Electronics','SaaS products'} <= set(page.locator('#industry option').all_text_contents())
        assert page.locator('.poster').evaluate('el=>el.naturalWidth>0')
        if w<=860:page.click('#menu')
        page.click('nav a[href="#industries"]')
        page.select_option('#industry',label="Hardware stores")
        assert page.locator('.shot').inner_text()=='Choose a box size'
        assert not page.locator('.replay,#replant').count()
        assert page.locator('html').evaluate("e=>e.classList.contains('night')")
        for field in ['mobile','email']:
            assert not page.locator('[name="'+field+'"]').get_attribute('placeholder')
        page.click('[data-industry]')
        assert page.locator('.solutions').is_visible()
        page.fill('[name="company"]','Mint & Co')
        assert page.locator('.sampleHead b').text_content()=='Mint & Co'
        assert page.locator('dialog').evaluate('el=>el.scrollWidth<=el.clientWidth')
        assert page.locator('#type').input_value()=='Hardware stores'
        page.fill('#type','Custom repair workshop')
        page.select_option('#service',label='ERP software')
        assert page.locator('.sampleHead span').inner_text()=='ERP'
        page.fill('#note','Stock & pricing')
        assert not page.locator('a[href^="mailto:"],a[href*="wa.me"]').count()
        page.fill('[name="name"]','Test Owner')
        page.fill('[name="email"]','owner@example.com')
        page.fill('[name="mobile"]','123')
        page.click('#send')
        assert page.locator('#enquiry').is_visible()
        page.fill('[name="mobile"]','+91 98765 43210')
        page.route('**/api/enquiry',lambda route:route.fulfill(json={'received':False},status=502))
        page.click('#send')
        page.wait_for_selector('#problem:not(:empty)')
        assert page.locator('#note').input_value()=='Stock & pricing'
        page.unroute('**/api/enquiry')
        def accept(route):
            assert route.request.post_data_json['business']=='Custom repair workshop'
            route.fulfill(json={'received':True})
        page.route('**/api/enquiry',accept)
        page.click('#send')
        page.wait_for_selector('#thanks')
        assert not page.locator('.readout').count()
        assert page.locator('.sampleHead b').text_content()=='Mint & Co'
        assert '24 hours' in page.locator('#thanks').inner_text()
        page.unroute('**/api/enquiry')
        page.keyboard.press("Escape")
        page.click('.rail a[href="#group-pay"]')
        page.click('#group-pay button:first-child')
        assert page.locator('#service').input_value()=='Payment integration'
        page.click('.close')
        print(w,'passed',flush=True)
    assert not errors,errors
    browser.close()
