const up=document.createElement("button");up.className="up";up.textContent="↑";up.setAttribute("aria-label","Back to top");document.body.append(up);
up.onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
addEventListener("scroll",()=>up.classList.toggle("show",scrollY>300),{passive:true});

// плавна поява під час прокручування
(()=>{const calm=matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window);
const io=calm?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
window.reveal=el=>{if(calm)return;el.classList.add("fade");io.observe(el)};
document.querySelectorAll(".v,.photo,.bio,.about>a").forEach(window.reveal);})();

// статистика Clarity вмикається лише після згоди відвідувача
(()=>{const ID="zp3993prwm",K="cookies-choice";let v=null;try{v=localStorage.getItem(K)}catch(e){}
const load=()=>{if(window.clarity)return;(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",ID);window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"})};
if(v==="yes"){load();return}if(v==="no")return;
const b=document.createElement("div");b.className="cookie";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookies");
b.innerHTML='<p>This site uses cookies for anonymous visit statistics.</p><div><button data-a="yes">Accept</button><button data-a="no">Decline</button></div>';
b.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;try{localStorage.setItem(K,a)}catch(x){}b.classList.remove("show");setTimeout(()=>b.remove(),400);if(a==="yes")load()};
document.body.append(b);setTimeout(()=>b.classList.add("show"),600);})();
