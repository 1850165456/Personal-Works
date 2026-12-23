// Personal film module is shared by the offline and hosted builds.
const filmCaptions={wall1:'《长城魂》第一集海报',wall2:'《长城魂》第二集海报',wall3:'《长城魂》第三集海报'};
const filmPlaylist={"hd":{"init":"AAAAGGZ0eXBpc282AAACAGlzbzZtcDQxAAAFAG1vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIkdHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAeAAAAEOAAAAAABwG1kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAMAAAAAAAVcQAAAAAAC1oZGxyAAAAAAAAAAB2aWRlAAAAAAAAAAAAAAAAVmlkZW9IYW5kbGVyAAAAAWttaW5mAAAAFHZtaGQAAAABAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAErc3RibAAAAN9zdHNkAAAAAAAAAAEAAADPYXZjMQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAeABDgASAAAAEgAAAAAAAAAARhMYXZjNjEuMTkuMTAwIGgyNjRfbnZlbmMAAAAAAAAAABj//wAAAEJhdmNDAWQAKf/hACdnZAAprCylAeAIn5cBagICAoAAAfQAAF3AcAAACQ9QAAGMupd5cFABAARo648s/fj4AAAAABNjb2xybmNseAABAAEAAQAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQADGXUAEh6sAA8RbAAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAb90cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAFbbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAC7gAAAAABVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAABBm1pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAAynN0YmwAAAB+c3RzZAAAAAAAAAABAAAAbm1wNGEAAAAAAAAAAQAAAAAAAAAAAAIAEAAAAAC7gAAAAAAANmVzZHMAAAAAA4CAgCUAAgAEgICAF0AVAAAAAAH0AAAB9AAFgICABRGQVuUABoCAgAECAAAAFGJ0cnQAAAAAAAH0AAAB9AAAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAEhtdmV4AAAAIHRyZXgAAAAAAAAAAQAAAAEAAAAAAAAAAAAAAAAAAAAgdHJleAAAAAAAAAACAAAAAQAAAAAAAAAAAAAAAAAAAGF1ZHRhAAAAWW1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALGlsc3QAAAAkqXRvbwAAABxkYXRhAAAAAQAAAABMYXZmNjEuNy4xMDA=","duration":394.375,"parts":[{"file":"hd-0.js","start":0,"end":4},{"file":"hd-1.js","start":4,"end":36},{"file":"hd-2.js","start":36,"end":68},{"file":"hd-3.js","start":68,"end":100},{"file":"hd-4.js","start":100,"end":130},{"file":"hd-5.js","start":130,"end":166},{"file":"hd-6.js","start":166,"end":200},{"file":"hd-7.js","start":200,"end":234},{"file":"hd-8.js","start":234,"end":264},{"file":"hd-9.js","start":264,"end":296},{"file":"hd-10.js","start":296,"end":332},{"file":"hd-11.js","start":332,"end":368},{"file":"hd-12.js","start":368,"end":394.375}]},"standard":{"init":"AAAAGGZ0eXBpc282AAACAGlzbzZtcDQxAAAE/m1vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIidHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAUAAAAC0AAAAAABvm1kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAPAAAAAAAVcQAAAAAAC1oZGxyAAAAAAAAAAB2aWRlAAAAAAAAAAAAAAAAVmlkZW9IYW5kbGVyAAAAAWltaW5mAAAAFHZtaGQAAAABAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAEpc3RibAAAAN1zdHNkAAAAAAAAAAEAAADNYXZjMQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAUAAtAASAAAAEgAAAAAAAAAARhMYXZjNjEuMTkuMTAwIGgyNjRfbnZlbmMAAAAAAAAAABj//wAAAEBhdmNDAWQAKf/hACVnZAAprCylAUAW7AWoCAgKAAAH0AAB1MHAAABIoYAAGMupd5cFAQAEaOuPLP34+AAAAAATY29scm5jbHgAAQABAAEAAAAAEHBhc3AAAAABAAAAAQAAABRidHJ0AAxl1AAkUOAAHBOAAAAAEHN0dHMAAAAAAAAAAAAAABBzdHNjAAAAAAAAAAAAAAAUc3RzegAAAAAAAAAAAAAAAAAAABBzdGNvAAAAAAAAAAAAAAG/dHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAABW21kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAu4AAAAAAVcQAAAAAAC1oZGxyAAAAAAAAAABzb3VuAAAAAAAAAAAAAAAAU291bmRIYW5kbGVyAAAAAQZtaW5mAAAAEHNtaGQAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAMpzdGJsAAAAfnN0c2QAAAAAAAAAAQAAAG5tcDRhAAAAAAAAAAEAAAAAAAAAAAACABAAAAAAu4AAAAAAADZlc2RzAAAAAAOAgIAlAAIABICAgBdAFQAAAAAB9AAAAfQABYCAgAURkFblAAaAgIABAgAAABRidHJ0AAAAAAAB9AAAAfQAAAAAEHN0dHMAAAAAAAAAAAAAABBzdHNjAAAAAAAAAAAAAAAUc3RzegAAAAAAAAAAAAAAAAAAABBzdGNvAAAAAAAAAAAAAABIbXZleAAAACB0cmV4AAAAAAAAAAEAAAABAAAAAAAAAAAAAAAAAAAAIHRyZXgAAAAAAAAAAgAAAAEAAAAAAAAAAAAAAAAAAABhdWR0YQAAAFltZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAACxpbHN0AAAAJKl0b28AAAAcZGF0YQAAAAEAAAAATGF2ZjYxLjcuMTAw","duration":394.067,"parts":[{"file":"standard-0.js","start":0,"end":8},{"file":"standard-1.js","start":8,"end":76},{"file":"standard-2.js","start":76,"end":140},{"file":"standard-3.js","start":140,"end":216},{"file":"standard-4.js","start":216,"end":282},{"file":"standard-5.js","start":282,"end":354},{"file":"standard-6.js","start":354,"end":394.067}]},"second":{"init":"AAAAGGZ0eXBpc282AAACAGlzbzZtcDQxAAAFAG1vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIkdHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAeAAAAEOAAAAAABwG1kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAMAAAAAAAVcQAAAAAAC1oZGxyAAAAAAAAAAB2aWRlAAAAAAAAAAAAAAAAVmlkZW9IYW5kbGVyAAAAAWttaW5mAAAAFHZtaGQAAAABAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAErc3RibAAAAN9zdHNkAAAAAAAAAAEAAADPYXZjMQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAeABDgASAAAAEgAAAAAAAAAARhMYXZjNjEuMTkuMTAwIGgyNjRfbnZlbmMAAAAAAAAAABj//wAAAEJhdmNDAWQAKf/hACdnZAAprCylAeAIn5cBagICAoAAAfQAAF3AcAAACFqoAAGMupd5cFABAARo648s/fj4AAAAABNjb2xybmNseAABAAEAAQAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQADGXUAELVYAA0pJAAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAb90cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAFbbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAC7gAAAAABVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAABBm1pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAAynN0YmwAAAB+c3RzZAAAAAAAAAABAAAAbm1wNGEAAAAAAAAAAQAAAAAAAAAAAAIAEAAAAAC7gAAAAAAANmVzZHMAAAAAA4CAgCUAAgAEgICAF0AVAAAAAAH0AAAB9AAFgICABRGQVuUABoCAgAECAAAAFGJ0cnQAAAAAAAH0AAAB9AAAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAEhtdmV4AAAAIHRyZXgAAAAAAAAAAQAAAAEAAAAAAAAAAAAAAAAAAAAgdHJleAAAAAAAAAACAAAAAQAAAAAAAAAAAAAAAAAAAGF1ZHRhAAAAWW1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALGlsc3QAAAAkqXRvbwAAABxkYXRhAAAAAQAAAABMYXZmNjEuNy4xMDA=","duration":287.208333,"parts":[{"file":"second-0.js","start":0,"end":4},{"file":"second-1.js","start":4,"end":42},{"file":"second-2.js","start":42,"end":80},{"file":"second-3.js","start":80,"end":120},{"file":"second-4.js","start":120,"end":160},{"file":"second-5.js","start":160,"end":196},{"file":"second-6.js","start":196,"end":234},{"file":"second-7.js","start":234,"end":274},{"file":"second-8.js","start":274,"end":287.208333}]},"third":{"init":"AAAAGGZ0eXBpc282AAACAGlzbzZtcDQxAAAFAG1vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIkdHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAeAAAAEOAAAAAABwG1kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAPAAAAAAAVcQAAAAAAC1oZGxyAAAAAAAAAAB2aWRlAAAAAAAAAAAAAAAAVmlkZW9IYW5kbGVyAAAAAWttaW5mAAAAFHZtaGQAAAABAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAErc3RibAAAAN9zdHNkAAAAAAAAAAEAAADPYXZjMQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAeABDgASAAAAEgAAAAAAAAAARhMYXZjNjEuMTkuMTAwIGgyNjRfbnZlbmMAAAAAAAAAABj//wAAAEJhdmNDAWQAKf/hACdnZAAprCylAeAIn5cBagICAoAAAfQAAHUwcAAACFqoAAGMupd5cFABAARo648s/fj4AAAAABNjb2xybmNseAABAAEAAQAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQADGXUAELVYAA0pJAAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAb90cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAFbbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAC7gAAAAABVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAABBm1pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAAynN0YmwAAAB+c3RzZAAAAAAAAAABAAAAbm1wNGEAAAAAAAAAAQAAAAAAAAAAAAIAEAAAAAC7gAAAAAAANmVzZHMAAAAAA4CAgCUAAgAEgICAF0AVAAAAAAH0AAAB9AAFgICABRGQVuUABoCAgAECAAAAFGJ0cnQAAAAAAAH0AAAB9AAAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAEhtdmV4AAAAIHRyZXgAAAAAAAAAAQAAAAEAAAAAAAAAAAAAAAAAAAAgdHJleAAAAAAAAAACAAAAAQAAAAAAAAAAAAAAAAAAAGF1ZHRhAAAAWW1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALGlsc3QAAAAkqXRvbwAAABxkYXRhAAAAAQAAAABMYXZmNjEuNy4xMDA=","duration":388.4,"parts":[{"file":"third-0.js","start":0,"end":6},{"file":"third-1.js","start":6,"end":42},{"file":"third-2.js","start":42,"end":80},{"file":"third-3.js","start":80,"end":118},{"file":"third-4.js","start":118,"end":156},{"file":"third-5.js","start":156,"end":192},{"file":"third-6.js","start":192,"end":230},{"file":"third-7.js","start":230,"end":268},{"file":"third-8.js","start":268,"end":304},{"file":"third-9.js","start":304,"end":342},{"file":"third-10.js","start":342,"end":380},{"file":"third-11.js","start":380,"end":388.4}]}};
const filmNames={hd:'第一集 · 高清版',standard:'第一集 · 流畅版',second:'第二集 · 正片',third:'第三集 · 正片'};
function filmPanel(){
 const cover=(n,what,badge)=>{
  const key='wall'+n,film=['hd','second','third'][n-1];
  return `<button class="filmCover" data-film="${film}" aria-label="播放《长城魂》${what}">${img(key,filmCaptions[key])}
   <span class="coverMark"><i></i>${badge}</span></button>`;
 };
 return `<div class="heading"><h2>个人创作</h2><small>ORIGINAL PROJECT</small><button class="fwd" data-artwork="wall1">全系列海报 ${icons('expand')}</button></div>
 <div class="filmGrid"><div class="filmMain">${cover(1,'第一集','播放第一集　06:34')}</div>
 <div class="filmInfo"><div class="filmTitle"><h3>长城魂</h3><span>古装 · AI 短剧</span></div>
 <p>参与编剧、剪辑、AI 画面生成与 AI 视频生成。</p>
 <div class="filmLinks"><button data-film="hd">第一集 · 高清版 <small>1080P</small></button><button data-film="standard">流畅版 <small>720P</small></button></div>
 <div class="filmExtras">
 <div>${cover(2,'第二集正片','04:47')}<button data-film="second">第二集 · 正片 ${icons('arrow')}</button></div>
 <div>${cover(3,'第三集正片','06:28')}<button data-film="third">第三集 · 正片 ${icons('arrow')}</button></div>
 </div></div></div>`;
}
let playerCleanup=()=>{};
function stopFilm(){playerCleanup();playerCleanup=()=>{}}
function playFilm(id){
 if(!Object.prototype.hasOwnProperty.call(filmNames,id))return;
 const last=view.querySelector('video');
 const firstVersions=['hd','standard'];
 const resume=modal.open&&last&&firstVersions.includes(id)&&firstVersions.includes(last.dataset.id)&&!last.ended?last.currentTime:0;
 stopFilm();back=null;
 const tabs=Object.entries(filmNames).map(([key,name])=>`<button data-film="${key}" aria-pressed="${key===id}">${name}</button>`).join('');
 const cover=id==='third'?'wall3':id==='second'?'wall2':'wall1';
 show('screening',`<div class="filmPlayer"><h2>长城魂 <small>${filmNames[id]}</small></h2><video controls playsinline preload="none" poster="${url(cover)}" data-id="${id}" aria-label="长城魂 ${filmNames[id]}"></video>
 <div class="playStatus" role="status">正在载入影片…</div><div class="versions">${tabs}</div></div>`);
 const v=view.querySelector('video'),status=view.querySelector('.playStatus');
 let live=true,objectURL,dispose=()=>{};
 const attach=source=>{
  if(objectURL)URL.revokeObjectURL(objectURL);
  objectURL=URL.createObjectURL(source);
  v.src=objectURL;
 };
 const fail=()=>{if(live)status.innerHTML='影片暂时无法载入。<button data-film="'+id+'">重新加载</button>'};
 const start=()=>{
  v.play().catch(err=>{if(live&&err.name==='NotAllowedError')status.textContent='请点播放器中的播放键';else if(err.name!=='AbortError')fail()});
 };
 playerCleanup=()=>{
  live=false;dispose();v.pause();v.removeAttribute('src');v.load();
  if(objectURL)URL.revokeObjectURL(objectURL);
 };
 v.onplaying=()=>{status.textContent=''};
 v.onwaiting=()=>{if(live)status.textContent='正在缓冲…'};
 v.oncanplay=()=>{if(live)status.textContent=''};
 v.onerror=fail;
 if(resume>0)v.addEventListener('loadedmetadata',()=>{v.currentTime=Math.min(resume,v.duration-.1)},{once:true});
 if(!filmPlaylist){v.src=id+'.mp4';start();return}
 const info=filmPlaylist[id];
 const mime='video/mp4; codecs="avc1.640029, mp4a.40.2"';
 const MSE=window.MediaSource||window.ManagedMediaSource;
 let pending=null,buffer=null;
 const decode=str=>{
  const raw=atob(str),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
 };
 // Local file URLs can load the same parts without a web server.
 const readPart=part=>new Promise((resolve,reject)=>{
  const script=document.createElement('script');pending=script;
  const done=()=>{script.remove();pending=null};
  script.deliver=encoded=>{done();if(live)resolve(decode(encoded))};
  script.onerror=()=>{done();reject(new Error('Cannot load film segment'))};
  script.src=part.file;document.head.append(script);
 });
 const release=()=>{if(pending){pending.deliver=null;pending.remove()}};
 // Older browsers without Media Source Extensions can load the joined movie.
 async function asFile(){
  const parts=[decode(info.init)];
  for(const part of info.parts){
   if(!live)return;
   parts.push(new Blob([await readPart(part)]));
  }
  if(live){attach(new Blob(parts,{type:'video/mp4'}));start()}
 }
 dispose=release;
 if(!MSE?.isTypeSupported(mime)){asFile().catch(fail);return}
 const ms=new MSE();
 if(MSE===window.ManagedMediaSource)v.disableRemotePlayback=true;
 const inBuffer=t=>{
  const ranges=buffer.buffered;
  for(let i=0;i<ranges.length;i++)if(ranges.start(i)<=t+.09&&ranges.end(i)>t)return true;
  return false;
 };
 let busy=false,failed=false,ready=false;
 const pump=async()=>{
  if(!live||!ready||busy||failed||ms.readyState!=='open'||buffer.updating)return;
  const t=v.currentTime;
  const i=Math.max(0,info.parts.findIndex(p=>p.end>t));
  const current=info.parts[i];
  if(!current||t>=info.duration-.05)return;
  try{
   const ranges=buffer.buffered;
   if(ranges.length&&t-ranges.start(0)>68){buffer.remove(0,Math.floor((t-35)/2)*2);return}
   if(ranges.length&&ranges.end(ranges.length-1)>t+150){buffer.remove(t+95,info.duration+.5);return}
   let target=current;
   if(inBuffer(Math.max(current.start+.12,Math.min(t,current.end-.25)))){
    if(current.end-t>10||!info.parts[i+1]||inBuffer(info.parts[i+1].start+.2)){
     if(i===info.parts.length-1&&inBuffer(info.duration-.35))ms.endOfStream();
     return;
    }
    target=info.parts[i+1];
   }
   busy=true;
   const chunk=await readPart(target);
   if(live&&ms.readyState==='open')buffer.appendBuffer(chunk);
  }catch(err){failed=true;fail()}
  finally{busy=false}
 };
 ms.addEventListener('sourceopen',()=>{
  if(!live||buffer)return;
  try{
   buffer=ms.addSourceBuffer(mime);ms.duration=info.duration;
   buffer.addEventListener('updateend',pump);buffer.addEventListener('error',fail);
   buffer.appendBuffer(decode(info.init));ready=true;
  }catch{asFile().catch(fail)}
 },{once:true});
 const seek=()=>{
  if(ms.readyState==='ended'&&buffer&&!buffer.updating&&v.currentTime<info.duration-1){
   try{buffer.timestampOffset=0}catch{}
  }
  pump();
 };
 v.addEventListener('timeupdate',pump);v.addEventListener('seeking',seek);
 const poll=setInterval(pump,750);
 dispose=()=>{clearInterval(poll);release();v.removeEventListener('timeupdate',pump);v.removeEventListener('seeking',seek)};
 attach(ms);start();
}

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const icons=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';

