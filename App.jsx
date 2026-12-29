import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, Lock, Music2, Sparkles, Terminal } from 'lucide-react';

const chapters = [
  { id:'00', eyebrow:'BOOT SEQUENCE', title:'A little story is loading…', intro:'Some connections begin with a simple hello. This one deserves its own little corner of the internet.', kind:'terminal' },
  { id:'01', eyebrow:'THE BEGINNING', title:'Where it all started', intro:'Two people crossed paths through Team Devpost — connected by technology, ideas, and the excitement of building things.', body:'What began as conversations around projects and hackathons slowly became conversations I found myself looking forward to. Somewhere between the technical discussions and everyday chats, this connection started feeling a little more special.', note:'Not every meaningful beginning announces itself. Sometimes, it just quietly happens.' },
  { id:'02', eyebrow:'GETTING TO KNOW YOU', title:'The little things that make you, you', intro:'A few things I have come to know about you along the way.', kind:'profile' },
  { id:'03', eyebrow:'A LITTLE REALISATION', title:'Somewhere along the way…', intro:'I realised I was looking forward to our conversations more than I expected.', body:'I started wanting to know you beyond the usual conversations — your thoughts, your dreams, the little things that make you smile, and the person you are becoming. I did not want to keep that feeling to myself, so I chose to be honest about it.', note:'No dramatic claims. Just an honest feeling, shared with care.' },
  { id:'04', eyebrow:'RELATIONSHIP CONFIGURATION', title:'What a relationship means to me', intro:'Not a perfect story or a list of expectations. Just two people choosing to show up for each other.', kind:'values' },
  { id:'05', eyebrow:'THE FINAL QUESTION', title:'Chapter 05 — The Final Question', intro:'One honest question, asked with care. Whatever your answer, your comfort and feelings matter.', kind:'question' }
];

const profile = [
  { icon:'♡', title:'Personality & warmth', text:'Caring, thoughtful and appreciative of genuine efforts. You value meaningful conversations, remember little details and make people feel heard. I admire the warmth you bring to the people close to you.' },
  { icon:'⌘', title:'Ambitions & independence', text:'You have goals of your own and are working towards building your career, while balancing work, friends and family. I admire your independence and the way you make space for your own journey.' },
  { icon:'✦', title:'Interests & little joys', text:'You enjoy nature, sunsets, greenery, flowers and your terrace plants — along with badminton, squash, pool, drawing, movies and music. I like how you find happiness in both new experiences and simple things.' },
  { icon:'♫', title:'Likes & preferences', text:'You enjoy Arijit Singh and movies like Jab We Met, Sanam Teri Kasam and Vivah. You appreciate caring, attentive gestures, good conversations and people who make an effort to understand you.' },
  { icon:'◇', title:'Values & mindset', text:'Trust, respect, care and personal space matter to you. You value people who are genuine and considerate, while keeping your own individuality and making time for the things and people important to you.' }
];

const values = [
  ['Trust & loyalty','Being honest, dependable and consistent with each other.'],
  ['Open communication','Talking things through instead of expecting the other person to guess.'],
  ['Care & affection','Showing up in small, thoughtful ways — not only through big gestures.'],
  ['Space & respect','Having room to be ourselves, pursue our goals and maintain our individuality.'],
  ['Growing together','Supporting each other’s ambitions and making genuine efforts, one day at a time.']
];

function ProposalScene({ accepted }) {
  return <div className={`cinema-scene ${accepted ? 'accepted-scene' : 'proposal-scene'}`} aria-label={accepted ? 'Illustration of a couple embracing and walking together' : 'Illustration of a boy proposing to a girl'}>
    <div className="scene-sky"><span>✦</span><span>·</span><span>✧</span><span>·</span><span>✦</span></div>
    <div className="scene-moon" />
    <div className="scene-ground" />
    <div className={`scene-boy ${accepted ? 'boy-standing' : 'boy-kneeling'}`}>
      <span className="character-hair"/><span className="character-head"/><span className="character-body"/><span className="character-arm"/><span className="character-leg leg-one"/><span className="character-leg leg-two"/>
      {!accepted && <span className="tiny-flower">✿</span>}
    </div>
    <div className={`scene-girl ${accepted ? 'girl-close' : ''}`}>
      <span className="character-hair"/><span className="character-head"/><span className="character-body"/><span className="character-arm"/><span className="character-leg leg-one"/><span className="character-leg leg-two"/>
    </div>
    {accepted && <div className="joined-hands">♡</div>}
    <div className="scene-caption">{accepted ? 'A new chapter, together' : 'A little courage. One honest question.'}</div>
  </div>;
}

