import {useEffect,useRef,useState} from 'react';
import {Container,Row,Col,Navbar,Nav,Button,Form} from 'react-bootstrap';
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'; import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

const GH='https://github.com/sivaprasadc342-wq', EMAIL='sivaprasadc342@gmail.com', LI='https://www.linkedin.com/in/sivaprasad-c-72427b338/', INFONIX='https://www.infonixsolutionstdpa.com/', COLLEGE='https://santhigiricollege.ac.in/', SCHOOL='https://www.facebook.com/sghssmuthalakodam6017/';
const NAV=[['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['education','Education'],['certificates','Certificates'],['services','Services'],['resume','Resume'],['contact','Contact']];
const SKILLS=[['PHP',85],['MySQL',80],['HTML / CSS / JavaScript',80],['Python',75],['Java',75],['Laravel / Django',70],['C / C++',65]];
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
['Deloitte','Data Analytics Job Simulation (Forage)','Deloitte_Data_Analytics.jpg','Deloitte_Data_Analytics_thumb.jpg'],
['HP LIFE','AI for Beginners','HP_LIFE_AI_for_Beginners.pdf','HP_LIFE_AI_for_Beginners_thumb.jpg'],
['GitHub Copilot','Introduction to Prompt Engineering with GitHub Copilot','Prompt_Engineering_GitHub_Copilot.pdf','Prompt_Engineering_GitHub_Copilot_thumb.jpg'],
['NPTEL','Cloud Computing'],['NPTEL','Programming in Java'],['Add-on Course','Core Python Tkinter (30 hours)']];
const ROLES=['Full Stack Developer','PHP & Laravel Engineer','Python & Django Builder','MySQL Database Designer'];
const FLOAT=['PHP','Django','Laravel','MySQL','React'];
const Typer=()=>{const [t,setT]=useState('');useEffect(()=>{let r=0,c=0,del=false,id;const tick=()=>{const w=ROLES[r];c+=del?-1:1;setT(w.slice(0,c));let d=del?35:75;if(!del&&c===w.length){del=true;d=1400}else if(del&&c===0){del=false;r=(r+1)%ROLES.length;d=350}id=setTimeout(tick,d)};id=setTimeout(tick,2600);return()=>clearTimeout(id)},[]);return<>{t}<b className="caret"/></>};
const Pic=({src,alt})=>{const [ok,setOk]=useState(true);return ok?<img className="edu-img" src={src} alt={alt} loading="lazy" onError={()=>setOk(false)}/>:<div className="edu-img ph">{alt.split(' ').slice(0,2).map(w=>w[0]).join('')}</div>};
const SERVICES=[['01','Full-Stack Web Development','Database-driven sites and apps with PHP / Laravel or Python / Django.'],['02','Responsive Front-End','Clean, mobile-first interfaces with HTML, CSS, JavaScript and Bootstrap.'],['03','Database Design','MySQL schemas, queries and data models built for real workloads.'],['04','ML & Data Prototypes','Python models with Pandas, Scikit-learn and XGBoost.']];
const INTERESTS=[['Mobile Tech','Exploring mobile technologies and gadgets'],['Prompt Engineering','Exploring how to get more from AI tools'],['Machine Learning','Building and evaluating prediction models']];

const Sec=({id,no,title,children})=>(<section id={id} className="sec"><Container>
  <div className="sec-h rv"><span className="no">{no}</span><h2>{title}</h2><i/></div>{children}</Container></section>);
const spot=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--y',e.clientY-r.top+'px');};

export default function App(){
  const [active,setActive]=useState('home'); const lenis=useRef(null);
  const go=(e,id)=>{e.preventDefault();lenis.current.scrollTo('#'+id,{duration:1.6,offset:-10});};
  useEffect(()=>{
    const l=new Lenis({lerp:.08}); lenis.current=l; l.on('scroll',ScrollTrigger.update);
    const tick=t=>l.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    const ctx=gsap.context(()=>{
      l.stop(); const cn={v:0};
      gsap.timeline().to(cn,{v:100,duration:1.4,ease:'power2.inOut',onUpdate:()=>{const n=document.querySelector('.ld-n');if(n)n.textContent=Math.round(cn.v)}})
        .to('.loader',{yPercent:-100,duration:.9,ease:'power4.inOut',onComplete:()=>{document.querySelector('.loader').style.display='none';l.start();}})
        .from('.bigword',{opacity:0,scale:1.15,duration:1.6,ease:'power3.out'},'-=.5')
        .from('.photo img',{yPercent:18,opacity:0,duration:1.4,ease:'power4.out'},'<.1')
        .from('.script .hl',{yPercent:110,duration:.9,ease:'power4.out'},'-=1.1')
        .from('.ch',{yPercent:120,rotate:10,duration:.9,stagger:.045,ease:'power4.out'},'-=.8')
        .from('.fade',{y:30,opacity:0,stagger:.1,duration:.9,ease:'power3.out'},'-=.5');
      gsap.to('.bigword',{yPercent:-30,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
      gsap.to('.photo',{yPercent:10,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
      gsap.set('.rv',{opacity:0,y:50});
      ScrollTrigger.batch('.rv',{start:'top 92%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.9,stagger:.12,ease:'power3.out',overwrite:true})});
      gsap.utils.toArray('.sec-h i').forEach(el=>gsap.from(el,{scaleX:0,transformOrigin:'0 50%',duration:1.4,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
      gsap.utils.toArray('.bar i').forEach(el=>gsap.fromTo(el,{width:0},{width:el.dataset.v+'%',duration:1.5,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 95%'}}));
      gsap.utils.toArray('.cnt').forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.v,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 95%'},onUpdate:()=>{el.textContent=Math.round(o.v)}});});
      gsap.to('.prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
      NAV.forEach(([id])=>ScrollTrigger.create({trigger:'#'+id,start:'top 55%',end:'bottom 55%',onToggle:s=>s.isActive&&setActive(id)}));
    });
    let mag=null; const mv=e=>{const t=e.target.closest?e.target:document.body, nx=e.clientX/innerWidth-.5;
      gsap.to('.cur',{x:e.clientX,y:e.clientY,scale:t.closest('a,button,.card-x')?3:1,duration:.35,ease:'power3.out'});
      gsap.to('.photo',{x:nx*30,duration:1,ease:'power3.out'}); gsap.to('.bigword',{x:nx*-50,duration:1.2,ease:'power3.out'});
      const b=t.closest('.btn-red,.btn-ghost');
      if(b){const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.3,duration:.3});mag=b;}
      else if(mag){gsap.to(mag,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'});mag=null;}};
    window.addEventListener('mousemove',mv);
    return()=>{window.removeEventListener('mousemove',mv);ctx.revert();gsap.ticker.remove(tick);l.destroy();};
  },[]);
  const send=e=>{e.preventDefault();const f=new FormData(e.target);
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(f.get('s')||'Portfolio enquiry')}&body=${encodeURIComponent(f.get('m')+'\n\n'+f.get('n')+' ('+f.get('e')+')')}`;};
  return(<>
  <div className="loader"><span>SIVAPRASAD C</span><b className="ld-n">0</b></div><div className="prog"/><div className="cur"/>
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

  <Sec id="skills" no="02" title="Expertise"><Row className="g-5">
    <Col lg={7}>{SKILLS.map(([n,v])=><div className="rv skill" key={n}><div className="d-flex justify-content-between"><span>{n}</span><span className="red">{v}%</span></div><div className="bar"><i data-v={v}/></div></div>)}</Col>
    <Col lg={5} className="rv"><h5 className="mini">Tools & concepts</h5><div className="chips">{['Git','GitHub','WAMP Server','Pandas','NumPy','Scikit-learn','XGBoost','Flask','OOP','DBMS','Web App Development','Prompt Engineering'].map(t=><span key={t}>{t}</span>)}</div></Col></Row></Sec>

  <Sec id="projects" no="03" title="Selected Projects"><Row className="g-4">
    {PROJECTS.map(([t,d,s,k,u],i)=><Col md={6} lg={4} key={t} className="rv"><a className="card-x" href={u} target="_blank" rel="noreferrer" onMouseMove={spot}>
      <span className="num">{String(i+1).padStart(2,'0')}</span><small>{k}</small><h3>{t}</h3><p>{d}</p><em>{s}</em><span className="arr">View ↗</span></a></Col>)}
  </Row><p className="rv mt-4 muted">More on <a className="red" href={GH} target="_blank" rel="noreferrer">GitHub →</a></p></Sec>

  <Sec id="education" no="04" title="Education"><div className="tl">{EDU.map(([t,i,y,n,u,img,l],k)=><div className="tl-i rv" key={t+k}><span className="yr">{y}</span><div className="tl-b">
      {img&&<a href={u} target="_blank" rel="noreferrer" className="edu-pic"><Pic src={img} alt={i.split(',')[0]}/></a>}
      <div><h4>{t}</h4><p className="muted">{i}</p>{n&&<span className="pill">{n}</span>} <a className="edu-l" href={u} target="_blank" rel="noreferrer">{l}</a></div></div></div>)}</div></Sec>

  <Sec id="certificates" no="05" title="Certifications"><Row className="g-4">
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

  <Sec id="contact" no="08" title="Contact"><Row className="g-5">
    <Col lg={5} className="rv"><ul className="facts">
      <li><span>Email</span><a href={'mailto:'+EMAIL}>{EMAIL}</a></li><li><span>Phone</span><a href="tel:+919447547012">+91 94475 47012</a></li>
      <li><span>Location</span>Muthalakodam, Thodupuzha, Kerala</li>
      <li><span>LinkedIn</span><a href={LI} target="_blank" rel="noreferrer">linkedin.com/in/sivaprasad-c</a></li>
      <li><span>Internship</span><a href={INFONIX} target="_blank" rel="noreferrer">Infonix Solution, Thodupuzha</a></li>
      <li><span>GitHub</span><a href={GH} target="_blank" rel="noreferrer">github.com/sivaprasadc342-wq</a></li></ul></Col>
    <Col lg={7} className="rv"><Form onSubmit={send}><Row className="g-3">
      <Col md={6}><Form.Control name="n" placeholder="Your name" required/></Col><Col md={6}><Form.Control name="e" type="email" placeholder="Your email" required/></Col>
      <Col xs={12}><Form.Control name="s" placeholder="Subject"/></Col><Col xs={12}><Form.Control as="textarea" rows={5} name="m" placeholder="Message" required/></Col>
      <Col xs={12}><Button type="submit" className="btn-red">Send message →</Button></Col></Row></Form></Col></Row></Sec>

  <footer className="foot">© {new Date().getFullYear()} Sivaprasad C · Built with React, Bootstrap & GSAP</footer></>);
}