const files={"cv":"resume.pdf","book":"portfolio.pdf","wall1":"wall1.webp","wall2":"wall2.webp","wall3":"wall3.webp","f120":"f120.webp","f122":"f122.webp","f118":"f118.webp","a4":"a4.webp","a18":"a18.webp","d18":"d18.webp","r4_0":"r4_0.webp","a8":"a8.webp","d15":"d15.webp","class":"class.webp","meet":"meet.webp","screen":"screen.webp","front":"front.webp","share":"share.webp","f9":"f9.webp","f10":"f10.webp","f12":"f12.webp","f13":"f13.webp","d54":"d54.webp","d39":"d39.webp","d57":"d57.webp","d44":"d44.webp","f133":"f133.webp","e3_1":"e3_1.webp","r4_2":"r4_2.webp","d4":"d4.webp","f40":"f40.webp","f112":"f112.webp","f117":"f117.webp","r4_10":"r4_10.webp","r4_7":"r4_7.webp","r4_1":"r4_1.webp","a1":"a1.webp","a3":"a3.webp","a5":"a5.webp","p3_4":"p3_4.webp"},posterGroups={"r1_0":"posters-1.js","p9_0":"posters-1.js","e3_0":"posters-1.js","lawn":"posters-1.js","garden":"posters-1.js","camp":"posters-1.js","snow":"posters-1.js","hotpot":"posters-1.js","bbq":"posters-2.js","kart":"posters-2.js","m31_2":"posters-2.js","m31_3":"posters-2.js","r5_0":"posters-2.js","f41":"posters-2.js","f42":"posters-2.js","f43":"posters-2.js","f45":"posters-2.js","f11":"posters-2.js","f14":"posters-2.js","f15":"posters-2.js","f16":"posters-2.js","f17":"posters-2.js","f18":"posters-2.js","f19":"posters-2.js","f20":"posters-2.js","f21":"posters-2.js","f22":"posters-2.js","f23":"posters-2.js","a0":"posters-3.js","a2":"posters-3.js","a6":"posters-3.js","a17":"posters-3.js","a15":"posters-3.js","a9":"posters-3.js","a7":"posters-3.js","a10":"posters-3.js","a13":"posters-3.js","a16":"posters-3.js","a14":"posters-3.js","a11":"posters-3.js","a12":"posters-3.js","r5_1":"posters-3.js","r5_2":"posters-3.js","d9":"posters-3.js","d24":"posters-3.js","d20":"posters-3.js","d1":"posters-3.js","d21":"posters-3.js","d10":"posters-3.js","d33":"posters-3.js","d22":"posters-3.js","d2":"posters-3.js","d5":"posters-3.js","d8":"posters-4.js","d3":"posters-4.js","d36":"posters-4.js","d6":"posters-4.js","d25":"posters-4.js","d38":"posters-4.js","d19":"posters-4.js","d26":"posters-4.js","d7":"posters-4.js","d37":"posters-4.js","d41":"posters-4.js","d43":"posters-4.js","d34":"posters-4.js","d35":"posters-4.js","d42":"posters-4.js","d16":"posters-4.js","d40":"posters-4.js","d27":"posters-4.js","d0":"posters-5.js","d45":"posters-5.js","d12":"posters-5.js","d61":"posters-5.js","d46":"posters-5.js","d58":"posters-5.js","d48":"posters-5.js","d51":"posters-5.js","d53":"posters-5.js","d59":"posters-5.js","d49":"posters-5.js","d56":"posters-5.js","d17":"posters-5.js","d55":"posters-5.js","d60":"posters-5.js","d50":"posters-5.js","d14":"posters-5.js","d62":"posters-5.js","d52":"posters-5.js","d28":"posters-5.js","d47":"posters-5.js","d30":"posters-5.js","m28_1":"posters-5.js","m28_2":"posters-6.js","m28_3":"posters-6.js","m28_4":"posters-6.js","m28_5":"posters-6.js","d23":"posters-6.js","d32":"posters-6.js","d31":"posters-6.js","d11":"posters-6.js","d13":"posters-6.js","r6_1":"posters-6.js","p4_5":"posters-6.js","r4_6":"posters-6.js","d29":"posters-6.js","r4_8":"posters-6.js","p6_0":"posters-6.js","p4_1":"posters-6.js","r4_4":"posters-6.js","r4_5":"posters-6.js","p6_5":"posters-6.js","p5_3":"posters-6.js","r4_11":"posters-6.js","p4_2":"posters-6.js","r4_3":"posters-6.js","r4_9":"posters-6.js","p3_1":"posters-7.js","p3_8":"posters-7.js","p4_0":"posters-7.js","p4_3":"posters-7.js","p5_1":"posters-7.js","p5_4":"posters-7.js","p5_5":"posters-7.js","p5_6":"posters-7.js","p6_2":"posters-7.js","p6_3":"posters-7.js","p6_4":"posters-7.js","r6_0":"posters-7.js","f85":"posters-7.js","r6_2":"posters-7.js","r6_3":"posters-7.js","r6_4":"posters-7.js","r6_5":"posters-7.js","r6_6":"posters-7.js","r7_0":"posters-7.js","r7_1":"posters-8.js","r7_3":"posters-8.js","r7_5":"posters-8.js","r7_6":"posters-8.js","r8_0":"posters-8.js","r8_1":"posters-8.js","r8_2":"posters-8.js","r8_3":"posters-8.js","r8_4":"posters-8.js","r8_5":"posters-8.js","r8_6":"posters-8.js","r8_7":"posters-8.js","r8_8":"posters-8.js","r8_9":"posters-8.js"},loading=new Set();
const emptyPoster='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==#';
function receivePosters(data){
  for(const [key,base64] of Object.entries(data)){
    const bytes=Uint8Array.from(atob(base64),ch=>ch.charCodeAt(0));
    files[key]=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
  }
  for(const img of document.images){
    const value=img.getAttribute('src')||'';
    if(!value.startsWith(emptyPoster))continue;
    const key=value.slice(emptyPoster.length);
    if(files[key])img.src=files[key];
  }
}
function url(k){
  if(files[k])return files[k];
  const file=posterGroups[k];if(!file)throw new Error('Missing asset '+k);
  if(!loading.has(file)){
    loading.add(file);
    const script=document.createElement('script');
    script.src=file;
    script.onerror=()=>loading.delete(file);
    document.head.append(script);
  }
  return emptyPoster+k;
}
function img(k,alt='',pos=''){return `<img alt="${alt}" src="${url(k)}" style="${pos}" draggable="false">`}
const teamData=[
['人才规划 · 从主剪到 AI 导演','下一步，我计划把镜头调度、光影和分镜设计放进主剪训练，让有经验的后期试做导演和编剧。由主剪带新人入组，再让擅长 AI 生成的同事为实拍项目补足特效镜头。'],
['培养能独立交付的负责人','我和项目负责人逐项核对排期，确认导演和编剧的意图。复盘时既看成片，也听导演对沟通和交付的反馈。2025 年完成 60 次一对一复盘，培养 8 名主剪，15 人担任过短剧负责人。'],
['按经验分配练习，师傅带新人进组','我先看新人能否剪清一场对话或打戏。有经验的剪辑师临摹首个付费节点前的段落，零基础新人从完整的一集练起。2025 年，我参与了 50 场面试，安排 7 名师傅带教 11 名学员。'],
['主剪独立对接导演','我会看主剪能否讲清剪辑逻辑，能否把导演想要的节奏落实到片子里。安排女频主剪尝试动作和玄幻段落，让每个人逐渐形成一到两位长期合作的导演搭档。'],
['用同一套标准交付成片','把难度高的工程拆开做拉片，针对具体镜头一对一复盘。用排期表跟进各组集数和进度，交付前安排交叉检查，逐版核对字幕、画面和集数。'],
['把 AI 经验带进剪辑组','我把项目中验证过的工具用法和基础提示词写进入门手册，结合赛车、换装和特效样片分享制作过程。自己也继续参与高难度剪辑，及时发现新流程中的问题。']];
const experiences=[
['近期','执导海外 AI 短剧，统筹三地制作','担任 16 部短剧导演，题材涵盖奇幻、情感、悬疑和动画。围读时梳理每场戏的冲突，参与 AI 资产搭建和镜头生成，按表演和节奏审核成片。另参与制作《Too Late to Love You Right》，该剧上线后登上 NetShort 首页。','director',['a4','a18','a8'],'导演作品'],
['2025','组建成渝团队，推进实拍与 AI 制作','4 月开始带组，年末团队 34 人，重庆、成都各 17 人。4–12 月承接 65 部短剧，承接量和爆款投放消耗均居公司第一。5 月获麦芽 AI 作品比赛第一名，组织 40 名成员参与 6 部纯 AI 短剧，带队完成实拍结合 AI 的《我家小妹是车神》和《狼人》，后者在红果上线。','2025',['d15','d4','d18'],'年度作品'],
['2024','实拍短剧剪辑与团队协作','参与男频、女频短剧剪辑，和团队用达芬奇协作完成《我是妈妈》。该剧于 6 月 1 日登上 WeTrue 短剧热度日榜第一。','2024',['r4_0','r4_10','r4_7'],'实拍剪辑'],
['2023','个人短剧投放消耗全公司第一','我负责小程序短剧剪辑，主剪开篇和付费节点，参与剪辑的 8 部短剧投放消耗各超千万。《对不起我爱你》《特工千金归来》投放消耗分别为 4,823.56 万、4,254.57 万。开始带教新人独立剪辑剧情账号和付费节点，获麦芽年度优秀员工。','2023',['r4_2','r4_1','e3_1'],'早期作品'],
['2022','9 月加入麦芽传媒','从剧情短视频和小程序短剧剪辑起步，参与抖音、快手、小红书的剧情、广告、美妆和 Vlog 制作。先后参与 11 个 IP 账号的剪辑与制作，其中 2 个从零做到百万粉丝，2 个为千万粉丝级账号。','short',[],'短视频作品']];
const previous=[['2020.06 — 2022.06','重庆北美观照影视文化传媒有限公司','剪辑师','担任后期项目负责人及后期导演，从脚本策划、前期拍摄跟到包装、特效与成片交付。制作企业宣传片、微电影和纪录片，负责新人培训，获公司优秀员工。'],['2019.04 — 2020.05','微医汇（重庆）科技有限公司','动画设计师','带队录制医学精品课程，负责多机位拍摄和后期。协调市场部与授课老师，参与学术会议直播，在多地提供技术支持。制作 App 开机 MG 动画，获公司最佳员工奖。']];
const lifeAlbum={
 lawn:'草坪合影',snow:'雪山团建',bbq:'户外烧烤',r7_3:'团队拓展',r7_6:'围桌交流',
 camp:'草地野餐',kart:'卡丁车体验',hotpot:'火锅聚餐',r7_1:'夜晚合影',garden:'庭院合影',f133:'后期团队合影',r7_0:'团队全景'
};
const lifeKeys=Object.keys(lifeAlbum);
const album={
 f122:'团队培训 · 现场授课',class:'主剪培训 · 课堂全景',meet:'小组交流',screen:'集体拉片',front:'培训现场',share:'案例讲解',
 f120:'麦芽 2024 年度获奖',f118:'麦芽 AI 作品比赛第一名',f117:'《曙光》AI 制作经验分享',r7_5:'团队培训 · 会议现场',r6_4:'麦芽 2024 年度荣誉盛典',r6_2:'麦芽 2023 年度优秀员工',r6_5:'团队表彰',r6_6:'活动合影',
 ...lifeAlbum,f112:'短剧作品海报墙',r8_0:'绿幕拍摄',r8_1:'外景拍摄',r8_2:'夜戏现场',r8_3:'外景置景',r8_6:'设备调试',r8_7:'剪辑工作台',r8_8:'拍摄合影',r8_9:'团队日常',r8_4:'片场 · 镜头准备',r8_5:'实拍现场 · 监看'};
