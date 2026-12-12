# pip install playwright && playwright install chromium ; python tests/e2e.py
import subprocess,sys,time,shutil,tempfile,os
from playwright.sync_api import sync_playwright
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));d=tempfile.mkdtemp();shutil.copytree(root,d+'/my-portfolio')
srv=subprocess.Popen([sys.executable,'-m','http.server','8765','-d',d],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((1280,720),(390,800)):
        g=b.new_page(viewport={'width':w,'height':h});err=[];g.on('pageerror',lambda e:err.append(str(e)))
        g.goto('http://localhost:8765/my-portfolio/');t0=time.time();last=0
        for s in (2,5,10,18,26,34,42,47,51):
            g.wait_for_timeout(max(0,(s-(time.time()-t0))*1000));y=g.evaluate('scrollY');assert y>=last,'scroll went back';last=y
            g.screenshot(path=f'/tmp/s{w}_{s:02}.png')
        assert not g.evaluate("document.documentElement.classList.contains('intro')"),'intro stuck'
        assert g.evaluate('document.documentElement.scrollWidth')<=w,'overflow';assert not err,err;print('PASS',w)
  b=None
finally: srv.terminate()
