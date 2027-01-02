"""Mobile timing and layout checks against the local production build."""
import base64
import threading, http.server, os
from playwright.sync_api import sync_playwright
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory="dist",**kwargs)
    def log_message(self,*args):
        pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROME"),args=["--disable-webgl"])
    for w,h in [(390,844),(320,640),(360,800),(430,932),(768,1024),(844,390)]:
        page=browser.new_page(viewport={"width":w,"height":h},is_mobile=True,has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.set_default_timeout(7000)
        page.add_init_script("""window.framesMs=[];let last=0;
        requestAnimationFrame(function frame(t){
          if(last) framesMs.push(t-last); last=t;
          if(document.querySelector('.pq-intro'))window.firstLogo??=t;
          if(document.readyState==='loading'||document.documentElement.matches('.pq-opening,.pq-pending'))requestAnimationFrame(frame);
          else window.readyAt=t;
        })""")
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        page.wait_for_function("window.readyAt")
        print(w,page.evaluate("""() => {
          const rect=s=>document.querySelector(s).getBoundingClientRect()
          return {logo:Math.round(readyAt-(window.firstLogo||0)),ready:Math.round(readyAt),slowFrames:framesMs.filter(x=>x>50).length,
          width:document.documentElement.scrollWidth,heroBottom:Math.round(rect('.hero .actions').bottom),
          buttonHeights:['.talk','#menu','.explore','#growth button'].map(s=>Math.round(rect(s).height)),
          growth:Math.round(rect('#growth').height)}
        }"""),flush=True)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.evaluate("""() => document.addEventListener('click',()=>{
          let start=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>window.openMs=Math.round(performance.now()-start)))
        },{capture:true,once:true})""")
        if w==390:
            print("HERO_IMG="+base64.b64encode(page.screenshot(type="jpeg",quality=52)).decode())
        page.tap(".talk")
        page.wait_for_selector("dialog[open]")
        page.wait_for_function("window.openMs!==undefined")
        print(w,page.evaluate("""() => {
          const d=document.querySelector('dialog'),i=d.querySelector('[name=name]')
          return {openMs,firstField:Math.round(i.getBoundingClientRect().top),fieldWidth:i.offsetWidth,font:getComputedStyle(i).fontSize,formHeight:d.scrollHeight,overflow:d.scrollWidth-d.clientWidth}
        }"""),flush=True)
        assert page.locator('dialog').evaluate("d=>d.scrollWidth<=d.clientWidth")
        page.tap(".close")
        page.tap("#growth button")
        page.wait_for_selector("dialog[open]")
        page.wait_for_function("document.querySelector('dialog').getAnimations().length===0")
        if w==390:
            print("FORM_IMG="+base64.b64encode(page.screenshot(type="jpeg",quality=52)).decode())
        page.fill("[name=name]","Test Owner")
        page.fill("[name=email]","test@example.com")
        page.fill("[name=mobile]","9876543210")
        page.fill("#note","Sample request")
        page.route("**/api/enquiry",lambda r:r.fulfill(json={"fields":{"name":"Test Owner"}}))
        calls=[]
        def provider(r):
            calls.append(r.request.post_data_json)
            r.fulfill(json={"success":True})
        page.route("https://formsubmit.co/**",provider)
        page.tap("#send")
        page.wait_for_selector("#thanks")
        assert calls==[{"name":"Test Owner"}],calls
        page.tap("#thanks button")
        print(w,"two-stage confirmation passed",flush=True)
        if w==390:
            page.locator("#growth").scroll_into_view_if_needed()
            page.wait_for_function("document.querySelector('#services').getAnimations().every(a=>a.playState==='finished')")
            print("GROW_IMG="+base64.b64encode(page.locator("#growth").screenshot(type="jpeg",quality=55)).decode())
        assert not errors,errors
        page.close()
    browser.close()
