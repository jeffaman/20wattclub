const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,scene,w,h,out]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:+h}});
const html=fs.readFileSync(__dirname+'/head.html','utf8')+'<script>'+fs.readFileSync(__dirname+'/'+scene+'.js','utf8')+'</script></body></html>';
fs.writeFileSync(__dirname+'/_'+scene+'.html',html);await p.goto('file://'+__dirname+'/_'+scene+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:out,clip:{x:0,y:0,width:+w,height:+h}});await b.close();})();
