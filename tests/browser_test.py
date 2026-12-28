from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 c=b.new_context(viewport={'width':834,'height':1194},accept_downloads=True)
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 page.goto('http://127.0.0.1:8765/');page.wait_for_selector('.feature',timeout=15000)
 print('loaded',page.title(),page.evaluate('allTasks().length'),page.evaluate('allTasks().filter(t=>t.noa).length'),page.evaluate('planTotal()'))
 assert page.evaluate('allTasks().length')==131
 assert page.evaluate('allTasks().filter(t=>t.noa).length')==41
 assert page.evaluate('allTasks().every(t=>recipeFor(t.name,t.noa)?.steps.length)')
 assert page.evaluate('periods.every(([a,b,c])=>Object.keys(items).filter(d=>d>=a&&d<=b).reduce((n,d)=>n+planCost(d),0)<=c)')
 page.screenshot(path='portrait.png')
 page.get_by_role('button',name='Start cooking').click();page.wait_for_selector('.step-photo')
 page.screenshot(path='cooking.png')
 assert page.locator('.step-photo').count()==1
 page.get_by_role('button',name='Next →').click();assert 'Step 2' in page.locator('.step-heading').inner_text()
 page.get_by_role('button',name='Done without photo').click();page.wait_for_timeout(300)
 assert page.evaluate('!!s.logs["2-0"]')
 page.get_by_role('button',name='Shop',exact=True).click()
 page.get_by_role('button',name='Enter receipt manually').click()
 page.locator('#receiptText').fill('WALMART\n01/02/27\nSPINACH 2.48\nTOFU 14 oz 2.48\nDIAPERS 10.00\nTOTAL 14.96')
 page.get_by_role('button',name='Review items').click()
 assert page.locator('#total').input_value()=='14.96'
 page.locator('#receiptConfirmed').check();page.get_by_role('button',name='Confirm & update kitchen').click()
 page.wait_for_timeout(300)
 assert page.evaluate('spent()')==4.96
 assert page.evaluate('s.stock.some(x=>x.name==="Spinach"&&x.expiry==="2027-01-05")')
 assert page.evaluate('s.stock.some(x=>x.name==="Tofu"&&x.q===397)')
 assert not page.evaluate('s.stock.some(x=>/diaper/i.test(x.name))')
 page.get_by_role('button',name='Insights',exact=True).click()
 with page.expect_download() as d:page.get_by_role('button',name='Export backup').click()
 d.value.save_as('test-backup.json')
 backup=json.load(open('test-backup.json'));assert backup['receipts'][0]['total']==4.96
 page.reload();page.wait_for_selector('.feature');assert page.evaluate('spent()')==4.96
 # test landscape & phone overflow
 for w,h in [(1194,834),(834,1194),(390,844)]:
  page.set_viewport_size({'width':w,'height':h})
  page.wait_for_timeout(100)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,page.evaluate('document.documentElement.scrollWidth'))
  page.screenshot(path=f'layout-{w}.png')
 # offline after service worker controls
 page.evaluate('navigator.serviceWorker.ready');page.wait_for_timeout(300)
 c.set_offline(True);page.reload();page.wait_for_selector('.feature');assert page.evaluate('spent()')==4.96
 assert page.evaluate("caches.open('j400-kitchen-v4-1').then(c=>c.match('assets/meals-a.png')).then(Boolean)")
 print('offline reload and persistence passed; errors:',errors)
 assert not errors
 b.close()
