export interface LessonContent {
  title: string;
  subtitle: string;
  duration: string;
  introduction: string;
  explanation: string[];
  code: string;
  output: string;
  keyPoints: string[];
  quiz: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  };
  challenge: {
    title: string;
    description: string;
    expectedOutput: string;
  };
}

export const lessonContent: Record<string, LessonContent> = {
  "introduction-to-python": {
    title: "Introduction to Python",
    subtitle: "Discover Python and what you can build with it.",
    duration: "4 min",

    introduction:
      "Python is a popular, beginner-friendly programming language used to build websites, automate tasks, analyze data, create AI applications and much more.",

    explanation: [
      "A programming language allows us to communicate instructions to a computer.",
      "Python is known for its readable syntax. Its code often looks closer to everyday English than many other programming languages.",
      "Python programs are written in files ending with the .py extension. You can run them using a Python interpreter.",
    ],

    code: 'print("Hello, PythonFlow!")',

    output: "Hello, PythonFlow!",

    keyPoints: [
      "Python is a high-level programming language.",
      "Python is known for its simple and readable syntax.",
      "The print() function displays output.",
      "Python files commonly use the .py extension.",
    ],

    quiz: {
      question: "Which Python function is used to display output?",
      options: ["input()", "print()", "output()", "displayText()"],
      answer: 1,
      explanation:
        "The print() function displays text and other values in the output.",
    },

    challenge: {
      title: "Your first Python program",
      description:
        'Write a Python statement that displays "I am learning Python!"',
      expectedOutput: "I am learning Python!",
    },
  },

  "variables-and-data-types": {
    title: "Variables and Data Types",
    subtitle: "Learn how Python stores and organizes information.",
    duration: "6 min",

    introduction:
      "Variables are names that refer to values in your program. They let you store information and use it whenever you need it.",

    explanation: [
      "A variable is created when you assign a value to a name using the equals sign (=).",
      "Python automatically determines the type of a value. You do not need to declare a variable type in advance.",
      "Common data types include int for whole numbers, float for decimal numbers, str for text and bool for True or False values.",
    ],

    code:
      'name = "Alex"\nage = 20\nheight = 5.8\nis_student = True\n\nprint(name)\nprint(age)',

    output: "Alex\n20",

    keyPoints: [
      "Variables store references to values.",
      "Use = to assign a value.",
      "int represents whole numbers.",
      "float represents decimal numbers.",
      "str represents text.",
      "bool represents True or False.",
    ],

    quiz: {
      question: 'What is the data type of the value "Python"?',
      options: ["int", "float", "str", "bool"],
      answer: 2,
      explanation:
        "Text enclosed in quotation marks is a string, represented by the str type.",
    },

    challenge: {
      title: "Create your first variables",
      description:
        'Create a variable called city with the value "Bengaluru", then print the variable.',
      expectedOutput: "Bengaluru",
    },
  },

  "input-and-output": {
    title: "Input and Output",
    subtitle: "Make your Python programs interact with people.",
    duration: "5 min",

    introduction:
      "Programs become more useful when they can receive information from users and respond with meaningful output.",

    explanation: [
      "The input() function allows a program to receive information from the keyboard.",
      "The print() function displays information to the user.",
      "By default, input() returns text. Use int() or float() when you need to convert that text into a number.",
    ],

    code:
      'name = input("Enter your name: ")\nprint("Welcome,", name)',

    output:
      "Enter your name: Alex\nWelcome, Alex",

    keyPoints: [
      "input() receives user input.",
      "print() displays output.",
      "input() returns a string.",
      "int() converts suitable text into an integer.",
      "float() converts suitable text into a decimal number.",
    ],

    quiz: {
      question: "What does input() return by default?",
      options: ["Integer", "String", "Boolean", "Float"],
      answer: 1,
      explanation:
        "The input() function returns the entered value as a string by default.",
    },

    challenge: {
      title: "Build a greeting program",
      description:
        'Ask the user for their name and display "Hello, " followed by their name.',
      expectedOutput: "Hello, Alex",
    },
  },
};