'use client';
/* eslint-disable */
/* Generated from the approved design (Aurora.dc.html). Edit freely. */
import React from 'react';
import { DCLogic, useDC, css } from './dc-runtime';

const CSS = "\nbody{margin:0;background:#050812}\na{color:inherit}a:hover{opacity:.8}\n@keyframes tw{50%{opacity:.3}}\n@keyframes curtain{0%{transform:translateX(-4%) skewX(-14deg) scaleY(1)}50%{transform:translateX(5%) skewX(9deg) scaleY(1.18)}100%{transform:translateX(-4%) skewX(-14deg) scaleY(1)}}\n@keyframes glow{50%{opacity:.55}}\n@keyframes swim{to{offset-distance:100%}}\n@keyframes bob{50%{transform:translateY(-6px) rotate(3deg)}}\n@keyframes boat{0%{left:8%}100%{left:84%}}\n@keyframes ripple{from{transform:translate(-50%,-50%) scale(.1);opacity:.9}to{transform:translate(-50%,-50%) scale(3.2);opacity:0}}\n@keyframes shimmer{to{background-position:200% 0}}\n@keyframes fly{0%,100%{transform:translate(0,0)}25%{transform:translate(14px,-18px)}50%{transform:translate(-8px,-30px)}75%{transform:translate(-16px,-10px)}}\n@keyframes float{50%{transform:translateY(-14px)}}\n@keyframes spinr{to{transform:rotate(360deg)}}\n@keyframes flicker{0%,100%{opacity:.85}45%{opacity:.7}50%{opacity:.92}55%{opacity:.75}}\n@keyframes ecgdraw{from{stroke-dashoffset:1900}to{stroke-dashoffset:0}}\n@keyframes cell{0%,100%{transform:translate(0,0)}50%{transform:translate(18px,-26px)}}\n@keyframes comet{from{left:40px;opacity:0}5%{opacity:1}95%{opacity:1}to{left:1150px;opacity:0}}\n@keyframes routedash{to{stroke-dashoffset:-32}}\n@keyframes pinpulse{50%{transform:scale(1.15)}}\n@keyframes rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}\n.rise{animation:rise 1.4s cubic-bezier(.2,.8,.2,1) both}\n.pop{transform-origin:50% 100%;transition:transform 1s cubic-bezier(.3,1.35,.45,1),opacity .5s}\n.thumb{transition:transform .3s,outline-color .3s}.thumb:hover{transform:translateY(-4px)}\n.lift{transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s}.lift:hover{transform:translateY(-8px) rotate(-1deg);box-shadow:0 30px 60px -25px rgba(61,255,162,.45)}\n.chip{display:inline-flex;align-items:center;gap:6px;padding:2px 10px;border-radius:10px;vertical-align:middle;font-size:.8em}\n.tp{background-size:cover;background-repeat:no-repeat;background-color:#D9D3C7}\n.tp-dubai-1{background-image:url(/aurora/dubai-1.jpg)}\n.tp-dubai-2{background-image:url(/aurora/dubai-2.jpg)}\n.tp-vietnam-1{background-image:url(/aurora/vietnam-1.jpg)}\n.tp-vietnam-2{background-image:url(/aurora/vietnam-2.jpg)}\n.tp-macau-1{background-image:url(/aurora/macau-1.jpg)}\n.tp-macau-2{background-image:url(/aurora/macau-2.jpg)}\n.tp-hk-1{background-image:url(/aurora/hk-1.jpg)}\n.tp-hk-2{background-image:url(/aurora/hk-2.jpg)}\n.tp-budapest-1{background-image:url(/aurora/budapest-1.jpg)}\n.tp-budapest-2{background-image:url(/aurora/budapest-2.jpg)}\n.tp-budapest-3{background-image:url(/aurora/budapest-3.jpg)}\n.tp-budapest-4{background-image:url(/aurora/budapest-4.jpg)}\n.tp-vienna-1{background-image:url(/aurora/vienna-1.jpg)}\n.tp-vienna-2{background-image:url(/aurora/vienna-2.jpg)}\n.tp-prague-1{background-image:url(/aurora/prague-1.jpg)}\n.tp-prague-2{background-image:url(/aurora/prague-2.jpg)}\n.tp-prague-3{background-image:url(/aurora/prague-3.jpg)}\n.tp-frankfurt-1{background-image:url(/aurora/frankfurt-1.jpg)}\n.tp-frankfurt-2{background-image:url(/aurora/frankfurt-2.jpg)}\n.tp-running{background-image:url(/aurora/running.jpg)}\n.tp-painting{background-image:url(/aurora/painting.jpg)}\n.tp-sky{background-image:url(/aurora/sky.jpg)}\n.tp-gym-1{background-image:url(/aurora/gym-1.jpg)}\n.tp-gym-2{background-image:url(/aurora/gym-2.jpg)}\n.boothlbl{position:absolute;left:8px;bottom:4px;font-family:Caveat,cursive;font-size:20px;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)}\n@keyframes av-head{0%,28%{transform:translateY(7px) rotate(4deg)}34%,62%{transform:none}68%,94%{transform:rotate(-5deg)}100%{transform:translateY(7px) rotate(4deg)}}\n@keyframes av-down{0%,28%{opacity:1}32%,96%{opacity:0}100%{opacity:1}}\n@keyframes av-up{0%,28%{opacity:0}32%,96%{opacity:1}100%{opacity:0}}\n@keyframes av-glow{0%,28%{opacity:.35}32%,96%{opacity:0}100%{opacity:.35}}\n@keyframes av-wave{0%,64%{transform:rotate(0)}70%{transform:rotate(-150deg)}74%{transform:rotate(-128deg)}78%{transform:rotate(-160deg)}82%{transform:rotate(-128deg)}86%{transform:rotate(-160deg)}90%{transform:rotate(-140deg)}96%,100%{transform:rotate(0)}}\n@keyframes av-tap{0.0%{transform:translateY(0px)}1.5%{transform:translateY(-2px)}3.0%{transform:translateY(0px)}4.5%{transform:translateY(-2px)}6.0%{transform:translateY(0px)}7.5%{transform:translateY(-2px)}9.0%{transform:translateY(0px)}10.5%{transform:translateY(-2px)}12.0%{transform:translateY(0px)}13.5%{transform:translateY(-2px)}15.0%{transform:translateY(0px)}16.5%{transform:translateY(-2px)}18.0%{transform:translateY(0px)}19.5%{transform:translateY(-2px)}21.0%{transform:translateY(0px)}22.5%{transform:translateY(-2px)}24.0%{transform:translateY(0px)}25.5%{transform:translateY(-2px)}27.0%{transform:translateY(0px)}30%,100%{transform:none}}\n@keyframes av-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.1)}}\n@keyframes av-sway{0%,100%{transform:rotateY(-9deg)}50%{transform:rotateY(9deg)}}\n@keyframes av-ba{0%,3%{opacity:0;transform:translateY(8px)}6%,26%{opacity:1;transform:none}30%,100%{opacity:0}}\n@keyframes av-bb{0%,36%{opacity:0;transform:translateY(8px)}39%,60%{opacity:1;transform:none}64%,100%{opacity:0}}\n@keyframes av-bc{0%,69%{opacity:0;transform:translateY(8px)}72%,93%{opacity:1;transform:none}97%,100%{opacity:0}}\n.avb{position:absolute;right:-6px;top:18px;padding:8px 14px;border-radius:16px 16px 16px 4px;background:#fff;color:#1C2321;font-family:Caveat,cursive;font-size:22px;white-space:nowrap;box-shadow:0 10px 24px -10px rgba(0,0,0,.45);opacity:0}\n@keyframes av2-body{0%,28%{transform:translateY(8px) rotate(1.5deg)}34%,62%{transform:none}68%,94%{transform:rotate(-1.5deg)}100%{transform:translateY(8px) rotate(1.5deg)}}\n@keyframes av2-hand{0.0%{transform:rotate(100deg)}1.5%{transform:rotate(94deg)}3.0%{transform:rotate(100deg)}4.5%{transform:rotate(94deg)}6.0%{transform:rotate(100deg)}7.5%{transform:rotate(94deg)}9.0%{transform:rotate(100deg)}10.5%{transform:rotate(94deg)}12.0%{transform:rotate(100deg)}13.5%{transform:rotate(94deg)}15.0%{transform:rotate(100deg)}16.5%{transform:rotate(94deg)}18.0%{transform:rotate(100deg)}19.5%{transform:rotate(94deg)}21.0%{transform:rotate(100deg)}22.5%{transform:rotate(94deg)}24.0%{transform:rotate(100deg)}25.5%{transform:rotate(94deg)}27.0%{transform:rotate(100deg)}28%,62%{transform:rotate(100deg)}68%{transform:rotate(0)}72%{transform:rotate(-12deg)}76%{transform:rotate(6deg)}80%{transform:rotate(-12deg)}84%{transform:rotate(6deg)}88%{transform:rotate(-8deg)}92%{transform:rotate(0)}97%,100%{transform:rotate(100deg)}}\n@keyframes av2-lap{0%,62%{transform:none}68%,94%{transform:translateY(80px)}100%{transform:none}}\n@keyframes av-mid{0%,30%{opacity:0}33%,62%{opacity:1}65%,100%{opacity:0}}\n.av2{position:absolute;left:0;top:0;width:600px;height:600px;background-size:600px 600px;background-repeat:no-repeat}\n.av2-body{background-image:url(/aurora/av-body.webp)}\n.av2-hand{background-image:url(/aurora/av-hand.webp)}\n";

