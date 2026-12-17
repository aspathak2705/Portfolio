import Heading from './Heading.jsx';
import ProfileCard from './ProfileCard.jsx';
import TurntablePlayer from './TurntablePlayer.jsx';

export default function About() {
  return (
    <main id="view-about">
      <div className="page graph">
        <img className="banner" src="/assets/banner.webp" alt="Illustrated banner: Atharva in a navy suit, arms open, in front of his name" />
        <div className="page-in">
          <div className="abt">
            <div>
              <p className="eyebrow">About</p>
              <Heading parts={[{ t: "Hey, I'm" }, { t: 'Atharva', em: true }]} />
              <p>I'm a final-year B.Tech Computer Science student and aspiring AI Systems Engineer, specializing in LLM engineering, retrieval-augmented generation (RAG) and agentic AI. I build with Python, LangChain, LangGraph, FastAPI and vector retrieval.</p>
              <p>My focus is multi-agent orchestration, enterprise AI automation and scalable AI-powered solutions. Right now I'm an AI Intern at KONE Elevator India, building AutoHR, an autonomous HR induction platform.</p>
            </div>
            <div className="abt-side">
              <div className="about-profile">
                <ProfileCard
                  avatarUrl="/assets/portrait.webp"
                  name="Atharva"
                  title="AI Systems Engineer · LLMs & Agentic AI"
                  handle="aspathak2705"
                  status="Available for work"
                  contactText="Contact"
                  backdropColor="#27348b"
                  radius={14}
                  holo={0.8}
                  glare={0.5}
                  tiltStrength={12}
                  parallax={8}
                  onContactClick={() => { window.location.hash = '#contact'; }}
                />
              </div>
              <ul className="facts">
              <li><b>Roots</b><span>Born in Jalgaon, now building in Mumbai.</span></li>
              <li><b>AI Systems</b><span>LLMs, RAG, LangChain, LangGraph and multi-agent systems, shipped behind FastAPI.</span></li>
              <li><b>Education</b><span>B.Tech Computer Science, Bharati Vidyapeeth. CGPA 9, First Class with Distinction.</span></li>
              </ul>
            </div>
          </div>
          <TurntablePlayer />
        </div>
      </div>
    </main>
  );
}
