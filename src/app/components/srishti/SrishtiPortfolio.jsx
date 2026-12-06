'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import emailjs from '@emailjs/browser';
import './srishti.css';
import { WORLDS, WORK, JOBS, AWARDS, RIBBON, SKILLS, LINKS, AUTOPLAY_MS } from './content';

// Same EmailJS setup the previous contact form used (public client-side keys).
const EMAILJS_SERVICE_ID = 'service_xwuvcwu';
const EMAILJS_TEMPLATE_ID = 'template_3adubes';
const EMAILJS_PUBLIC_KEY = 'KqO9nRqlWeW330EQe';

const MANIFESTO = "I've seen how hard it is for a patient record, a genome or an ad campaign to become something useful. The gap is rarely the model. It's the engineering around it.";

function Letters({ word, base }) {
  return (
    <span className="line" aria-hidden="true">
      {[...word].map((c, k) => (
        <span key={k} className="ltr" style={{ animationDelay: `${base + k * 55}ms` }}>{c}</span>
      ))}
    </span>
  );
}

// Liquid drips that stretch down when scrolled into view, with falling droplets.
function Drips({ top = false }) {
  const xs = [6, 15, 23, 34, 41, 52, 60, 71, 79, 88, 95];
  return (
    <svg data-drip className={'drips' + (top ? ' drips-top' : '')} viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="100" height="4" fill="currentColor" />
      {xs.map((x, k) => {
        const len = 8 + ((k * 7) % 15);
        const w = 1.6 + (k % 3) * 0.7;
        return (
          <g key={k}>
            <path className="drip" style={{ transitionDelay: `${k * 70}ms` }} fill="currentColor"
              d={`M${x - w} 3 C ${x - w} ${len * 0.6}, ${x - w * 0.9} ${len}, ${x} ${len} C ${x + w * 0.9} ${len}, ${x + w} ${len * 0.6}, ${x + w} 3 Z`} />
            {k % 2 === 0 && (
              <circle className="drop" cx={x} cy={len + 1.5} r={w * 0.55} fill="currentColor" style={{ animationDelay: `${(k * 0.37) % 2.6}s` }} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function SrishtiPortfolio() {
  const [i, setI] = useState(1);
  const [open, setOpen] = useState(0);
  const [form, setForm] = useState({ status: 'idle', msg: '' });
  const rootRef = useRef(null);
  const stripRef = useRef(null);
  const formRef = useRef(null);
  const timer = useRef(null);
  const world = WORLDS[i];

  // ---- world slider autoplay
  const start = useCallback(() => {
    clearInterval(timer.current);
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer.current = setInterval(() => setI(v => (v + 1) % WORLDS.length), AUTOPLAY_MS);
  }, []);
  const go = n => { setI((n + WORLDS.length) % WORLDS.length); start(); };
  useEffect(() => { start(); return () => clearInterval(timer.current); }, [start]);

  // ---- scroll: reveal on enter, progress bar, parallax, manifesto words
  useEffect(() => {
    const root = rootRef.current;
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    root.querySelectorAll('[data-reveal],[data-drip]').forEach(n => io.observe(n));

    const words = [...root.querySelectorAll('.words span')];
    const wordsBox = root.querySelector('.words');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        root.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
        root.style.setProperty('--sy', scrollY + 'px');
        if (wordsBox) {
          const r = wordsBox.getBoundingClientRect();
          const t = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.4)));
          const n = Math.round(t * words.length);
          words.forEach((w, k) => w.classList.toggle('lit', k < n));
        }
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // ---- drag-to-scroll work strip (mouse only; touch scrolls natively)
  useEffect(() => {
    const strip = stripRef.current;
    let down = false, sx = 0, sl = 0, moved = false;
    const pd = e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; strip.classList.add('dragging'); };
    const pm = e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; strip.scrollLeft = sl - dx; };
    const pu = () => { if (!down) return; down = false; strip.classList.remove('dragging'); };
    const clk = e => { if (moved) { e.preventDefault(); moved = false; } };
    strip.addEventListener('pointerdown', pd); addEventListener('pointermove', pm); addEventListener('pointerup', pu);
    strip.addEventListener('click', clk, true);
    return () => { strip.removeEventListener('pointerdown', pd); removeEventListener('pointermove', pm); removeEventListener('pointerup', pu); strip.removeEventListener('click', clk, true); };
  }, []);

  // ---- contact form
  const onSubmit = async e => {
    e.preventDefault();
    const f = e.currentTarget;
    const email = f.email.value.trim(), subject = f.subject.value.trim(), message = f.message.value.trim();
    if (!email || !subject || !message) return setForm({ status: 'error', msg: 'Please fill in all fields.' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setForm({ status: 'error', msg: 'Please enter a valid email address.' });
    setForm({ status: 'sending', msg: '' });
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setForm({ status: 'sent', msg: 'Thanks! Your message is on its way.' });
      formRef.current.reset();
    } catch {
      setForm({ status: 'error', msg: 'Failed to send. Please email me directly instead.' });
    }
  };

  return (
    <div className="srishti" ref={rootRef} style={{ '--glow': world.color }}>
      <div className="progress" aria-hidden="true" />

      <header className="wrap">
        <span className="logo">SHRISTI<span>●</span></span>
        <nav aria-label="Main">
          <a href="#worlds">Worlds</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#recognition">Recognition</a>
          <a className="magnet pill-cta" href="#contact">Say hello</a>
        </nav>
      </header>

      <section className="wrap hero">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div>
          <p className="fu" style={{ margin: '0 0 18px', fontSize: 14, color: 'var(--muted)' }}>सृष्टि · srishti · (n.) creation; the world</p>
          <h1 className="display" aria-label="Shristi Sharan"><Letters word="Shristi" base={100} /><Letters word="Sharan" base={500} /></h1>
          <p className="fu lede" style={{ animationDelay: '.9s' }}>My name means <em>the world</em>. I&apos;d like to change a small part of it. I&apos;m a software engineer at Google building AI for ads, and on my 20% time I build open-source AI for healthcare.</p>
          <div className="fu" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 30, animationDelay: '1.1s' }}>
            <a className="magnet" href="#work" style={{ textDecoration: 'none', background: 'var(--paper)', color: 'var(--ink)', padding: '14px 22px', borderRadius: 999, fontWeight: 500 }}>See my work</a>
            <a className="magnet" href={LINKS.github} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', border: '1px solid var(--line2)', padding: '14px 22px', borderRadius: 999 }}>GitHub ↗</a>
          </div>
        </div>
        <div className="globe-box parallax-globe">
          <div className="globe float">
            <svg viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="170" fill={world.color} fillOpacity=".08" stroke="#F2F1EC" strokeOpacity=".5" style={{ transition: 'fill .8s' }} />
              <ellipse cx="200" cy="200" rx="170" ry="40" fill="none" stroke="#F2F1EC" strokeOpacity=".18" />
              <ellipse cx="200" cy="130" rx="152" ry="30" fill="none" stroke="#F2F1EC" strokeOpacity=".14" />
              <ellipse cx="200" cy="270" rx="152" ry="30" fill="none" stroke="#F2F1EC" strokeOpacity=".14" />
              <ellipse className="mer" cx="200" cy="200" rx="170" ry="170" fill="none" stroke={world.color} strokeWidth="2" />
              <ellipse className="mer" cx="200" cy="200" rx="170" ry="170" fill="none" stroke="#F2F1EC" strokeOpacity=".35" style={{ animationDelay: '-2s' }} />
              <ellipse className="mer" cx="200" cy="200" rx="170" ry="170" fill="none" stroke="#F2F1EC" strokeOpacity=".35" style={{ animationDelay: '-4s' }} />
              <ellipse className="mer" cx="200" cy="200" rx="170" ry="170" fill="none" stroke={world.color} strokeOpacity=".5" style={{ animationDelay: '-6s' }} />
            </svg>
            <div className="orbit">
              {WORLDS.map((w, k) => {
                const a = w.angle * Math.PI / 180;
                return (
                  <div key={w.id} className="node" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
                    <div className="counter">
                      <button className={'btn-reset wbtn' + (k === i ? ' on' : '')} style={k === i ? { background: w.color } : undefined} onClick={() => go(k)} aria-label={'Show ' + w.label}>{w.label}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="ribbon lemon" style={{ transform: 'rotate(-2deg)', margin: '10px -20px 0', padding: '18px 0', overflow: 'hidden' }}>
        <div className="track display" style={{ fontSize: 34, letterSpacing: '-.01em', gap: 40 }}>
          {RIBBON.concat(RIBBON).map((r, k) => <span key={k} style={{ whiteSpace: 'nowrap' }}>{r} ✦</span>)}
        </div>
      </div>

      <section id="worlds" style={{ background: world.color + '14' }}>
        <div className="wrap" style={{ paddingTop: 110, paddingBottom: 100 }}>
          <div data-reveal style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20, marginBottom: 40 }}>
            <p className="eyebrow">Worlds I work in · {i + 1} / {WORLDS.length}</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-reset magnet arrow" onClick={() => go(i - 1)} aria-label="Previous world" style={{ border: '1px solid var(--line2)' }}>←</button>
              <button className="btn-reset magnet arrow" onClick={() => go(i + 1)} aria-label="Next world" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>→</button>
            </div>
          </div>
          <div className="panels" data-reveal>
            {WORLDS.map((w, k) => (
              <div key={w.id} className={'panel' + (k === i ? ' on' : '') + (k < i ? ' prev' : '')} aria-hidden={k !== i}>
                <h2 className="display" style={{ color: w.color }}>{w.label}</h2>
                <div className="body">
                  <p>{w.text}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{w.chips.map(c => <span key={c} className="chip">{c}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="segs">
            {WORLDS.map((w, k) => (
              <button key={w.id} className="btn-reset seg" onClick={() => go(k)}>
                <span className="bar">
                  <span key={k === i ? 'run-' + i : 'idle'} className="fill"
                    style={{ background: w.color, width: k <= i ? '100%' : 0, animation: k === i ? `s-grow ${AUTOPLAY_MS}ms linear` : 'none' }} />
                </span>
                0{k + 1}&nbsp; {w.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="work" style={{ padding: '90px 0 80px' }}>
        <div className="wrap" data-reveal style={{ paddingBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
          <h2 className="display h2">Selected work</h2>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>Drag sideways · hover to light up</p>
        </div>
        <div className="strip" ref={stripRef}>
          {WORK.map((p, k) => {
            const cls = 'tile' + (k % 3 === 1 ? ' light' : '');
            const inner = (<><p className="tag">{p.tag}</p><h3 className="display">{p.title}</h3><p className="txt">{p.text}</p><p className="note">{p.note}</p></>);
            const style = { '--hc': p.hc, '--d': `${k * 90}ms` };
            return p.href
              ? <a key={p.title} data-reveal="scale" className={cls} style={style} href={p.href} target="_blank" rel="noopener noreferrer">{inner}</a>
              : <article key={p.title} data-reveal="scale" className={cls} style={style}>{inner}</article>;
          })}
        </div>
      </section>

      <section id="experience" className="wrap" style={{ paddingTop: 60, paddingBottom: 90 }}>
        <h2 className="display h2" data-reveal style={{ marginBottom: 30 }}>Experience</h2>
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {JOBS.map((j, k) => (
            <div key={j.org} className="job" data-reveal="left" style={{ '--d': `${k * 120}ms` }}>
              <button className="btn-reset row job-head" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>
                <span className="when">{j.when}</span><span className="org display">{j.org}</span><span className="role">{j.role}</span><span className="arr" style={{ fontSize: 26 }}>↘</span>
              </button>
              {open === k && <ul>{j.points.map(pt => <li key={pt}>{pt}</li>)}</ul>}
            </div>
          ))}
        </div>
      </section>

      <div className="ribbon" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '22px 0', overflow: 'hidden' }}>
        <div className="track rev" style={{ gap: 12 }}>
          {SKILLS.concat(SKILLS).map((s, k) => <span key={k} className="chip" style={{ fontSize: 16, padding: '10px 18px' }}>{s}</span>)}
        </div>
      </div>

      <section id="recognition" className="wrap" style={{ paddingTop: 100, paddingBottom: 100, display: 'flex', flexWrap: 'wrap', gap: 60 }}>
        <div style={{ flex: '1 1 380px' }}>
          <h2 className="display h2" data-reveal style={{ marginBottom: 30 }}>Recognition</h2>
          {AWARDS.map(([t, y], k) => (
            <div key={t} className="row list-row" data-reveal style={{ '--d': `${k * 90}ms` }}><span>{t}</span><span style={{ opacity: .7 }}>{y}</span></div>
          ))}
        </div>
        <div style={{ flex: '1 1 380px' }}>
          <h2 className="display h2" data-reveal style={{ marginBottom: 30 }}>Research</h2>
          <a className="row list-row" data-reveal href={LINKS.paper} target="_blank" rel="noopener noreferrer">Automatic Joint Teeth Segmentation in Panoramic Dental Images (Mask R-CNN) ↗</a>
          <div className="row list-row" data-reveal style={{ '--d': '90ms' }}>PPG-ViT-NET: Sleep Stage Identification with Vision Transformers on PPG · under review</div>
          <p className="eyebrow" data-reveal style={{ margin: '34px 0 6px' }}>Education</p>
          <p data-reveal style={{ margin: 0, fontSize: 18 }}>IIIT Ahmedabad – IITRAM · B.Tech, Electrical &amp; Computer Science · 2021–25</p>
        </div>
      </section>

      <section id="change" className="lemon">
        <div className="wrap" style={{ paddingTop: 80, paddingBottom: 60, display: 'flex', flexWrap: 'wrap', gap: 50 }}>
          <h2 className="display" data-reveal style={{ margin: 0, flex: '1 1 360px', fontSize: 'clamp(48px,6vw,88px)', lineHeight: .92 }}>Bring a change.</h2>
          <div style={{ flex: '1 1 420px', fontSize: 19, lineHeight: 1.65, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="words" style={{ margin: 0, fontSize: 24, lineHeight: 1.45, fontWeight: 500 }}>
              {MANIFESTO.split(' ').map((w, k) => <span key={k}>{w} </span>)}
            </p>
            <p data-reveal style={{ margin: 0 }}>So I work where AI meets real users: alongside customers, held to clinical standards, and in open source, where anyone can build on it.</p>
            <p data-reveal style={{ margin: 0, fontWeight: 500 }}>Open to Health AI, Applied AI and Forward Deployed roles in Singapore, London, Warsaw and the US.</p>
          </div>
        </div>
      </section>
      <Drips />

      <footer id="contact" className="wrap" style={{ paddingTop: 70, paddingBottom: 60 }}>
        <a className="magnet display" data-reveal href={`mailto:${LINKS.email}`} style={{ fontSize: 'clamp(44px,7vw,110px)', lineHeight: .9, textDecoration: 'none' }}>Let&apos;s talk ↗</a>
        <form ref={formRef} className="form" onSubmit={onSubmit} data-reveal noValidate>
          <div><label htmlFor="email">Your email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" /></div>
          <div><label htmlFor="subject">Subject</label><input id="subject" name="subject" type="text" placeholder="Just saying hi" /></div>
          <div className="full"><label htmlFor="message">Message</label><textarea id="message" name="message" placeholder="Tell me about the role or idea…" /></div>
          <div className="full" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <button className="send" type="submit" disabled={form.status === 'sending'}>{form.status === 'sending' ? 'Sending…' : 'Send message'}</button>
            <span role="status" style={{ fontSize: 15, color: form.status === 'error' ? '#FF8A80' : 'var(--lemon)' }}>{form.msg}</span>
          </div>
        </form>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginTop: 60, fontSize: 15, color: 'var(--muted)' }}>
          <span>Bengaluru, India</span>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={LINKS.medium} target="_blank" rel="noopener noreferrer">Medium</a>
            <a href={`mailto:${LINKS.email}`}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
