// Розкладка Key Visuals і Packaging: вертикальні та квадратні картинки йдуть у дві колонки,
// горизонтальні (ширші за 1.25:1) розтягуються на всю ширину. Порядок = номер файлу.
// Список файлів (ім'я, ширина, висота, чи білий фон):
const MANIFEST={"key-visuals": [["01.webp", 641, 900, 0], ["02.webp", 1413, 2000, 0], ["03.webp", 788, 1120, 0], ["04.webp", 922, 1298, 0], ["05.webp", 1001, 498, 0], ["06.webp", 707, 1000, 0], ["07.webp", 707, 1000, 0], ["08.webp", 707, 1000, 0], ["09.webp", 1181, 1672, 0], ["10.webp", 1296, 650, 0], ["11.webp", 707, 1000, 0], ["12.webp", 1413, 2000, 0], ["13.webp", 960, 480, 0], ["14.webp", 1410, 2000, 0], ["15.webp", 710, 999, 0], ["16.webp", 960, 480, 0], ["17.webp", 306, 480, 0], ["18.webp", 1225, 1740, 0], ["19.webp", 1916, 960, 0], ["20.webp", 1270, 714, 0]], "logos": [["01.jpg", 960, 560, 0], ["02.jpg", 960, 480, 0], ["03.jpg", 960, 480, 0], ["04.jpg", 960, 480, 0], ["05.jpg", 960, 480, 0], ["06.jpg", 1600, 900, 1], ["07.jpg", 1680, 945, 1], ["08.jpg", 960, 480, 1], ["09.jpg", 960, 480, 0], ["10.webp", 1536, 864, 0]], "packs": [["01.webp", 1800, 717, 0], ["02.webp", 1800, 716, 0], ["03.webp", 1800, 857, 0], ["04.webp", 1500, 1500, 0], ["05.webp", 1500, 1500, 0], ["06.webp", 1500, 1500, 0], ["07.webp", 1500, 1500, 0], ["08.webp", 1800, 914, 0], ["09.webp", 1500, 1500, 0], ["09_2.webp", 1300, 1300, 0], ["10.webp", 1800, 1013, 0], ["11.webp", 1500, 1500, 0], ["13.webp", 1500, 1500, 0], ["14.webp", 1500, 1500, 0], ["15.webp", 1500, 1500, 0], ["18.webp", 1800, 986, 0], ["19.webp", 1800, 792, 0], ["20.webp", 852, 1000, 0], ["22.webp", 1354, 1162, 0], ["23.webp", 1500, 1500, 0], ["24.webp", 1500, 1500, 0]], "design": [["01.webp", 960, 480, 1], ["02.gif", 800, 667, 0], ["03.gif", 800, 668, 0], ["04.webp", 1442, 812, 0], ["05.webp", 1440, 810, 1], ["06.webp", 2000, 1125, 0], ["07.webp", 908, 937, 1], ["08.webp", 1252, 1402, 0], ["09.webp", 720, 582, 1], ["09_2.webp", 2048, 2048, 0], ["10.webp", 1912, 1073, 0], ["11.webp", 1914, 1075, 0], ["13.webp", 1031, 316, 0]], "ux-ui": [["01.jpg", 1680, 914, 1], ["02.jpg", 1680, 984, 1], ["03.jpg", 1280, 819, 1]]};
(()=>{
const g=document.querySelector(".flow"),box=document.getElementById("box"),big=box.querySelector("img"),key=g.dataset.key,files=MANIFEST[key]||[],srcs=files.map(f=>"images/"+key+"/"+f[0]);let cur=0;
const WIDE=1.25;
function tile(i){const [f,w,h,white]=files[i],b=document.createElement("button");b.className="tile"+(white?" white":"");b.style.aspectRatio=w+"/"+h;b.setAttribute("aria-label","Open image "+(i+1));
 const m=new Image();m.alt=key+" "+(i+1);m.width=w;m.height=h;m.decoding="async";if(i>1)m.loading="lazy";let tries=0;m.onerror=()=>{if(tries++<4)setTimeout(()=>{m.src=srcs[i]+"?r="+tries},1200*tries)};m.src=srcs[i];b.append(m);b.onclick=()=>{show(i);box.showModal()};if(window.reveal)window.reveal(b);return b}
function build(){
 g.replaceChildren();let seg=null;
 const mk=()=>{const s=document.createElement("div");s.className="seg";const c=[document.createElement("div"),document.createElement("div")];c.forEach(x=>{x.className="col";s.append(x)});s.cols=c;s.hs=[0,0];g.append(s);return s};
 files.forEach((f,i)=>{const ar=f[1]/f[2];
  if(ar>=WIDE){seg=null;const t=tile(i);t.classList.add("wide");g.append(t);return}
  seg=seg||mk();const k=seg.hs[0]<=seg.hs[1]?0:1;seg.cols[k].append(tile(i));seg.hs[k]+=1/ar});
}
const show=i=>{cur=(i+srcs.length)%srcs.length;big.src=srcs[cur]};
box.querySelector(".prev").onclick=()=>show(cur-1);box.querySelector(".next").onclick=()=>show(cur+1);box.querySelector(".close").onclick=()=>box.close();
box.onclick=e=>{if(e.target===box||e.target===big)box.close()};
box.onkeydown=e=>{if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)};
let x=null;box.ontouchstart=e=>x=e.touches[0].clientX;box.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(cur+(d<0?1:-1))};
build();
})();
