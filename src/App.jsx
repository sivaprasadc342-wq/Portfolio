import {useEffect,useRef,useState} from 'react';
import {Container,Row,Col,Navbar,Nav,Button} from 'react-bootstrap';
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'; import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

const GH='https://github.com/sivaprasadc342-wq', EMAIL='sivaprasadc342@gmail.com', LI='https://www.linkedin.com/in/sivaprasad-c-72427b338/', INFONIX='https://www.infonixsolutionstdpa.com/', COLLEGE='https://santhigiricollege.ac.in/', SCHOOL='https://www.facebook.com/sghssmuthalakodam6017/';
const NAV=[['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['education','Education'],['certificates','Certificates'],['services','Services'],['resume','Resume'],['contact','Contact']];
/* [name, level 0-100, where it is used]  — edit levels / usage freely */
const SKILLS=[
['PHP',70,['RoadRescue — Laravel backend linking vehicle owners with nearby mechanics','BookMyPaint — multi-shop paint catalogue and purchase flow','BCA & MCA academic web projects']],
['MySQL',70,['JobSphere — students, jobs and recruitment data','RoadRescue — requests, owners and mechanics','BookMyPaint — shops, products and orders']],
['HTML / CSS / JavaScript',70,['Kashmir Travel Vlog — responsive destination pages','Personal Portfolio — animated interface','BookMyPaint — front-end pages']],
['Python',65,['JobSphere — Django backend for the placement system','House Price Prediction — data prep and model training']],
['Java',60,['Coursework — core Java and object-oriented programming']],
['Laravel / Django',60,['Django — JobSphere placement management system','Laravel — RoadRescue breakdown assistance app']],
['C / C++',55,['NPTEL — Problem Solving Through Programming in C','BCA & MCA coursework — programming fundamentals and OOP']]];
const TECH=[
['WAMP Server',80,['BCA & MCA projects — local Apache, PHP and MySQL environment']],
['XGBoost',60,['House Price Prediction — gradient-boosted regression model']],
['Scikit-learn',60,['House Price Prediction — train/test split and evaluation']],
['Pandas',65,['House Price Prediction — cleaning and preparing the dataset']],
['NumPy',60,['House Price Prediction — numerical feature handling']],
['Git & GitHub',75,['Portfolio, RoadRescue, Kashmir Travel Vlog — repositories on GitHub']],
['Bootstrap',75,['Kashmir Travel Vlog — responsive layout','Personal Portfolio — React Bootstrap grid and navbar']],
['React',55,['Personal Portfolio — built with React, GSAP and Lenis']],
['Prompt Engineering',65,['GitHub Copilot course — prompt engineering certificate','HP LIFE — AI for Beginners']]];
const TIERS=['Beginner','Basic','Intermediate','Advanced'], tier=v=>TIERS[Math.min(3,Math.floor(v/25))];
const FAMILIAR=['Flask','OOP','DBMS','Web App Development'];
const TOOLS=['Python','Java','PHP','C','C++','HTML','CSS','JavaScript','Bootstrap','Laravel','Django','MySQL','XGBoost','Pandas','NumPy','Scikit-learn','Matplotlib','Flask','Git','GitHub','WAMP'];
const PROJECTS=[
['JobSphere','Placement management system for student details, job opportunities and recruitment on one platform.','Python · Django · MySQL','Main Project',GH],
['RoadRescue','Vehicle breakdown assistance system connecting vehicle owners with nearby mechanics.','PHP · Laravel · MySQL','Mini Project',GH+'/RoadRescue'],
['BookMyPaint','Web app to explore paint products from multiple shops and purchase with ease.','PHP · HTML · CSS · MySQL','Mini Project',GH],
['Personal Portfolio','Responsive, animated portfolio showcasing profile, skills, projects and certificates.','HTML · CSS · JavaScript','Live on Netlify','https://sivaprasadc.netlify.app'],
['Kashmir Travel Vlog','Responsive travel-vlog site covering Kashmir destinations, stories and trip information.','HTML · CSS · JS · Bootstrap','Front-end',GH+'/Tour'],
['House Price Prediction','XGBoost regression model predicting prices from area, location, rooms and more.','Python · XGBoost · Scikit-learn','Machine Learning',GH]];
const EDU=[['Internship','Infonix Solution, Thodupuzha · Polytechnic Internship & Degree Finishing School','2026 – Present','Currently interning',INFONIX,null,'Visit Infonix ↗'],
['MCA','Santhigiri College of Computer Sciences, Vazhithala · Mahatma Gandhi University','2025 – 2027','Pursuing',COLLEGE,'college.jpg','Visit college ↗'],
['BCA','Santhigiri College of Computer Sciences, Vazhithala · Mahatma Gandhi University','2022 – 2025','CGPA 7.32',COLLEGE,'college.jpg','Visit college ↗'],
['Higher Secondary Education',"St. George's Higher Secondary School, Muthalakodam, Thodupuzha",'2020 – 2022','',SCHOOL,'school.jpg','School on Facebook ↗'],
['SSLC',"St. George's HS, Muthalakodam, Kerala",'2020','Scored 90%',SCHOOL,'school.jpg','School on Facebook ↗']];
const C='certificates/';
const CERTS=[['NPTEL','C Programming · Problem Solving Through Programming in C','NPTEL_C_Programming.pdf','NPTEL_C_Programming_thumb.jpg'],
['NPTEL','Cloud Computing · IIT Kharagpur (Jul–Oct 2023)','NPTEL_Cloud_Computing.pdf','NPTEL_Cloud_Computing_thumb.jpg'],
['Deloitte','Data Analytics Job Simulation (Forage)','Deloitte_Data_Analytics.jpg','Deloitte_Data_Analytics_thumb.jpg'],
['HP LIFE','AI for Beginners','HP_LIFE_AI_for_Beginners.pdf','HP_LIFE_AI_for_Beginners_thumb.jpg'],
['GitHub Copilot','Introduction to Prompt Engineering with GitHub Copilot','Prompt_Engineering_GitHub_Copilot.pdf','Prompt_Engineering_GitHub_Copilot_thumb.jpg']];
const ROLES=['Full Stack Developer','PHP & Laravel Engineer','Python & Django Builder','MySQL Database Designer'];
const FLOAT=['PHP','Django','Laravel','MySQL','React'];
const Typer=()=>{const [t,setT]=useState('');useEffect(()=>{let r=0,c=0,del=false,id;const tick=()=>{const w=ROLES[r];c+=del?-1:1;setT(w.slice(0,c));let d=del?35:75;if(!del&&c===w.length){del=true;d=1400}else if(del&&c===0){del=false;r=(r+1)%ROLES.length;d=350}id=setTimeout(tick,d)};id=setTimeout(tick,2600);return()=>clearTimeout(id)},[]);return<>{t}<b className="caret"/></>};
const Pic=({src,alt})=>{const [ok,setOk]=useState(true);return ok?<img className="edu-img" src={src} alt={alt} loading="lazy" onError={()=>setOk(false)}/>:<div className="edu-img ph">{alt.split(' ').slice(0,2).map(w=>w[0]).join('')}</div>};
const SERVICES=[['01','Full-Stack Web Development','Database-driven sites and apps with PHP / Laravel or Python / Django.'],['02','Responsive Front-End','Clean, mobile-first interfaces with HTML, CSS, JavaScript and Bootstrap.'],['03','Database Design','MySQL schemas, queries and data models built for real workloads.'],['04','ML & Data Prototypes','Python models with Pandas, Scikit-learn and XGBoost.']];
const INTERESTS=[['Mobile Tech','Exploring mobile technologies and gadgets'],['Prompt Engineering','Exploring how to get more from AI tools'],['Machine Learning','Building and evaluating prediction models']];

const Title=({t})=>(<h2 aria-label={t}>{t.split(' ').map((w,i)=><span className="hw" key={i} aria-hidden="true">{[...w].map((c,j)=><span className="hc" key={j}>{c}</span>)}</span>)}</h2>);
const Axis=()=><div className="axis" aria-hidden="true">{TIERS.map(t=><span key={t}>{t}</span>)}</div>;
const Skill=({n,v,use})=>(<div className="sk" data-v={v}>
  <div className="sk-h"><span className="sk-n">{n}</span><span className="sk-lvl">{tier(v)}</span><b className="sk-pct">0%</b></div>
  <div className="sk-track" role="img" aria-label={n+': '+tier(v)+', '+v+' percent'}><i className="sk-fill"/></div>
  <ul className="sk-use">{use.map(u=>{const [p,d]=u.split(' — ');return <li key={u}><b>{p}</b>{d&&<> — {d}</>}</li>})}</ul></div>);
const SkillGroup=({title,items})=>{const k=Math.ceil(items.length/2);return(<div className="sk-g"><h5 className="mini rv">{title}</h5><Row className="gx-5 gy-0">
  {[items.slice(0,k),items.slice(k)].map((col,i)=><Col lg={6} key={i}><Axis/>{col.map(([n,v,u])=><Skill key={n} n={n} v={v} use={u}/>)}</Col>)}</Row></div>)};

const ICONS={
  mail:<><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></>,
  phone:<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>,
  pin:<><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
  gh:<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>,
  li:<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
  copy:<><rect x="9" y="9" width="12" height="12" rx="1"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></>,
  check:<path d="m5 12 5 5L20 7"/>,
  send:<><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></>
};
const Ic=({n})=><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>;

const SUBJECTS=['Job opportunity','Project work','Collaboration','Just saying hi'];
function Contact(){
  const [f,setF]=useState({name:'',email:'',subject:'',message:'',bot:''});
  const [err,setErr]=useState({}); const [st,setSt]=useState('idle'); const [cp,setCp]=useState('');
  const set=k=>e=>{const v=e.target.value;setF(p=>({...p,[k]:v}));setErr(p=>({...p,[k]:''}));};
  const validate=()=>{const e={};
    if(f.name.trim().length<2)e.name='Please tell me your name';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))e.email='Enter a valid email address';
    if(f.message.trim().length<10)e.message='Add a little more detail (at least 10 characters)';return e;};
  const mailto=()=>{location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(f.subject||'Portfolio enquiry')}&body=${encodeURIComponent(f.message+'\n\n'+f.name+' ('+f.email+')')}`;};
  const submit=async e=>{e.preventDefault();const v=validate();setErr(v);
    if(Object.keys(v).length){requestAnimationFrame(()=>gsap.fromTo('.fld.bad',{x:-9},{x:0,duration:.6,ease:'elastic.out(1,.25)'}));return;}
    if(f.bot){setSt('sent');return;}
    setSt('sending');
    try{
      const body=new URLSearchParams({'form-name':'contact',name:f.name.trim(),email:f.email.trim(),subject:f.subject||'Portfolio enquiry',message:f.message.trim(),'bot-field':''});
      const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});
      if(!r.ok)throw new Error('send failed');
      setSt('sent');
    }catch{setSt('error');}
  };
  const copy=async(k,v)=>{try{await navigator.clipboard.writeText(v);}catch{const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();}
    setCp(k);setTimeout(()=>setCp(''),1800);};
  const Fld=({k,label,area,type='text',max})=>(<div className={'fld'+(err[k]?' bad':'')}><div className="fld-box">
    {area?<textarea id={'f-'+k} rows={5} maxLength={max} placeholder=" " value={f[k]} onChange={set(k)} aria-invalid={!!err[k]}/>
         :<input id={'f-'+k} type={type} placeholder=" " value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} autoComplete={k==='email'?'email':k==='name'?'name':'off'}/>}
    <label htmlFor={'f-'+k}>{label}</label><i className="fld-line"/>
    {area&&<span className="cnt-c">{f[k].length}/{max}</span>}</div>
    {err[k]&&<span className="fld-err" role="alert">{err[k]}</span>}</div>);
  return(<Row className="g-5">
    <Col lg={5} className="rv">
      <p className="lead-x ct-lead">Have a role, an internship or a project in mind? Send me a message and I'll get back to you.</p>
      <span className="avail"><i className="dot pulse"/>Open to entry-level Software / Web Developer roles</span>
      <div className="ct-list">
        <div className="ct"><Ic n="mail"/><div><small>Email</small><a href={'mailto:'+EMAIL}>{EMAIL}</a></div>
          <button type="button" className={'cp'+(cp==='e'?' ok':'')} onClick={()=>copy('e',EMAIL)}>{cp==='e'?<><Ic n="check"/>Copied</>:<><Ic n="copy"/>Copy</>}</button></div>
        <div className="ct"><Ic n="phone"/><div><small>Phone</small><a href="tel:+919447547012">+91 94475 47012</a></div>
          <button type="button" className={'cp'+(cp==='p'?' ok':'')} onClick={()=>copy('p','+91 94475 47012')}>{cp==='p'?<><Ic n="check"/>Copied</>:<><Ic n="copy"/>Copy</>}</button></div>
        <div className="ct"><Ic n="pin"/><div><small>Location</small><span>Muthalakodam, Thodupuzha, Kerala</span></div></div>
      </div>
      <div className="soc"><a href={GH} target="_blank" rel="noreferrer"><Ic n="gh"/>GitHub</a><a href={LI} target="_blank" rel="noreferrer"><Ic n="li"/>LinkedIn</a></div>
    </Col>
    <Col lg={7} className="rv">
      <div className="cform">
        {st==='sent'?<div className="sent" role="status"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="m15 27 8 8 14-16"/></svg>
          <h3>Message sent</h3><p>Thanks{f.name?', '+f.name.trim().split(' ')[0]:''}! I'll reply to <b>{f.email}</b> soon.</p>
          <Button className="btn-ghost" variant="outline-light" onClick={()=>{setF({name:'',email:'',subject:'',message:'',bot:''});setSt('idle');}}>Send another message</Button></div>
        :<form onSubmit={submit} noValidate>
          <div className="sj-l">What is this about?</div>
          <div className="sj">{SUBJECTS.map(x=><button type="button" key={x} className={f.subject===x?'on':''} onClick={()=>setF(p=>({...p,subject:p.subject===x?'':x}))}>{x}</button>)}</div>
          <Row className="g-3 mt-0">
            <Col md={6}><Fld k="name" label="Your name"/></Col><Col md={6}><Fld k="email" label="Your email" type="email"/></Col>
            <Col xs={12}><Fld k="subject" label="Subject (optional)"/></Col>
            <Col xs={12}><Fld k="message" label="Your message" area max={1000}/></Col>
            <div className="hp" aria-hidden="true"><label>Leave empty<input tabIndex={-1} autoComplete="off" value={f.bot} onChange={set('bot')}/></label></div>
            <Col xs={12} className="d-flex align-items-center gap-3 flex-wrap">
              <Button type="submit" className="btn-red send" disabled={st==='sending'}>{st==='sending'?<><span className="spin"/>Sending…</>:<>Send message <Ic n="send"/></>}</Button>
              <button type="button" className="alt" onClick={mailto}>or open in your email app</button></Col>
            {st==='error'&&<Col xs={12}><div className="cf-err" role="alert">The message could not be sent from here. <button type="button" onClick={mailto}>Send it through your email app</button> or write to {EMAIL}.</div></Col>}
          </Row></form>}
      </div></Col></Row>);
}

const STAGES=[[0,'$ php artisan serve — starting Laravel'],[22,'$ python manage.py runserver — Django is up'],[46,'$ mysql -u root — connecting database'],[70,'$ npm run build — compiling the interface'],[100,'✓ ready — welcome in']];

const Sec=({id,no,title,children})=>(<section id={id} className="sec"><Container>
  <div className="sec-h"><span className="no">{no}</span><Title t={title}/><i/></div>{children}</Container></section>);
const spot=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--y',e.clientY-r.top+'px');};

export default function App(){
  const [active,setActive]=useState('home'); const lenis=useRef(null);
  const go=(e,id)=>{e.preventDefault();lenis.current?lenis.current.scrollTo('#'+id,{duration:1.8,offset:-10,easing:t=>1-Math.pow(1-t,4)}):document.getElementById(id).scrollIntoView();};
  useEffect(()=>{
    const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const l=rm?null:new Lenis({lerp:.085,wheelMultiplier:.95}); lenis.current=l;
    let tick=null; if(l){l.on('scroll',ScrollTrigger.update); tick=t=>l.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);}
    const loader=document.querySelector('.loader');
    const ctx=gsap.context(()=>{
      /* ---------- scroll animations ---------- */
      gsap.to('.bigword',{yPercent:-30,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
      gsap.to('.photo',{yPercent:10,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
      gsap.to('.prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});

      // section headings: letters rise out of a mask, rule draws in, replays on scroll back
      gsap.utils.toArray('.sec-h').forEach(h=>gsap.timeline({scrollTrigger:{trigger:h,start:'top 88%',toggleActions:'play none none reverse'}})
        .from(h.querySelector('.no'),{opacity:0,x:-24,duration:.5,ease:'power2.out'})
        .from(h.querySelectorAll('.hc'),{yPercent:120,rotate:8,duration:.85,stagger:.035,ease:'power4.out'},0)
        .from(h.querySelector('i'),{scaleX:0,transformOrigin:'0 50%',duration:1.3,ease:'power3.out'},.15));

      // generic reveal: staggered batches, re-armed when scrolling back up
      gsap.set('.rv',{opacity:0,y:60,scale:.97});
      ScrollTrigger.batch('.rv',{start:'top 92%',
        onEnter:b=>gsap.to(b,{opacity:1,y:0,scale:1,duration:1,stagger:.12,ease:'power3.out',overwrite:true}),
        onLeaveBack:b=>gsap.set(b,{opacity:0,y:60,scale:.97,overwrite:true})});

      // skills & technologies: bars fill + numbers count + usage lines slide in, every time a row scrolls into view
      gsap.utils.toArray('.sk').forEach(row=>{
        const v=+row.dataset.v, fill=row.querySelector('.sk-fill'), pct=row.querySelector('.sk-pct'), o={n:0};
        const tl=gsap.timeline({paused:true})
          .fromTo(fill,{width:'0%'},{width:v+'%',duration:1.7,ease:'power3.out'},0)
          .fromTo(o,{n:0},{n:v,duration:1.7,ease:'power3.out',onUpdate:()=>{pct.textContent=Math.round(o.n)+'%'}},0)
          .fromTo(row.querySelector('.sk-n'),{x:-18,opacity:0},{x:0,opacity:1,duration:.6,ease:'power3.out'},0)
          .fromTo(row.querySelector('.sk-lvl'),{opacity:0},{opacity:1,duration:.5},.9)
          .fromTo(row.querySelectorAll('.sk-use li'),{opacity:0,x:-16},{opacity:1,x:0,stagger:.12,duration:.6,ease:'power2.out'},.45);
        const reset=()=>{tl.pause(0);pct.textContent='0%';};
        ScrollTrigger.create({trigger:row,start:'top 90%',end:'bottom 6%',onEnter:()=>tl.restart(),onEnterBack:()=>tl.restart(),onLeave:reset,onLeaveBack:reset});
        reset();
      });

      // education timeline: line fills with scroll, nodes light up as they are reached
      gsap.fromTo('.tl-fill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.tl',start:'top 65%',end:'bottom 65%',scrub:.4}});
      gsap.utils.toArray('.tl-i').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 68%',onEnter:()=>el.classList.add('in'),onLeaveBack:()=>el.classList.remove('in')}));

      // images settle in with a slow zoom-out
      gsap.utils.toArray('.cert-th img,.edu-img').forEach(img=>gsap.from(img,{scale:1.35,duration:1.5,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:img,start:'top 94%',toggleActions:'play none none reset'}}));
      gsap.utils.toArray('.cta,.cform').forEach(el=>gsap.from(el,{clipPath:'inset(0 100% 0 0)',duration:1.2,ease:'power4.inOut',clearProps:'clipPath',scrollTrigger:{trigger:el,start:'top 90%',toggleActions:'play none none reset'}}));
      gsap.utils.toArray('.cnt').forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.v,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 95%'},onUpdate:()=>{el.textContent=Math.round(o.v)}});});
      NAV.forEach(([id])=>ScrollTrigger.create({trigger:'#'+id,start:'top 55%',end:'bottom 55%',onToggle:s=>s.isActive&&setActive(id)}));

      // marquee reacts to scroll speed and direction
      if(!rm){
        const mq=gsap.to('.marq div',{xPercent:-50,repeat:-1,duration:38,ease:'none'});
        l.on('scroll',({velocity})=>{const d=velocity<0?-1:1,sp=Math.min(Math.abs(velocity),40);
          gsap.to(mq,{timeScale:d*(1+sp*.22),duration:.25,overwrite:true});
          gsap.to(mq,{timeScale:d,duration:1.2,delay:.25,overwrite:false});});
      }

      /* ---------- intro / loading screen ---------- */
      const heroIn=tl=>tl
        .from('.bigword',{opacity:0,scale:1.15,duration:1.6,ease:'power3.out'},'-=.7')
        .from('.photo img',{yPercent:18,opacity:0,duration:1.4,ease:'power4.out'},'<.1')
        .from('.script .hl',{yPercent:110,duration:.9,ease:'power4.out'},'-=1.1')
        .from('.ch',{yPercent:120,rotate:10,duration:.9,stagger:.045,ease:'power4.out'},'-=.8')
        .from('.fade',{y:30,opacity:0,stagger:.1,duration:.9,ease:'power3.out'},'-=.5');
      const done=()=>{loader.style.display='none';l&&l.start();ScrollTrigger.refresh();};
      const barsFinal=()=>{document.querySelectorAll('.sk').forEach(r=>{r.querySelector('.sk-fill').style.width=r.dataset.v+'%';r.querySelector('.sk-pct').textContent=r.dataset.v+'%';});};
      if(rm){loader.style.display='none';gsap.set('.rv',{clearProps:'all'});barsFinal();return;}
      l.stop();
      const ready=Promise.race([Promise.all([document.fonts?document.fonts.ready:0,new Promise(r=>{const im=new Image();im.onload=im.onerror=r;im.src='cutout.png';})]),new Promise(r=>setTimeout(r,4500))]);
      const n=document.querySelector('.ld-n'),cmd=document.querySelector('.ld-cmd-t'),bar=document.querySelector('.ld-track i'),cn={v:0};let si=-1;
      const upd=()=>{const v=Math.round(cn.v);n.textContent=v;gsap.set(bar,{scaleX:cn.v/100});
        const k=STAGES.reduce((a,x,i)=>v>=x[0]?i:a,0);if(k!==si){si=k;cmd.textContent=STAGES[k][1];}};
      upd();
      gsap.from('.ld-name span',{yPercent:120,rotate:7,duration:1.1,stagger:.06,ease:'power4.out',delay:.15});
      gsap.from('.ld-role',{opacity:0,y:24,duration:.9,delay:.9,ease:'power3.out'});
      gsap.from('.ld-top,.ld-bot',{opacity:0,y:16,duration:.8,delay:.4,stagger:.1,ease:'power2.out'});
      gsap.to(cn,{v:88,duration:1.9,ease:'power2.out',onUpdate:upd,onComplete:()=>ready.then(()=>
        gsap.to(cn,{v:100,duration:.55,ease:'power1.inOut',onUpdate:upd,onComplete:()=>gsap.delayedCall(.4,()=>{
          const t=gsap.timeline({onComplete:done})
            .to('.ld-in',{opacity:0,y:-50,duration:.6,ease:'power2.in'})
            .to('.ld-p.t',{yPercent:-100,duration:1.15,ease:'power4.inOut'},'-=.2')
            .to('.ld-p.b',{yPercent:100,duration:1.15,ease:'power4.inOut'},'<');
          heroIn(t);
        })}))});
    });
    if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
    let mag=null; const mv=e=>{const t=e.target.closest?e.target:document.body, nx=e.clientX/innerWidth-.5;
      gsap.to('.cur',{x:e.clientX,y:e.clientY,scale:t.closest('a,button,.card-x')?3:1,duration:.35,ease:'power3.out'});
      gsap.to('.photo',{x:nx*30,duration:1,ease:'power3.out'}); gsap.to('.bigword',{x:nx*-50,duration:1.2,ease:'power3.out'});
      const b=t.closest('.btn-red,.btn-ghost');
      if(b){const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.3,duration:.3});mag=b;}
      else if(mag){gsap.to(mag,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'});mag=null;}};
    window.addEventListener('mousemove',mv);
    return()=>{window.removeEventListener('mousemove',mv);ctx.revert();if(tick)gsap.ticker.remove(tick);l&&l.destroy();};
  },[]);
  return(<>
  <div className="loader" aria-hidden="true"><div className="ld-p t"/><div className="ld-p b"/>
    <div className="ld-in">
      <div className="ld-top"><span>Portfolio {new Date().getFullYear()}</span><span>Thodupuzha · Kerala</span></div>
      <div className="ld-mid"><div className="ld-name">{[...'SIVAPRASAD C'].map((c,i)=><span key={i}>{c===' '?'\u00A0':c}</span>)}</div><div className="ld-role">Full Stack Developer</div></div>
      <div className="ld-bot"><div className="ld-cmd"><span className="ld-cmd-t"/><b className="caret"/></div><b className="ld-n">0</b></div>
      <div className="ld-track"><i/></div>
    </div></div>
<div className="prog"/><div className="cur"/>
  <Navbar expand="lg" fixed="top" variant="dark" className="nav-x"><Container>
    <Navbar.Brand href="#home" onClick={e=>go(e,'home')}>SIVAPRASAD<b>.</b></Navbar.Brand>
    <Navbar.Toggle aria-controls="nv"/><Navbar.Collapse id="nv"><Nav className="ms-auto">
      {NAV.map(([id,t])=><Nav.Link key={id} href={'#'+id} className={active===id?'on':''} onClick={e=>go(e,id)}>{t}</Nav.Link>)}
    </Nav></Navbar.Collapse></Container></Navbar>

  <header id="home" className="hero"><div className="bigword" aria-hidden>FULL STACK<br/>DEVELOPER</div>
    <Container><Row className="align-items-end g-4">
      <Col lg={4} className="order-2 order-lg-1">
        <div className="script ln"><span className="hl">Hello, I'm</span></div>
        <h1 className="name" aria-label="Sivaprasad C"><span className="ln">{[...'SIVAPRASAD C'].map((c,i)=><span className="ch" key={i}>{c===' '?'\u00A0':c}</span>)}</span></h1>
        <p className="role fade">Full Stack Developer</p><p className="typer fade"><span className="red">&lt;/&gt;</span> <Typer/></p>
        <a className="intern fade" href={INFONIX} target="_blank" rel="noreferrer"><i className="dot pulse"/>Currently interning at Infonix Solution ↗</a>
        <p className="sub fade">MCA Student · PHP · Laravel · Python · Django</p>
        <p className="muted fade">I build database-driven web applications with PHP, Laravel, Python and Django, and care about clean, responsive interfaces.</p>
        <p className="loc fade"><i className="dot"/> MUTHALAKODAM, THODUPUZHA · KERALA</p>
        <div className="fade d-flex gap-3 flex-wrap"><Button as="a" className="btn-red" href="Sivaprasad_C_Resume.pdf" download>Download CV ↓</Button>
          <Button as="a" variant="outline-light" className="btn-ghost" href="#contact" onClick={e=>go(e,'contact')}>Contact me</Button></div>
      </Col>
      <Col lg={4} className="order-1 order-lg-2 text-center"><div className="photo"><img src="cutout.png" alt="Sivaprasad C"/>{FLOAT.map((f,i)=><span key={f} className={'fl fl'+i}>{f}</span>)}</div></Col>
      <Col lg={4} className="order-3">
        <p className="tag fade">Turning ideas into working web applications.</p>
        {[['3','+','Web apps built'],[String(CERTS.length),'','Certificates'],['MCA','','Currently pursuing']].map(([v,s,l])=>
          <div className="stat fade" key={l}><b>{/^\d/.test(v)?<><span className="cnt" data-v={v}>0</span>{s}</>:v}</b><span>{l}</span></div>)}
      </Col></Row></Container></header>

  <div className="marq"><div>{[...TOOLS,...TOOLS].map((t,i)=><span key={i}>{t}</span>)}</div></div>

  <Sec id="about" no="01" title="About Me"><Row className="g-5">
    <Col lg={7} className="rv"><p className="lead-x">MCA student with a BCA background and hands-on experience in full-stack web development using PHP, Laravel, Python, Django, HTML, CSS and MySQL.</p>
      <p className="muted">I have built three database-driven web applications: a vehicle breakdown assistance system, a placement management system and an online paint shopping platform. I have a strong foundation in Java, C, C++, object-oriented programming, SQL and database design, and I'm seeking an entry-level Software Developer or Web Developer role where I can apply my technical and problem-solving skills in a team.</p></Col>
    <Col lg={5} className="rv"><ul className="facts">{[['Name','Sivaprasad C'],['Location','Thodupuzha, Kerala'],['Course','MCA (2025 – 2027)'],['Email',EMAIL],['Phone','+91 94475 47012']].map(([k,v])=><li key={k}><span>{k}</span>{v}</li>)}</ul></Col></Row></Sec>

  <Sec id="skills" no="02" title="Skills & Technologies">
    <SkillGroup title="Core skills" items={SKILLS}/>
    <SkillGroup title="Technologies & tools" items={TECH}/>
    <div className="rv fam"><span>Also familiar with</span><div className="chips">{FAMILIAR.map(t=><span key={t}>{t}</span>)}</div></div></Sec>

  <Sec id="projects" no="03" title="Selected Projects"><Row className="g-4">
    {PROJECTS.map(([t,d,s,k,u],i)=><Col md={6} lg={4} key={t} className="rv"><a className="card-x" href={u} target="_blank" rel="noreferrer" onMouseMove={spot}>
      <span className="num">{String(i+1).padStart(2,'0')}</span><small>{k}</small><h3>{t}</h3><p>{d}</p><em>{s}</em><span className="arr">View ↗</span></a></Col>)}
  </Row><p className="rv mt-4 muted">More on <a className="red" href={GH} target="_blank" rel="noreferrer">GitHub →</a></p></Sec>

  <Sec id="education" no="04" title="Education"><div className="tl"><i className="tl-fill"/>{EDU.map(([t,i,y,n,u,img,l],k)=><div className="tl-i rv" key={t+k}><span className="yr">{y}</span><div className="tl-b">
      {img&&<a href={u} target="_blank" rel="noreferrer" className="edu-pic"><Pic src={img} alt={i.split(',')[0]}/></a>}
      <div><h4>{t}</h4><p className="muted">{i}</p>{n&&<span className="pill">{n}</span>} <a className="edu-l" href={u} target="_blank" rel="noreferrer">{l}</a></div></div></div>)}</div></Sec>

  <Sec id="certificates" no="05" title="Certifications"><Row className="g-4 justify-content-center">
    {CERTS.map(([o,t,f,th])=><Col md={6} lg={4} key={t} className="rv"><div className="card-x sm cert" onMouseMove={spot}>
      {f&&<a className="cert-th" href={C+f} target="_blank" rel="noreferrer"><img src={C+th} alt={t+' certificate'} loading="lazy"/><span>View ↗</span></a>}
      <small>{o}</small><h3>{t}</h3>
      {f&&<div className="cert-a"><a href={C+f} target="_blank" rel="noreferrer">View</a><a href={C+f} download>Download ↓</a></div>}</div></Col>)}</Row>
    <h5 className="mini mt-5 rv">Interests</h5><Row className="g-4">{INTERESTS.map(([t,d])=><Col md={4} key={t} className="rv"><div className="card-x sm" onMouseMove={spot}><h3>{t}</h3><p>{d}</p></div></Col>)}</Row></Sec>

  <Sec id="services" no="06" title="How Can I Help You?"><Row className="g-4">
    {SERVICES.map(([n,t,d])=><Col md={6} key={n} className="rv"><div className="card-x" onMouseMove={spot}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p></div></Col>)}</Row>
    <div className="cta rv"><h3>Have a project in mind?</h3><Button as="a" className="btn-red" href="#contact" onClick={e=>go(e,'contact')}>Let's talk →</Button></div></Sec>

  <Sec id="resume" no="07" title="Resume"><Row className="g-5 align-items-center">
    <Col lg={6} className="rv"><p className="lead-x">Want the full picture? Download my resume for my education, projects, technical skills and certificates in one place.</p>
      <div className="d-flex gap-3 flex-wrap mt-4"><Button as="a" className="btn-red" href="Sivaprasad_C_Resume.pdf" download="Sivaprasad_C_Resume.pdf">Download Resume ↓</Button>
        <Button as="a" variant="outline-light" className="btn-ghost" href="Sivaprasad_C_Resume.pdf" target="_blank" rel="noreferrer">View online ↗</Button></div></Col>
    <Col lg={6} className="rv"><a className="card-x resume" href="Sivaprasad_C_Resume.pdf" download="Sivaprasad_C_Resume.pdf" onMouseMove={spot}>
      <span className="pdf">PDF</span><div><h3>Sivaprasad C · Resume</h3><p>Full Stack Developer · MCA Student</p><em>PDF · 2 pages · 99 KB</em></div><span className="dl">↓</span></a>
      <div className="chips mt-3">{['Education','Projects','Technical Skills','Certificates','Hobbies'].map(t=><span key={t}>{t}</span>)}</div></Col></Row></Sec>

  <Sec id="contact" no="08" title="Get In Touch"><Contact/></Sec>

  <footer className="foot">© {new Date().getFullYear()} Sivaprasad C · Built with React, Bootstrap & GSAP</footer></>);
}
