// Videos are set by the <video src="..."> lines marked "MP4 LINE" in the HTML above.
function open(t,src,ar){const b=document.getElementById("bx");document.getElementById("md").classList.add("o");b.style.setProperty("--ar",ar);
b.innerHTML=src?`<video src="${src}" controls autoplay playsinline></video>`:`<div><div style="font:32px 'Instrument Serif',serif;color:#f2efe9;margin-bottom:8px">${t}</div>No video found. Check this project’s MP4 LINE in the HTML.</div>`}
const ok=v=>v&&v.readyState>0?v.getAttribute("src").split("#")[0]:"";
document.querySelectorAll(".card").forEach(c=>{const v=c.querySelector("video");
c.onmouseenter=()=>{v&&v.play().catch(()=>{})};
c.onmouseleave=()=>{if(v){v.pause();v.currentTime=.5}};
c.onclick=()=>open(c.querySelector("h3").textContent,ok(v),c.dataset.ar)});
function close(){document.getElementById("md").classList.remove("o");document.getElementById("bx").innerHTML=""}
document.querySelector("#md button").onclick=close;
document.getElementById("md").onclick=e=>{if(e.target.id=="md")close()};
addEventListener("keydown",e=>{if(e.key=="Escape")close()});
const S=[["Cutting & pacing",96],["Motion graphics",88],["Colour grading",82],["Sound design & mixing",85],["Captions (Amharic & English)",94]];
document.getElementById("sk").innerHTML=S.map(s=>`<div><div>${s[0]}<span>${s[1]}%</span></div><div class="tk"><i style="--w:${s[1]}%"></i></div></div>`).join("");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv,#sk").forEach(e=>io.observe(e));
const hd=document.getElementById("hd");addEventListener("scroll",()=>hd.classList.toggle("s",scrollY>30),{passive:true});
const h=document.getElementById("hero");h.addEventListener("pointermove",e=>{const r=h.getBoundingClientRect();h.style.setProperty("--mx",e.clientX-r.left+"px");h.style.setProperty("--my",e.clientY-r.top+"px")});
