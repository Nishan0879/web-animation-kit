import { chromium } from 'playwright';
import gifenc from 'gifenc'; const {GIFEncoder,quantize,applyPalette}=gifenc;
import { PNG } from 'pngjs'; import fs from 'fs';
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1100,height:700},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/site.html');
const el=p.locator('#front'); const frames=[]; const t0=Date.now();
while(Date.now()-t0<3400){ const buf=await el.screenshot(); frames.push({t:Date.now()-t0,buf}); }
await b.close();
const gif=GIFEncoder();
frames.forEach((f,i)=>{
  const png=PNG.sync.read(f.buf);
  const pal=quantize(png.data,128); const idx=applyPalette(png.data,pal);
  const next=i<frames.length-1?frames[i+1].t:f.t+2500;
  gif.writeFrame(idx,png.width,png.height,{palette:pal,delay:Math.max(20,next-f.t),repeat:0});
});
gif.finish(); 
fs.writeFileSync('shop-front.gif',gif.bytes());
console.log(frames.length,'frames', (gif.bytes().length/1024).toFixed(0)+' KB', PNG.sync.read(frames[0].buf).width+'px');