function App() {
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState(0);
  const [finalStage, setFinalStage] = useState('proposal');
  const [typed, setTyped] = useState('');

  const [soundOn, setSoundOn] = useState(false);
  const ctxRef=useRef(null), masterRef=useRef(null), timerRef=useRef(null), startedRef=useRef(false), stepRef=useRef(0);
  const profiles=[
    {bpm:72,p:.19,pad:.10,g:0,v:0,h:0,m:[523,587,659,587,523,494,440,494,523,659,587,523,494,440,392,440]},
    {bpm:76,p:.18,pad:.09,g:.13,v:.035,h:.035,m:[523,659,698,659,587,659,784,659,523,587,659,784,698,659,587,523]},
    {bpm:78,p:.19,pad:.10,g:.03,v:.15,h:0,m:[659,698,784,880,784,698,659,587,659,784,880,988,880,784,698,659]},
    {bpm:80,p:.20,pad:.14,g:.02,v:.19,h:0,m:[698,784,880,988,880,784,698,659,698,784,880,1047,988,880,784,698]},
    {bpm:82,p:.22,pad:.17,g:0,v:.23,h:0,m:[659,784,880,1047,988,880,784,698,784,880,988,1175,1047,988,880,784]}
  ];
  const chords=[[130.81,164.81,196,261.63],[110,130.81,164.81,220],[87.31,110,130.81,174.61],[98,123.47,146.83,196]];
  const note=(ctx,f,t,d,v,kind='p')=>{
    if(v<=0)return;
    const o=ctx.createOscillator(),g=ctx.createGain(),filter=ctx.createBiquadFilter();
    o.type=kind==='v'||kind==='s'?'sawtooth':'triangle';o.frequency.setValueAtTime(f,t);
    filter.type=kind==='g'?'highpass':'lowpass';filter.frequency.value=kind==='g'?480:kind==='v'?2200:kind==='s'?1200:2800;
    const attack=kind==='v'||kind==='s'?.28:kind==='g'?.008:.018;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.min(.72,v*2.8),t+attack);
    if(kind==='p'||kind==='g')g.gain.exponentialRampToValueAtTime(Math.max(.0001,v*.75),t+Math.min(d*.45,.4));
    g.gain.setValueAtTime(Math.max(.0001,v*(kind==='g'?.35:kind==='p'?.5:.8)),t+Math.max(attack+.02,d*.72));g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(filter);filter.connect(g);g.connect(masterRef.current);
    if(kind==='v'){const l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=5.2;lg.gain.value=4;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.03);}
    o.start(t);o.stop(t+d+.04);
  };
  const startMusic=(index,stage='proposal')=>{
    const ctx=ctxRef.current;if(!ctx||!masterRef.current||!startedRef.current)return;
    if(timerRef.current)clearInterval(timerRef.current);
    const chapter=Math.max(0,Math.min(index-1,4)),pr=profiles[chapter],beat=60/pr.bpm,mg=masterRef.current.gain,now=ctx.currentTime;
    mg.cancelScheduledValues(now);mg.setTargetAtTime(stage==='accepted'||stage==='more-time'?.65:1.25,now,.35);stepRef.current=0;
    const tick=()=>{
      const n=stepRef.current++,bar=Math.floor(n/4)%4,t=ctx.currentTime+.035;
      if(n%4===0)chords[bar].forEach((f,i)=>{note(ctx,f,t,beat*3.7,pr.pad*(i===0?.42:.28),'s');note(ctx,f*2,t+.02,beat*1.6,pr.p*.18);});
      const m=pr.m[n%pr.m.length];if(chapter!==0||n%2===0)note(ctx,m,t,beat*(chapter===4?1.5:1.2),pr.p);
      if(pr.g&&n%2===0)note(ctx,chords[bar][(Math.floor(n/2)%3)+1],t+.02,beat*1.5,pr.g,'g');
      if(pr.v&&n%2===0)note(ctx,m*.5,t+.04,beat*2,pr.v,'v');
      if(pr.h&&n%4===0){note(ctx,65.41,t,.15,pr.h);note(ctx,65.41,t+.21,.13,pr.h*.7);}
      if(chapter===4&&n===15){mg.setTargetAtTime(.045,ctx.currentTime+beat*.6,.8);clearInterval(timerRef.current);timerRef.current=null;}
    };
    tick();timerRef.current=window.setInterval(tick,beat*1000);
  };
  const initialiseMusic=async()=>{
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      if(!ctxRef.current){const c=new AC(),comp=c.createDynamicsCompressor(),master=c.createGain();
        comp.threshold.value=-15;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.006;comp.release.value=.25;
        master.gain.value=1.35;comp.connect(master);master.connect(c.destination);ctxRef.current=c;masterRef.current=master;}
      await ctxRef.current.resume();startedRef.current=true;setSoundOn(true);startMusic(active,finalStage);
      const ping=ctxRef.current.createOscillator(),pg=ctxRef.current.createGain();ping.type='sine';ping.frequency.value=659.25;pg.gain.setValueAtTime(.0001,ctxRef.current.currentTime);pg.gain.exponentialRampToValueAtTime(.18,ctxRef.current.currentTime+.04);pg.gain.exponentialRampToValueAtTime(.0001,ctxRef.current.currentTime+.42);ping.connect(pg);pg.connect(ctxRef.current.destination);ping.start();ping.stop(ctxRef.current.currentTime+.44);
    }catch{}
  };
  useEffect(()=>{
    const start=()=>{if(startedRef.current)return;initialiseMusic();window.removeEventListener('pointerdown',start);window.removeEventListener('keydown',start);};
    window.addEventListener('pointerdown',start,{passive:true});window.addEventListener('keydown',start);
    return()=>{window.removeEventListener('pointerdown',start);window.removeEventListener('keydown',start);};
  },[]);
  useEffect(()=>{if(soundOn)startMusic(active,finalStage);},[active,finalStage,soundOn]);
  useEffect(()=>()=>{if(timerRef.current)clearInterval(timerRef.current);if(ctxRef.current&&ctxRef.current.state!=='closed')ctxRef.current.close();},[]);
  const playCelebration = () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, i) => {
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.12 + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.75);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + i * 0.12); osc.stop(now + i * 0.12 + 0.8);
      });
      window.setTimeout(() => ctx.close(), 1400);
    } catch {}
  };

  const goTo = (index) => {
    setActive(index);
    setFinalStage('proposal');
  };
  const next = () => goTo(Math.min(active + 1, chapters.length - 1));
  const prev = () => goTo(Math.max(active - 1, 0));
  const chapter = chapters[active];

  return <main className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#" onClick={e => {e.preventDefault();goTo(0);setStarted(false);}}>
        <span className="brand-mark"><Heart size={15} fill="currentColor" /></span>
        <span>relationship<span className="brand-dot">.exe</span></span>
      </a>
      <div className="top-actions">
        <span className="status"><i /> PRIVATE LITTLE SPACE</span>
        <div className={`icon-button soundtrack-indicator ${soundOn ? 'sound-active' : ''}`} aria-label="Background soundtrack starts automatically after your first interaction">
          <Music2 size={16}/><span className="sound-label">ORIGINAL SOUNDTRACK</span>
        </div>
      </div>
    </header>

    {!started ? <section className="welcome">
      <div className="welcome-orbit"><div className="orbit-dot" /><Heart className="orbit-heart" size={35} strokeWidth={1.2}/></div>
      <div className="terminal-card">
        <div className="terminal-head"><div className="traffic"><i/><i/><i/></div><span><Terminal size={13}/> welcome.sh</span><Lock size={13}/></div>
        <div className="terminal-body">
          <p className="muted-code"># a small project, with a big feeling</p>
          <p><span className="prompt">guest@our-story ~ $</span> ./start-the-story</p>
          <h1>For <em>Tanisha.</em></h1>
          <p className="terminal-copy">A collection of thoughts, little details, and a question I wanted to ask you in a different way.</p>
          <button className="primary-button" onClick={() => { initialiseMusic(); setStarted(true); }}>Open our story <ArrowRight size={16}/></button>
          <p className="terminal-foot">INITIALIZING SOMETHING MEANINGFUL <span>•••</span></p>
        </div>
      </div>
      <p className="welcome-caption">Made with a little technology & a lot of sincerity.</p>
    </section> : <section className="story-layout">
      <aside className="sidebar">
        <div className="sidebar-label">THE STORY FILE</div>
        <div className="progress-track"><span style={{width:`${((active+1)/chapters.length)*100}%`}} /></div>
        <nav>
          {chapters.map((c,i)=><button key={c.id} className={`chapter-link ${active===i?'selected':''} ${active>i?'completed':''}`} onClick={()=>goTo(i)}>
            <span className="chapter-index">{c.id}</span><span className="chapter-name">{['System initialization','Where it began','Getting to know you','Unexpected feelings','What matters to me','The Final Question'][i]}</span>{active===i&&<span className="active-dot"/>}
          </button>)}
        </nav>
        <div className="sidebar-bottom"><Heart size={13} fill="currentColor"/> <span>one chapter at a time</span></div>
      </aside>

      <article className="chapter-content" key={chapter.id}>
        <div className="mobile-progress"><span>CHAPTER {chapter.id} / 05</span><span>{Math.round(((active+1)/6)*100)}%</span></div>
        <div className="chapter-eyebrow"><span className="eyebrow-line"/>{chapter.eyebrow}</div>
        {active===0 ? <div className="chapter-inner">
          <div className="mini-terminal"><div className="mini-terminal-head"><span><Terminal size={13}/> system.log</span><span>LIVE</span></div>
            <p><b>$</b> booting memory module...</p><p><b>$</b> loading shared moments...</p><p><b>$</b> checking for something special...</p><p className="success-line"><b>$</b> {typed}<span className="cursor">▍</span></p>
          </div>
          <h1 className="chapter-title">{chapter.title}</h1><p className="chapter-intro">{chapter.intro}</p>
          <div className="initializing"><Sparkles size={15}/> <span>Ready when you are.</span></div>
        </div> : <>
          <h1 className="chapter-title">{chapter.title}</h1>
          <p className="chapter-intro">{chapter.intro}</p>
          {chapter.kind==='profile' && <div className="profile-grid">{profile.map((p,i)=><section className="profile-card" key={p.title}><div className="profile-icon">{p.icon}</div><div><span className="card-number">0{i+1} / 05</span><h3>{p.title}</h3><p>{p.text}</p></div></section>)}</div>}
          {chapter.kind==='values' && <div className="values-list">{values.map((v,i)=><div className="value-row" key={v[0]}><span className="value-number">0{i+1}</span><div><h3>{v[0]}</h3><p>{v[1]}</p></div><Heart size={14}/></div>)}</div>}
          {chapter.kind==='question' && <div className="question-panel final-question-panel">
            {finalStage==='proposal' ? <>
              <div className="chapter-video-wrap"><p className="video-kicker">A LITTLE MOMENT BEFORE THE QUESTION</p><video className="chapter-video" src="https://www.dropbox.com/scl/fi/0esznxl1rl20tlv36skae/video1.mp4?rlkey=6bbkmzbmcsb8r7d3xj6n71ppq&raw=1" controls autoPlay playsInline preload="auto" /></div>
              <div className="proposal-copy"><p className="question-kicker">A QUESTION, WITH NO PRESSURE</p><h2>Tanisha, will you be<br/><em>in a relationship with me?</em></h2><p className="proposal-subcopy">I would love to explore this with you — with honesty, patience, trust and plenty of little moments along the way.</p></div>
              <ProposalScene accepted={false}/>
              <div className="choice-list final-choice-list">
                <button className="choice yes-choice" onClick={()=>{playCelebration();setFinalStage('accepted');}}><span>01</span>Yes ❤️<ArrowUpRight size={15}/></button>
                <button className="choice" onClick={()=>setFinalStage('more-time')}><span>02</span>Let’s understand each other more first<ArrowUpRight size={15}/></button>
              </div>
            </> : finalStage==='accepted' ? <div className="accepted-content">
              <div className="celebration-mark">♡</div><p className="question-kicker">A NEW CHAPTER BEGINS</p><h2>Congratulations!<br/><em>It's a yes. ❤️</em></h2>
              <p className="accepted-message">Two people, one beautiful beginning, and countless memories waiting to be made. Let's make this journey meaningful — together.</p>
              <video className="chapter-video accepted-video" src="https://www.dropbox.com/scl/fi/viec3y9hgnhszfq50lrk0/video2.mp4?rlkey=72asfz6e9jlhvris62gcjse17&raw=1" controls autoPlay playsInline preload="auto" />
              <ProposalScene accepted={true}/>
              <p className="final-signoff">And this is where our next chapter begins…</p>
              <button className="back-button replay-button" onClick={()=>setFinalStage('proposal')}>Replay this moment <ArrowLeft size={14}/></button>
            </div> : <div className="more-time-content">
              <div className="celebration-mark gentle-mark">♡</div><p className="question-kicker">TAKE ALL THE TIME YOU NEED</p><h2>That's completely okay.</h2>
              <p className="accepted-message">Some beautiful stories deserve time. Let's keep understanding each other, one moment at a time. No pressure, no expectations.</p>
              <button className="back-button replay-button" onClick={()=>setFinalStage('proposal')}>Back to the question <ArrowLeft size={14}/></button>
            </div>}
          </div>}
          {!chapter.kind && <div className="story-copy"><p>{chapter.body}</p><blockquote>{chapter.note}</blockquote></div>}
        </>}
        <div className="chapter-footer">
          <span className="footer-note"><Lock size={12}/> Just a little story, shared privately</span>
          <div className="nav-buttons">{active>0&&<button className="back-button" onClick={prev}><ArrowLeft size={15}/> Back</button>}{active<5&&<button className="next-button" onClick={next}>Next chapter <ArrowRight size={15}/></button>}{active===5&&<button className="back-button" onClick={()=>{goTo(0);}} >Read again <ArrowLeft size={15}/></button>}</div>
        </div>
      </article>
      <div className="page-decoration">A STORY IN PROGRESS <span>✳</span></div>
    </section>}
    <footer className="site-footer"><span>BUILT WITH SINCERITY</span><span>© OUR NEXT CHAPTER</span><span>NO RUSH. NO EXPECTATIONS.</span></footer>
  </main>
}

export default App;
