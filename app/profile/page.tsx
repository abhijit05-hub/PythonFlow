import AppShell from "@/components/layout/AppShell";
import SectionPage from "@/components/ui/SectionPage";

export default function ProfilePage() {
  return (
    <AppShell>
      <SectionPage
        eyebrow="YOUR JOURNEY"
        title="Your learning profile."
        description="A snapshot of your progress and Python learning milestones."
        cards={[
          {
            icon: "PF",
            title: "Python Learner",
            description: "Current level: Beginner.",
            label: "LEARNER PROFILE",
          },
          {
            icon: "1,240",
            title: "Total Experience",
            description: "Your accumulated learning XP.",
            label: "TOTAL XP",
          },
          {
            icon: "4",
            title: "Learning Streak",
            description: "Consecutive days of learning.",
            label: "DAYS",
          },
          {
            icon: "5",
            title: "Achievements",
            description: "Milestones collected so far.",
            label: "UNLOCKED",
          },
        ]}
      />
    </AppShell>
  );
}