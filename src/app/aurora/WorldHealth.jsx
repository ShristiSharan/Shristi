'use client';
/* eslint-disable */
/* Generated from the approved design (World-Health.dc.html). Edit freely. */
import React from 'react';
import { DCLogic, useDC, css } from './dc-runtime';

const CSS = "\nbody{margin:0;background:#050812}\na{color:inherit}a:hover{opacity:.85}\n@keyframes reveal{from{clip-path:circle(0% at 50% 30%)}to{clip-path:circle(150% at 50% 30%)}}\n@keyframes rise{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}\n@keyframes coderain{to{transform:translateY(-50%)}}\n@keyframes blink{50%{opacity:0}}\n@keyframes tw{50%{opacity:.3}}\n@keyframes pbeat{50%{transform:scale(1.15)}}\n@keyframes pfloat{50%{transform:translateY(-16px)}}\n@keyframes ecgdraw{from{stroke-dashoffset:1700}to{stroke-dashoffset:0}}\n@keyframes grow{0%{transform:scaleY(.1)}40%,100%{transform:scaleY(1)}}\n@keyframes drawline{0%{stroke-dashoffset:800}50%,100%{stroke-dashoffset:0}}\n@keyframes coin{from{transform:translateY(0) rotateY(0)}to{transform:translateY(-900px) rotateY(720deg)}}\n@keyframes curtain{0%{transform:translateX(-4%) skewX(-14deg)}50%{transform:translateX(5%) skewX(9deg) scaleY(1.15)}100%{transform:translateX(-4%) skewX(-14deg)}}\n@keyframes helix{to{transform:rotateY(360deg)}}\n.rise{animation:rise 1.2s cubic-bezier(.2,.8,.2,1) both}\n.card{transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .4s,box-shadow .45s}\n.card:hover{transform:translateY(-8px);border-color:#9BFFCE!important;box-shadow:0 30px 70px -30px #9BFFCE}\n.navcard{transition:transform .4s,background .4s}.navcard:hover{transform:translateY(-6px);background:rgba(255,255,255,.08)!important}\n";

class Logic extends DCLogic {
  renderVals() {
    const D = {"work": [{"t": "Medical Data Toolkit · clinical coding", "c": "Google HealthAI India · 20% · open source", "b": ["Built a deterministic resolver that maps free-text vaccine records to SNOMED-CT and ICD-10 codes, fixing where plain LLM retrieval kept getting ambiguous codes wrong.", "Paired it with Gemma-based extraction that is careful about negation (\"not given\" stays not given).", "Authored the clinical codification and LLM integration architecture. The toolkit is used in India’s Aarogya Setu 2.0."], "s": ["SNOMED-CT", "ICD-10", "ABDM", "Gemma", "Vertex AI", "Python"]}, {"t": "G-Pulse · longitudinal health explainer", "c": "Independent research · Google Research Conference 2026", "b": ["Explains a person’s health reports over time in plain language, on a simple rule: code owns the facts, the model owns the words, rules own safety.", "Structured retrieval of a person’s lab history beat semantic RAG while using far less context.", "Evaluated for safety on real-format reports and synthetic patients. Selected for a poster and talk at Google Research Conference 2026."], "s": ["FHIR", "Gemini", "FastAPI", "Angular", "Cloud Run", "Synthea"]}, {"t": "EHR-connected clinical app", "c": "PostCare.AI · Maryland, US · 2024 – 2025", "b": ["Built a healthcare dashboard and a React Native + Swift app with SMART on FHIR integration.", "Built an AI health bot on Llama 3 with RAG and source citations.", "Hardened security to pass 200+ HIPAA checks."], "s": ["SMART on FHIR", "Llama 3", "RAG", "React Native", "Swift", "AWS"]}, {"t": "Sleep staging from PPG", "c": "IIT Delhi · R&D · 2024", "b": ["Built PPG-ViT-NET, a Vision Transformer that classifies sleep stages from wearable PPG signals, with a real-time dashboard."], "s": ["Vision Transformers", "PyTorch", "Signal processing", "React"]}, {"t": "Medical imaging research", "c": "IITRAM · 2022 – 2023", "b": ["Automatic teeth segmentation in panoramic dental X-rays (published), and tumour detection with computer vision."], "s": ["Mask R-CNN", "TensorFlow", "OpenCV"]}], "skills": ["SMART on FHIR", "HL7", "SNOMED-CT", "ICD-10", "ABDM", "HIPAA", "MedGemma", "Gemma", "Gemini", "RAG", "LLM evaluation", "Safety guardrails", "Vision Transformers", "PyTorch", "TensorFlow", "Synthea"], "accent": "#9BFFCE", "ink": "#04201F"};
    return { work: D.work, skills: D.skills };
  }
}

