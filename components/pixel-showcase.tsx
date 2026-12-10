'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, AudioLines, BrainCircuit, Check, ChevronDown, Code2, Command, ExternalLink, Headphones, Mic, MicOff, Plus, Send, ShieldCheck, Sparkles, Terminal, Volume2, WandSparkles, Workflow, X } from 'lucide-react'

type ChatMessage = { role: 'pixel' | 'you'; text: string; time: string }

const initialMessages: ChatMessage[] = [
  { role: 'pixel', text: 'Hey there. I’m Pixel — your desktop assistant. What can I help with?', time: '09:41' },
]
const suggestions = ['Hello Pixel', 'What time is it?', 'Open Google', 'Calculate 25 + 10', 'Explain Data Engineering']
const stages = [
  { title: 'Core & GUI', status: 'Complete', description: 'A modular Python foundation, Tkinter interface, and a helpful command layer.', items: ['Object-oriented core', 'Tkinter desktop GUI', 'Time, date & calculator', 'Website commands'] },
  { title: 'Voice integration', status: 'Complete', description: 'Talk naturally with microphone input, speech recognition, and spoken responses.', items: ['Microphone input', 'Speech-to-text', 'Text-to-speech', 'Listening states'] },
  { title: 'AI intelligence', status: 'In progress', description: 'The next layer: language understanding and richer, context-aware assistance.', items: ['AI provider integration', 'Natural language understanding', 'Tool calling', 'Conversation memory'] },
]
const workflow = [
  { icon: Mic, title: 'Input', description: 'Speak into the microphone or type a command in the desktop GUI.' },
  { icon: AudioLines, title: 'Speech recognition', description: 'SpeechRecognition turns spoken audio into text the assistant can understand.' },
  { icon: Command, title: 'Assistant core', description: 'The core class routes the request to a matching command or service.' },
  { icon: Workflow, title: 'Command or AI', description: 'Existing commands use modular services. AI integration is in development.' },
  { icon: Sparkles, title: 'Response', description: 'Pixel prepares a useful response for the interface and voice output.' },
  { icon: Volume2, title: 'GUI & voice', description: 'The Tkinter GUI displays the result; text-to-speech can speak it aloud.' },
]
const technologies = [
  { name: 'Python', detail: 'Assistant runtime', mark: 'Py', color: 'blue' },
  { name: 'Tkinter', detail: 'Desktop interface', mark: 'Tk', color: 'cyan' },
  { name: 'SpeechRecognition', detail: 'Voice input', mark: 'SR', color: 'violet' },
  { name: 'PyAudio', detail: 'Microphone audio', mark: 'Pa', color: 'blue' },
  { name: 'Text-to-Speech', detail: 'Spoken responses', mark: 'Tt', color: 'cyan' },
  { name: 'Hugging Face', detail: 'Planned AI provider', mark: 'H', color: 'violet' },
]

function getReply(raw: string) {
  const text = raw.toLowerCase().trim()
  if (/\b(hello|hi|hey)\b/.test(text)) return 'Hello! I’m right here. Try asking for the time, a calculation, or a website.'
  if (text.includes('time')) return `It’s ${new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date())} on your device. (Demo response)`
  if (text.includes('date') || text.includes('today')) return `Today is ${new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}. (Demo response)`
  if (text.includes('open google')) return 'In the desktop app, Pixel can open websites. This web demo won’t navigate away — but Google would be the destination.'
  const calculation = text.match(/calculate\s+(-?\d+(?:\.\d+)?)\s*([+*/-])\s*(-?\d+(?:\.\d+)?)/)
  if (calculation) {
    const a = Number(calculation[1]), b = Number(calculation[3])
    const result = calculation[2] === '+' ? a + b : calculation[2] === '-' ? a - b : calculation[2] === '*' ? a * b : b === 0 ? null : a / b
    return result === null ? 'Division by zero is undefined. Try another calculation.' : `${a} ${calculation[2]} ${b} = ${result}. (Demo calculation)`
  }
  if (text.includes('data engineering')) return 'Data engineering builds the systems that collect, transform, and deliver reliable data — from pipelines and warehouses to the platforms that power analytics. (Demo response, not an AI model)'
  if (text.includes('help')) return 'Try “What time is it?”, “Open Google”, or “Calculate 25 + 10”. This interactive showcase simulates a few product commands.'
  return 'I can demonstrate greetings, time and date, website commands, and basic arithmetic. Broader natural-language AI is planned, not connected in this demo.'
}