class Logic extends DCLogic {
  constructor(p){ super(p); this.state = { w: 1, c: 0, ripples: [] }; this.rid = 0; }
  renderVals() {
    let s = 11; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const field = (n, col, h = 520) => 'box-shadow: ' + Array.from({ length: n }, () => Math.round(r() * 1500) + 'px ' + Math.round(r() * h) + 'px ' + col).join(', ');
    const paths = ['M80 120 C 300 20, 520 220, 760 120 S 1200 40, 1380 150', 'M1380 60 C 1100 180, 900 0, 640 110 S 200 200, 60 70', 'M200 220 C 420 120, 700 260, 980 180 S 1300 120, 1400 230', 'M1300 250 C 1000 160, 760 280, 460 200 S 140 150, 20 240'];
    const spots = ['#FF8A4C', '#FF6B5E', '#FFB84C', '#FF8A4C'];
    const koi = paths.map((p, k) => ({ spot: spots[k], style: 'position: absolute; left: 0; top: 0; width: ' + (46 + k * 6) + 'px; offset-path: path(\'' + p + '\'); offset-rotate: auto; animation: swim ' + (26 + k * 7) + 's linear infinite ' + (-k * 6) + 's' + (k % 2 ? ' reverse' : '') + '; filter: drop-shadow(0 0 8px rgba(141,255,208,.7)); opacity: .9' }));
    const flies = Array.from({ length: 10 }, (_, k) => 'position: absolute; left: ' + (6 + r() * 88).toFixed(1) + '%; top: ' + (48 + r() * 12).toFixed(1) + '%; width: 4px; height: 4px; border-radius: 50%; background: #DFFF9E; box-shadow: 0 0 12px 4px rgba(223,255,158,.7); animation: fly ' + (6 + k % 5) + 's ease-in-out infinite ' + (-k) + 's, tw 2.' + k + 's ease-in-out infinite');
    const splash = (e) => { const b = e.currentTarget.getBoundingClientRect(); const id = ++this.rid;
      const rp = { id, x: e.clientX - b.left, y: e.clientY - b.top };
      this.setState({ ripples: this.state.ripples.concat([rp]).slice(-6) });
      setTimeout(() => this.setState({ ripples: this.state.ripples.filter(q => q.id !== id) }), 1800); };
    const ripples = this.state.ripples.map(q => ({ style: 'position: absolute; left: ' + q.x + 'px; top: ' + q.y + 'px; width: 120px; height: 40px; border-radius: 50%; border: 2px solid rgba(191,255,224,.8); box-shadow: 0 0 0 10px rgba(191,255,224,.12); animation: ripple 1.8s ease-out forwards; pointer-events: none' }));


    const pluses = Array.from({ length: 12 }, (_, k) => 'position: absolute; left: ' + (4 + r() * 92).toFixed(1) + '%; top: ' + (6 + r() * 50).toFixed(1) + '%; font-size: ' + (12 + (k % 3) * 6) + 'px; font-weight: 700; color: ' + (k % 3 ? '#9BFFCE' : '#FFB8C6') + '; text-shadow: 0 0 10px currentColor; animation: tw ' + (3 + k % 4) + 's ease-in-out infinite ' + (-k * .5) + 's');
    const cells = Array.from({ length: 8 }, (_, k) => { const z = 26 + (k % 4) * 14; return 'position: absolute; left: ' + (3 + r() * 92).toFixed(1) + '%; top: ' + (10 + r() * 60).toFixed(1) + '%; width: ' + z + 'px; height: ' + z + 'px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, rgba(255,184,198,.55) 0 22%, rgba(255,255,255,.06) 24%, rgba(191,255,224,.12) 70%, rgba(191,255,224,.35) 100%); border: 1px solid rgba(191,255,224,.35); animation: cell ' + (10 + k * 2) + 's ease-in-out infinite ' + (-k * 1.5) + 's'; });
    const X = m => 40 + (m / 60) * 1120;
    const JR = [
      { m: 12, d: 3, short: 'DEC 22', when: 'DEC 2022 – FEB 2023', dur: '3 months', org: 'IITRAM', role: 'Machine Learning Research Intern', what: 'Computer vision for tumour detection, transformer fault localisation and spotting automobile parts in CCTV footage.', stack: ['TensorFlow', 'Python', 'Neural networks'], ink: '#B7A6FF' },
      { m: 15, d: 3, short: 'MAR 23', when: 'MAR – MAY 2023', dur: '3 months', org: 'GSSoC', role: 'Open Source Contributor · GirlScript Summer of Code', what: 'Contributed web development and documentation across several open-source projects.', stack: ['React', 'Git'], ink: '#8FE9FF' },
      { m: 17, d: 3, short: 'MAY 23', when: 'MAY – JUL 2023', dur: '3 months', org: 'IITRAM', role: 'Summer Research Intern', what: 'Led SHAKTI Bot, an autonomous robot with voice control, built on ROS, SLAM and YOLOv8.', stack: ['ROS', 'SLAM', 'YOLOv8', 'Python'], ink: '#FFB8C6' },
      { m: 18, d: 3, short: 'JUN 23', when: 'JUN – AUG 2023', dur: '3 months', org: 'WhiteLabel Digital', role: 'Software Developer Intern · remote', what: 'Built an EdTech website with 91% test coverage and 60% fewer critical errors.', stack: ['React', 'Redux', 'Jest', 'TypeScript'], ink: '#FFD36B' },
      { m: 28, d: 4, short: 'APR 24', when: 'APR – JUL 2024', dur: '4 months', org: 'IIT Delhi', role: 'R&D Intern', what: 'Built PPG-ViT-NET, a Vision Transformer that classifies sleep stages from PPG signals, with a real-time dashboard.', stack: ['Vision Transformers', 'Python', 'React', 'GCP'], ink: '#FF9EC7' },
      { m: 31, d: 8, short: 'JUL 24', when: 'JUL 2024 – FEB 2025', dur: '8 months', org: 'PostCare.AI', role: 'Full-Stack Developer Intern · Maryland, US (remote)', what: 'A healthcare dashboard and EHR-connected app, a Llama 3 + RAG health bot, FHIR APIs, and security hardening that passed 200+ HIPAA checks.', stack: ['SMART on FHIR', 'Llama 3', 'RAG', 'React Native', 'Swift'], ink: '#3DFFA2' },
      { m: 38, d: 5, short: 'FEB 25', when: 'FEB – JUN 2025', dur: '5 months · PPO', org: 'ixigo', role: 'Software Developer Intern · Gurgaon', what: 'A booking CMS, an AI email editor that cut manual effort 60%, duplicate detection that cut entry errors 35%, and a help-chat that resolves queries 1.5× faster.', stack: ['MERN', 'LangChain', 'AWS', 'Kubernetes'], ink: '#FF8A4C' },
      { m: 43, d: 17, short: 'JUL 25', when: 'JUL 2025 – NOW', dur: 'current orbit', org: 'Google', role: 'Software Engineer, gTech Ads · Bengaluru', what: 'Production Gemini systems for advertising teams across Asia-Pacific, plus 20% projects in Health AI (HealthAI India) and Genomics (DeepVariant).', stack: ['Gemini', 'Java', 'Angular', 'Python', 'ADK'], ink: '#4285F4' },
    ];
    const ji = this.state.j ?? 7;
    const LINE = 235;
    const tiers = [-1, 1, -2, 2, -1, 1, -1, 1];
    const align = ['c', 'l', 'c', 'c', 'c', 'c', 'c', 'c'];
    const centerY = { '-2': 70, '-1': 150, '1': 320, '2': 400 };
    const trailY = { '-2': LINE - 15, '-1': LINE - 8, '1': LINE + 4, '2': LINE + 11 };
    const orbit = JR.map((e, k) => { const t = tiers[k], up = t < 0, x = X(e.m), cy = centerY[t];
      const w = Math.max(16, (e.d / 60) * 1120), z = 16 + Math.min(e.d, 12) * 1.8, on = k === ji;
      const stemTop = up ? cy : trailY[t] + 4, stemH = up ? trailY[t] - cy : cy - trailY[t] - 4;
      return { org: e.org, short: e.short, aria: e.org + ', ' + e.when, pick: () => this.setState({ j: k }),
        trail: 'position: absolute; left: ' + x + 'px; top: ' + trailY[t] + 'px; width: ' + w + 'px; height: 4px; border-radius: 4px; background: linear-gradient(90deg, ' + e.ink + ', ' + e.ink + '40); opacity: ' + (on ? 1 : .6) + '; box-shadow: ' + (on ? '0 0 12px ' + e.ink : 'none'),
        stem: 'position: absolute; left: ' + x + 'px; top: ' + stemTop + 'px; width: 1px; height: ' + stemH + 'px; background: ' + e.ink + (on ? '' : '66'),
        planet: 'all:unset; cursor: pointer; position: absolute; left: ' + (x - z / 2) + 'px; top: ' + (cy - z / 2) + 'px; width: ' + z + 'px; height: ' + z + 'px; border-radius: 50%; z-index: 2; background: radial-gradient(circle at 35% 30%, #fff, ' + e.ink + ' 55%, #0A1426 110%); box-shadow: 0 0 ' + (on ? 30 : 12) + 'px ' + (on ? 6 : 2) + 'px ' + e.ink + '; transition: box-shadow .4s, transform .4s; transform: scale(' + (on ? 1.2 : 1) + ')' + (on ? '; outline: 2px solid ' + e.ink + '; outline-offset: 5px' : ''),
        tag: 'position: absolute; left: ' + (align[k] === 'l' ? x - 150 : x - 70) + 'px; width: 140px; text-align: ' + (align[k] === 'l' ? 'right' : 'center') + '; top: ' + (up ? cy - 30 - 40 : cy + 30) + 'px; color: ' + (on ? '#fff' : '#C9DCD4') + '; pointer-events: none' };
    });
    const ce = JR[ji];
    const cur = { ...ce, grad: 'radial-gradient(circle at 35% 30%, #fff, ' + ce.ink + ' 55%, #0A1426 110%)' };
    const years = [2022, 2023, 2024, 2025, 2026].map(y => ({ label: String(y), style: 'position: absolute; left: ' + X((y - 2022) * 12 + 1) + 'px; top: 20px; width: 1px; height: 420px; background: rgba(255,255,255,.06)' }));
    const panel = 'display: flex; flex-wrap: wrap; gap: 26px; align-items: center; margin-top: 30px; padding: 30px; border-radius: 26px; background: linear-gradient(160deg, rgba(255,255,255,.07), rgba(255,255,255,.02)); border: 1px solid ' + ce.ink + '66; box-shadow: 0 0 80px -30px ' + ce.ink + '; transition: border-color .5s, box-shadow .5s';
    const rot = [-1.5, 1, -.5, 1.5, -1, .5, -1.2, .8];
    const BG = ['Google Research Conference 2026 · selected', 'Synergy Star Performer 2026', 'Google Code Jam 2023 · top 5K of 98K', 'ICPC Algo Queen 2023 · 77th', 'Hacklytics ’23 · finalist', 'MLH HackAPI Week · winner', 'SSIP grantee · ₹2.5L govt-funded innovation project', 'Unstop Igniter', 'GSSoC ’24 contributor', 'GitHub Global Campus Student'];
    const tints = ['#E3F8EE', '#E6F2FB', '#FFF4DA', '#F7E8F4', '#EEEAF9'];
    const badges = BG.map((t, k) => ({ t, style: 'padding: 10px 16px; border-radius: 999px; font-size: 14px; background: ' + tints[k % 5] + '; transform: rotate(' + rot[k % 8] * .6 + 'deg)' }));
    const pubs = [
      { t: 'PPG-ViT-NET: automated sleep stage classification with Vision Transformers on PPG', s: 'IEEE JBHI · under review' },
      { t: 'Automatic joint teeth segmentation in panoramic dental images (Mask R-CNN)', s: 'published' },
      { t: 'Image and shadow fusion for bead orientation detection in jewellery automation', s: 'published' },
      { t: 'Autonomous navigation with ROS and SLAM for SHAKTI Bot, with voice control', s: 'IEEE conference · in review' },
      { t: 'HyperScale computing paradigm in healthcare', s: 'under review' },
    ];
    const W = [
      { label: 'Software', href: '/worlds/software', color: '#FFE7C9', text: 'Underneath every world is the engineering: distributed services, agent backends, data pipelines and the interfaces people use, in Java, TypeScript and Python.', items: [{ t: 'NL-Query-Agent', d: 'An LLM agent that answers questions over lecture notes with vector retrieval.' }, { t: 'Ixigo · TARA help-chat', d: 'AI help-chat with live CMS integration for a travel app.' }] },
      { label: 'Health AI', href: '/worlds/health', color: '#9BFFCE', text: 'On my 20% I contribute to Google Health’s open-source Medical Data Toolkit, used in Aarogya Setu 2.0, and I built G-Pulse, selected for the Google Research Conference 2026.', items: [{ t: 'Medical Data Toolkit', d: 'Maps free-text vaccine records to SNOMED-CT and ICD-10. Open source.' }, { t: 'G-Pulse', d: 'A safety-first assistant that explains health reports over time in plain language.' }, { t: 'PostCare.AI', d: 'SMART on FHIR integrations and a RAG assistant that cites sources.' }] },
      { label: 'Ads', href: '/worlds/ads', color: '#8FE9FF', text: 'My core role at Google: production Gemini tools that help advertising teams across Asia-Pacific pitch, create and measure, built hand in hand with the people who use them.', items: [{ t: 'Gemini for ads teams', d: 'Full-stack platforms for pitching, creative analysis and measurement.' }, { t: 'Guardrails & localization', d: 'Japanese and Korean support, structured output, prompt-injection defence.' }] },
      { label: 'Genomics', href: '/worlds/genomics', color: '#D9C8FF', text: 'I’m building GenomeAgent around DeepVariant, Google’s open-source variant caller, to help scientists set up runs and understand why one failed.', items: [{ t: 'GenomeAgent', d: 'A streaming AI agent for DeepVariant runs and failure diagnosis.' }, { t: 'Research', d: 'Teeth segmentation in X-rays, and PPG-ViT-NET sleep staging (under review).' }] },
    ];
    const wi = this.state.w, w = { ...W[wi], n: wi + 1 };
    const screen = 'position: relative; padding: 40px 44px; border-radius: 20px; background: linear-gradient(160deg, rgba(60,40,30,.92), rgba(24,16,13,.96)); border: 1px solid rgba(255,220,180,.18); box-shadow: 0 0 120px -30px rgba(255,210,150,.55), inset 0 0 80px rgba(255,220,180,.06); animation: flicker 4s infinite';
    const tabs = W.map((x, k) => ({ label: '0' + (k + 1) + ' · ' + x.label, pick: () => this.setState({ w: k }),
      style: 'all:unset; cursor: pointer; padding: 10px 18px; border-radius: 999px; font-size: 14px; ' + (k === wi ? 'background: #FFE7C9; color: #1A0F0C' : 'border: 1px solid rgba(255,220,180,.25); color: #E9DED3') }));

    const C = [
      { name: 'Dubai & Abu Dhabi', short: 'UAE', country: 'United Arab Emirates', when: 'OCT 2025', mx: 560, my: 360, story: 'A Google offsite that turned into a sibling reunion with my brothers. The desert safari was pure magic. Dubai feels like a man-made heaven: proof that with enough vision you can grow trees in a desert.', tags: ['Sibling reunion', 'Desert safari', 'Google offsite'], hue: '#F6D58E,#C0724A' },
      { name: 'Vietnam', short: 'Vietnam', country: 'Vietnam', when: 'DEC 2025', mx: 780, my: 400, story: 'I rang in the New Year here and celebrated my birthday too. The Asian vibe I had been craving, the sweetest people, and food I still dream about.', tags: ['New Year', 'Birthday', 'Street food'], hue: '#A8E6B8,#2F7A5C' },
      { name: 'Macau', short: 'Macau', country: 'Macau SAR', when: 'MAR 2026', mx: 840, my: 300, story: 'Another offsite, plus an Alan Walker concert that was absolutely crazy. Macau is London, Venice, Paris (Eiffel Tower included) and Vegas, all stitched into one epic little city.', tags: ['Alan Walker live', 'Google offsite', 'Little Paris'], hue: '#FFC9DC,#B04A7A' },
      { name: 'Hong Kong', short: 'Hong Kong', country: 'Hong Kong SAR', when: 'MAR 2026', mx: 920, my: 240, story: 'A ferry ride from Macau. The skyline from the Avenue of Stars, trams climbing hilly streets, half the city built on a mountain, and every bank I have ever heard of in one skyline. And a lot of shopping.', tags: ['Avenue of Stars', 'Trams', 'Skyline'], hue: '#B9E3F2,#3B7FA8' },
      { name: 'Budapest', short: 'Budapest', country: 'Hungary', when: 'JUL 2026', mx: 380, my: 250, story: 'The Parliament on the Danube stole my heart, and so did the food: chicken paprikash, lángos and warm chimney cake I still think about.', tags: ['Parliament', 'Chimney cake', 'Lángos'], hue: '#F2B7A4,#7A5C9E' },
      { name: 'Vienna', short: 'Vienna', country: 'Austria', when: 'JUL 2026', mx: 290, my: 200, story: 'Grand architecture, gothic corners and street art everywhere. Quiet by day, alive by night. Lovely in summer, and I bet it is magical in winter.', tags: ['Gothic architecture', 'Street art', 'Night city'], hue: '#D9C8FF,#5A4A9E' },
      { name: 'Prague', short: 'Prague', country: 'Czechia', when: 'JUL 2026', mx: 230, my: 120, story: 'My favourite of them all. Spires everywhere, the view from the top of the towers, and a dinner date by Charles Bridge. The most romantic city I have ever been to.', tags: ['Favourite', 'Charles Bridge', 'Spires'], hue: '#FFD9A8,#B0624A' },
      { name: 'Frankfurt', short: 'Frankfurt', country: 'Germany', when: 'JUL 2026', mx: 110, my: 170, story: 'A short stop to catch up with friends. Just enough to know I need to come back and properly explore Germany.', tags: ['Friends', 'Coming back'], hue: '#C8F0FF,#2A5A8F' },
    ].map((x, k) => ({ ...x, n: k + 1 }));
    const hues = C.map(x => x.hue);
    const ci = this.state.c, c = C[ci];
    // photo collages: [file, grid-area (row / col / row-end / col-end), focus]
    const G = [
      { rows: '1fr', cols: '1fr 1fr', ph: [['dubai-2', '1/1', '50% center'], ['dubai-1', '1/2', '40% center']] },
      { rows: '1fr', cols: '1fr 1fr', ph: [['vietnam-1', '1/1', '48% center'], ['vietnam-2', '1/2', '52% center']] },
      { rows: '1fr', cols: '1fr 1fr', ph: [['macau-1', '1/1', '50% center'], ['macau-2', '1/2', '62% center']] },
      { rows: '1fr', cols: '1fr 1fr', ph: [['hk-2', '1/1', '50% center'], ['hk-1', '1/2', '45% center']] },
      { rows: '1fr 1fr 1fr', cols: '1fr 1fr', ph: [['budapest-1', '1/1/3/2', '45% center'], ['budapest-3', '1/2/2/3', '30% 45%'], ['budapest-4', '2/2/4/3', '45% 70%'], ['budapest-2', '3/1/4/2', '50% 45%']] },
      { rows: '1fr', cols: '1fr 1fr', ph: [['vienna-1', '1/1', '50% center'], ['vienna-2', '1/2', '37% center']] },
      { rows: '1fr 1fr', cols: '1fr 1fr', ph: [['prague-2', '1/1/3/2', '22% center'], ['prague-3', '1/2/2/3', '60% 45%'], ['prague-1', '2/2/3/3', '50% 62%']] },
      { rows: '1fr', cols: '1fr 1fr', ph: [['frankfurt-2', '1/1', '50% center'], ['frankfurt-1', '1/2', '40% center']] },
    ];
    const pops = C.map((x, k) => ({ name: x.name, caption: x.name + ' · ' + x.when.toLowerCase(), alt: 'Photos from ' + x.name,
      style: 'position: absolute; left: 53%; bottom: 130px; width: 370px; padding: 14px 14px 8px; box-sizing: border-box; background: #fff; box-shadow: 0 24px 44px -20px rgba(0,0,0,.5); transform: ' + (k === ci ? 'rotateX(-28deg)' : 'rotateX(62deg) translateY(30px)') + '; opacity: ' + (k === ci ? 1 : 0),
      photo: 'height: 300px; display: grid; gap: 5px; grid-template-rows: ' + G[k].rows + '; grid-template-columns: ' + G[k].cols,
      cells: G[k].ph.map(([f, a, pos]) => ({ cls: 'tp tp-' + f, style: 'grid-area: ' + a + '; background-position: ' + pos + '; border-radius: 3px' })) }));
    const thumbs = C.map((x, k) => ({ n: x.short, aria: 'Open page ' + (k + 1) + ': ' + x.name, pick: () => this.setState({ c: k }), cls: 'thumb tp tp-' + G[k].ph[0][0],
      style: 'border: none; margin: 0; font-family: inherit; cursor: pointer; min-width: 64px; text-align: center; padding: 14px 16px; border-radius: 10px; font-size: 13px; font-weight: 700; color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.6); background-position: ' + G[k].ph[0][2] + '; box-shadow: inset 0 0 0 999px rgba(20,16,12,' + (k === ci ? .2 : .45) + '); outline: 3px solid ' + (k === ci ? '#1C2321' : 'transparent') + '; outline-offset: 2px' }));
    const view = this.state.view || 'book';
    const tog = on => 'all:unset; cursor: pointer; padding: 8px 18px; border-radius: 999px; ' + (on ? 'background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.08)' : 'color: #6C746F');
    const route = C.map((x, k) => { if (!k) return 'M' + x.mx + ' ' + x.my; const p = C[k - 1], qx = (p.mx + x.mx) / 2, qy = Math.min(p.my, x.my) - 60; return 'Q' + qx + ' ' + qy + ' ' + x.mx + ' ' + x.my; }).join(' ');
    const lab = { 0: 'right', 1: 'below', 2: 'left', 3: 'right', 4: 'right', 5: 'below', 6: 'right', 7: 'below' };
    const pins = C.map((x, k) => { const on = k === ci, side = lab[k];
      const L = side === 'right' ? 'left: 22px; top: -14px; text-align: left' : side === 'left' ? 'right: 22px; top: -14px; text-align: right' : 'left: 50%; top: 18px; transform: translateX(-50%); text-align: center';
      return { aria: 'Open ' + x.name, when: x.when, name: x.name, pick: () => this.setState({ c: k, view: 'book' }),
        pos: 'all:unset; cursor: pointer; position: absolute; left: ' + x.mx + 'px; top: ' + x.my + 'px; width: 0; height: 0',
        dot: 'position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; border-radius: 50%; background: linear-gradient(160deg, ' + x.hue + '); border: 3px solid #fff; box-shadow: 0 0 0 ' + (on ? 6 : 0) + 'px rgba(11,143,85,.25), 0 6px 14px rgba(0,0,0,.25); animation: pinpulse 2.4s ease-in-out infinite ' + (k * .3) + 's',
        label: 'position: absolute; ' + L + '; white-space: nowrap; font-size: 14px; font-weight: 700; color: #1C2321; padding: 4px 8px; border-radius: 8px; background: rgba(255,255,255,.85)' };
    });

    return { starsJ: field(160, 'rgba(255,255,255,.75)', 1400), orbit, cur, years, panel, prevJ: () => this.setState({ j: (ji + 7) % 8 }), nextJ: () => this.setState({ j: (ji + 1) % 8 }), starsC: field(120, 'rgba(255,255,255,.8)'), pluses, cells, badges, pubs, starsA: field(150, '#FFFFFF'), starsB: field(260, 'rgba(210,255,235,.75)'), koi, flies, splash, ripples, w, screen, tabs,
      prevW: () => this.setState({ w: (wi + 3) % 4 }), nextW: () => this.setState({ w: (wi + 1) % 4 }),
      c, pops, thumbs, pins, route, isBook: view === 'book', isMap: view === 'map', bookBtn: tog(view === 'book'), mapBtn: tog(view === 'map'), showBook: () => this.setState({ view: 'book' }), showMap: () => this.setState({ view: 'map' }) };
  }
}

