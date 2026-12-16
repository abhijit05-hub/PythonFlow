import AppShell from "@/components/layout/AppShell";
import SectionPage from "@/components/ui/SectionPage";

export default function CompetePage() {
  return (
    <AppShell>
      <SectionPage
        eyebrow="CHALLENGE YOURSELF"
        title="A little competition goes a long way."
        description="Explore coding challenges and track your achievements."
        cards={[
          {
            icon: "⚡",
            title: "Daily Challenge",
            description: "Solve one Python problem today.",
            label: "DAILY",
          },
          {
            icon: "🏆",
            title: "Weekly Challenge",
            description: "Take on a bigger problem this week.",
            label: "WEEKLY",
          },
          {
            icon: "🔥",
            title: "Streak Challenge",
            description: "Practice consistently for seven days.",
            label: "STREAK",
          },
          {
            icon: "⭐",
            title: "XP Milestone",
            description: "Work towards your next experience level.",
            label: "ACHIEVEMENT",
          },
        ]}
      />
    </AppShell>
  );
}