const slides=['f120','f122','f118'];
const cases=[
['a4','01　 /　 DIRECTED BY YANG SONGLIN','海外 AI 短剧导演','近期执导 16 部短剧，涵盖奇幻、情感、悬疑和动画。从剧本围读、角色与场景设计，到 AI 镜头筛选和剪辑审核，我负责把握人物情绪和叙事节奏。','a4','查看导演作品','50% 22%'],
['d15','02　 /　 LIVE ACTION × AI','我家小妹是车神','真人实拍结合 AI 生成的赛车场地和车辆镜头，项目投放消耗超过 1,000 万。','d15','查看赛车镜头','50% 9%'],
['d18','03　 /　 ACTION','盲箭','2025 年 7 月成渝团队的古装动作项目。负责后期统筹，协调主剪分工与成片审核。','d18','查看《盲箭》','50% 23%'],
['r4_0','04　 /　 EDITING','我是妈妈','与团队用 DaVinci Resolve 协同剪辑。2024 年 6 月 1 日登上 WeTrue 短剧热度日榜第一，投放消耗 3,907.7 万。','r4_0','海报与剪辑工程','50% 32%'],
['d4','05　 /　 VFX','狂蟒系列特效制作','团队承接 4 部国内外狂蟒题材短剧，协同剪辑和特效团队处理大量 CG 镜头。','d4','查看系列项目','50% 7%'],
['f40','06　 /　 AI PRODUCTION','海外 AI 制作','参与制作的《Too Late to Love You Right》于 2026 年 5 月在海外上线，并登上 NetShort 首页。','f40','海报与上线记录','50% 12%']];
const highlights=[['a4','a18','d18','r4_0','a8','d15'],['a4','a1','a3','a5','a18','a8'],['d18','r4_0','f12','r4_2','d15','p3_4']];
const categories={all:'全部',personal:'个人创作',director:'导演作品',edit:'剪辑项目',ai:'AI 短剧',mix:'实拍 × AI',live:'实拍短剧',short:'IP 短视频',early:'早期影视'};
const groups=[
['director','近期导演作品','杨松霖执导',directorOrder.map(get)],
['ai','AI 短剧 · 参与制作','国内与海外制作团队',db.filter(x=>x.type==='AI 短剧'&&x.work!==director)],
['26','2026 上半年 · 爆款片单','三地后期统筹',db.filter(x=>x.type==='团队短剧')],
['mix','实拍 × AI','赛车与实景结合',[get('d15')]],
['over','海外短剧选集','海外项目',db.filter(x=>x.type==='海外短剧')],
['25','2025 · 实拍短剧','成渝团队后期统筹',db.filter(x=>x.date.startsWith('2025')&&x.type==='实拍短剧').sort((x,y)=>y.date.localeCompare(x.date))],
['24','2024 · 实拍短剧','主剪及参与剪辑',db.filter(x=>x.date==='2024')],
['23','2023 · 小程序短剧','剪辑作品与榜单',db.filter(x=>x.date==='2023'&&x.type==='实拍短剧')],
['rest','实拍作品选集','后期制作',db.filter(x=>x.date==='实拍选集')],
['short','剧情短视频','IP 剧情剪辑',[get('e3_1')]]];
const coverGroups={personal:[],director:['director'],edit:['26','mix','25','24','23','rest'],ai:['director','ai'],live:['25','24','23','rest','over'],mix:['mix'],short:['short'],early:[]};
const modal=$('dialog'),view=$('#view'),head=$('header'),input=$('input'),year=$('select');
let slide=0,spot=0,cat='all',sample=0,activeSet=[],current,frame=0,back=null,shown={},pageName;
function card(p,i,home=false){
 let text=p.work!==director&&p.date.startsWith('20')?p.date.slice(0,4)+' · ':'';
 let blurb=p.work===over?'海外 AI 团队':p.work;
 if(p.work===director)blurb='导演 · 杨松霖';
 if(p.type==='团队短剧')blurb='入选半年爆款片单';
 if(p.type==='实拍短剧'&&p.work!=='年度展映')blurb='实拍短剧';
 if(p.id==='r4_0')blurb='WeTrue 日榜第一';
 if(p.id==='d55')blurb='入选 2026 爆款片单';
 if(p.id==='d15')blurb='AI 赛车镜头';
 if(p.id==='f40')blurb='参与制作 · NetShort 首页';
 const spend={r4_2:'4,823.56',r4_1:'2,086.01',r4_0:'3,907.7',p3_4:'3,111.9',p4_5:'2,474.7',r4_6:'1,958.4',p6_0:'1,549.1'};
 if(spend[p.id]&&!home){text='';blurb='投放消耗 '+spend[p.id]+' 万'}
 const badge=p.work===director?'导演作品':p.type==='AI 短剧'?'参与制作':p.type==='实拍 × AI'?'实拍 × AI':'剪辑项目';
 return `<button data-id="${p.id}" class="card" style="--n:${i%6}"><span class="poster ${!home&&['实拍短剧','团队短剧'].includes(p.type)&&p.id!=='r6_0'?'tall':''}">${img(p.id)}${home||p.work===director?'<span class="badge">'+badge+'</span>':''}${icons('diagonal')}</span><strong>${p.title}</strong><span class="sub">${text+blurb}</span></button>`
}
function pick(i){
 sample=i;all('#sampleTabs button').forEach((b,j)=>{b.classList.toggle('chosen',i===j);b.setAttribute('aria-pressed',j===i)});
 $('#samples').innerHTML=highlights[i].map((k,j)=>card(get(k),j,true)).join('');
 $('#featured .fwd').href='#works/'+['all','director','edit'][i];
 $('#featured .fwd').innerHTML=['全部作品','全部 16 部','全部剪辑项目'][i]+icons('arrow');
}
function photos(step){
 slide=(slide+step+slides.length)%slides.length;
 let k=slides[slide];cutTo('#heroPic',img(k,album[k],'object-position:50% '+[17,26,50][slide]+'%'),step,slide);
 $('.hero .caption').dataset.photo=k;
 $('.hero .caption').innerHTML='<b>0'+(slide+1)+' / 03</b>'+album[k]
}
function spotCase(i,direction=i-spot){
 spot=(i+cases.length)%cases.length;
 const [k,tag,title,note,ref,btn,pos]=cases[spot];
 cutTo('#showPic',img(k,get(k).title,'object-position:'+pos),direction,spot);
 $('#spotlight').innerHTML=`<div class="tag"><i></i>${tag}</div><h1>${title}</h1><p>${note}</p><div class="row spotActions">${spot===0?'<a class="btn primary" href="#works/director">'+btn+icons('arrow')+'</a>':'<button class="btn primary" data-id="'+ref+'">'+btn+icons('diagonal')+'</button>'}<a class="book fwd" download="杨松霖-海外AI短剧导演与剪辑制作负责人-简历与作品集.pdf" href="${url('book')}">${icons('down')}完整作品集 PDF</a></div>`;
 $('.show .caption').innerHTML='<b>0'+(spot+1)+' / 0'+cases.length+'</b> 案例精选';
 if(direction)enter($('#spotlight'),Math.sign(direction)*18,0);
}
function renderHome(){
 $('#personal').innerHTML=filmPanel();
 $('#filmShelf').innerHTML=filmPanel();
 photos(0);pick(0);
 $('#latest').innerHTML=['f9','f10','f12','f13'].map(k=>'<button data-id="'+k+'" aria-label="'+get(k).title+'">'+img(k)+'</button>').join('');
 $('#november').innerHTML=['d54','d39','d57','d44'].map(k=>'<button data-id="'+k+'" aria-label="'+get(k).title+'">'+img(k)+'</button>').join('');
 all('#sampleTabs button').forEach((b,i)=>b.onclick=()=>pick(i));
 $('#methodList').innerHTML=teamData.map(([t,d],i)=>`<details name="methods" ${i===0?'open':''}><summary><span>0${i+1}</span>${t}${icons('plus')}</summary><p>${d}</p></details>`).join('');
 $('.history').innerHTML=experiences.map(([y,t,d,link,list,label])=>`<div class="yr"><time>${y}</time><div><h3>${t}</h3><p>${d}</p><a class="fwd" href="#works/${link}">${label}${icons('arrow')}</a></div><div class="stills">${list.map(id=>`<button data-id="${id}" aria-label="${get(id).title}">${img(id)}</button>`).join('')}</div></div>`).join('');
 $('.previous').innerHTML=previous.map(([t,c,r,d])=>`<details class="old"><summary><span>${t}</span><b>${c}</b><em>${r}</em>${icons('plus')}</summary><p>${d}<br><a class="fwd" href="#works/early">查看早期项目 ${icons('arrow')}</a></p></details>`).join('');
 const tiles=keys=>keys.map(k=>`<button class="tile" data-photo="${k}">${img(k)}<span class="label">${album[k]}</span>${icons('expand')}</button>`).join('');
 $('.mosaic').innerHTML=tiles(['f122','class','f120','f118']);
 $('.classFrames').innerHTML=tiles(['meet','screen','front','share']);
 $('.lifeFrames').innerHTML=tiles(lifeKeys.slice(0,5));
 $('#lifeCount').textContent=lifeKeys.length+' 张';
}
function clean(t){return t.toLowerCase().replace(/[\s·,，!！’'：:《》、。]/g,'')}
function renderFocus(q,y){
 const focus=$('#focus');focus.hidden=true;focus.innerHTML='';
 if(q||y)return;
 const intros={
 director:['导演 · 杨松霖','近期执导 16 部短剧。围读时确认每场戏的冲突与情绪变化，再根据人物表演、视线和动作，决定生成镜头的取舍。'],
 edit:['累计 50+ 部爆款短剧','2023 年，我的短剧投放消耗排名全公司第一。个人参与剪辑和带队制作的爆款短剧，单部最低投放消耗 500 万。其中《对不起我爱你》投放消耗达 4,823.56 万，《我是妈妈》达 3,907.7 万。'],
 mix:['实拍与 AI 镜头衔接','《我家小妹是车神》由真人出演，赛车镜头使用 AI 制作。另带队完成《狼人》的实拍与 AI 融合，成片在红果上线。'],
 short:['参与 11 个 IP 账号的剪辑与制作','其中 2 个账号从零做到 100 万粉丝，我全程参与内容制作与发布。参与制作的账号中有 2 个达到千万粉丝级。2023 年参与剪辑 5 条剧情爆款，《来自未来》获剧情作品质量第一。'],
 ai:['AI 导演与制作','近期执导海外 AI 短剧。2025 年组织 40 人参与 6 部纯 AI 短剧，2026 年中团队已有 70 人参与过 AI 生成。']
 };
 const item=intros[cat];if(!item)return;
 focus.hidden=false;
 focus.innerHTML='<div class="focusText"><h3>'+item[0]+'</h3><p>'+item[1]+'</p></div>';
 if(cat==='edit'){
 focus.innerHTML+='<details class="miniCredits"><summary>小程序短剧片单　<b>29 部</b>'+icons('plus')+'</summary><ol>'+miniList.map(t=>{const p=db.find(v=>clean(v.title)===clean(t));return '<li>'+(p?'<button data-id="'+p.id+'">'+t+icons('diagonal')+'</button>':t)+'</li>'}).join('')+'</ol></details>';
 }
 if(cat==='short'){
   focus.innerHTML=`<div class="ipShowcase">
   <div class="focusText"><div class="ipPlatforms">抖音　/　快手　/　小红书</div><h3>${item[0]}</h3><p>${item[1]}</p>
   <dl class="ipNames"><dt>内容制作与发布</dt><dd>夏东东、十三、xiaoxiao</dd>
   <dt>参与剪辑</dt><dd>陈七七、丁公子、慕容壮壮、陆瑶、瑞雪、立夏、林动动、洋珂</dd></dl></div>
   <div class="ipImages">
   <figure><button class="tile" data-id="e3_1" aria-label="查看《来自未来》">${img('e3_1','剧情短片《来自未来》')}${icons('expand')}</button><figcaption>《来自未来》</figcaption></figure>
   <figure><button class="tile ipProof" data-id="e3_1" aria-label="查看 IP 剪辑成绩">${img('e3_0','5 条剧情短视频作品')}${icons('expand')}</button><figcaption>剧情短视频 · 5 条爆款</figcaption></figure>
   </div></div>`;
 }
}
function library(){
 const q=clean(input.value),y=year.value;
 const shelf=$('#shelf'),isEdit=cat==='edit';
 shelf.hidden=!!q||!!y||(cat!=='all'&&!isEdit);
 if(!shelf.hidden&&shelf.dataset.selection!==cat){
   shelf.dataset.selection=cat;
   $('#shelf .groupName').innerHTML=isEdit?'剪辑代表作':'精选代表作<span>导演作品 · 剪辑项目</span>';
   $('#shelf .cards').innerHTML=highlights[isEdit?2:0].map((k,i)=>card(get(k),i,true)).join('');
 }
 renderFocus(q,y);
 const original=!y&&(['personal','all'].includes(cat)||cat==='ai'&&q)&&(!q||clean('长城魂 杨松霖 个人创作 AI 短剧 编剧 剪辑 第一集 第二集 第三集 正片 海报 changchenghun').includes(q));
 $('#filmShelf').hidden=!original;
 const fits=date=>!y||(y==='other'?!date.startsWith('20'):date.startsWith(y));
 $('#sort').innerHTML=Object.entries(categories).map(([k,t])=>`<button class="${k===cat?'chosen':''}" aria-pressed="${cat===k}" data-cat="${k}">${t}</button>`).join('');
 let text='',moreText='';activeSet=[];
 for(const [key,title,label,set] of groups){
 if(cat!=='all'&&!coverGroups[cat].includes(key))continue;
 let posts=set.filter(p=>fits(p.date)&&clean([p.title,p.aliases,p.type,p.work,p.date].join(' ')).includes(q));
 if(key==='26'&&((!y&&!q)||y==='2026'&&clean([get('d55').title,get('d55').aliases,'团队短剧',crew,'2026'].join(' ')).includes(q)))posts.push(get('d55'));
 if(key==='25'&&['all','edit'].includes(cat)&&!y&&!q)posts=posts.filter(p=>p.id!=='d55');
 if(key==='24'&&cat==='edit')posts.sort((a,b)=>(cutting.includes(a.id)?cutting.indexOf(a.id):99)-(cutting.includes(b.id)?cutting.indexOf(b.id):99));
 if(!posts.length)continue;
 activeSet.push(...posts);
 if(cat==='short'&&!q&&!y)continue;
 let count=shown[key]||(['26','director'].includes(key)?16:12),visible=posts.slice(0,count);
 text+=`<section class="collection" id="group-${key}"><h3 class="groupName">${title}<span>${posts.length} 项</span>${key==='26'?'<button class="fwd" data-photo="f112">团队海报墙 '+icons('expand')+'</button>':''}</h3><div class="cards">${visible.map((p,i)=>card(p,i)).join('')}</div>${count<posts.length?`<button class="btn more" data-more="${key}">展开剩余 ${posts.length-count} 项 ${icons('plus')}</button>`:''}</section>`;
 }
 if(['all','live','mix','edit'].includes(cat)&&!['2026'].includes(y)){
 let rows=more.map(([d,l,t])=>[d,l,t.split('、').filter(n=>clean(n).includes(q)&&(cat!=='mix'||n.includes('狼人')))]).filter(([d,l,n])=>fits(d)&&n.length);
 if(rows.length)moreText+='<h3 class="groupName">补充片单<span>部分工作名与海报名不同</span></h3>'+rows.map(([d,l,n])=>`<details ${q||cat==='mix'?'open':''}><summary><span>${d}</span>${l}${icons('plus')}</summary><p>${n.join('　/　')}</p></details>`).join('');
 }
 if(!y&&(cat==='early'||cat==='all')){
 const matches=early.filter(r=>clean(r.join('')).includes(q));
 if(matches.length)moreText+=`<details ${q||cat==='early'?'open':''}><summary><span>2019–22</span>早期影视与动画　${matches.length} 项${icons('plus')}</summary>${matches.map(([d,n,t])=>`<div class="earlyrow"><time>${d}</time><b>${n}</b><span>${t}${n.includes('微医汇')?' <a href="https://video.weibo.com/show?fid=1034:4502436392402975" target="_blank" rel="noopener noreferrer">查看视频 ↗</a>':''}</span></div>`).join('')}</details>`;
 }
 if(cat==='short'&&(q||y)&&(!y||y==='2023')&&(!q||clean(get('e3_1').aliases).includes(q)))moreText+='<h3>账号内容与剪辑</h3><p>参与夏东东、十三、xiaoxiao 的内容制作与发布，也为陈七七、丁公子、慕容壮壮、陆瑶、瑞雪、立夏、林动动和洋珂剪辑视频。</p>';
 $('#library').innerHTML=text||(!original&&!moreText&&$('#focus').hidden?'<p class="empty">没有符合条件的作品 <button data-cat="all">重置筛选</button></p>':'');
 filteredSet=activeSet;
 $('.otherList').innerHTML=moreText;
}
function changeFilter(k,reset=true){
 cat=k;shown={};if(reset){input.value='';year.value=''}
 library();
}
function nav(){
 head.style.setProperty('--progress',Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))));
 const active=pageName==='works'?'works':(['career','team','behind','strengths'].find(id=>$('#'+id).getBoundingClientRect().top<=innerHeight*.32||id==='career'&&scrollY+innerHeight>document.body.scrollHeight-6)||'home');
 head.classList.toggle('dark',scrollY>25);
 let el;all('nav a').forEach(a=>{const yes=a.hash==='#'+active;a.classList.toggle('active',yes);if(yes)el=a});
 if(el){const w=el.offsetWidth*.6;$('nav i').style.cssText='left:0;width:'+w+'px;transform:translateX('+(el.offsetLeft+(el.offsetWidth-w)/2)+'px)'}
}
function menu(on){head.classList.toggle('open',on);$('.menu').setAttribute('aria-expanded',on);nav()}
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const calm={get matches(){return motionPreference.matches&&!document.documentElement.classList.contains('motionOn')}};
function jump(el,smooth=false){el.scrollIntoView({behavior:smooth&&!calm.matches?'smooth':'instant',block:'start'})}
const scene=k=>({mix:1,live:2,edit:3,ai:5,'2025':2,'2024':3}[k]||0);
function route(){
 if(modal.open)modal.close();
 let [id,kind]=(location.hash.slice(1)||landing).split('/');
 if(kind==='hits')kind='edit'; // Old links to the team selection still open the combined filter.
 if(!['home','works','team','culture','behind','career','strengths','personal'].includes(id))id=landing;
 let last=pageName;pageName=id==='works'?'works':'home';
 $('#home').hidden=pageName!=='home';$('#works').hidden=pageName!=='works';
 document.title='杨松霖 · '+(pageName==='works'?'导演与剪辑作品集':'海外 AI 短剧导演与剪辑制作管理');
 if(pageName==='works'){
 spotCase(scene(kind));
 const byYear=/^202[3-6]$/.test(kind);
 year.value=byYear?kind:'';input.value='';changeFilter(categories[kind]?kind:'all',false);
 jump(byYear||['short','early','director','edit','personal'].includes(kind)?$('#archive'):$('#works'));
 }else jump($('#'+id),last===pageName);
 menu(false);nav();
}
function show(mode,html){
 const swap=modal.open;
 modal.dataset.mode=mode;view.innerHTML=html;if(!modal.open)modal.showModal();view.scrollTop=0;
 if(swap)enter(view.firstElementChild,0,9);
}
function openCase(id,items){
 activeSet=items;current=id;frame=0;back=null;detail()
}
function detail(){
 const p=get(current);let text=p.extra,role=p.work;
 if(p.work===director){role='导演 · 杨松霖';text+='从剧本围读到成片审核，我负责梳理每场戏的叙事重点，参与角色、场景资产搭建和视频生成。选镜时根据人物情绪和动作衔接确定取舍，与剪辑师一起调整节奏。'}
 if(p.work===over){role='海外 AI 短剧 · 团队作品';text+='我负责海外 AI 导演团队，协调剧本围读、资产搭建、视频生成与后期剪辑，跟进特效成本和交付质量。'}
 if(!text&&p.work===crew){
 const m=Number(p.date.slice(5,7)),vol=[0,0,0,0,4,5,6,7,7,8,8,12,9][m];
 text='这是麦芽传媒成渝后期团队在 '+m+' 月'+(m===12?'承接':'完成')+'的 '+vol+' 部短剧之一。我负责对接导演、安排主剪与后期人员，跟进剪辑进度和成片检查。';
 }
 if(!text&&p.work===edit)text='参与实拍短剧剪辑。这一阶段主要负责与导演确认节奏、剪辑重点集数，关注开篇叙事与付费节点。';
 if(!text)text='海外短剧制作项目，参与团队协作与后期交付。';
 const links=['d4','d33','d25','m28_2'];
 const related=links.includes(p.id)?links.filter(k=>k!==p.id):[];
 const label=p.id==='d15'?'海报与 AI 赛车场景':p.id==='r4_0'?'海报、热度榜与剪辑工程':p.id==='f40'?'海报与 NetShort 上线记录':'更多图片';
 show('case',`<article class="viewer"><div class="art"><button data-zoom aria-label="放大图片">${img(p.photos[frame],p.title)}</button></div><div class="story"><div class="tag">${p.work===director?'近期导演作品':p.date}　 /　 ${p.type}</div><h2>${p.title}</h2><h4>${role}</h4><p>${text}</p>
 ${p.photos.length>1?`<h4>${label}</h4><div class="thumbs">${p.photos.map((k,j)=>`<button class="${j===frame?'active':''}" data-frame="${j}" aria-label="第 ${j+1} 张">${img(k)}</button>`).join('')}</div>`:''}
 ${related.length?`<h4>同系列项目</h4><div class="thumbs">${related.map(k=>`<button data-related="${k}" aria-label="${get(k).title}">${img(k)}</button>`).join('')}</div>`:''}
 ${activeSet.length>1?controls('部',activeSet.findIndex(x=>x.id===p.id)+1+' / '+activeSet.length):''}</div></article>`);
}
function controls(unit,center){return `<div class="counter"><button data-step="-1">${icons('prev')}上一${unit}</button><span>${center}</span><button data-step="1">下一${unit}${icons('next')}</button></div>`}
let gallery=[],photoIndex=0;
function openPhoto(k,zoom=false,selection=null){
 back=zoom?current:null;gallery=zoom?get(current).photos:(selection||Object.keys(album));photoIndex=gallery.indexOf(k);picture();
}
function picture(){
 let k=gallery[photoIndex];
 show('gallery',`<figure class="photo">${img(k,filmCaptions[k]||album[k]||'项目展示')}<figcaption>${gallery.length>1?controls('张',back?'返回项目 ↑':(filmCaptions[k]||album[k])+(gallery===lifeKeys?'<small class="lifeNumber">'+(photoIndex+1)+' / '+gallery.length+'</small>':'')):'<button class="btn more" data-close style="margin:15px auto">返回项目</button>'}</figcaption></figure>`);
 if(back&&gallery.length>1)view.querySelector('.counter span').innerHTML='<button data-close>返回项目 ↑</button>';
}
function close(){if(back){back=null;detail()}else modal.close()}
function step(n){
 if(modal.dataset.mode==='gallery'){photoIndex=(photoIndex+n+gallery.length)%gallery.length;picture()}
 if(modal.dataset.mode==='case'&&activeSet.length){let i=activeSet.findIndex(x=>x.id===current);openCase(activeSet[(i+n+activeSet.length)%activeSet.length].id,activeSet)}
}
function contact(){
 back=null;
 show('contact',`<section class="info"><div class="row">${img('r1_0','杨松霖')}<div><h2>杨松霖</h2><p>重庆 · 全职 · 在职，考虑机会</p></div></div>
 <div class="jobDetail"><small>求职方向</small><p>海外 AI 短剧导演<br>AI 短剧与剪辑制作负责人<br>影视后期主管</p><strong>期望月薪　25–30K</strong></div>
 ${[['电话','13996859436','tel:'],['微信','17725114812',''],['邮箱','1850165456@qq.com','mailto:']].map(([t,n,h])=>`<div class="line"><span>${t}</span>${h?'<a href="'+h+n+'">'+n+'</a>':'<b>'+n+'</b>'}<button data-copy="${n}">复制</button></div>`).join('')}
 <a class="btn primary download" download="杨松霖-短剧制作简历.pdf" href="${url('cv')}">${icons('down')}下载一页简历</a><a class="book full-link" download="杨松霖-海外AI短剧导演与剪辑制作负责人-简历与作品集.pdf" href="${url('book')}">下载完整作品集 PDF ${icons('down')}</a></section>`)
}
async function copy(btn){let n=btn.dataset.copy;try{await navigator.clipboard.writeText(n);btn.textContent='已复制'}catch{const box=document.createElement('textarea');box.value=n;view.append(box);box.select();btn.textContent=document.execCommand('copy')?'已复制':'请手动复制';box.remove()}setTimeout(()=>btn.textContent='复制',1800)}
document.addEventListener('click',e=>{
 if(e.target.closest('.menu'))return menu(!head.classList.contains('open'));
 if(head.classList.contains('open'))menu(false);
 if(e.target===modal)return close();
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();
   const from=pageName;
   if(a.hash!==location.hash)history.pushState(null,'',a.hash);
   route();
   if(a.hash==='#home'||a.hash==='#works')replayIntro();
   else if(from!==pageName)enter($('#archive .heading'),0,20);
   else if(a.hash.length>1)enter($(a.hash.split('/')[0]+' h2'),-28,0,180);
   return;
 }
 const b=e.target.closest('button');if(!b)return;
 let d=b.dataset;
 if('film'in d)playFilm(d.film);
 if('artwork'in d)openPhoto(d.artwork,false,['wall1','wall2','wall3']);
 if('slide'in d)photos(+d.slide);
 if('spot'in d)spotCase(spot+Number(d.spot));
 if('contact'in d)contact();
 if('copy'in d)copy(b);
 if('top'in d)jump($('#'+pageName),true);
 if('close'in d)close();
 if('cat'in d){changeFilter(d.cat);spotCase(scene(d.cat));history.replaceState(null,'','#works/'+d.cat)}
 if('more'in d){let y=scrollY;shown[d.more]=1000;library();scrollTo(0,y)}
 if('photo'in d)openPhoto(d.photo,false,b.closest('#team')?lifeKeys:null);
 if('id'in d){
 const items=b.closest('#library')?activeSet:[...b.parentElement.querySelectorAll('[data-id]')].map(x=>get(x.dataset.id));
 openCase(d.id,items);if(b.classList.contains('ipProof')){frame=1;detail()}}
 if('related'in d)openCase(d.related,['d4','d33','d25','m28_2'].map(get));
 if('step'in d)step(+d.step);
 if('frame'in d){frame=Number(d.frame);let k=get(current).photos[frame];$('.art img').src=url(k);all('[data-frame]').forEach((x,i)=>x.classList.toggle('active',i===frame))}
 if('zoom'in d)openPhoto(get(current).photos[frame],true)
});
modal.oncancel=e=>{e.preventDefault();close()};
modal.onclose=()=>{if(!modal.open)stopFilm();back=null;if(pageName==='works')activeSet=filteredSet};
document.addEventListener('keydown',e=>{
 if(modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1);
 if(e.key==='Escape')menu(false);
});
let filteredSet=[];
year.onchange=()=>{shown={};library()};
input.oninput=()=>{shown={};library()};
all('.download').forEach(a=>a.href=url('cv'));
all('.book').forEach(a=>a.href=url('book'));
all('img[data-src]').forEach(i=>i.src=url(i.dataset.src));
addEventListener('hashchange',route);addEventListener('resize',nav);addEventListener('scroll',nav,{passive:true});
history.scrollRestoration='manual';
// Keep the content visible even if animation or observation is unavailable.
function enter(el,x=0,y=15,delay=0){
 if(!el||calm.matches||!el.animate)return;
 el.animate([{opacity:.32,translate:x+'px '+y+'px'},{opacity:1,translate:'0 0'}],
   {delay,duration:380,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});
}
function cutTo(id,html,dir,index){
 const wall=$(id),section=wall.parentElement,old=wall.lastElementChild;
 section.querySelectorAll('.frames button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
 if(!old||!dir||calm.matches||!wall.animate){wall.innerHTML=html;return}
 wall.replaceChildren(old);
 wall.insertAdjacentHTML('beforeend',html);
 const next=wall.lastElementChild;
 old.setAttribute('aria-hidden','true');
 old.getAnimations().forEach(a=>a.cancel());
 old.style.animation=next.style.animation='none';
 const transition=next.animate([
   {clipPath:dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)',transform:'scale(1.09)'},
   {clipPath:'inset(0 0 0 0)',transform:'scale(1.04)',offset:.63},
   {clipPath:'inset(0 0 0 0)',transform:'scale(1)'}],
   {duration:680,easing:'cubic-bezier(.25,.64,.32,1)'});
 transition.onfinish=()=>old.remove();
 enter(section.querySelector('.caption'),Math.sign(dir)*10,0);
}
function setupSlides(selector,list,move,go){
 const section=$(selector),bar=document.createElement('div');
 const cover=document.createElement('button');
 cover.className='coverHit';
 cover.setAttribute('aria-label',selector==='.hero'?'点击照片切换到下一张':'点击海报切换到下个案例');
 cover.onclick=()=>move(1);
 section.querySelector('.wall').after(cover);
 const replay=document.createElement('button');
 replay.className='replay';
 replay.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.6 7M4 4v6h6"/></svg><span></span>';
 replay.onclick=()=>{
   if(calm.matches){document.documentElement.classList.add('motionOn');updateReplay()}
   replayIntro();
 };
 section.querySelector('.controls').prepend(replay);
 bar.className='frames';
 section.querySelector('.controls').append(bar);
 list.forEach((item,i)=>{
   const button=document.createElement('button');
   button.setAttribute('aria-label','切换到'+(typeof item==='string'?album[item]:get(item[0]).title));
   button.onclick=()=>go(i);
   bar.append(button);
 });
 section.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 });
 swipe(section,move);
}
function swipe(el,move){
 let start;
 el.addEventListener('touchstart',e=>{
   start=e.touches.length===1&&!e.target.closest('.actions,select,input,.thumbs,.counter')?e.touches[0]:null;
 },{passive:true});
 el.addEventListener('touchcancel',()=>start=null,{passive:true});
 el.addEventListener('touchend',e=>{
   if(!start)return;
   const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
   start=null;
   if(Math.abs(dx)>48&&Math.abs(dx)>1.7*Math.abs(dy)){
     if(e.cancelable)e.preventDefault();
     move(dx<0?1:-1);
   }
 },{passive:false});
}
function updateReplay(){
 all('.replay span').forEach(s=>s.textContent=calm.matches?'开启动效':'重播动效');
}
function replayIntro(){
 if(calm.matches)return;
 const front=pageName==='home'?$('.hero'):$('.show');
 // Restart every time, including when the active Home link is clicked again.
 const owner=front.querySelector('.intro,#spotlight');
 const actors=[...owner.children,owner.querySelector('.script path')].filter(Boolean);
 for(const el of actors)el.style.animationName='none';
 void owner.offsetWidth;
 for(const el of actors)el.style.removeProperty('animation-name');
 const cover=front.querySelector('.wall img');
 if(cover&&cover.animate){
   cover.animate([{opacity:.3,transform:'scale(1.1)'},{opacity:1,transform:'scale(1)'}],{duration:930,easing:'ease-out'});
 }
 if(pageName==='home')all('.stats a').forEach((el,i)=>enter(el,0,23,120+85*i));
}
// Click feedback survives pointer release, even for controls replaced by a filter.
document.addEventListener('click',e=>{
 if(calm.matches)return;
 const button=e.target.closest('a,button,summary');
 if(button&&button.animate&&!button.classList.contains('coverHit')){
   button.animate([{scale:'1'},{scale:'.93',offset:.24},{scale:'1.025',offset:.68},{scale:'1'}],
     {duration:360,easing:'ease-out'});
 }
 if(!e.detail||e.target.closest('input,select'))return;
 const mark=document.createElement('i');
 mark.className='clickMark';
 mark.setAttribute('aria-hidden','true');
 mark.style.left=e.clientX+'px';
 mark.style.top=e.clientY+'px';
 (modal.open?modal:document.body).append(mark);
 mark.onanimationend=()=>mark.remove();
 setTimeout(()=>mark.remove(),750);
},true);
motionPreference.addEventListener?.('change',()=>{
 document.documentElement.classList.remove('motionOn');
 updateReplay();
});
setupSlides('.hero',slides,photos,i=>photos(i-slide));
setupSlides('.show',cases,n=>spotCase(spot+n),i=>spotCase(i));
updateReplay();
swipe(view,n=>{if(!['contact','screening'].includes(modal.dataset.mode))step(n)});
renderHome();route();
if('IntersectionObserver' in window){
 const seen=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
     if(!isIntersecting)continue;
     seen.unobserve(target);
     if(target.matches('.stats,.growth')){
       [...target.children].forEach((el,i)=>enter(el,0,18,65*i));
     }else enter(target);
   }
 },{rootMargin:'0px 0px -4% 0px'});
 all('.stats,.growth,.heading,.yr,.expertise>a,.mosaic .tile,.classFrames,.lifeFrames').forEach(el=>seen.observe(el));
}
// Scope the highlight to the hovered cover, leaving scrolling and tap targets intact.
const precise=matchMedia('(hover:hover) and (pointer:fine)');
let lit;
function resetCover(){
 if(lit){lit.classList.remove('lit');lit=null}
}
document.addEventListener('pointermove',e=>{
 const cover=precise.matches&&!calm.matches&&e.target.closest('.poster,.tile');
 if(lit!==cover)resetCover();
 if(!cover)return;
 lit=cover;
 const box=cover.getBoundingClientRect();
 const x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
 cover.style.setProperty('--shine',x*100+'% '+y*100+'%');
 cover.style.setProperty('--tilt','rotateY('+(x-.5)*7+'deg) rotateX('+(.5-y)*6+'deg)');
 cover.classList.add('lit');
},{passive:true});
document.addEventListener('pointerleave',resetCover);
addEventListener('scroll',resetCover,{passive:true});


