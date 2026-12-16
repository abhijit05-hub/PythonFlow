import AppShell from "@/components/layout/AppShell";
import SectionPage from "@/components/ui/SectionPage";

export default function LearnPage() {
  return (
    <AppShell>
      <SectionPage
        eyebrow="YOUR CURRICULUM"
        title="Learn Python, one step at a time."
        description="Follow a structured path from your first Python program to real-world projects."
        cards={[
          {
            icon: "01",
            title: "Python Fundamentals",
            description: "Variables, data types, input and output.",
            label: "IN PROGRESS",
          },
          {
            icon: "02",
            title: "Logic Building",
            description: "Conditions, operators and loops.",
            label: "UPCOMING",
          },
          {
            icon: "03",
            title: "Data Structures",
            description: "Lists, tuples, sets and dictionaries.",
            label: "UPCOMING",
          },
          {
            icon: "04",
            title: "Functions & Modules",
            description: "Reusable code, functions and imports.",
            label: "UPCOMING",
          },
        ]}
      />
    </AppShell>
  );
}