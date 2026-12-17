"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Code2,
  Lock,
  Sparkles,
  Trophy,
} from "lucide-react";

import type { LessonContent } from "@/data/lesson-content";

interface LessonExperienceProps {
  lesson: LessonContent;
  phaseId: string;
}

export default function LessonExperience({
  lesson,
  phaseId,
}: LessonExperienceProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);
  const [completed, setCompleted] = useState(false);

  const correct = selectedAnswer === lesson.quiz.answer;

  const canComplete = quizSubmitted && correct && challengeDone;

  return (
    <div className="content lesson-page">
      <Link href={`/learn/${phaseId}`} className="back-link">
        <ArrowLeft size={17} />
        Back to lessons
      </Link>

      <section className="lesson-hero">
        <span className="eyebrow">PYTHON FUNDAMENTALS</span>

        <h1>{lesson.title}</h1>

        <p>{lesson.subtitle}</p>

        <div className="learn-summary">
          <span>{lesson.duration}</span>
          <span>Beginner</span>
          <span>+20 XP</span>
        </div>
      </section>

      {/* Video placeholder */}
      <section className="lesson-video-placeholder">
        <div className="video-placeholder-icon">
          <Code2 size={42} />
        </div>

        <span className="eyebrow">MICRO-LEARNING VIDEO</span>

        <h2>Your next concept, in a few minutes.</h2>

        <p>
          Video content will be added when the PythonFlow lesson
          library is connected.
        </p>
      </section>

      {/* Explanation */}
      <section className="lesson-section">
        <span className="eyebrow">UNDERSTAND THE CONCEPT</span>

        <h2>What you&apos;ll learn</h2>

        <p className="lesson-introduction">
          {lesson.introduction}
        </p>

        {lesson.explanation.map((paragraph, index) => (
          <p className="lesson-paragraph" key={index}>
            {paragraph}
          </p>
        ))}
      </section>

      {/* Code example */}
      <section className="lesson-section">
        <span className="eyebrow">SEE IT IN ACTION</span>

        <h2>Python example</h2>

        <div className="lesson-code-card">
          <div className="lesson-code-header">
            <span>
              <Code2 size={16} /> example.py
            </span>
            <span>PYTHON</span>
          </div>

          <pre>
            <code>{lesson.code}</code>
          </pre>

          <div className="lesson-output">
            <span>OUTPUT</span>
            <pre>{lesson.output}</pre>
          </div>
        </div>
      </section>

      {/* Key points */}
      <section className="lesson-section">
        <span className="eyebrow">REMEMBER THIS</span>

        <h2>Key takeaways</h2>

        <div className="takeaway-list">
          {lesson.keyPoints.map((point, index) => (
            <div className="takeaway-item" key={index}>
              <CheckCircle2 size={18} />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Quiz */}
      <section className="lesson-section quiz-card">
        <span className="eyebrow">
          <CircleHelp size={14} /> KNOWLEDGE CHECK
        </span>

        <h2>Test your understanding.</h2>

        <p className="quiz-question">
          {lesson.quiz.question}
        </p>

        <div className="quiz-options">
          {lesson.quiz.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === lesson.quiz.answer;

            let className = "quiz-option";

            if (isSelected) className += " selected";

            if (quizSubmitted && isCorrect) {
              className += " correct";
            } else if (quizSubmitted && isSelected && !correct) {
              className += " incorrect";
            }

            return (
              <button
                key={option}
                className={className}
                disabled={quizSubmitted}
                onClick={() => setSelectedAnswer(index)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            );
          })}
        </div>

        {!quizSubmitted ? (
          <button
            className="primary-button quiz-submit"
            disabled={selectedAnswer === null}
            onClick={() => setQuizSubmitted(true)}
          >
            Check answer <ArrowRight size={17} />
          </button>
        ) : (
          <div className={`quiz-feedback ${correct ? "correct" : "incorrect"}`}>
            <strong>
              {correct ? "Correct answer!" : "Not quite. Keep learning!"}
            </strong>

            <p>{lesson.quiz.explanation}</p>

            {!correct && (
              <button
                className="retry-button"
                onClick={() => {
                  setSelectedAnswer(null);
                  setQuizSubmitted(false);
                }}
              >
                Try again
              </button>
            )}
          </div>
        )}
      </section>

      {/* Challenge */}
      <section className="lesson-section challenge-card">
        <span className="eyebrow">PUT IT INTO PRACTICE</span>

        <h2>{lesson.challenge.title}</h2>

        <p>{lesson.challenge.description}</p>

        <div className="challenge-output">
          <span>EXPECTED OUTPUT</span>
          <code>{lesson.challenge.expectedOutput}</code>
        </div>

        <button
          className={`challenge-button ${challengeDone ? "completed" : ""}`}
          onClick={() => setChallengeDone(!challengeDone)}
        >
          <CheckCircle2 size={17} />
          {challengeDone ? "Challenge completed" : "Mark challenge complete"}
        </button>

        <p className="challenge-note">
          This is a demonstration completion control. Code execution
          and automatic challenge checking will be added later.
        </p>
      </section>

      {/* Completion */}
      <section className="lesson-completion">
        {!completed ? (
          <>
            <div>
              <Sparkles size={23} />
              <h2>Ready to finish this lesson?</h2>
              <p>
                Answer the quiz correctly and complete the challenge
                to claim your XP.
              </p>
            </div>

            <button
              className="primary-button"
              disabled={!canComplete}
              onClick={() => setCompleted(true)}
            >
              Complete lesson <ArrowRight size={17} />
            </button>
          </>
        ) : (
          <div className="completion-success">
            <Trophy size={34} />
            <h2>Lesson completed!</h2>
            <p>You earned 20 XP. Keep your learning momentum alive.</p>
            <Link href={`/learn/${phaseId}`}>
              Back to phase <ArrowRight size={17} />
            </Link>
          </div>
        )}

        {!canComplete && !completed && (
          <p className="completion-hint">
            <Lock size={14} />
            Complete the quiz and challenge to unlock completion.
          </p>
        )}
      </section>

      <div className="lesson-bottom-nav">
        <Link href={`/learn/${phaseId}`}>
          <ArrowLeft size={16} /> All lessons
        </Link>
      </div>
    </div>
  );
}