function Orb({ small = false, active = false }: { small?: boolean; active?: boolean }) {
  return <div className={`pixel-orb ${small ? 'pixel-orb-small' : ''} ${active ? 'pixel-orb-active' : ''}`} aria-label="Animated Pixel orb" role="img"><div className="orb-core" /><div className="orb-glint" /><div className="orb-ring orb-ring-one" /><div className="orb-ring orb-ring-two" /></div>
}

function Demo() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [status, setStatus] = useState<'Ready' | 'Listening' | 'Processing' | 'Speaking'>('Ready')
  const [busy, setBusy] = useState(false)
  const sendMessage = (value = input) => {
    const text = value.trim()
    if (!text || busy) return
    const stamp = new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(new Date())
    setBusy(true); setStatus('Processing'); setInput('')
    setMessages((current) => [...current, { role: 'you', text, time: stamp }])
    window.setTimeout(() => {
      setStatus('Speaking')
      setMessages((current) => [...current, { role: 'pixel', text: getReply(text), time: new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(new Date()) }])
      window.setTimeout(() => { setStatus('Ready'); setBusy(false) }, 850)
    }, 550)
  }
  const toggleListen = () => {
    if (status === 'Listening') { setStatus('Ready'); return }
    setStatus('Listening')
    window.setTimeout(() => { setStatus((current) => current === 'Listening' ? 'Ready' : current) }, 1800)
  }
  return (
    <div className="demo-shell" id="demo">
      <div className="demo-topbar"><div className="window-dots"><i /><i /><i /></div><div className="demo-window-title"><span className="pixel-mark mini">P</span> Pixel <span className="demo-version">DESKTOP PREVIEW</span></div><button className="icon-button clear-button" onClick={() => { setMessages(initialMessages); setStatus('Ready') }} aria-label="Clear conversation"><X size={15} /></button></div>
      <div className="demo-layout">
        <div className="chat-main">
          <div className="demo-status-row"><span className={`status-dot ${status.toLowerCase()}`} /><span>{status}</span><span className="demo-separator">·</span><span className="demo-muted">Interactive web demo</span></div>
          <div className="chat-transcript" aria-live="polite">
            {messages.map((message, index) => <div className={`chat-message ${message.role}`} key={`${index}-${message.time}`}><div className="message-avatar">{message.role === 'pixel' ? <span className="pixel-mark mini">P</span> : 'Y'}</div><div className="message-content"><div className="message-meta"><strong>{message.role === 'pixel' ? 'Pixel' : 'You'}</strong><time>{message.time}</time></div><p>{message.text}</p></div></div>)}
            {busy && <div className="chat-message pixel"><div className="message-avatar"><span className="pixel-mark mini">P</span></div><div className="typing-indicator" aria-label="Pixel is responding"><i /><i /><i /></div></div>}
          </div>
          <div className="demo-suggestions"><span>TRY A COMMAND</span>{suggestions.slice(1, 4).map((suggestion) => <button key={suggestion} onClick={() => sendMessage(suggestion)} disabled={busy}>{suggestion}</button>)}</div>
          <form className="demo-composer" onSubmit={(event) => { event.preventDefault(); sendMessage() }}><button type="button" aria-label={status === 'Listening' ? 'Stop listening demo' : 'Simulate microphone'} className={`mic-button ${status === 'Listening' ? 'is-listening' : ''}`} onClick={toggleListen}><Mic size={17} /></button><label className="sr-only" htmlFor="demo-input">Ask Pixel a demo command</label><input id="demo-input" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask Pixel something…" /><button type="submit" className="send-button" disabled={!input.trim() || busy} aria-label="Send message"><Send size={16} /></button></form>
          <p className="demo-disclaimer"><MicOff size={12} /> No microphone access · Not connected to the Python app</p>
        </div>
        <aside className="demo-side"><div className="side-orb-wrap"><Orb small active={status === 'Listening' || status === 'Speaking'} /><div className="side-wave" aria-hidden="true">{Array.from({ length: 21 }, (_, i) => <i key={i} />)}</div></div><span className="side-caption">YOUR ASSISTANT</span><h3>Always in your corner.</h3><p>A glimpse into Pixel’s desktop experience.</p><div className="capability-list"><div><Check size={14} /><span>Time &amp; date</span></div><div><Check size={14} /><span>Website shortcuts</span></div><div><Check size={14} /><span>Basic calculations</span></div><div className="planned-capability"><Plus size={14} /><span>AI intelligence <small>PLANNED</small></span></div></div><div className="side-footer"><span className={`status-dot ${status.toLowerCase()}`} /> System {status.toLowerCase()}</div></aside>
      </div>
    </div>
  )
}