export default function WorldHealth() {
  const V = useDC(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div style={css("font-family: 'DM Sans', system-ui, sans-serif; color: #EAF2EF; background: #050812; min-height: 100vh; overflow: hidden; animation: reveal 1.3s cubic-bezier(.7,0,.2,1) both")}>

  <section style={css("position: relative; height: 760px; overflow: hidden; background: linear-gradient(180deg, #04201F 0%, #073436 60%, #0A3F3E 100%)")}>
    <div aria-hidden="true" style={css("position: absolute; inset: 0; background-image: linear-gradient(rgba(155,255,206,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(155,255,206,.06) 1px, transparent 1px); background-size: 16px 16px")}></div>
<div aria-hidden="true" style={css("position: absolute; inset: 0")}><span style={css("position: absolute; left: 8%; top: 18%; width: 10px; height: 10px; box-shadow: 10px 0px #FF7A93, 20px 0px #FF7A93, 40px 0px #FF7A93, 50px 0px #FF7A93, 0px 10px #FF7A93, 10px 10px #FF7A93, 20px 10px #FF7A93, 30px 10px #FF7A93, 40px 10px #FF7A93, 50px 10px #FF7A93, 60px 10px #FF7A93, 0px 20px #FF7A93, 10px 20px #FF7A93, 20px 20px #FF7A93, 30px 20px #FF7A93, 40px 20px #FF7A93, 50px 20px #FF7A93, 60px 20px #FF7A93, 10px 30px #FF7A93, 20px 30px #FF7A93, 30px 30px #FF7A93, 40px 30px #FF7A93, 50px 30px #FF7A93, 20px 40px #FF7A93, 30px 40px #FF7A93, 40px 40px #FF7A93, 30px 50px #FF7A93; animation: pbeat 1.3s steps(2) infinite 0s, pfloat 7s steps(6) infinite 0s")}></span><span style={css("position: absolute; left: 22%; top: 60%; width: 6px; height: 6px; box-shadow: 6px 0px #FFB8C6, 12px 0px #FFB8C6, 24px 0px #FFB8C6, 30px 0px #FFB8C6, 0px 6px #FFB8C6, 6px 6px #FFB8C6, 12px 6px #FFB8C6, 18px 6px #FFB8C6, 24px 6px #FFB8C6, 30px 6px #FFB8C6, 36px 6px #FFB8C6, 0px 12px #FFB8C6, 6px 12px #FFB8C6, 12px 12px #FFB8C6, 18px 12px #FFB8C6, 24px 12px #FFB8C6, 30px 12px #FFB8C6, 36px 12px #FFB8C6, 6px 18px #FFB8C6, 12px 18px #FFB8C6, 18px 18px #FFB8C6, 24px 18px #FFB8C6, 30px 18px #FFB8C6, 12px 24px #FFB8C6, 18px 24px #FFB8C6, 24px 24px #FFB8C6, 18px 30px #FFB8C6; animation: pbeat 1.3s steps(2) infinite -0.4s, pfloat 7s steps(6) infinite -0.4s")}></span><span style={css("position: absolute; left: 78%; top: 14%; width: 8px; height: 8px; box-shadow: 8px 0px #FF7A93, 16px 0px #FF7A93, 32px 0px #FF7A93, 40px 0px #FF7A93, 0px 8px #FF7A93, 8px 8px #FF7A93, 16px 8px #FF7A93, 24px 8px #FF7A93, 32px 8px #FF7A93, 40px 8px #FF7A93, 48px 8px #FF7A93, 0px 16px #FF7A93, 8px 16px #FF7A93, 16px 16px #FF7A93, 24px 16px #FF7A93, 32px 16px #FF7A93, 40px 16px #FF7A93, 48px 16px #FF7A93, 8px 24px #FF7A93, 16px 24px #FF7A93, 24px 24px #FF7A93, 32px 24px #FF7A93, 40px 24px #FF7A93, 16px 32px #FF7A93, 24px 32px #FF7A93, 32px 32px #FF7A93, 24px 40px #FF7A93; animation: pbeat 1.3s steps(2) infinite -0.8s, pfloat 7s steps(6) infinite -0.8s")}></span><span style={css("position: absolute; left: 90%; top: 52%; width: 5px; height: 5px; box-shadow: 5px 0px #FFB8C6, 10px 0px #FFB8C6, 20px 0px #FFB8C6, 25px 0px #FFB8C6, 0px 5px #FFB8C6, 5px 5px #FFB8C6, 10px 5px #FFB8C6, 15px 5px #FFB8C6, 20px 5px #FFB8C6, 25px 5px #FFB8C6, 30px 5px #FFB8C6, 0px 10px #FFB8C6, 5px 10px #FFB8C6, 10px 10px #FFB8C6, 15px 10px #FFB8C6, 20px 10px #FFB8C6, 25px 10px #FFB8C6, 30px 10px #FFB8C6, 5px 15px #FFB8C6, 10px 15px #FFB8C6, 15px 15px #FFB8C6, 20px 15px #FFB8C6, 25px 15px #FFB8C6, 10px 20px #FFB8C6, 15px 20px #FFB8C6, 20px 20px #FFB8C6, 15px 25px #FFB8C6; animation: pbeat 1.3s steps(2) infinite -1.1s, pfloat 7s steps(6) infinite -1.1s")}></span><span style={css("position: absolute; left: 64%; top: 66%; width: 7px; height: 7px; box-shadow: 7px 0px #FF7A93, 14px 0px #FF7A93, 28px 0px #FF7A93, 35px 0px #FF7A93, 0px 7px #FF7A93, 7px 7px #FF7A93, 14px 7px #FF7A93, 21px 7px #FF7A93, 28px 7px #FF7A93, 35px 7px #FF7A93, 42px 7px #FF7A93, 0px 14px #FF7A93, 7px 14px #FF7A93, 14px 14px #FF7A93, 21px 14px #FF7A93, 28px 14px #FF7A93, 35px 14px #FF7A93, 42px 14px #FF7A93, 7px 21px #FF7A93, 14px 21px #FF7A93, 21px 21px #FF7A93, 28px 21px #FF7A93, 35px 21px #FF7A93, 14px 28px #FF7A93, 21px 28px #FF7A93, 28px 28px #FF7A93, 21px 35px #FF7A93; animation: pbeat 1.3s steps(2) infinite -0.2s, pfloat 7s steps(6) infinite -0.2s")}></span><span style={css("position: absolute; left: 40%; top: 12%; width: 4px; height: 4px; box-shadow: 4px 0px #FFB8C6, 8px 0px #FFB8C6, 16px 0px #FFB8C6, 20px 0px #FFB8C6, 0px 4px #FFB8C6, 4px 4px #FFB8C6, 8px 4px #FFB8C6, 12px 4px #FFB8C6, 16px 4px #FFB8C6, 20px 4px #FFB8C6, 24px 4px #FFB8C6, 0px 8px #FFB8C6, 4px 8px #FFB8C6, 8px 8px #FFB8C6, 12px 8px #FFB8C6, 16px 8px #FFB8C6, 20px 8px #FFB8C6, 24px 8px #FFB8C6, 4px 12px #FFB8C6, 8px 12px #FFB8C6, 12px 12px #FFB8C6, 16px 12px #FFB8C6, 20px 12px #FFB8C6, 8px 16px #FFB8C6, 12px 16px #FFB8C6, 16px 16px #FFB8C6, 12px 20px #FFB8C6; animation: pbeat 1.3s steps(2) infinite -0.6s, pfloat 7s steps(6) infinite -0.6s")}></span><span style={css("position: absolute; left: 14%; top: 74%; width: 8px; height: 8px; box-shadow: 8px 0px #9BFFCE, 0px 8px #9BFFCE, 8px 8px #9BFFCE, 16px 8px #9BFFCE, 8px 16px #9BFFCE; animation: pfloat 6s steps(6) infinite 0s, tw 2s steps(2) infinite 0s")}></span><span style={css("position: absolute; left: 52%; top: 24%; width: 6px; height: 6px; box-shadow: 6px 0px #DFFFF0, 0px 6px #DFFFF0, 6px 6px #DFFFF0, 12px 6px #DFFFF0, 6px 12px #DFFFF0; animation: pfloat 6s steps(6) infinite -1s, tw 2s steps(2) infinite -1s")}></span><span style={css("position: absolute; left: 86%; top: 78%; width: 10px; height: 10px; box-shadow: 10px 0px #9BFFCE, 0px 10px #9BFFCE, 10px 10px #9BFFCE, 20px 10px #9BFFCE, 10px 20px #9BFFCE; animation: pfloat 6s steps(6) infinite -2s, tw 2s steps(2) infinite -2s")}></span><span style={css("position: absolute; left: 32%; top: 40%; width: 5px; height: 5px; box-shadow: 5px 0px #DFFFF0, 0px 5px #DFFFF0, 5px 5px #DFFFF0, 10px 5px #DFFFF0, 5px 10px #DFFFF0; animation: pfloat 6s steps(6) infinite -0.5s, tw 2s steps(2) infinite -0.5s")}></span><span style={css("position: absolute; left: 70%; top: 36%; width: 7px; height: 7px; box-shadow: 7px 0px #9BFFCE, 0px 7px #9BFFCE, 7px 7px #9BFFCE, 14px 7px #9BFFCE, 7px 14px #9BFFCE; animation: pfloat 6s steps(6) infinite -1.5s, tw 2s steps(2) infinite -1.5s")}></span></div>
<svg aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none" shapeRendering="crispEdges" style={css("position: absolute; left: 0; bottom: 110px; width: 100%; height: 160px")}>
  <polyline points="0,96 400,96 400,96 432,96 432,72 448,72 448,128 464,128 464,24 480,24 480,144 496,144 496,96 560,96 560,84 592,84 592,96 1440,96" fill="none" stroke="#9BFFCE" strokeWidth="8" strokeDasharray="1700" style={css("animation: ecgdraw 4s steps(40) infinite")}></polyline>
</svg>
    <header style={css("position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 26px 4vw")}>
      <a href="/#work" style={css("text-decoration: none; padding: 10px 18px; border-radius: 999px; background: rgba(5,8,18,.55); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(10px); font-size: 14px")}>← Back to the lake</a>
      <span style={css("font-family: Caveat, cursive; font-size: 26px; color: #9BFFCE")}>reel 02 / 04</span>
    </header>
    <div style={css("position: absolute; left: 4vw; bottom: 90px; max-width: 640px")}>
      <p className="rise" style={css("margin: 0 0 6px; font-family: Caveat, cursive; font-size: 32px; color: #9BFFCE; animation-delay: .6s")}>welcome to the world of</p>
      <h1 className="rise" style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(84px, 10vw, 160px); line-height: .9; text-shadow: 0 0 40px rgba(0,0,0,.6); animation-delay: .8s")}>Health AI</h1>
      <p className="rise" style={css("margin: 18px 0 0; font-size: 19px; line-height: 1.55; color: #D2E2DC; text-shadow: 0 0 20px #000; animation-delay: 1s")}>Open-source AI for healthcare, built to be safe, explainable and used at national scale.</p>
    </div>
  </section>

  <section style={css("background: linear-gradient(180deg, rgba(0,0,0,0), #050812 30%)")}>
    <div style={css("max-width: 1240px; margin: 0 auto; padding: 100px 4vw 40px; box-sizing: border-box")}>
      <p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 3vw, 40px); line-height: 1.45; color: #EAF2EF")}>Health is where I started: medical imaging and biosignal research in college, an EHR-connected clinical app in the US, and now open-source health AI on my 20% time at Google. I care about AI that clinicians and patients can actually trust.</p>
    </div>
  </section>

  <section style={css("max-width: 1240px; margin: 0 auto; padding: 60px 4vw 40px; box-sizing: border-box")}>
    <p style={css("margin: 0 0 8px; font-family: Caveat, cursive; font-size: 30px; color: #9BFFCE")}>what i built</p>
    <h2 style={css("margin: 0 0 34px; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(48px, 5vw, 72px); line-height: 1")}>The work, up close.</h2>
    <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 18px")}>
      {(V.work || []).map((w, i_w) => (<React.Fragment key={i_w}>
        <article className="card" style={css("padding: 30px; border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02)); border: 1px solid rgba(255,255,255,.12)")}>
          <p style={css("margin: 0 0 8px; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .06em; color: #9BFFCE")}>{w.c}</p>
          <h3 style={css("margin: 0 0 14px; font-size: 24px; line-height: 1.2")}>{w.t}</h3>
          <ul style={css("margin: 0 0 18px; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 15.5px; line-height: 1.55; color: #C9D8D2")}>
            {(w.b || []).map((x, i_x) => (<React.Fragment key={i_x}><li>{x}</li></React.Fragment>))}
          </ul>
          <div style={css("display: flex; flex-wrap: wrap; gap: 6px")}>
            {(w.s || []).map((s, i_s) => (<React.Fragment key={i_s}><span style={css("font-size: 12px; padding: 5px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18)")}>{s}</span></React.Fragment>))}
          </div>
        </article>
      </React.Fragment>))}
    </div>
  </section>

  <section style={css("max-width: 1240px; margin: 0 auto; padding: 60px 4vw 60px; box-sizing: border-box")}>
    <p style={css("margin: 0 0 18px; font-size: 13px; letter-spacing: .16em; color: #8FA59D")}>SKILLS IN THIS WORLD</p>
    <div style={css("display: flex; flex-wrap: wrap; gap: 10px")}>
      {(V.skills || []).map((s, i_s) => (<React.Fragment key={i_s}><span style={css("padding: 10px 18px; border-radius: 999px; font-size: 15px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14)")}>{s}</span></React.Fragment>))}
    </div>
  </section>

  <section style={css("max-width: 1240px; margin: 0 auto; padding: 40px 4vw 110px; box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px")}>
    <a className="navcard" href="/worlds/software" style={css("text-decoration: none; padding: 30px; border-radius: 24px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.12)")}>
      <p style={css("margin: 0 0 6px; font-size: 13px; color: #8FA59D")}>← previous world</p><p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 40px")}>Software</p>
    </a>
    <a className="navcard" href="/#work" style={css("text-decoration: none; padding: 30px; border-radius: 24px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.12); text-align: center")}>
      <p style={css("margin: 0 0 6px; font-size: 13px; color: #8FA59D")}>home</p><p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 40px")}>Back to the lake</p>
    </a>
    <a className="navcard" href="/worlds/ads" style={css("text-decoration: none; padding: 30px; border-radius: 24px; background: #9BFFCE; color: #04201F; text-align: right")}>
      <p style={css("margin: 0 0 6px; font-size: 13px; opacity: .75")}>next world →</p><p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 40px")}>Ads</p>
    </a>
  </section>
</div>
    </>
  );
}
