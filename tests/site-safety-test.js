#!/usr/bin/env node
/* 站点资源保护回归测试：视频下载限制属性 + robots.txt 视频目录声明 */
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}

function walk(dir,out){
  out=out||[];
  for(const name of fs.readdirSync(dir)){
    const p=path.join(dir,name);
    if(fs.statSync(p).isDirectory()) walk(p,out);
    else if(name==='index.html') out.push(p);
  }
  return out;
}
const pages=walk(path.join(ROOT,'web'));
const videoPages=pages.filter(p=>fs.readFileSync(p,'utf8').includes('v.controls=true'));

console.log('== 视频下载限制属性 ==');
ok(videoPages.length===32,'含视频的页面 32 个，实际 '+videoPages.length);
let missing=[];
for(const p of videoPages){
  const s=fs.readFileSync(p,'utf8');
  const hasCl=s.includes("v.setAttribute('controlsList','nodownload noremoteplayback')");
  const hasPip=s.includes('v.disablePictureInPicture=true');
  const hasCtx=s.includes("v.addEventListener('contextmenu',function(e){e.preventDefault();})");
  if(!(hasCl&&hasPip&&hasCtx)) missing.push(path.relative(ROOT,p));
}
ok(missing.length===0,videoPages.length+' 页齐备 controlsList/disablePictureInPicture/contextmenu'+(missing.length?'，缺:'+missing.join(','):''));
ok(!fs.readFileSync(path.join(ROOT,'web/starship/economics/index.html'),'utf8').includes('v.controls=true;v.playsInline=true;v.preload=\'auto\';\n      box'),
  '样例页替换后无残留写法');

console.log('== robots.txt ==');
const robotsPath=path.join(ROOT,'web/robots.txt');
ok(fs.existsSync(robotsPath),'站点根目录存在 robots.txt');
if(fs.existsSync(robotsPath)){
  const r=fs.readFileSync(robotsPath,'utf8');
  ok(/User-agent:\s*\*/.test(r),'声明通用 User-agent');
  ok(/Allow:\s*\//.test(r),'允许抓取页面');
  ok(/Disallow:\s*\/videos\//.test(r),'禁止索引 /videos/ 视频目录');
  ok(/未经许可不得整体复制/.test(r),'含版权与禁止整体复制声明');
}

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
