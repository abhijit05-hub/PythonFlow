import { notFound } from "next/navigation";

import AppShell from "@/components/layout/AppShell";
import LessonExperience from "@/components/dashboard/LessonExperience";

import { curriculum } from "@/data/curriculum";
import { lessonContent } from "@/data/lesson-content";

export const instant = false;

interface PageProps {
  params: Promise<{
    phaseId: string;
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: PageProps) {
  const { phaseId, lessonId } = await params;

  const phase = curriculum.find(
    (item) => item.id === phaseId
  );

  const lesson = phase?.lessons.find(
    (item) => item.id === lessonId
  );

  const content = lessonContent[lessonId];

  if (!phase || !lesson || lesson.locked || !content) {
    notFound();
  }

  return (
    <AppShell>
      <LessonExperience
        lesson={content}
        phaseId={phaseId}
      />
    </AppShell>
  );
}