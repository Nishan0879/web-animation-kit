import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await b.newContext({viewport:{width:1280,height:800},recordVideo:{dir:'vid',size:{width:1280,height:800}}});
const p=await ctx.newPage();
await p.goto('file://'+process.cwd()+'/site.html');await p.waitForLoadState('networkidle');
await p.waitForTimeout(2600);
const glide=async(to,ms)=>{await p.evaluate(async([to,ms])=>{const from=scrollY,t0=performance.now();await new Promise(r=>{const f=t=>{const k=Math.min(1,(t-t0)/ms);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo(0,from+(to-from)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)})},[to,ms])}
const top=s=>p.evaluate(s=>{const el=document.querySelector(s);return el.getBoundingClientRect().top+scrollY},s)
await glide(await top('#gear')-64,1800);await p.waitForTimeout(900)
for(const f of ['jacket','bag','all']){await p.click(`.chip[data-f=${f}]`);await p.waitForTimeout(1100)}
const sp=await p.evaluate(()=>{const s=document.querySelector('.pin-spacer');return s.getBoundingClientRect().top+scrollY})
await glide(sp,1200);await p.waitForTimeout(400)
await glide(sp+1850,5200);await p.waitForTimeout(600)
await glide(await top('#pack')-90,1400);await p.waitForTimeout(1800)
await p.click('.sw[data-c="#EA7A1F"]');await p.waitForTimeout(1300)
await p.click('.sw[data-c="#16a34a"]');await p.waitForTimeout(1300)
const box=await p.locator('#three').boundingBox();
await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();
for(let i=0;i<30;i++){await p.mouse.move(box.x+box.width/2-i*8,box.y+box.height/2+Math.sin(i/5)*10);await p.waitForTimeout(30)}
await p.mouse.up();await p.waitForTimeout(1500)
await p.close();await ctx.close();await b.close();
