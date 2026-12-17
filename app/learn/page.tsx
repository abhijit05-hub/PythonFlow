import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { curriculum } from "@/data/curriculum";
import { BookOpen, Clock, Lock, PlayCircle } from "lucide-react";

export default function LearnPage() {
  const totalLessons = curriculum.reduce(
    (total, phase) => total + phase.lessons.length,
    0
  );

  return (
    <AppShell>
      <div className="content">
        <section className="learn-hero">
          <span className="eyebrow">YOUR LEARNING JOURNEY</span>
          <h1>Learn Python. <span>Build anything.</span></h1>
          <p>
            Seven structured phases. Bite-sized lessons.
            One step closer to becoming a Python developer.
          </p>

          <div className="learn-summary">
            <span><BookOpen size={17} /> 7 Learning phases</span>
            <span><PlayCircle size={17} /> {totalLessons} Available lessons</span>
          </div>
        </section>

        <div className="section-heading">
          <div>
            <span className="eyebrow">THE CURRICULUM</span>
            <h2>Your Python roadmap</h2>
          </div>
        </div>

        <div className="curriculum-list">
          {curriculum.map((phase) => {
            const availableLessons = phase.lessons.filter(
              (lesson) => !lesson.locked
            ).length;

            return (
              <article className="curriculum-card" key={phase.id}>
                <div className="curriculum-number">
                  {phase.number}
                </div>

                <div className="curriculum-info">
                  <span className="eyebrow">
                    PHASE {phase.number} · {phase.level.toUpperCase()}
                  </span>

                  <h3>{phase.title}</h3>
                  <p>{phase.description}</p>

                  <div className="curriculum-meta">
                    <span>
                      <BookOpen size={15} />
                      {phase.lessons.length} lessons
                    </span>

                    <span>
                      <Clock size={15} />
                      {availableLessons} available
                    </span>
                  </div>
                </div>

                {phase.lessons.length > 0 ? (
                  <Link
                    href={`/learn/${phase.id}`}
                    className="curriculum-action"
                  >
                    Explore <PlayCircle size={17} />
                  </Link>
                ) : (
                  <span className="curriculum-upcoming">
                    Coming soon
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}