export default function PixelShowcase() {
  const [activeStep, setActiveStep] = useState(0)
  return (
    <main className="pixel-site">
      <nav className="site-nav"><a className="brand" href="#home" aria-label="Pixel home"><span className="pixel-mark">P</span><span>pixel<span className="brand-period">.</span></span></a><div className="nav-links"><a href="#features">Capabilities</a><a href="#how-it-works">How it works</a><a href="#architecture">Architecture</a><a href="#roadmap">Roadmap</a></div><a className="nav-cta" href="#demo">Meet Pixel <ArrowRight size={14} /></a></nav>
      <section className="hero-section" id="home"><div className="hero-grid" aria-hidden="true" /><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-pulse" /> AN OPEN-SOURCE DESKTOP ASSISTANT</div><h1>Your voice.<br />Your assistant.<br /><span>Your intelligence.</span></h1><p className="hero-description">Meet Pixel — a Python-powered voice assistant for your desktop. Speak naturally, get things done, and help shape what comes next.</p><div className="hero-actions"><a href="#features" className="button-primary">Explore Pixel <ArrowDown size={15} /></a><a href="#demo" className="button-quiet"><span className="play-triangle" /> Try interactive demo</a></div><div className="hero-proof"><div className="avatar-stack"><span>Py</span><span>Tk</span><span><AudioLines size={13} /></span></div><span>Built with Python, made to feel human.</span></div></div><div className="hero-visual"><div className="orb-stage"><div className="orb-coordinate coordinate-a">PX—001 <span>VOICE CORE</span></div><div className="orb-coordinate coordinate-b">READY <span>· LISTENING FOR YOU</span></div><div className="orb-orbit orbit-a" /><div className="orb-orbit orbit-b" /><div className="orb-orbit orbit-c" /><div className="orb-center"><Orb /><div className="orb-label">PIXEL <span>ASSISTANT ONLINE</span></div></div><div className="waveform" aria-label="Animated audio waveform">{Array.from({ length: 43 }, (_, i) => <i key={i} style={{ '--bar': `${12 + ((i * 17 + i * i * 3) % 54)}px`, '--delay': `${(i % 11) * -0.09}s` } as React.CSSProperties} />)}</div><div className="floating-note note-one"><span className="note-icon"><Mic size={15} /></span><span>Voice first<small>Speak naturally</small></span></div><div className="floating-note note-two"><span className="note-icon cyan"><Command size={15} /></span><span>Smart commands<small>Right at your desktop</small></span></div></div></div><div className="hero-bottom"><div className="hero-feature"><Mic size={15} /><span>Voice interaction</span></div><div className="hero-feature"><Command size={15} /><span>Smart commands</span></div><div className="hero-feature"><Terminal size={15} /><span>Desktop GUI</span></div><div className="hero-feature planned"><BrainCircuit size={15} /><span>AI integration <small>IN DEVELOPMENT</small></span></div><a href="#demo" className="scroll-cue">SCROLL TO EXPLORE <ChevronDown size={14} /></a></div></section>

      <section className="intro-section section-wrap" id="features"><div className="section-kicker">01 — A LITTLE MORE HUMAN</div><div className="intro-heading-row"><h2>Small desktop.<br /><span>Big possibilities.</span></h2><p>Pixel brings voice interaction to your desktop — combining a friendly Tkinter interface with practical commands and a modular Python core.</p></div><div className="feature-panels"><article className="feature-panel voice-panel"><div className="panel-top"><span className="feature-icon"><Headphones size={18} /></span><span className="panel-index">VOICE / 01</span></div><div className="mini-wave">{Array.from({ length: 31 }, (_, i) => <i key={i} style={{ '--bar': `${8 + ((i * 13 + 7) % 28)}px` } as React.CSSProperties} />)}</div><h3>Talk it out.</h3><p>Microphone input, speech recognition, and spoken replies bring natural voice interaction to the desktop.</p><div className="feature-tags"><span>Speech-to-text</span><span>Text-to-speech</span></div><div className="panel-orb"><Orb small /></div></article><article className="feature-panel commands-panel"><div className="panel-top"><span className="feature-icon cyan-icon"><Command size={18} /></span><span className="panel-index">COMMANDS / 02</span></div><div className="command-list"><div><span className="command-symbol">›</span><span>“What time is it?”</span><Check size={14} /></div><div><span className="command-symbol">›</span><span>“Open Google”</span><Check size={14} /></div><div><span className="command-symbol">›</span><span>“Calculate 25 + 10”</span><Check size={14} /></div></div><h3>Less clicking.<br />More doing.</h3><p>Helpful everyday commands, routed through purpose-built services.</p><div className="feature-tags"><span>Time &amp; date</span><span>Websites</span><span>Calculator</span></div></article><article className="feature-panel intelligence-panel"><div className="panel-top"><span className="feature-icon violet-icon"><BrainCircuit size={18} /></span><span className="panel-index">AI / NEXT UP</span></div><div className="intelligence-visual"><div className="ai-node node-main"><Sparkles size={17} /></div><div className="ai-node node-small n1"><Code2 size={13} /></div><div className="ai-node node-small n2"><Workflow size={13} /></div><div className="ai-node node-small n3"><WandSparkles size={13} /></div><div className="ai-line l1" /><div className="ai-line l2" /><div className="ai-line l3" /></div><h3>More understanding.<br />On the horizon.</h3><p>AI provider integration and context-aware conversations are planned — not part of the current build.</p><div className="planned-badge"><span /> IN DEVELOPMENT</div></article></div><div className="implemented-note"><Check size={14} /><span><strong>Built today:</strong> voice integration, GUI, command handling, time, date, websites, and calculator.</span><span className="note-divider" /><BrainCircuit size={14} /><span><strong>In development:</strong> AI intelligence and provider integration.</span></div></section>

      <section className="demo-section section-wrap"><div className="demo-intro"><div className="section-kicker">02 — TAKE PIXEL FOR A SPIN</div><h2>A desktop companion,<br /><span>in a browser window.</span></h2><p>Try a few of Pixel’s command patterns. This simulation runs right here in your browser — no microphone, local app, or AI service is connected.</p><div className="demo-badges"><span><span className="live-dot" /> SIMULATED INTERACTION</span><span>NO AUDIO CAPTURE</span></div></div><Demo /></section>

      <section className="workflow-section section-wrap" id="how-it-works"><div className="section-kicker">03 — UNDER THE HOOD</div><div className="section-title-row"><h2>A thoughtful path<br />from <span>voice to action.</span></h2><p>Explore the building blocks behind a typical Pixel interaction.</p></div><div className="workflow-track">{workflow.map((step, index) => { const Icon = step.icon; return <button key={step.title} className={`workflow-step ${activeStep === index ? 'selected' : ''}`} onClick={() => setActiveStep(index)} aria-pressed={activeStep === index}><span className="workflow-icon"><Icon size={18} /></span><span className="workflow-number">0{index + 1}</span><strong>{step.title}</strong><span className="workflow-arrow">{index < workflow.length - 1 && <ArrowRight size={15} />}</span></button> })}</div><div className="workflow-detail"><div className="detail-icon"><Workflow size={19} /></div><div><span>COMPONENT 0{activeStep + 1}</span><h3>{workflow[activeStep].title}</h3><p>{workflow[activeStep].description}</p></div><div className="detail-status"><span className="status-dot ready" /> {activeStep === 3 ? 'AI IN DEVELOPMENT' : 'CURRENT ARCHITECTURE'}</div></div></section>

      <section className="architecture-section section-wrap" id="architecture"><div className="section-kicker">04 — BUILT IN LAYERS</div><div className="section-title-row"><h2>Clear by design.<br /><span>Modular by nature.</span></h2><p>Pixel’s architecture separates the interface, assistant logic, and services — making each part easier to understand and evolve.</p></div><div className="architecture-board"><div className="architecture-label"><span>PIXEL / SYSTEM MAP</span><span>PYTHON DESKTOP APP</span></div><div className="architecture-flow"><div className="arch-node gui-node"><div className="arch-icon"><Terminal size={17} /></div><div><small>01 / PRESENTATION</small><strong>GUI Layer</strong><span>Tkinter interface</span></div><div className="arch-badge shipped">IMPLEMENTED</div></div><div className="arch-connector"><i /><i /><i /><i /><i /></div><div className="arch-node assistant-node"><div className="arch-icon"><Command size={17} /></div><div><small>02 / ORCHESTRATION</small><strong>Assistant Layer</strong><span>Core Assistant class · Command handling</span></div><div className="arch-badge shipped">IMPLEMENTED</div></div><div className="arch-connector service-connector"><i /><i /><i /><i /><i /></div><div className="services-map"><div className="service-group-title"><span>SERVICES LAYER</span><span>03 / CAPABILITIES</span></div><div className="service-chips">{[['SpeechService', 'VOICE'], ['TTSService', 'VOICE'], ['TimeService', 'UTILITY'], ['DateService', 'UTILITY'], ['WebService', 'UTILITY'], ['CalculatorService', 'UTILITY']].map(([name, type]) => <div className="service-chip" key={name}><span className="service-dot" /><strong>{name}</strong><small>{type}</small></div>)}</div><div className="ai-provider"><div className="provider-icon"><BrainCircuit size={17} /></div><div><small>IN DEVELOPMENT / EXTERNAL PROVIDER</small><strong>AIService <span>→ Hugging Face Inference API</span></strong></div><span className="arch-badge planned">PLANNED</span></div></div></div><div className="architecture-foundation"><div><ShieldCheck size={15} /><span>Configuration <small>Environment variables · .env</small></span></div><div><Code2 size={15} /><span>Runtime <small>Python virtual environment</small></span></div><div><Github size={15} /><span>Version control <small>Git &amp; GitHub</small></span></div></div></div></section>

      <section className="stack-section section-wrap"><div className="section-kicker">05 — THE TOOLKIT</div><div className="section-title-row"><h2>Good tools.<br /><span>Good foundations.</span></h2><p>A familiar Python ecosystem today, with an AI provider planned for the next stage.</p></div><div className="tech-grid">{technologies.map((tech) => <div className="tech-item" key={tech.name}><span className={`tech-mark ${tech.color}`}>{tech.mark}</span><div><strong>{tech.name}</strong><span>{tech.detail}</span></div><ArrowRight size={14} /></div>)}</div><div className="security-callout"><span className="security-icon"><ShieldCheck size={18} /></span><div><strong>Secrets stay secret. Build stays clean.</strong><p>Store API tokens in environment variables and a local <code>.env</code> file. Keep <code>.env</code> in <code>.gitignore</code> so credentials never enter public source control. Use a virtual environment for isolated dependencies.</p></div><span className="security-label">ENGINEERING BASICS</span></div></section>

      <section className="roadmap-section section-wrap" id="roadmap"><div className="section-kicker">06 — THE ROAD AHEAD</div><div className="section-title-row"><h2>Built in chapters.<br /><span>Still becoming.</span></h2><p>Pixel’s progress, at a glance. The current AI stage is a work in progress — not a finished feature.</p></div><div className="roadmap-list">{stages.map((stage, index) => <article className={`roadmap-stage stage-${index + 1}`} key={stage.title}><div className="stage-marker"><span>{index < 2 ? <Check size={15} /> : <span className="marker-current" />}</span><i /></div><div className="stage-main"><div className="stage-heading"><div><span className="stage-label">STAGE 0{index + 1}</span><h3>{stage.title}</h3></div><span className={`stage-status ${index === 2 ? 'in-progress' : ''}`}><i />{stage.status}</span></div><p>{stage.description}</p><div className="stage-items">{stage.items.map((item) => <span key={item}><span />{item}</span>)}</div></div></article>)}</div><div className="future-vision"><div className="future-heading"><Sparkles size={17} /><span>FUTURE POSSIBILITIES</span><span className="future-rule" /></div><div className="future-tags">{['Personalized assistant', 'Long-term memory', 'Richer voice interaction', 'Multiple languages', 'Desktop automation', 'Custom personality', 'More integrations'].map((item) => <span key={item}>{item}<Plus size={12} /></span>)}</div><p>Ideas for what Pixel could become — not existing features.</p></div></section>

      <footer className="site-footer"><div className="footer-top"><div className="footer-brand-col"><a className="brand" href="#home"><span className="pixel-mark">P</span><span>pixel<span className="brand-period">.</span></span></a><p>A voice-first desktop assistant, made with Python and a little imagination.</p><div className="footer-built">Built with Python and curiosity.</div></div><div className="footer-links"><div><span>EXPLORE</span><a href="#features">Capabilities</a><a href="#how-it-works">How it works</a><a href="#architecture">Architecture</a><a href="#roadmap">Roadmap</a></div><div><span>THE STACK</span><a href="#architecture">Python</a><a href="#architecture">Tkinter</a><a href="#architecture">SpeechRecognition</a><a href="#architecture">Hugging Face <small>PLANNED</small></a></div></div><a className="github-placeholder" href="https://github.com" target="_blank" rel="noreferrer"><Github size={15} /> GitHub repository <ExternalLink size={12} /><span>Replace with project URL</span></a></div><div className="footer-bottom"><span>© PIXEL PROJECT</span><span>VOICE IN. POSSIBILITY OUT.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  )
}
