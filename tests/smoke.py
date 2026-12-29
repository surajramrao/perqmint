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
        assert page.locator('details button').count()==30
        assert page.locator('#industry option').count()==32
        assert page.locator('.poster').evaluate('el=>el.naturalWidth>0')
        if w<=860:page.click('#menu')
        page.click('nav a[href="#industries"]')
        page.select_option('#industry',label="Hardware stores")
        assert page.locator('.shot').inner_text()=='Choose a box size'
        page.click('.replay')
        assert page.locator('.shot').inner_text()=='Check the shelf'
        page.click('[data-industry]')
        assert page.locator('.jet').is_visible()
        assert page.locator('#type').input_value()=='Hardware stores'
        page.fill('#note','Stock & pricing')
        assert '918669094204' in page.get_attribute('#wa','href')
        assert 'surajatkari.work@gmail.com' in page.get_attribute('#email','href')
        assert 'Stock%20%26%20pricing' in page.get_attribute('#wa','href')
        page.keyboard.press("Escape")
        page.click('.rail a[href="#group-pay"]')
        page.click('#group-pay button:first-child')
        assert page.locator('#service').input_value()=='Payment integration'
        page.click('.close')
        print(w,'passed',flush=True)
    assert not errors,errors
    browser.close()
