import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  PlayCircle,
} from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import { curriculum } from "@/data/curriculum";

export const instant = false;

interface PageProps {
  params: Promise<{
    phaseId: string;
  }>;
}

export default async function PhasePage({ params }: PageProps) {
  const { phaseId } = await params;

  const phase = curriculum.find((item) => item.id === phaseId);

  if (!phase) {
    notFound();
  }

  const availableLessons = phase.lessons.filter(
    (lesson) => !lesson.locked
  ).length;

  return (
    <AppShell>
      <div className="content">
        <Link href="/learn" className="back-link">
          <ArrowLeft size={17} />
          Back to curriculum
        </Link>

        <section className="learn-hero">
          <span className="eyebrow">
            PHASE {phase.number} · {phase.level.toUpperCase()}
          </span>

          <h1>{phase.title}</h1>

          <p>{phase.description}</p>

          <div className="learn-summary">
            <span>
              <BookOpen size={17} />
              {phase.lessons.length} lessons
            </span>

            <span>
              <PlayCircle size={17} />
              {availableLessons} available
            </span>
          </div>
        </section>

        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR LESSONS</span>
            <h2>Learn at your own pace.</h2>
          </div>
        </div>

        <div className="curriculum-list">
          {phase.lessons.map((lesson, index) => (
            <article className="curriculum-card" key={lesson.id}>
              <div className="curriculum-number">
                {lesson.locked ? (
                  <Lock size={20} />
                ) : (
                  `0${index + 1}`
                )}
              </div>

              <div className="curriculum-info">
                <span className="eyebrow">
                  LESSON {index + 1} · {lesson.type.toUpperCase()}
                </span>

                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>

                <div className="curriculum-meta">
                  <span>
                    <Clock size={15} />
                    {lesson.duration}
                  </span>

                  <span>
                    {lesson.locked ? (
                      <Lock size={15} />
                    ) : (
                      <CheckCircle2 size={15} />
                    )}
                    {lesson.locked ? "Locked" : "Available"}
                  </span>
                </div>
              </div>

              {lesson.locked ? (
                <span className="curriculum-upcoming">
                  Coming soon
                </span>
              ) : (
                <Link
                  href={`/learn/${phase.id}/${lesson.id}`}
                  className="curriculum-action"
                >
                  Start lesson <ArrowRight size={17} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}