(()=>{
const items=[...document.querySelectorAll(".v")],d=document.createElement("dialog");let cur=0;
d.className="vbox";d.setAttribute("aria-label","Video player");
d.innerHTML='<button class="close" aria-label="Close">×</button><button class="prev" aria-label="Previous video">‹</button><div class="stage"></div><button class="next" aria-label="Next video">›</button>';
document.body.append(d);const stage=d.querySelector(".stage");
// GitHub Pages віддає відео частинами, тому граємо напряму: вантажиться лише потрібний шматок
const get=url=>Promise.resolve(url);
let token=0;
function show(i){cur=(i+items.length)%items.length;const a=items[cur],t=++token,file=a.dataset.file+".mp4";
 const fail=why=>{if(t===token&&d.open)stage.innerHTML="<p>Не вдалося відтворити "+file+(why?" ("+why+")":"")+"</p>"};
 stage.innerHTML="<p>Loading…</p>";
 get(file).then(src=>{if(t!==token||!d.open)return;const v=document.createElement("video");
  v.controls=v.autoplay=v.playsInline=true;v.onerror=()=>{if(v.isConnected)fail("формат")};
  stage.replaceChildren(v);v.src=src;const p=v.play();if(p)p.catch(()=>{})},e=>fail(e.message))}
// обкладинка: свій .jpg, а якщо його немає, то перший кадр із самого відео (вантажаться лише метадані)
function cover(a){const c=new Image();c.alt="";c.onload=()=>a.prepend(c);
 c.onerror=()=>{const t=document.createElement("video");t.muted=true;t.playsInline=true;t.preload="metadata";t.tabIndex=-1;t.onerror=()=>t.remove();t.src=a.dataset.file+".mp4#t=0.5";a.prepend(t)};
 c.src=a.dataset.file+".jpg"}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);cover(e.target)}}),{rootMargin:"300px"});
items.forEach((a,i)=>{a.addEventListener("click",e=>{e.preventDefault();d.showModal();show(i)});io.observe(a)});
d.querySelector(".prev").onclick=()=>show(cur-1);d.querySelector(".next").onclick=()=>show(cur+1);d.querySelector(".close").onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
d.onkeydown=e=>{if(e.target.tagName==="VIDEO")return;if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)};
d.onclose=()=>{token++;stage.replaceChildren()};
})();