export default function AuroraHome() {
  const V = useDC(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div style={css("font-family: 'DM Sans', system-ui, sans-serif; color: #EAF6F1; background: #050812; min-height: 100vh; overflow: hidden")}>

<svg aria-hidden="true" width="0" height="0" style={css("position: absolute")}>
  <defs>
    <filter id="wave" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.03" numOctaves="2" seed="4">
        <animate attributeName="baseFrequency" dur="20s" values="0.006 0.03;0.009 0.045;0.006 0.03" repeatCount="indefinite"></animate>
      </feTurbulence>
      <feDisplacementMap in="SourceGraphic" scale="60"></feDisplacementMap>
    </filter>
    <filter id="water" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.002 0.07" numOctaves="2" seed="9">
        <animate attributeName="baseFrequency" dur="9s" values="0.002 0.07;0.003 0.09;0.002 0.07" repeatCount="indefinite"></animate>
      </feTurbulence>
      <feDisplacementMap in="SourceGraphic" scale="22"></feDisplacementMap>
    </filter>
  </defs>
</svg>

{/* ============ 1 · HERO: AURORA LAKE ============ */}
<section style={css("position: relative; height: 940px; overflow: hidden; background: linear-gradient(180deg, #02040B 0%, #061224 38%, #0A2236 56%, #061220 57%, #030812 100%)")}>
  <div aria-hidden="true" style={css("position: absolute; left: 0; right: 0; top: 0; height: 57%")}>
    <div style={css(`position: absolute; left: 0; top: 0; width: 2px; height: 2px; border-radius: 50%; ${V.starsA}; animation: tw 5s ease-in-out infinite`)}></div>
    <div style={css(`position: absolute; left: 0; top: 0; width: 1px; height: 1px; ${V.starsB}; animation: tw 3.4s ease-in-out infinite 1s`)}></div>
    <div style={css("position: absolute; inset: -5% -10% 0 -10%; filter: url(#wave) blur(3px); mix-blend-mode: screen")}>
      <div style={css("position: absolute; left: 4%; width: 60%; top: 6%; height: 70%; background: repeating-linear-gradient(90deg, rgba(61,255,162,0) 0 5px, rgba(61,255,162,.55) 9px, rgba(120,255,200,.25) 12px, rgba(61,255,162,0) 18px); -webkit-mask-image: linear-gradient(180deg, transparent, #000 35%, #000 60%, transparent); mask-image: linear-gradient(180deg, transparent, #000 35%, #000 60%, transparent); animation: curtain 16s ease-in-out infinite")}></div>
      <div style={css("position: absolute; left: 34%; width: 55%; top: 0; height: 62%; background: repeating-linear-gradient(90deg, rgba(20,227,197,0) 0 6px, rgba(20,227,197,.45) 10px, rgba(20,227,197,0) 16px); -webkit-mask-image: linear-gradient(180deg, transparent, #000 40%, transparent); mask-image: linear-gradient(180deg, transparent, #000 40%, transparent); animation: curtain 21s ease-in-out infinite reverse")}></div>
      <div style={css("position: absolute; left: 28%; width: 50%; top: -4%; height: 34%; background: repeating-linear-gradient(90deg, rgba(196,140,255,0) 0 7px, rgba(196,140,255,.35) 11px, rgba(196,140,255,0) 18px); -webkit-mask-image: linear-gradient(180deg, transparent, #000 50%, transparent); mask-image: linear-gradient(180deg, transparent, #000 50%, transparent); animation: curtain 25s ease-in-out infinite 2s")}></div>
    </div>
    <div style={css("position: absolute; left: 10%; right: 10%; top: 25%; height: 40%; border-radius: 50%; background: radial-gradient(closest-side, rgba(61,255,162,.35), transparent); filter: blur(40px); animation: glow 8s ease-in-out infinite")}></div>
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" style={css("position: absolute; left: 0; bottom: -2px; width: 100%; height: 220px")}>
      <path d="M0 220 L0 150 L120 96 L210 132 L330 44 L430 120 L520 92 L640 150 L760 70 L880 128 L990 60 L1110 138 L1230 90 L1340 128 L1440 100 L1440 220 Z" fill="#0A1626"></path>
      <path d="M330 44 L360 70 L345 68 L330 58 L318 66 L305 64 Z M760 70 L792 96 L772 92 L758 84 L745 92 Z M990 60 L1022 88 L1002 84 L988 74 L976 84 Z" fill="#CFE8F0" fillOpacity=".55"></path>
      <path d="M0 220 L0 178 L180 150 L300 172 L470 140 L620 176 L800 148 L960 180 L1130 150 L1290 176 L1440 158 L1440 220 Z" fill="#050C18"></path>
    </svg>
  </div>

  <button onClick={V.splash} aria-label="Touch the lake to make a ripple" style={css("all:unset; cursor: pointer; position: absolute; left: 0; right: 0; top: 57%; bottom: 0; overflow: hidden")}>
    <div aria-hidden="true" style={css("position: absolute; inset: 0; filter: url(#water); opacity: .55; transform: scaleY(-1); transform-origin: 50% 0; background: linear-gradient(0deg, #02040B, #0A2236 80%)")}>
      <div style={css("position: absolute; left: 6%; width: 54%; top: 40%; height: 55%; background: repeating-linear-gradient(90deg, rgba(61,255,162,0) 0 5px, rgba(61,255,162,.4) 9px, rgba(61,255,162,0) 18px); filter: blur(8px); animation: curtain 16s ease-in-out infinite")}></div>
      <div style={css("position: absolute; left: 36%; width: 50%; top: 45%; height: 50%; background: repeating-linear-gradient(90deg, rgba(20,227,197,0) 0 6px, rgba(20,227,197,.35) 10px, rgba(20,227,197,0) 16px); filter: blur(8px); animation: curtain 21s ease-in-out infinite reverse")}></div>
    </div>
    <div aria-hidden="true" style={css("position: absolute; inset: 0; background: repeating-linear-gradient(180deg, rgba(255,255,255,.035) 0 1px, transparent 1px 7px)")}></div>

    <div aria-hidden="true" style={css("position: absolute; left: 50%; top: 22%; width: 1440px; margin-left: -720px; height: 300px")}>
      {(V.koi || []).map((k, i_k) => (<React.Fragment key={i_k}>
        <svg viewBox="0 0 60 24" style={css(k.style)}><ellipse cx="26" cy="12" rx="20" ry="8" fill="#F7FFFB"></ellipse><ellipse cx="20" cy="10" rx="6" ry="4" fill={k.spot}></ellipse><ellipse cx="32" cy="14" rx="5" ry="3" fill={k.spot}></ellipse><path d="M6 12 L-6 2 L-2 12 L-6 22 Z" fill="#F7FFFB" fillOpacity=".8"></path></svg>
      </React.Fragment>))}
    </div>

    <div style={css("position: absolute; left: 0; right: 0; top: 10%; text-align: center; pointer-events: none")}>
      <p className="rise" style={css("margin: 0 0 -26px; font-family: Caveat, cursive; font-size: 42px; color: #BFFFE0; transform: rotate(-4deg); animation-delay: .4s")}>hello, it's</p>
      <h1 className="rise" style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(110px, 15vw, 230px); line-height: 1; letter-spacing: -.01em; background: linear-gradient(90deg, #E9FFF4 0%, #8DFFD0 30%, #FFFFFF 50%, #8DFFD0 70%, #E9FFF4 100%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; filter: url(#water) drop-shadow(0 0 24px rgba(61,255,162,.45)); animation: shimmer 6s linear infinite, rise 1.4s cubic-bezier(.2,.8,.2,1) both")}>Shristi</h1>
      <p className="rise" style={css("margin: 4px 0 0; font-size: 16px; letter-spacing: .04em; color: #A9C8BD; animation-delay: .8s")}>software engineer at Google · building AI for ads &amp; health · storyteller · 8 countries and counting</p>
    </div>

    <div aria-hidden="true" style={css("position: absolute; top: 6%; width: 46px; animation: boat 60s linear infinite alternate")}>
      <svg viewBox="0 0 46 30" style={css("width: 46px; animation: bob 3s ease-in-out infinite")}><path d="M2 14 L44 14 L36 26 L10 26 Z" fill="#F2FFF8"></path><path d="M22 0 L22 14 L36 14 Z" fill="#DFFFEF"></path><circle cx="28" cy="10" r="2" fill="#3DFFA2"></circle></svg>
    </div>
    {(V.ripples || []).map((r, i_r) => (<React.Fragment key={i_r}>
      <span aria-hidden="true" style={css(r.style)}></span>
    </React.Fragment>))}
  </button>

  <div aria-hidden="true" style={css("position: absolute; inset: 0; pointer-events: none")}>
    {(V.flies || []).map((f, i_f) => (<React.Fragment key={i_f}><span style={css(f)}></span></React.Fragment>))}
  </div>

  <header style={css("position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; padding: 26px 4vw")}>
    <span style={css("font-family: Caveat, cursive; font-size: 28px; color: #BFFFE0")}>shristi.</span>
    <nav aria-label="Main" style={css("display: flex; gap: 22px; flex-wrap: wrap; font-size: 14px; padding: 10px 20px; border-radius: 999px; background: rgba(10,24,36,.45); border: 1px solid rgba(191,255,224,.18); backdrop-filter: blur(12px)")}>
      <a href="#about" style={css("text-decoration: none")}>About</a><a href="#work" style={css("text-decoration: none")}>Work</a><a href="#travel" style={css("text-decoration: none")}>Travel</a><a href="#journey" style={css("text-decoration: none")}>Journey</a><a href="#create" style={css("text-decoration: none")}>Create</a><a href="#hi" style={css("text-decoration: none")}>Say hi</a>
    </nav>
    <a href="https://www.linkedin.com/in/shristi-sharan-605543227/" target="_blank" rel="noopener" style={css("display: inline-flex; align-items: center; gap: 8px; min-height: 44px; box-sizing: border-box; padding: 8px 18px 8px 10px; border-radius: 999px; background: rgba(255,255,255,.92); color: #0B1A2A; font-size: 14px; font-weight: 700; text-decoration: none; box-shadow: 0 8px 24px -10px rgba(10,102,194,.7)")}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2"></rect><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1.2-3 2.8-3S16.5 11 16.5 13v4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"></path></svg> Connect</a>
  </header>
  <p style={css("position: absolute; left: 0; right: 0; bottom: 22px; margin: 0; text-align: center; font-size: 13px; letter-spacing: .14em; color: #7FA39A; pointer-events: none")}>TOUCH THE WATER ✦ SCROLL TO DIVE IN</p>
</section>

{/* ============ 2 · ABOUT: avatar + inline-icon intro ============ */}
<section id="about" style={css("position: relative; overflow: hidden; background: linear-gradient(180deg, #030812 0%, #06192A 22%, #0B3A44 62%, #2F7F74 88%, #8FD9BE 100%); color: #EAF6F1")}>
  <div aria-hidden="true" style={css("position: absolute; inset: 0; pointer-events: none")}>
    <div style={css(`position: absolute; left: 0; top: 0; width: 2px; height: 2px; ${V.starsC}; animation: tw 4s ease-in-out infinite`)}></div>
    {(V.pluses || []).map((p, i_p) => (<React.Fragment key={i_p}><span style={css(p)}>+</span></React.Fragment>))}
    {(V.cells || []).map((c, i_c) => (<React.Fragment key={i_c}><span style={css(c)}></span></React.Fragment>))}
    <div style={css("position: absolute; left: 50%; bottom: 60px; width: 900px; height: 420px; margin-left: -450px; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,214,170,.55), rgba(255,180,150,.15) 55%, transparent); filter: blur(30px); animation: glow 9s ease-in-out infinite")}></div>
    <svg viewBox="0 0 1440 260" preserveAspectRatio="none" style={css("position: absolute; left: 0; bottom: 0; width: 100%; height: 260px")}>
      <path d="M0 260 L0 170 L160 140 L300 160 L420 120 L520 150 L600 150 L640 150 L660 100 L680 200 L705 40 L730 210 L752 150 L800 150 L900 120 L1040 150 L1180 110 L1320 150 L1440 130 L1440 260 Z" fill="#0A2E33"></path>
      <path d="M0 170 L160 140 L300 160 L420 120 L520 150 L600 150 L640 150 L660 100 L680 200 L705 40 L730 210 L752 150 L800 150 L900 120 L1040 150 L1180 110 L1320 150 L1440 130" fill="none" stroke="#7DFFC4" strokeWidth="2.5" strokeDasharray="1900" style={css("animation: ecgdraw 5s linear infinite; filter: drop-shadow(0 0 8px #3DFFA2)")}></path>
      <path d="M0 260 L0 210 L220 190 L420 214 L640 196 L860 218 L1080 194 L1300 212 L1440 200 L1440 260 Z" fill="#061C22"></path>
    </svg>
  </div>
  <div style={css("position: relative; max-width: 1240px; margin: 0 auto; padding: 160px 4vw 300px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 60px; align-items: center")}>
    <div style={css("flex: 1 1 340px; display: flex; justify-content: center")}>
      <div style={css("position: relative; width: 340px; height: 420px; animation: float 6s ease-in-out infinite")}>
        <div style={css("position: absolute; inset: 0; border-radius: 40px; background: radial-gradient(circle at 50% 35%, rgba(223,255,239,.22), rgba(61,255,162,.08) 60%); border: 1px solid rgba(191,255,224,.3); backdrop-filter: blur(10px); box-shadow: 0 0 80px -10px rgba(61,255,162,.35)")}></div>
        <div style={css("position: absolute; inset: 0")}>
          <div role="img" aria-label="Animated illustration of Shristi: typing on her laptop, looking up, then waving hi" style={css("position: absolute; left: 0; right: 0; bottom: 0; height: 400px; overflow: hidden; border-radius: 0 0 40px 40px")}>
            <div style={css("position: absolute; left: 50%; bottom: 0; width: 600px; height: 600px; margin-left: -300px; transform: scale(.62); transform-origin: 50% 100%")}>
              <div style={css("position: absolute; inset: 0; transform-origin: 300px 600px; animation: av2-body 9s ease-in-out infinite")}>
                <div className="av2 av2-body"></div>
                <svg viewBox="0 0 600 600" width="600" height="600" style={css("position: absolute; inset: 0; animation: av-down 9s ease-in-out infinite")} aria-hidden="true">
                  <path d="M255 174 L309 174 L309 205 Q282 216 255 205 Z" fill="#F3B684"></path>
                  <path d="M346 174 L396 174 L396 207 Q371 218 346 207 Z" fill="#F3B684"></path>
                  <path d="M257 204 Q282 217 307 204" fill="none" stroke="#2A1A14" strokeWidth="4.5" strokeLinecap="round"></path>
                  <path d="M348 206 Q371 219 394 206" fill="none" stroke="#2A1A14" strokeWidth="4.5" strokeLinecap="round"></path>
                  <path d="M257 204 l-7 -4 M394 206 l7 -4" stroke="#2A1A14" strokeWidth="3" strokeLinecap="round"></path>
                  <ellipse cx="323" cy="279" rx="40" ry="22" fill="#F3B684"></ellipse>
                  <path d="M305 279 Q323 291 341 279" fill="none" stroke="#7A3A2E" strokeWidth="3.5" strokeLinecap="round"></path>
                </svg>
                <svg viewBox="0 0 600 600" width="600" height="600" style={css("position: absolute; inset: 0; animation: av-mid 9s ease-in-out infinite")} aria-hidden="true">
                  <ellipse cx="323" cy="279" rx="40" ry="22" fill="#F3B684"></ellipse>
                  <ellipse cx="323" cy="282" rx="11" ry="13" fill="#B85A5E" stroke="#4A2018" strokeWidth="3"></ellipse>
                  <ellipse cx="323" cy="287" rx="6" ry="5" fill="#E58B8B"></ellipse>
                </svg>
                <div style={css("position: absolute; left: 215px; top: 120px; width: 220px; height: 200px; border-radius: 50%; background: radial-gradient(closest-side, rgba(170,240,255,.9), transparent); mix-blend-mode: soft-light; animation: av-glow 9s ease-in-out infinite")}></div>
              </div>
              <div className="av2 av2-hand" style={css("transform-origin: 115px 470px; animation: av2-hand 9s ease-in-out infinite")}></div>
              <div style={css("position: absolute; left: 64px; top: 392px; width: 412px; height: 200px; animation: av2-lap 9s ease-in-out infinite")}>
                <div style={css("position: absolute; inset: 0 0 14px; border-radius: 18px; background: linear-gradient(155deg, #F4F7FA, #CBD3DD 55%, #9AA5B2); box-shadow: 0 30px 50px -20px rgba(0,0,0,.55), inset 0 2px 0 rgba(255,255,255,.8); display: grid; place-items: center")}>
                  <svg viewBox="0 0 24 24" width="54" height="54" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" fill="#0B8F55"></path><path d="M4.5 12.5h4l1.5-3 2.5 6 1.5-3h5.5" fill="none" stroke="#B9FFDD" strokeWidth="1.4" strokeLinejoin="round"></path></svg>
                </div>
                <div style={css("position: absolute; left: -14px; right: -14px; bottom: 0; height: 18px; border-radius: 4px 4px 12px 12px; background: linear-gradient(#A9B3BF, #7C8794)")}></div>
              </div>
            </div>
          </div>
          <span className="avb" style={css("animation: av-ba 9s ease-in-out infinite")}>shipping some code…</span>
          <span className="avb" style={css("animation: av-bb 9s ease-in-out infinite")}>oh! you're here</span>
          <span className="avb" style={css("animation: av-bc 9s ease-in-out infinite")}>hi! i'm Shristi</span>
        </div>
      </div>
    </div>
    <div style={css("flex: 2 1 560px")}>
      <p style={css("margin: 0 0 14px; font-family: Caveat, cursive; font-size: 30px; color: #9BFFCE")}>nice to meet you</p>
      <h2 style={css("margin: 0 0 28px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(44px, 5vw, 72px); line-height: 1.02; letter-spacing: -.01em")}>I'm Shristi. My name means <em style={css("background: linear-gradient(90deg, #9BFFCE, #8FE9FF, #E7B8FF); -webkit-background-clip: text; background-clip: text; color: transparent")}>the universe</em>, so I build small, kind ones.</h2>
      <div style={css("display: grid; gap: 18px; max-width: 640px; font-size: clamp(18px, 1.5vw, 21px); line-height: 1.75; color: #CFE7DF")}>
        <p style={css("margin: 0")}><span style={css("font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .16em; color: #7DFFC4; margin-right: 10px")}>BY DAY</span>Software engineer at <span className="chip" style={css("color: #1C2321; background: #fff; border: 1px solid #E2DED5")}><span style={css("color: #4285F4")}>G</span><span style={css("color: #EA4335")}>o</span><span style={css("color: #FBBC05")}>o</span><span style={css("color: #4285F4")}>g</span><span style={css("color: #34A853")}>l</span><span style={css("color: #EA4335")}>e</span></span>, building AI for ads.</p>
        <p style={css("margin: 0")}><span style={css("font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .16em; color: #7DFFC4; margin-right: 10px")}>ON MY 20%</span><span className="chip" style={css("color: #1C2321; background: #E3F8EE")}><svg viewBox="0 0 24 24" width="16" height="16" fill="#0B8F55" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z"></path></svg> open-source health AI</span> and AI agents for <span className="chip" style={css("color: #1C2321; font-family: 'JetBrains Mono', monospace; background: #EEEAF9")}>genomics</span>.</p>
        <p style={css("margin: 0")}><span style={css("font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .16em; color: #7DFFC4; margin-right: 10px")}>OFF-SCREEN</span>Making videos on <span className="chip" style={css("color: #1C2321; background: #FFE9E7")}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="#EA4335"></rect><path d="M10 9l5 3-5 3z" fill="#fff"></path></svg> YouTube</span>, sharing life on <span className="chip" style={css("color: #1C2321; background: #F7E8F4")}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#B4378F" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle></svg> Instagram</span>, and collecting cities: <span className="chip" style={css("color: #1C2321; background: #E6F2FB")}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1A73E8" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg> 8 countries</span> and counting.</p>
      </div>
    </div>
  </div>
</section>

{/* ============ 3 · WORK: the projector ============ */}
<section id="work" style={css("background: radial-gradient(120% 90% at 50% 0%, #3A1E16 0%, #1A0F0C 55%, #0C0807 100%); color: #F6EDE4")}>
  <div style={css("max-width: 1320px; margin: 0 auto; padding: 120px 4vw 110px; box-sizing: border-box")}>
    <p style={css("margin: 0 0 10px; font-family: Caveat, cursive; font-size: 30px; color: #FFCFA8")}>now showing</p>
    <h2 style={css("margin: 0 0 50px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(52px, 6vw, 88px); line-height: .95")}>Four worlds, one reel.</h2>
    <div style={css("display: flex; flex-wrap: wrap; gap: 30px; align-items: center")}>
      <div style={css("flex: 0 0 280px; position: relative; height: 300px")}>
        <div style={css("position: absolute; left: 30px; top: 30px; width: 90px; height: 90px; border-radius: 50%; border: 6px solid #3B302B; background: repeating-conic-gradient(#2A221F 0 20deg, #4A3D37 20deg 40deg); animation: spinr 4s linear infinite")}></div>
        <div style={css("position: absolute; left: 140px; top: 10px; width: 110px; height: 110px; border-radius: 50%; border: 6px solid #3B302B; background: repeating-conic-gradient(#2A221F 0 20deg, #4A3D37 20deg 40deg); animation: spinr 4s linear infinite")}></div>
        <div style={css("position: absolute; left: 20px; top: 120px; width: 240px; height: 130px; border-radius: 26px; background: linear-gradient(160deg, #F3E6D3, #D8C4A8); box-shadow: inset 0 -10px 0 rgba(0,0,0,.08), 0 30px 50px -20px #000")}></div>
        <div style={css("position: absolute; left: 196px; top: 150px; width: 74px; height: 74px; border-radius: 50%; background: radial-gradient(circle, #FFF8E8, #FFD9A0 40%, #6B4A2E 70%); border: 6px solid #2A221F; box-shadow: 0 0 40px 10px rgba(255,210,150,.6)")}></div>
        <div style={css("position: absolute; left: 44px; top: 190px; display: flex; gap: 10px")}>
          <button onClick={V.prevW} aria-label="Previous reel" style={css("all:unset; cursor: pointer; width: 44px; height: 44px; border-radius: 50%; background: #2A221F; color: #FFE7C9; display: grid; place-items: center")}>‹</button>
          <button onClick={V.nextW} aria-label="Next reel" style={css("all:unset; cursor: pointer; width: 44px; height: 44px; border-radius: 50%; background: #2A221F; color: #FFE7C9; display: grid; place-items: center")}>›</button>
        </div>
      </div>
      <div style={css("flex: 1 1 600px; position: relative; min-height: 440px")}>
        <div aria-hidden="true" style={css("position: absolute; left: -40px; top: 10%; width: 120px; height: 80%; background: linear-gradient(90deg, rgba(255,226,180,.55), rgba(255,226,180,0)); clip-path: polygon(0 45%, 100% 0, 100% 100%, 0 55%); filter: blur(4px); animation: flicker 3s infinite")}></div>
        <div style={css(V.screen)}>
          <p style={css(`margin: 0 0 4px; font-family: Caveat, cursive; font-size: 26px; color: ${V.w.color}`)}>reel 0{V.w.n} / 04</p>
          <h3 style={css("margin: 0 0 14px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 56px; line-height: 1")}>{V.w.label}</h3>
          <p style={css("margin: 0 0 22px; font-size: 18px; line-height: 1.6; max-width: 620px; color: #E9DED3")}>{V.w.text}</p>
          <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px")}>
            {(V.w.items || []).map((it, i_it) => (<React.Fragment key={i_it}>
              <div style={css("padding: 16px 18px; border-radius: 14px; background: rgba(255,240,220,.06); border: 1px solid rgba(255,220,180,.16)")}>
                <p style={css("margin: 0 0 4px; font-weight: 700")}>{it.t}</p>
                <p style={css("margin: 0; font-size: 14px; line-height: 1.5; color: #CDBFB2")}>{it.d}</p>
              </div>
            </React.Fragment>))}
          </div>
          <a href={V.w.href} style={css(`display: inline-flex; align-items: center; gap: 10px; margin-top: 26px; padding: 14px 22px; border-radius: 999px; background: ${V.w.color}; color: #1A0F0C; text-decoration: none; font-weight: 700`)}>Step into the {V.w.label} world →</a>
        </div>
      </div>
    </div>
    <div style={css("display: flex; gap: 10px; flex-wrap: wrap; margin-top: 30px")}>
      {(V.tabs || []).map((t, i_t) => (<React.Fragment key={i_t}><button onClick={t.pick} style={css(t.style)}>{t.label}</button></React.Fragment>))}
    </div>
  </div>
</section>

{/* ============ 4 · TRAVEL: pop-up book + route map ============ */}
<section id="travel" style={css("background: #F4F1EA; color: #1C2321")}>
  <div style={css("max-width: 1320px; margin: 0 auto; padding: 120px 4vw 120px; box-sizing: border-box")}>
    <div style={css("display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 20px; margin-bottom: 40px")}>
      <div>
        <p style={css("margin: 0 0 6px; font-family: Caveat, cursive; font-size: 30px; color: #0B8F55")}>where i've been</p>
        <h2 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(52px, 6vw, 88px); line-height: .95")}>A pop-up book of 8 countries</h2>
      </div>
      <div role="group" aria-label="Travel view" style={css("display: flex; padding: 4px; border-radius: 999px; background: #E6E1D6; font-size: 14px")}>
        <button onClick={V.showBook} style={css(V.bookBtn)}>Book</button><button onClick={V.showMap} style={css(V.mapBtn)}>Map</button>
      </div>
    </div>

    {V.isBook && (<>
      <div style={css("perspective: 1800px; display: flex; justify-content: center")}>
        <div style={css("position: relative; width: min(1000px, 100%); height: 560px; transform: rotateX(28deg); transform-style: preserve-3d")}>
          <div style={css("position: absolute; left: 0; right: 50%; bottom: 0; height: 340px; background: linear-gradient(90deg, #FBF8F1, #EDE7DA); border-radius: 10px 0 0 10px; box-shadow: 0 40px 60px -30px rgba(0,0,0,.35); padding: 30px 36px; box-sizing: border-box")}>
            <p style={css("margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #7A817C")}>PAGE {V.c.n} OF 8 · {V.c.when}</p>
            <h3 style={css("margin: 6px 0 2px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 42px; line-height: 1")}>{V.c.name}</h3>
            <p style={css("margin: 0 0 10px; font-family: Caveat, cursive; font-size: 20px; color: #0B8F55")}>{V.c.country}</p>
            <p style={css("margin: 0 0 12px; font-size: 14.5px; line-height: 1.55; color: #4A524E")}>{V.c.story}</p>
            <div style={css("display: flex; flex-wrap: wrap; gap: 6px")}>
              {(V.c.tags || []).map((t, i_t) => (<React.Fragment key={i_t}><span style={css("font-size: 12px; padding: 4px 10px; border-radius: 999px; background: #fff; border: 1px solid #E2DED5")}>{t}</span></React.Fragment>))}
            </div>
          </div>
          <div style={css("position: absolute; left: 50%; right: 0; bottom: 0; height: 340px; background: linear-gradient(270deg, #FBF8F1, #EDE7DA); border-radius: 0 10px 10px 0; box-shadow: 0 40px 60px -30px rgba(0,0,0,.35)")}></div>
          {(V.pops || []).map((p, i_p) => (<React.Fragment key={i_p}>
            <div className="pop" style={css(p.style)}>
              <div role="img" aria-label={p.alt} style={css(p.photo)}>
                {(p.cells || []).map((q, i_q) => (<React.Fragment key={i_q}><div className={q.cls} style={css(q.style)}></div></React.Fragment>))}
              </div>
              <p style={css("margin: 10px 0 0; font-family: Caveat, cursive; font-size: 24px; color: #1C2321; text-align: center")}>{p.caption}</p>
            </div>
          </React.Fragment>))}
        </div>
      </div>
      <div style={css("display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-top: 34px")}>
        {(V.thumbs || []).map((t, i_t) => (<React.Fragment key={i_t}><button className={t.cls} onClick={t.pick} aria-label={t.aria} style={css(t.style)}>{t.n}</button></React.Fragment>))}
      </div>
    </>)}

    {V.isMap && (<>
      <div style={css("overflow-x: auto")}>
        <div style={css("position: relative; width: 1000px; height: 540px; margin: 0 auto; border-radius: 28px; overflow: hidden; background: radial-gradient(120% 100% at 30% 20%, #FBF8F1, #E9F2EC 60%, #DDEBE6); border: 1px solid #E2DED5; background-image: radial-gradient(rgba(28,35,33,.12) 1px, transparent 1.4px); background-size: 18px 18px")}>
          <span aria-hidden="true" style={css("position: absolute; left: 60px; top: 40px; font-family: 'Cormorant Garamond', serif; font-size: 64px; color: rgba(28,35,33,.08); letter-spacing: .2em")}>EUROPE</span>
          <span aria-hidden="true" style={css("position: absolute; left: 430px; top: 430px; font-family: 'Cormorant Garamond', serif; font-size: 52px; color: rgba(28,35,33,.08); letter-spacing: .2em")}>MIDDLE EAST</span>
          <span aria-hidden="true" style={css("position: absolute; left: 690px; top: 470px; font-family: 'Cormorant Garamond', serif; font-size: 52px; color: rgba(28,35,33,.08); letter-spacing: .2em")}>ASIA</span>
          <svg aria-hidden="true" viewBox="0 0 1000 540" style={css("position: absolute; inset: 0; width: 1000px; height: 540px")}>
            <path d={V.route} fill="none" stroke="#0B8F55" strokeWidth="2.5" strokeDasharray="8 8" strokeLinecap="round" style={css("animation: routedash 2s linear infinite")}></path>
          </svg>
          <svg aria-hidden="true" viewBox="0 0 24 24" style={css(`position: absolute; left: 0; top: 0; width: 26px; offset-path: path('${V.route}'); offset-rotate: auto; animation: swim 24s linear infinite`)}><path d="M2 12 L22 4 L16 12 L22 20 Z" fill="#1C2321"></path></svg>
          {(V.pins || []).map((p, i_p) => (<React.Fragment key={i_p}>
            <button onClick={p.pick} aria-label={p.aria} style={css(p.pos)}>
              <span style={css(p.dot)}></span>
              <span style={css(p.label)}><span style={css("display: block; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #6C746F")}>{p.when}</span>{p.name}</span>
            </button>
          </React.Fragment>))}
        </div>
      </div>
      <p style={css("margin: 20px 0 0; text-align: center; font-size: 14px; color: #6C746F")}>Follow the plane through my trips in order. Tap a pin to open that page of the book.</p>
    </>)}
  </div>
</section>

{/* ============ 4b · JOURNEY: orbit timeline ============ */}
<section id="journey" style={css("position: relative; overflow: hidden; background: linear-gradient(180deg, #F4F1EA 0%, #0A1426 9%, #050812 55%, #0A1426 92%, #F4F1EA 100%); color: #EAF6F1")}>
  <div aria-hidden="true" style={css(`position: absolute; left: 0; top: 0; width: 2px; height: 2px; ${V.starsJ}; animation: tw 5s ease-in-out infinite`)}></div>
  <div style={css("position: relative; max-width: 1320px; margin: 0 auto; padding: 150px 4vw 150px; box-sizing: border-box")}>
    <p style={css("margin: 0 0 6px; font-family: Caveat, cursive; font-size: 30px; color: #8DFFD0")}>the long way here</p>
    <h2 style={css("margin: 0 0 10px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(52px, 6vw, 88px); line-height: .95")}>My orbit, year by year.</h2>
    <p style={css("margin: 0 0 40px; font-size: 16px; color: #9FB8AF")}>Each planet is a role. Its trail shows how long it lasted. Tap a planet to land on it.</p>

    <div style={css("overflow-x: auto; padding-bottom: 10px")}>
      <div style={css("position: relative; width: 1200px; height: 470px; margin: 0 auto")}>
        {(V.years || []).map((y, i_y) => (<React.Fragment key={i_y}>
          <div style={css(y.style)}><span style={css("position: absolute; left: 50%; bottom: -30px; transform: translateX(-50%); font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #7FA39A")}>{y.label}</span></div>
        </React.Fragment>))}
        <div style={css("position: absolute; left: 40px; right: 40px; top: 234px; height: 2px; background: linear-gradient(90deg, rgba(141,255,208,.15), #8DFFD0, rgba(141,255,208,.15)); box-shadow: 0 0 18px rgba(61,255,162,.6)")}></div>
        <div aria-hidden="true" style={css("position: absolute; top: 228px; left: 40px; width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: 0 0 20px 6px #8DFFD0, -30px 0 30px 2px rgba(141,255,208,.35); animation: comet 14s linear infinite")}></div>
        {(V.orbit || []).map((o, i_o) => (<React.Fragment key={i_o}>
          <div style={css(o.trail)}></div>
          <div style={css(o.stem)}></div>
          <button onClick={o.pick} aria-label={o.aria} style={css(o.planet)}></button>
          <div style={css(o.tag)}>
            <span style={css("display: block; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .04em; color: #8FB0A6")}>{o.short}</span>
            <span style={css("display: block; font-size: 14px; font-weight: 700; line-height: 1.2")}>{o.org}</span>
          </div>
        </React.Fragment>))}
      </div>
    </div>

    <div style={css(V.panel)}>
      <div style={css(`flex: 0 0 auto; width: 74px; height: 74px; border-radius: 50%; background: ${V.cur.grad}; box-shadow: 0 0 40px 6px ${V.cur.ink}`)}></div>
      <div style={css("flex: 1 1 420px")}>
        <p style={css(`margin: 0 0 4px; font-family: 'JetBrains Mono', monospace; font-size: 13px; color: ${V.cur.ink}`)}>{V.cur.when} · {V.cur.dur}</p>
        <p style={css("margin: 0 0 2px; font-family: 'Cormorant Garamond', serif; font-size: 40px; line-height: 1.05")}>{V.cur.org}</p>
        <p style={css("margin: 0 0 12px; font-size: 15px; color: #9FB8AF")}>{V.cur.role}</p>
        <p style={css("margin: 0 0 14px; font-size: 17px; line-height: 1.6; color: #D6E6E0")}>{V.cur.what}</p>
        <div style={css("display: flex; flex-wrap: wrap; gap: 6px")}>
          {(V.cur.stack || []).map((t, i_t) => (<React.Fragment key={i_t}><span style={css("font-size: 12px; padding: 5px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18)")}>{t}</span></React.Fragment>))}
        </div>
      </div>
      <div style={css("display: flex; gap: 10px; align-self: flex-start")}>
        <button onClick={V.prevJ} aria-label="Earlier stop" style={css("all:unset; cursor: pointer; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.25); display: grid; place-items: center")}>←</button>
        <button onClick={V.nextJ} aria-label="Later stop" style={css("all:unset; cursor: pointer; width: 44px; height: 44px; border-radius: 50%; background: #8DFFD0; color: #04120C; display: grid; place-items: center")}>→</button>
      </div>
    </div>

    <div style={css("display: flex; flex-wrap: wrap; gap: 24px; margin-top: 50px; color: #1C2321")}>
      <div style={css("flex: 1 1 340px; padding: 30px; border-radius: 24px; background: #fff")}>
        <p style={css("margin: 0 0 6px; font-family: Caveat, cursive; font-size: 26px; color: #1A73E8")}>education &amp; leadership</p>
        <p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 34px; line-height: 1.05")}>IIIT Ahmedabad – IITRAM</p>
        <p style={css("margin: 8px 0 16px; font-size: 15px; color: #55625E")}>B.Tech, Electrical &amp; Computer Science Engineering · Dec 2021 – May 2025</p>
        <p style={css("margin: 0 0 4px; font-size: 15px")}>Joint Technical Secretary, IITRAM</p>
        <p style={css("margin: 0 0 4px; font-size: 15px")}>Founding Lead, IITRAM Coding Club</p>
        <p style={css("margin: 0 0 4px; font-size: 15px")}>Google Women Techmakers community leader</p>
        <p style={css("margin: 0; font-size: 15px")}>GitHub Campus Ambassador</p>
      </div>
      <div style={css("flex: 2 1 560px; padding: 30px; border-radius: 24px; background: #fff")}>
        <p style={css("margin: 0 0 16px; font-family: Caveat, cursive; font-size: 26px; color: #B4378F")}>achievements</p>
        <div style={css("display: flex; flex-wrap: wrap; gap: 10px")}>
          {(V.badges || []).map((b, i_b) => (<React.Fragment key={i_b}><span style={css(b.style)}>{b.t}</span></React.Fragment>))}
        </div>
        <p style={css("margin: 26px 0 10px; font-size: 13px; letter-spacing: .12em; color: #6C746F")}>PUBLICATIONS</p>
        {(V.pubs || []).map((p, i_p) => (<React.Fragment key={i_p}><p style={css("margin: 0 0 8px; font-size: 15px; line-height: 1.45")}>{p.t} <span style={css("color: #6C746F")}>· {p.s}</span></p></React.Fragment>))}
      </div>
    </div>
  </div>
</section>

{/* ============ 5 · CREATE: photobooth + channels ============ */}
<section id="create" style={css("background: linear-gradient(180deg, #F4F1EA, #EAF7F1); color: #1C2321")}>
  <div style={css("max-width: 1240px; margin: 0 auto; padding: 100px 4vw 120px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 50px; align-items: flex-start")}>
    <div style={css("flex: 0 0 210px; padding: 14px 14px 30px; background: #fff; box-shadow: 0 30px 60px -30px rgba(0,0,0,.35); transform: rotate(-4deg)")}>
      <div className="tp tp-running" role="img" aria-label="My race bibs from 3K, 5K and 10K runs" style={css("position: relative; height: 160px; margin-bottom: 10px; background-position: 50% 48%")}><span className="boothlbl">running</span></div>
      <div className="tp tp-painting" role="img" aria-label="My Buddha painting and a hand-painted lamp" style={css("position: relative; height: 160px; margin-bottom: 10px; background-position: 50% 40%")}><span className="boothlbl">painting</span></div>
      <div className="tp tp-sky" role="img" aria-label="A pink and orange sunset sky over the city" style={css("position: relative; height: 160px; margin-bottom: 10px; background-position: 50% 30%")}><span className="boothlbl">sky-watching</span></div>
      <div style={css("position: relative; height: 160px; margin-bottom: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 4px")}>
        <div className="tp tp-gym-1" role="img" aria-label="Dumbbells at the gym" style={css("background-position: 50% 55%")}></div>
        <div className="tp tp-gym-2" role="img" aria-label="Gym mirror selfie" style={css("background-position: 50% 45%")}></div>
        <span className="boothlbl">gym</span>
      </div>
      <p style={css("margin: 8px 0 0; text-align: center; font-family: Caveat, cursive; font-size: 22px")}>photobooth · off-screen me</p>
    </div>
    <div style={css("flex: 1 1 520px")}>
      <p style={css("margin: 0 0 6px; font-family: Caveat, cursive; font-size: 30px; color: #B4378F")}>the creative side</p>
      <h2 style={css("margin: 0 0 30px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(52px, 6vw, 88px); line-height: .95")}>More than code.</h2>
      <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px")}>
        <a className="lift" href="https://www.youtube.com/@ShristiVerse" target="_blank" rel="noopener" style={css("text-decoration: none; padding: 26px; border-radius: 22px; background: #fff; border: 1px solid #E6E1D6")}>
          <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="#EA4335"></rect><path d="M10 9l5 3-5 3z" fill="#fff"></path></svg>
          <p style={css("margin: 14px 0 4px; font-size: 22px; font-weight: 700; color: #1C2321")}>YouTube <span style={css("font-size: 16px; color: #8A938F")}>↗</span></p>
          <p style={css("margin: 0; font-size: 15px; color: #55625E")}><b style={css("color: #1C2321")}>ShristiVerse</b> · career roadmaps, resume and portfolio deep-dives, tech insights, vlogs and build-with-me projects</p>
        </a>
        <a className="lift" href="https://www.instagram.com/shrixxss/" target="_blank" rel="noopener" style={css("text-decoration: none; padding: 26px; border-radius: 22px; background: #fff; border: 1px solid #E6E1D6")}>
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#B4378F" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="#B4378F"></circle></svg>
          <p style={css("margin: 14px 0 4px; font-size: 22px; font-weight: 700; color: #1C2321")}>Instagram <span style={css("font-size: 16px; color: #8A938F")}>↗</span></p>
          <p style={css("margin: 0; font-size: 15px; color: #55625E")}><b style={css("color: #1C2321")}>@shrixxss</b> · travel diaries, art, food and everyday life</p>
        </a>
      </div>
      <p style={css("margin: 34px 0 12px; font-size: 13px; letter-spacing: .14em; color: #6C746F")}>HOBBIES</p>
      <div style={css("display: flex; flex-wrap: wrap; gap: 10px")}>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Travel</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Content making</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Painting</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Drawing</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #FCE8F3; border: 1px solid #E9B6D3; color: #8A2468; font-weight: 700")}>Cooking · a big love</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>DIY</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Art</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Singing</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Dancing</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Writing poems</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Running</span>
        <span style={css("padding: 10px 18px; border-radius: 999px; background: #fff; border: 1px solid #E6E1D6")}>Gym</span>
      </div>
    </div>
  </div>
</section>

{/* ============ 6 · THE 30-SECOND VERSION ============ */}
<section style={css("background: #050812; color: #EAF6F1")}>
  <div style={css("max-width: 1240px; margin: 0 auto; padding: 110px 4vw; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 60px; align-items: center")}>
    <div style={css("flex: 1 1 520px")}>
      <p style={css("margin: 0 0 10px; font-family: Caveat, cursive; font-size: 30px; color: #9BFFCE")}>short on time?</p>
      <h2 style={css("margin: 0 0 34px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(48px, 5.5vw, 80px); line-height: .95")}>The 30-second version.</h2>
      <div style={css("display: grid; gap: 22px")}>
        <div style={css("display: flex; gap: 18px; align-items: baseline")}><span style={css("font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #7DFFC4")}>01</span><p style={css("margin: 0; font-size: 20px; line-height: 1.5; color: #D6E9E2")}><b style={css("color: #fff; font-weight: 600")}>I ship AI that real people use</b>, building production Gemini systems side by side with the teams who rely on them.</p></div>
        <div style={css("display: flex; gap: 18px; align-items: baseline")}><span style={css("font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #7DFFC4")}>02</span><p style={css("margin: 0; font-size: 20px; line-height: 1.5; color: #D6E9E2")}><b style={css("color: #fff; font-weight: 600")}>I care where it lands.</b> My 20% open-source health AI work is part of India's Aarogya Setu 2.0.</p></div>
        <div style={css("display: flex; gap: 18px; align-items: baseline")}><span style={css("font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #7DFFC4")}>03</span><p style={css("margin: 0; font-size: 20px; line-height: 1.5; color: #D6E9E2")}><b style={css("color: #fff; font-weight: 600")}>I'm ready for my next chapter</b>, somewhere I can go deeper into the work I love most.</p></div>
      </div>
    </div>
    <div style={css("flex: 0 0 290px; padding: 30px 28px; border-radius: 28px; background: linear-gradient(160deg, rgba(61,255,162,.16), rgba(20,227,197,.06)); border: 1px solid rgba(141,255,208,.25); box-shadow: 0 0 80px -20px rgba(61,255,162,.35); text-align: center")}>
      <div style={css("padding: 12px; border-radius: 20px; background: #fff; width: fit-content; margin: 0 auto")}><svg role="img" aria-label="QR code to Shristi's LinkedIn profile" viewBox="-2 -2 37 37" width="180" height="180" shapeRendering="crispEdges" style={css("display: block; margin: 0 auto; border-radius: 14px; background: #fff")}><path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM9 0h1v1h-1zM11 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM29 0h1v1h-1zM30 0h1v1h-1zM31 0h1v1h-1zM32 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM15 1h1v1h-1zM18 1h1v1h-1zM21 1h1v1h-1zM22 1h1v1h-1zM23 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM15 2h1v1h-1zM16 2h1v1h-1zM17 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM23 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM29 2h1v1h-1zM30 2h1v1h-1zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM13 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM24 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM29 3h1v1h-1zM30 3h1v1h-1zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM10 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM29 4h1v1h-1zM30 4h1v1h-1zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM21 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM31 6h1v1h-1zM32 6h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM19 7h1v1h-1zM20 7h1v1h-1zM21 7h1v1h-1zM24 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM21 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM8 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM21 9h1v1h-1zM24 9h1v1h-1zM25 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM32 9h1v1h-1zM0 10h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM19 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM4 11h1v1h-1zM14 11h1v1h-1zM16 11h1v1h-1zM17 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM26 11h1v1h-1zM28 11h1v1h-1zM29 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM15 12h1v1h-1zM19 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM29 12h1v1h-1zM32 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM3 13h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM11 13h1v1h-1zM13 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM28 13h1v1h-1zM31 13h1v1h-1zM32 13h1v1h-1zM1 14h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM13 14h1v1h-1zM21 14h1v1h-1zM23 14h1v1h-1zM25 14h1v1h-1zM26 14h1v1h-1zM28 14h1v1h-1zM29 14h1v1h-1zM30 14h1v1h-1zM31 14h1v1h-1zM0 15h1v1h-1zM1 15h1v1h-1zM3 15h1v1h-1zM4 15h1v1h-1zM5 15h1v1h-1zM8 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM24 15h1v1h-1zM26 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM31 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM9 16h1v1h-1zM12 16h1v1h-1zM17 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM21 16h1v1h-1zM22 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM31 16h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM8 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM21 17h1v1h-1zM23 17h1v1h-1zM27 17h1v1h-1zM29 17h1v1h-1zM0 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM26 18h1v1h-1zM30 18h1v1h-1zM31 18h1v1h-1zM32 18h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM10 19h1v1h-1zM12 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM21 19h1v1h-1zM24 19h1v1h-1zM26 19h1v1h-1zM27 19h1v1h-1zM31 19h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM32 20h1v1h-1zM1 21h1v1h-1zM3 21h1v1h-1zM4 21h1v1h-1zM5 21h1v1h-1zM7 21h1v1h-1zM10 21h1v1h-1zM14 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM18 21h1v1h-1zM22 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM29 21h1v1h-1zM30 21h1v1h-1zM31 21h1v1h-1zM32 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM15 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM21 22h1v1h-1zM24 22h1v1h-1zM26 22h1v1h-1zM27 22h1v1h-1zM28 22h1v1h-1zM29 22h1v1h-1zM30 22h1v1h-1zM32 22h1v1h-1zM1 23h1v1h-1zM2 23h1v1h-1zM3 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM21 23h1v1h-1zM22 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM27 23h1v1h-1zM32 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM31 24h1v1h-1zM32 24h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM12 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM22 25h1v1h-1zM24 25h1v1h-1zM28 25h1v1h-1zM29 25h1v1h-1zM32 25h1v1h-1zM0 26h1v1h-1zM1 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM9 26h1v1h-1zM11 26h1v1h-1zM13 26h1v1h-1zM14 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM29 26h1v1h-1zM30 26h1v1h-1zM31 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM10 27h1v1h-1zM14 27h1v1h-1zM15 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM31 27h1v1h-1zM32 27h1v1h-1zM0 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM9 28h1v1h-1zM13 28h1v1h-1zM14 28h1v1h-1zM15 28h1v1h-1zM16 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM0 29h1v1h-1zM2 29h1v1h-1zM3 29h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM8 29h1v1h-1zM9 29h1v1h-1zM10 29h1v1h-1zM11 29h1v1h-1zM12 29h1v1h-1zM15 29h1v1h-1zM17 29h1v1h-1zM20 29h1v1h-1zM21 29h1v1h-1zM22 29h1v1h-1zM23 29h1v1h-1zM24 29h1v1h-1zM26 29h1v1h-1zM28 29h1v1h-1zM29 29h1v1h-1zM30 29h1v1h-1zM0 30h1v1h-1zM2 30h1v1h-1zM3 30h1v1h-1zM4 30h1v1h-1zM6 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM11 30h1v1h-1zM17 30h1v1h-1zM23 30h1v1h-1zM24 30h1v1h-1zM25 30h1v1h-1zM28 30h1v1h-1zM29 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM10 31h1v1h-1zM11 31h1v1h-1zM13 31h1v1h-1zM14 31h1v1h-1zM15 31h1v1h-1zM16 31h1v1h-1zM17 31h1v1h-1zM18 31h1v1h-1zM19 31h1v1h-1zM21 31h1v1h-1zM23 31h1v1h-1zM24 31h1v1h-1zM0 32h1v1h-1zM1 32h1v1h-1zM2 32h1v1h-1zM3 32h1v1h-1zM4 32h1v1h-1zM5 32h1v1h-1zM6 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM11 32h1v1h-1zM14 32h1v1h-1zM16 32h1v1h-1zM21 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM28 32h1v1h-1zM31 32h1v1h-1z" fill="#0B1A2A"></path></svg></div>
      <p style={css("margin: 20px 0 6px; font-size: 18px; font-weight: 700; color: #fff")}>Let's stay in touch</p>
      <p style={css("margin: 0; font-size: 14px; line-height: 1.5; color: #A9C8BD")}>Scan to connect on LinkedIn, or tap <a href="https://www.linkedin.com/in/shristi-sharan-605543227/" target="_blank" rel="noopener" style={css("color: #9BFFCE")}>here</a>.</p>
    </div>
  </div>
</section>

{/* ============ 7 · SAY HI ============ */}
<section id="hi" style={css("background: linear-gradient(180deg, #F4F1EA, #DDF3EA); color: #1C2321")}>
  <div style={css("max-width: 1100px; margin: 0 auto; padding: 120px 4vw 100px; box-sizing: border-box")}>
    <p style={css("margin: 0; font-size: clamp(30px, 3.4vw, 48px); line-height: 1.5")}>
      <span className="chip" style={css("background: #DFF7EC")}>✦</span> want to build something <em style={css("font-family: 'Cormorant Garamond', serif; font-size: 1.15em")}>together?</em> connect with me on
      <a href="https://www.linkedin.com/in/shristi-sharan-605543227/" target="_blank" rel="noopener" className="chip" style={css("background: #fff; border: 1px solid #D9D3C6; text-decoration: none; color: #0A66C2; font-weight: 700")}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2"></rect><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1.2-3 2.8-3S16.5 11 16.5 13v4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"></path></svg> LinkedIn</a>,
      email me at
      <a href="mailto:shristisharan05@gmail.com" className="chip" style={css("font-family: 'JetBrains Mono', monospace; background: #fff; border: 1px solid #D9D3C6; text-decoration: none")}>shristisharan05@gmail.com</a>
      or say hi on instagram, <a href="https://www.instagram.com/shrixxss/" target="_blank" rel="noopener" style={css("font-family: Caveat, cursive; font-size: 1.2em; color: #B4378F; text-decoration: none")}>@shrixxss</a>.
    </p>
    <div style={css("display: flex; gap: 26px; flex-wrap: wrap; margin-top: 50px; font-size: 15px; color: #55625E")}>
      <a href="https://www.linkedin.com/in/shristi-sharan-605543227/" target="_blank" rel="noopener" style={css("display: inline-flex; align-items: center; gap: 8px; min-height: 44px; box-sizing: border-box; padding: 8px 20px 8px 12px; border-radius: 999px; background: #0A66C2; color: #fff; font-weight: 700; text-decoration: none")}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fff"></rect><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1.2-3 2.8-3S16.5 11 16.5 13v4" fill="none" stroke="#0A66C2" strokeWidth="2" strokeLinecap="round"></path></svg> Connect on LinkedIn</a><a href="https://github.com/ShristiSharan" style={css("align-self: center")}>GitHub</a><a href="https://www.youtube.com/@ShristiVerse" style={css("align-self: center")}>YouTube</a><a href="https://www.instagram.com/shrixxss/" style={css("align-self: center")}>Instagram</a><a href="https://medium.com/@shristisharan05" style={css("align-self: center")}>Medium</a><span style={css("align-self: center")}>Bengaluru · going wherever the aurora is</span>
    </div>
  </div>
</section>
</div>
    </>
  );
}
