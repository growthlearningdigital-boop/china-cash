'use client';
import { useEffect } from 'react';

export default function Effects() {
  useEffect(() => {

const nm=document.getElementById("name");new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){nm.classList.add("go");o.disconnect()}}).observe(nm);
const $=i=>document.getElementById(i),end=Date.parse('2027-01-03T23:59:59Z');
function tick(){const t=Math.floor((end-Date.now())/1000);
if(t<=0){$('price').textContent='35 000 FCFA';$('old').hidden=true;$('top').hidden=true;document.body.classList.add('over');$('until').textContent='La promotion est terminée.';$('count').style.display='none';$('bar').innerHTML='<strong>China Cash</strong><em>Je rejoins</em>';return}
$('mini2')&&($('mini2').textContent='Fin dans '+Math.floor(t/86400)+' j '+Math.floor(t/3600%24)+' h '+Math.floor(t/60%60)+' min');
$('mini').textContent=Math.floor(t/86400)+' j '+Math.floor(t/3600%24)+' h '+Math.floor(t/60%60)+' min '+t%60+' s';
[['j',t/86400],['h',t/3600%24],['m',t/60%60],['s',t%60]].forEach(([k,v])=>$(k).textContent=Math.floor(v))}
setInterval(tick,1000);tick();


document.querySelectorAll('a.btn:not([data-keep]),a.bar').forEach(a=>{a.href='https://wa.me/22897665861?text=Bonjour%20Lasckyno%2C%20je%20veux%20rejoindre%20CHINA%20CASH.%20Comment%20je%20m%E2%80%99inscris%20%3F';a.target='_blank';a.rel='noopener'});
document.documentElement.classList.add('js');
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('section>h2:not(#name),.vs>div,.grid .card,article,blockquote,.photo,.ticket').forEach(el=>{el.classList.add('rv');io.observe(el)});
document.querySelectorAll('.show').forEach(box=>{const tr=box.querySelector('.track');let seen=false,hold=0;
const move=d=>{const w=tr.firstElementChild.offsetWidth+12,end=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-5;tr.scrollTo({left:d>0&&end?0:tr.scrollLeft+d*w,behavior:'smooth'})};
box.querySelector('.prev').onclick=()=>{hold=Date.now();move(-1)};box.querySelector('.next').onclick=()=>{hold=Date.now();move(1)};
['pointerdown','touchstart','wheel'].forEach(n=>tr.addEventListener(n,()=>hold=Date.now(),{passive:true}));
tr.addEventListener('play',e=>document.querySelectorAll('video').forEach(v=>v!==e.target&&v.pause()),true);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(!seen)tr.querySelectorAll('video').forEach(v=>v.pause())},{threshold:.3}).observe(box);
setInterval(()=>{if(seen&&Date.now()-hold>6000&&![...tr.querySelectorAll('video')].some(v=>!v.paused))move(1)},3000)});
const bar=document.getElementById('bar'),vis=new Set();
const bo=new IntersectionObserver(es=>{es.forEach(x=>x.isIntersecting?vis.add(x.target):vis.delete(x.target));bar.classList.toggle('hide',vis.size>0)});
document.querySelectorAll('header,.ticket,#contact').forEach(el=>bo.observe(el));
let shown=false,last=0,deep=false;const pop=document.getElementById('pop');
function exit(){if(shown||!pop.showModal)return;shown=true;document.querySelectorAll('video').forEach(v=>v.pause());pop.showModal()}
document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<=0)exit()});
addEventListener('scroll',()=>{const y=scrollY;if(y>1500)deep=true;if(deep&&last-y>90&&matchMedia('(pointer:coarse)').matches)exit();last=y},{passive:true});

  }, []);
  return null;
}
