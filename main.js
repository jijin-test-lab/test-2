(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], body = document.body;
const prefers = matchMedia('(prefers-reduced-motion: reduce)');
let paused = prefers.matches;
body.classList.add('js');
const header = $('.header'), menu = $('#menu'), motion = $('#motion');
function closeMenu(){header.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}
menu.onclick = () => {let open=header.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close menu':'Open menu')};
$$('#nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown', e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!header.contains(e.target))closeMenu()});
function setMotion(){body.classList.toggle('still',paused);motion.setAttribute('aria-pressed',paused);motion.setAttribute('aria-label',paused?'Resume motion':'Pause motion');motion.title=paused?'Resume motion':'Pause motion';motion.textContent=paused?'▷':'Ⅱ';document.documentElement.style.scrollBehavior=paused?'auto':'smooth';if(paused)$$('.reveal').forEach(e=>e.classList.add('shown'));start()}
motion.onclick=()=>{paused=!paused;setMotion()};
prefers.addEventListener('change',()=>{paused=prefers.matches;setMotion()});
if('IntersectionObserver'in window){const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');obs.unobserve(e.target)}}),{threshold:.08});$$('.reveal').forEach(e=>obs.observe(e))}else $$('.reveal').forEach(e=>e.classList.add('shown'));
function onScroll(){let max=document.documentElement.scrollHeight-innerHeight;$('#read-progress').style.transform='scaleX('+scrollY/Math.max(max,1)+')';let a=null;for(const q of $$('#nav a'))if($(q.hash).getBoundingClientRect().top<140)a=q;$$('#nav a').forEach(q=>q.classList.toggle('active',q===a))}
window.addEventListener('scroll',onScroll,{passive:true});
const hero=$('.hero'), art=$('.hero-art');
hero.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*32+'px');art.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*22+'px')});
hero.addEventListener('pointerleave',()=>{art.style.setProperty('--mx','0px');art.style.setProperty('--my','0px')});
$$('[data-tilt]').forEach(card=>{card.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--px',x*100+'%');card.style.setProperty('--py',y*100+'%');card.style.setProperty('--rx',(y-.5)*-8+'deg');card.style.setProperty('--ry',(x-.5)*12+'deg')});card.addEventListener('pointerleave',()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry')})});
const skillData={
monitor:{title:'Security monitoring',level:'Foundational practical knowledge',desc:'Practising the foundations of identifying and investigating security events in a lab environment.',chips:['Windows Event Viewer','Splunk','Wazuh','MITRE ATT&CK','Firewalls','Log analysis']},
systems:{title:'Systems & networks',level:'Basic independent use',desc:'Exploring operating systems, network fundamentals, service discovery and authorized lab testing.',chips:['Windows','Kali Linux','Linux CLI','TCP/IP','DNS','Subnetting','Nmap','Wireshark','Burp Suite','Metasploit']},
forensics:{title:'Forensics & investigation',level:'Currently developing',desc:'Learning how to inspect file metadata, handle digital evidence and understand incident response fundamentals.',chips:['ExifTool','Autopsy','Hashcat','John the Ripper','Digital forensics','Incident response']},
dev:{title:'AI-assisted development',level:'Learning & guided practice',desc:'Building small browser projects with AI assistance while developing an understanding of programming and version control.',chips:['Gemini','GitHub','Python basics','HTML','CSS','JavaScript','Microsoft Office']}
};
let activeSkill='monitor'; const tabs=$$('.skill-tabs button');
function selectTab(tab,focus=false){const k=tab.dataset.skill,d=skillData[k];activeSkill=k;tabs.forEach(t=>{let sel=t===tab;t.setAttribute('aria-selected',sel);t.tabIndex=sel?0:-1});$('#skill-panel').setAttribute('aria-labelledby',tab.id);$('#skill-level').textContent=d.level;$('#skill-title').textContent=d.title;$('#skill-description').textContent=d.desc;$('#skill-chips').replaceChildren(...d.chips.map(s=>{let n=document.createElement('span');n.textContent=s;return n}));const detail=$('.skill-details');detail.classList.remove('switch');void detail.offsetWidth;detail.classList.add('switch');if(focus)tab.focus();renderSignal(performance.now()/1000)}
tabs.forEach((t,i)=>{t.onclick=()=>selectTab(t);t.onkeydown=e=>{let next;if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%tabs.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectTab(tabs[next],true)}});
const certDialog=$('#cert-dialog'),demoDialog=$('#demo-dialog');
function modal(d){d.showModal();const close=d.querySelector('.close');close.focus()}
$$('.cert').forEach(a=>a.onclick=e=>{if(!certDialog.showModal)return;e.preventDefault();$('#cert-title').textContent=a.dataset.title;$('#cert-image').src=a.href;$('#verify').hidden=!a.dataset.verify;if(a.dataset.verify)$('#verify').href=a.dataset.verify;modal(certDialog)});
const demos={aegis:{title:'AegisCrypt',desc:'Original AI-assisted learning project. Use fictional sample messages and passphrases only. This prototype uses a fixed salt and is not intended for protecting real secrets. Web Crypto requires a secure browser context (HTTPS or localhost).',src:'demos/aegis.html'},password:{title:'Password Strength Analyser',desc:'Original AI-assisted learning project. Use made-up sample passwords only. This simple rule checklist does not prove that a password is secure.',src:'demos/password.html'},secu:{title:'SecuStack Analyzer Pro',desc:'Conceptual walkthrough of the original browser extension. This preview does not scan a real website or make requests.',steps:[['Page elements','Inspect the active page for technology indicators.'],['HTTP response headers','Display response metadata that can help identify server and security configuration indicators.'],['Public IP information','Bring public address and related information into the popup.'],['Interpret results','Treat displayed details as clues rather than confirmed findings.']]}};
$$('[data-demo]').forEach(b=>b.onclick=()=>{let d=demos[b.dataset.demo];$('#demo-title').textContent=d.title;$('#demo-description').textContent=d.desc;let c=$('#demo-content');c.replaceChildren();if(d.src){let f=document.createElement('iframe');f.title=d.title+' demo';f.src=d.src;f.setAttribute('sandbox','allow-scripts');c.append(f)}else{let flow=document.createElement('div');flow.className='demo-flow';for(const [title,desc] of d.steps){let v=document.createElement('div'),h=document.createElement('b'),p=document.createElement('p');h.textContent=title;p.textContent=desc;v.append(h,p);flow.append(v)}c.append(flow)}modal(demoDialog)});
for(const d of [certDialog,demoDialog]){d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}
demoDialog.addEventListener('close',()=>$('#demo-content').replaceChildren());
window.addEventListener('message',e=>{const f=$('#demo-content iframe');if(f&&e.source===f.contentWindow&&e.data==='close-portfolio-demo'&&demoDialog.open)demoDialog.close()});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('jijinpooppatta@gmail.com');$('#status').textContent='Email copied.'}catch{$('#status').textContent='Select and copy the email address above.'}};
const pc=$('#particles'),sc=$('#signal'),pctx=pc.getContext('2d'),sctx=sc.getContext('2d');
let pVisible=true,sVisible=false,raf=0,last=0;
const particles=Array.from({length:42},(_,i)=>({x:((i*73.41)%100)/100,y:((i*37.13)%100)/100,r:.65+(i%4)*.28,phase:i*.8,velocity:.01+(i%5)*.003}));
function fit(c,ctx){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=Math.max(1,Math.round(r.width*d));c.height=Math.max(1,Math.round(r.height*d));ctx.setTransform(d,0,0,d,0,0)}
function renderParticles(t){const w=pc.clientWidth,h=pc.clientHeight;if(!w||!h)return;pctx.clearRect(0,0,w,h);for(let a of particles){let x=(a.x+.017*Math.sin(t*a.velocity+a.phase))*w,y=((a.y-t*a.velocity*.08)%1+1)%1*h,alpha=.20+.26*Math.sin(t*.6+a.phase)**2;pctx.fillStyle='rgba(178,213,255,'+alpha+')';pctx.beginPath();pctx.arc(x,y,a.r,0,6.29);pctx.fill()}}
function renderSignal(t){const w=sc.clientWidth,h=sc.clientHeight;if(!w||!h)return;let c=sctx;c.clearRect(0,0,w,h);let cy=h*.28;
const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#70a9fa00');g.addColorStop(.5,'#99ccff90');g.addColorStop(1,'#70a9fa00');c.strokeStyle=g;c.lineWidth=1;
if(activeSkill==='monitor'||activeSkill==='dev'){for(let z=0;z<7;z++){c.beginPath();for(let x=0;x<=w;x+=4){let v=x/w,phase=t*.9+z*.28;let y=cy+Math.sin(v*9+phase)*Math.sin(v*17-phase*.8)*(14+z*7)+Math.cos(v*4+t*.45)*22+z*4;if(x===0)c.moveTo(x,y);else c.lineTo(x,y)}c.globalAlpha=.65-z*.06;c.stroke()}c.globalAlpha=1}
else if(activeSkill==='systems'){let nodes=[];for(let i=0;i<20;i++){let a=i*2.399+t*.11,r=25+Math.sqrt(i)*19;nodes.push([w*.5+Math.cos(a)*r*1.9,cy+Math.sin(a)*r*.7])}for(let i=0;i<nodes.length;i++){for(let j=i+1;j<nodes.length;j++){if(Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1])<92){c.beginPath();c.moveTo(...nodes[i]);c.lineTo(...nodes[j]);c.stroke()}}c.fillStyle='#a8d7ff';c.beginPath();c.arc(...nodes[i],2.2,0,6.29);c.fill()}}
else{for(let i=0;i<6;i++){c.save();c.translate(w*.5,cy);c.rotate(t*.12+i*.4);c.strokeStyle='rgba(155,206,255,'+(.3-i*.025)+')';c.beginPath();c.ellipse(0,0,Math.min(w*.3,65+i*16),18+i*8,i*.22,0,6.29);c.stroke();c.restore()}c.fillStyle='#afdeff';c.beginPath();c.arc(w*.5,cy,4,0,6.29);c.fill()}}
function frame(ms){raf=0;if(paused||document.hidden||(!pVisible&&!sVisible))return;if(ms-last>31){if(pVisible)renderParticles(ms/1000);if(sVisible)renderSignal(ms/1000);last=ms}raf=requestAnimationFrame(frame)}
function start(){if(paused){renderParticles(0);renderSignal(0);return}if(!raf&&!document.hidden&&(pVisible||sVisible))raf=requestAnimationFrame(frame)}
function resize(){fit(pc,pctx);fit(sc,sctx);renderParticles(0);renderSignal(0);start()}
if('IntersectionObserver'in window){let o=new IntersectionObserver(es=>{for(let e of es){if(e.target===pc)pVisible=e.isIntersecting;else sVisible=e.isIntersecting}start()});o.observe(pc);o.observe(sc)}else sVisible=true;
window.addEventListener('resize',resize);document.addEventListener('visibilitychange',start);
resize();setMotion();onScroll();
})();
