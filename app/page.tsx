
"use client";

import { useState } from "react";
import {
  BookOpen,
  Code2,
  Flame,
  Home,
  Trophy,
  User,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Menu,
  X,
  Target,
  Zap,
  CheckCircle2,
} from "lucide-react";

const navItems = [
  { name: "Overview", icon: Home },
  { name: "Learn", icon: BookOpen },
  { name: "Practice", icon: Code2 },
  { name: "Compete", icon: Trophy },
  { name: "Profile", icon: User },
];

const lessons = [
  {
    title: "Introduction to Python",
    description: "Discover Python and what you can build.",
    duration: "4 min",
    status: "Completed",
  },
  {
    title: "Variables and Data Types",
    description: "Learn how Python stores information.",
    duration: "6 min",
    status: "In progress",
  },
  {
    title: "Your First Python Program",
    description: "Write and understand your first program.",
    duration: "5 min",
    status: "Locked",
  },
];

const phases = [
  ["01", "Python Fundamentals", "In progress"],
  ["02", "Logic Building", "Upcoming"],
  ["03", "Data Structures", "Upcoming"],
  ["04", "Functions & Modules", "Upcoming"],
];

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="app">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#overview">
          <span className="brand-logo"><Code2 size={23} /></span>
          <span>Python<span className="brand-accent">Flow</span></span>
        </a>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={18} />
                {item.name}
                {item.name === "Learn" && <span className="nav-count">7</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <Sparkles size={20} />
            <h3>Keep the momentum.</h3>
            <p>A little Python every day can take you a long way.</p>
            <a href="#lessons">Continue learning <ArrowRight size={14} /></a>
          </div>

          <div className="user-mini">
            <div className="avatar">PF</div>
            <div>
              <strong>Python Learner</strong>
              <span>Beginner level</span>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-button"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
            <span className="muted">Workspace /</span>
            <strong>{active}</strong>
          </div>

          <div className="streak">
            <Flame size={17} />
            4 day streak
          </div>
        </header>

        <div className="content">
          <section className="hero" id="overview">
            <div className="hero-copy">
              <span className="eyebrow"><Sparkles size={14} /> YOUR LEARNING SPACE</span>
              <h1>Small steps.<br /><span>Big breakthroughs.</span></h1>
              <p>
                Your next chapter in Python starts here.
                Keep learning, keep building, and enjoy the journey.
              </p>
              <a className="primary-button" href="#lessons">
                Continue learning <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-art">
              <div className="orbit" />
              <div className="orbit orbit-inner" />
              <div className="code-float">print(&quot;Hello!&quot;llo!&quot;)</div>
              <div className="code-icon"><Code2 size={65} /></div>
              <div className="code-float code-bottom">0101 · 1010</div>
              <span className="sparkle-one">✦</span>
              <span className="sparkle-two">✧</span>
            </div>
          </section>

          <section className="stats">
            {[
              { label: "Day streak", value: "4 days", icon: Flame, color: "orange" },
              { label: "Total XP", value: "1,240", icon: Zap, color: "purple" },
              { label: "Lessons done", value: "12", icon: BookOpen, color: "blue" },
              { label: "Achievements", value: "5", icon: Trophy, color: "green" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <article className="stat-card" key={stat.label}>
                  <div className={`stat-icon ${stat.color}`}><Icon size={20} /></div>
                  <div>
                    <p>{stat.label}</p>
                    <h2>{stat.value}</h2>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="learning-layout">
            <div className="left-column">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">YOUR PATH</span>
                  <h2>Pick up where you left off</h2>
                </div>
                <a href="#roadmap" className="text-link">Roadmap <ChevronRight size={16} /></a>
              </div>

              <article className="course-card">
                <div className="course-header">
                  <div>
                    <span className="phase-tag">PHASE 01 · BEGINNER</span>
                    <h3>Python Fundamentals</h3>
                    <p>Build a strong foundation, one concept at a time.</p>
                  </div>
                  <div className="course-icon"><Code2 size={29} /></div>
                </div>

                <div className="progress-heading">
                  <span>Course progress</span>
                  <strong>40%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" />
                </div>
                <div className="course-footer">
                  <span><BookOpen size={15} /> 4 of 10 lessons completed</span>
                  <a href="#lessons">Explore course <ArrowRight size={14} /></a>
                </div>
              </article>

              <div className="lesson-heading" id="lessons">
                <h3>Up next in your journey</h3>
                <span>PHASE 01</span>
              </div>

              <div className="lesson-list">
                {lessons.map((lesson, index) => (
                  <article className="lesson" key={lesson.title}>
                    <div className={`lesson-number ${lesson.status === "Completed" ? "done" : ""}`}>
                      {lesson.status === "Completed" ? <CheckCircle2 size={19} /> : `0${index + 1}`}
                    </div>
                    <div className="lesson-info">
                      <h4>{lesson.title}</h4>
                      <p>{lesson.description}</p>
                    </div>
                    <span className="duration">{lesson.duration}</span>
                    <span className={`status ${lesson.status.toLowerCase().replace(" ", "-")}`}>
                      {lesson.status}
                    </span>
                  </article>
                ))}
              </div>
            </div>

            <aside className="right-column">
              <article className="daily-card">
                <div className="card-top">
                  <div>
                    <span className="eyebrow">DAILY MISSION</span>
                    <h3>Show up today.</h3>
                  </div>
                  <div className="target-icon"><Target size={23} /></div>
                </div>
                <p>Complete one lesson and keep your learning streak alive.</p>
                <div className="mission-progress">
                  <div className="mission-track" />
                  <span>0 / 1 lessons</span>
                </div>
                <a href="#lessons" className="text-link">Start mission <ArrowRight size={14} /></a>
              </article>

              <article className="tip-card">
                <span className="eyebrow"><Sparkles size={14} /> PYTHON TIP</span>
                <h3>Think like a programmer.</h3>
                <p>Don&apos;t just memorize code. Understand each line, experiment, and learn from mistakes.</p>
                <div className="tip-code">01&nbsp;&nbsp; print(&quot;Keep going!&quot;)</div>
              </article>

              <article className="practice-card" id="practice">
                <div className="practice-icon"><Code2 size={22} /></div>
                <div>
                  <span className="eyebrow">PRACTICE ZONE</span>
                  <h3>Ready to write code?</h3>
                  <p>Turn what you&apos;ve learned into something you can run.</p>
                </div>
              </article>
            </aside>
          </section>

          <section className="roadmap-section" id="roadmap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE BIG PICTURE</span>
                <h2>Your Python roadmap</h2>
              </div>
              <span className="muted">7 learning phases</span>
            </div>

            <div className="roadmap-grid">
              {phases.map(([number, title, status]) => (
                <article className="roadmap-card" key={number}>
                  <span className="phase-number">{number}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{status}</p>
                  </div>
                  <ChevronRight size={17} />
                </article>
              ))}
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 PythonFlow</span>
            <span>Learn at your pace. Build at your speed.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
