import AppShell from "@/components/layout/AppShell";
import SectionPage from "@/components/ui/SectionPage";

export default function PracticePage() {
  return (
    <AppShell>
      <SectionPage
        eyebrow="PRACTICE ZONE"
        title="Turn knowledge into skill."
        description="Strengthen your Python fundamentals through small coding exercises."
        cards={[
          {
            icon: "01",
            title: "Print Your Name",
            description: "Write your first output statement.",
            label: "BEGINNER",
          },
          {
            icon: "02",
            title: "Simple Calculator",
            description: "Use variables and arithmetic operators.",
            label: "BEGINNER",
          },
          {
            icon: "03",
            title: "Even or Odd",
            description: "Practice conditions and the modulo operator.",
            label: "EASY",
          },
          {
            icon: "04",
            title: "Number Guessing",
            description: "Combine loops and conditional statements.",
            label: "INTERMEDIATE",
          },
        ]}
      />
    </AppShell>
  );
}