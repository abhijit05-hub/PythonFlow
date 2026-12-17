export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: "Video" | "Reading" | "Practice";
  locked: boolean;
}

export interface Phase {
  id: string;
  number: string;
  title: string;
  description: string;
  level: string;
  lessons: Lesson[];
}

export const curriculum: Phase[] = [
  {
    id: "python-fundamentals",
    number: "01",
    title: "Python Fundamentals",
    description: "Build your foundation in Python programming.",
    level: "Beginner",
    lessons: [
      {
        id: "introduction-to-python",
        title: "Introduction to Python",
        description: "Discover Python and what you can build.",
        duration: "4 min",
        type: "Video",
        locked: false,
      },
      {
        id: "variables-and-data-types",
        title: "Variables and Data Types",
        description: "Learn how Python stores information.",
        duration: "6 min",
        type: "Video",
        locked: false,
      },
      {
        id: "input-and-output",
        title: "Input and Output",
        description: "Make your programs interact with users.",
        duration: "5 min",
        type: "Reading",
        locked: false,
      },
      {
        id: "operators",
        title: "Python Operators",
        description: "Perform calculations and comparisons.",
        duration: "7 min",
        type: "Video",
        locked: true,
      },
      {
        id: "first-python-program",
        title: "Your First Python Program",
        description: "Put your fundamentals into practice.",
        duration: "8 min",
        type: "Practice",
        locked: true,
      },
    ],
  },
  {
    id: "logic-building",
    number: "02",
    title: "Logic Building",
    description: "Teach your programs how to make decisions.",
    level: "Beginner",
    lessons: [],
  },
  {
    id: "data-structures",
    number: "03",
    title: "Data Structures",
    description: "Organize and work with collections of data.",
    level: "Beginner",
    lessons: [],
  },
  {
    id: "functions-modules",
    number: "04",
    title: "Functions & Modules",
    description: "Write reusable and organized Python code.",
    level: "Intermediate",
    lessons: [],
  },
  {
    id: "intermediate-python",
    number: "05",
    title: "Intermediate Python",
    description: "Explore files, exceptions and object-oriented programming.",
    level: "Intermediate",
    lessons: [],
  },
  {
    id: "advanced-python",
    number: "06",
    title: "Advanced Python",
    description: "Explore powerful Python programming concepts.",
    level: "Advanced",
    lessons: [],
  },
  {
    id: "real-world-development",
    number: "07",
    title: "Real-World Development",
    description: "Build practical projects using Python.",
    level: "Advanced",
    lessons: [],
  },
];