import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  Flame,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";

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

const stats = [
  { label: "Day streak", value: "4 days", icon: Flame, color: "orange" },
  { label: "Total XP", value: "1,240", icon: Zap, color: "purple" },
  { label: "Lessons done", value: "12", icon: BookOpen, color: "blue" },
  { label: "Achievements", value: "5", icon: Trophy, color: "green" },
];

export default function DashboardContent() {
  return (
    <div className="content">
      {/* Hero Section */}
      <section className="hero" id="overview">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> YOUR LEARNING SPACE
          </span>

          <h1>
            Small steps.
            <br />
            <span>Big breakthroughs.</span>
          </h1>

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

          <div className="code-float">
            print(&quot;Hello!&quot;)
          </div>

          <div className="code-icon">
            <Code2 size={65} />
          </div>

          <div className="code-float code-bottom">
            0101 · 1010
          </div>

          <span className="sparkle-one">✦</span>
          <span className="sparkle-two">✧</span>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="stat-card" key={stat.label}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={20} />
              </div>

              <div>
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            </article>
          );
        })}
      </section>

      {/* Learning Section */}
      <section className="learning-layout">
        <div className="left-column">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR PATH</span>
              <h2>Pick up where you left off</h2>
            </div>

            <a href="#roadmap" className="text-link">
              Roadmap <ChevronRight size={16} />
            </a>
          </div>

          {/* Course Card */}
          <article className="course-card">
            <div className="course-header">
              <div>
                <span className="phase-tag">
                  PHASE 01 · BEGINNER
                </span>

                <h3>Python Fundamentals</h3>

                <p>
                  Build a strong foundation, one concept at a time.
                </p>
              </div>

              <div className="course-icon">
                <Code2 size={29} />
              </div>
            </div>

            <div className="progress-heading">
              <span>Course progress</span>
              <strong>40%</strong>
            </div>

            <div className="progress-track">
              <div className="progress-fill" />
            </div>

            <div className="course-footer">
              <span>
                <BookOpen size={15} /> 4 of 10 lessons completed
              </span>

              <a href="#lessons">
                Explore course <ArrowRight size={14} />
              </a>
            </div>
          </article>

          {/* Lesson List */}
          <div className="lesson-heading" id="lessons">
            <h3>Up next in your journey</h3>
            <span>PHASE 01</span>
          </div>

          <div className="lesson-list">
            {lessons.map((lesson, index) => (
              <article className="lesson" key={lesson.title}>
                <div
                  className={`lesson-number ${
                    lesson.status === "Completed" ? "done" : ""
                  }`}
                >
                  {lesson.status === "Completed" ? (
                    <CheckCircle2 size={19} />
                  ) : (
                    `0${index + 1}`
                  )}
                </div>

                <div className="lesson-info">
                  <h4>{lesson.title}</h4>
                  <p>{lesson.description}</p>
                </div>

                <span className="duration">
                  {lesson.duration}
                </span>

                <span
                  className={`status ${lesson.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {lesson.status}
                </span>
              </article>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <aside className="right-column">
          <article className="daily-card">
            <div className="card-top">
              <div>
                <span className="eyebrow">DAILY MISSION</span>
                <h3>Show up today.</h3>
              </div>

              <div className="target-icon">
                <Target size={23} />
              </div>
            </div>

            <p>
              Complete one lesson and keep your learning streak alive.
            </p>

            <div className="mission-progress">
              <div className="mission-track" />
              <span>0 / 1 lessons</span>
            </div>

            <a href="#lessons" className="text-link">
              Start mission <ArrowRight size={14} />
            </a>
          </article>

          <article className="tip-card">
            <span className="eyebrow">
              <Sparkles size={14} /> PYTHON TIP
            </span>

            <h3>Think like a programmer.</h3>

            <p>
              Don&apos;t just memorize code. Understand each line,
              experiment, and learn from mistakes.
            </p>

            <div className="tip-code">
              01&nbsp;&nbsp; print(&quot;Keep going!&quot;)
            </div>
          </article>

          <article className="practice-card" id="practice">
            <div className="practice-icon">
              <Code2 size={22} />
            </div>

            <div>
              <span className="eyebrow">PRACTICE ZONE</span>
              <h3>Ready to write code?</h3>

              <p>
                Turn what you&apos;ve learned into something you can run.
              </p>
            </div>
          </article>
        </aside>
      </section>

      {/* Roadmap */}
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

      {/* Footer */}
      <footer className="footer">
        <span>© 2026 PythonFlow</span>
        <span>Learn at your pace. Build at your speed.</span>
      </footer>
    </div>
  );
}