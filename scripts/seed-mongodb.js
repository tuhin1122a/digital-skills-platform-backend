const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const sampleQuestions = [
  // A1 Level - Digital Literacy (22 questions)
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: 'What does "URL" stand for?',
    options: [
      "Uniform Resource Locator",
      "Universal Resource Link",
      "Unified Resource Location",
      "Universal Reference Link",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which of the following is a web browser?",
    options: [
      "Microsoft Word",
      "Google Chrome",
      "Adobe Photoshop",
      "Windows Media Player",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What is the purpose of an email address?",
    options: [
      "To browse websites",
      "To send and receive electronic messages",
      "To store files",
      "To play games",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which device is used to input text?",
    options: ["Monitor", "Keyboard", "Printer", "Speaker"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What does Wi-Fi stand for?",
    options: [
      "Wireless Fidelity",
      "Wide Field",
      "Wireless File",
      "Wide Fidelity",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What is a computer virus?",
    options: [
      "A hardware component",
      "Malicious software that can harm your computer",
      "A type of internet connection",
      "A computer game",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which key combination is used to copy text?",
    options: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What does 'www' stand for in a website address?",
    options: [
      "World Wide Web",
      "World Wide Window",
      "Web Wide World",
      "Wide Web World",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which of these is a search engine?",
    options: ["Facebook", "Google", "Instagram", "WhatsApp"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What is the function of a mouse?",
    options: [
      "To type text",
      "To point and click on screen elements",
      "To store data",
      "To connect to internet",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which file extension is used for images?",
    options: [".txt", ".jpg", ".doc", ".exe"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What does 'RAM' stand for?",
    options: [
      "Random Access Memory",
      "Read Access Memory",
      "Rapid Access Memory",
      "Remote Access Memory",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which of these is NOT an operating system?",
    options: ["Windows", "macOS", "Linux", "Microsoft Word"],
    correctOption: 3,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What is a password used for?",
    options: [
      "To turn on the computer",
      "To protect accounts and data",
      "To browse websites",
      "To send emails",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which device is used to print documents?",
    options: ["Scanner", "Printer", "Monitor", "Keyboard"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What does 'USB' stand for?",
    options: [
      "Universal Serial Bus",
      "Universal System Bus",
      "Unified Serial Bus",
      "Universal Storage Bus",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which of these is a social media platform?",
    options: ["Microsoft Excel", "Facebook", "Adobe Reader", "Calculator"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What is the desktop in a computer?",
    options: [
      "The physical table where computer sits",
      "The main screen showing icons and wallpaper",
      "A type of computer",
      "A software program",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText:
      "Which key is used to delete characters to the left of cursor?",
    options: ["Delete", "Backspace", "Enter", "Space"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What is an icon on a computer screen?",
    options: [
      "A small picture representing a program or file",
      "A type of virus",
      "A hardware component",
      "An internet connection",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "Which of these requires an internet connection?",
    options: [
      "Using Calculator app",
      "Browsing websites",
      "Opening a text document",
      "Playing offline games",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A1",
    questionText: "What does it mean to 'download' a file?",
    options: [
      "To delete a file",
      "To copy a file from internet to your computer",
      "To print a file",
      "To rename a file",
    ],
    correctOption: 1,
  },

  // A2 Level - Digital Literacy (22 questions)
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is cloud computing?",
    options: [
      "Computing in the sky",
      "Storing and accessing data over the internet",
      "A type of weather prediction",
      "Computing with clouds",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "Which protocol is used for secure web browsing?",
    options: ["HTTP", "HTTPS", "FTP", "SMTP"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "HighText Transfer Protocol",
      "HyperText Transmission Program",
      "High Transfer Text Protocol",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is the main function of an operating system?",
    options: [
      "To manage computer hardware and software",
      "To browse the internet",
      "To write documents",
      "To play videos",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "Which of these is an example of cloud storage?",
    options: ["Google Drive", "Microsoft Word", "Adobe Photoshop", "Firefox"],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is two-factor authentication?",
    options: [
      "Using two passwords",
      "An extra security layer requiring two forms of verification",
      "Having two user accounts",
      "Using two different browsers",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is malware?",
    options: [
      "Good software",
      "Malicious software designed to harm computers",
      "Hardware components",
      "Internet connection",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "Which of these is a video conferencing tool?",
    options: ["Notepad", "Zoom", "Calculator", "Paint"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What does 'bandwidth' refer to?",
    options: [
      "The width of a computer screen",
      "The amount of data that can be transmitted over a network",
      "The size of a hard drive",
      "The speed of a processor",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is a firewall?",
    options: [
      "A physical wall",
      "Security system that monitors network traffic",
      "A type of virus",
      "A web browser",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText:
      "Which file format is best for preserving document formatting?",
    options: [".txt", ".pdf", ".jpg", ".mp3"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is phishing?",
    options: [
      "A type of fishing",
      "Fraudulent attempt to obtain sensitive information",
      "A computer game",
      "A programming language",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What does 'IP address' stand for?",
    options: [
      "Internet Protocol address",
      "Internal Program address",
      "Internet Program address",
      "Internal Protocol address",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "Which of these is a spreadsheet application?",
    options: [
      "Microsoft Word",
      "Microsoft Excel",
      "Adobe Photoshop",
      "VLC Player",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is the purpose of cookies in web browsing?",
    options: [
      "To make websites taste better",
      "To store user preferences and login information",
      "To slow down internet speed",
      "To create viruses",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What does 'SaaS' stand for?",
    options: [
      "Software as a Service",
      "System as a Service",
      "Security as a Service",
      "Storage as a Service",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "Which of these is a version control system?",
    options: ["Microsoft Word", "Git", "Adobe Reader", "Calculator"],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is the difference between hardware and software?",
    options: [
      "Hardware is physical, software is programs and applications",
      "Both are the same",
      "Hardware is programs, software is physical",
      "Neither exists",
    ],
    correctOption: 0,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is a domain name?",
    options: [
      "A person's name",
      "Human-readable address for websites",
      "A type of virus",
      "A hardware component",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "Which of these is an example of open-source software?",
    options: [
      "Microsoft Windows",
      "Linux",
      "Adobe Photoshop",
      "Microsoft Office",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What is the purpose of data backup?",
    options: [
      "To slow down computer",
      "To create copies of important data for protection",
      "To delete files",
      "To browse internet",
    ],
    correctOption: 1,
  },
  {
    competency: "Digital Literacy",
    level: "A2",
    questionText: "What does 'VPN' stand for?",
    options: [
      "Virtual Private Network",
      "Very Private Network",
      "Virtual Public Network",
      "Very Public Network",
    ],
    correctOption: 0,
  },

  // B1 Level - Data Analysis (22 questions)
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is the purpose of data normalization?",
    options: [
      "To make data look normal",
      "To reduce data redundancy and improve integrity",
      "To increase data size",
      "To encrypt data",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is a pivot table used for?",
    options: [
      "Rotating data",
      "Summarizing and analyzing large datasets",
      "Creating charts",
      "Formatting cells",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "Which chart type is best for showing trends over time?",
    options: ["Pie chart", "Bar chart", "Line chart", "Scatter plot"],
    correctOption: 2,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What function sums numbers in Excel?",
    options: ["SUM", "AVG", "MIN", "MAX"],
    correctOption: 0,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What does a VLOOKUP function do?",
    options: [
      "Looks up values vertically in a table",
      "Sorts data",
      "Filters data",
      "Creates charts",
    ],
    correctOption: 0,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is the median of the dataset: 3, 7, 9, 12, 15?",
    options: ["7", "9", "12", "15"],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText:
      "Which measure of central tendency is most affected by outliers?",
    options: ["Mean", "Median", "Mode", "Range"],
    correctOption: 0,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What does CSV stand for?",
    options: [
      "Computer Separated Values",
      "Comma Separated Values",
      "Character Separated Values",
      "Code Separated Values",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is a histogram used to display?",
    options: [
      "Relationship between two variables",
      "Distribution of a single variable",
      "Trends over time",
      "Proportions of a whole",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "Which Excel function calculates the average?",
    options: ["AVERAGE", "MEAN", "AVG", "CALC"],
    correctOption: 0,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is data cleaning?",
    options: [
      "Deleting all data",
      "Process of detecting and correcting corrupt or inaccurate records",
      "Making data look pretty",
      "Encrypting data",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What does a scatter plot show?",
    options: [
      "Data distribution",
      "Relationship between two variables",
      "Trends over time",
      "Categorical data",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is the range of the dataset: 5, 8, 12, 3, 9?",
    options: ["5", "8", "9", "12"],
    correctOption: 2,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "Which chart is best for showing parts of a whole?",
    options: ["Line chart", "Bar chart", "Pie chart", "Histogram"],
    correctOption: 2,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is correlation?",
    options: [
      "Causation between variables",
      "Statistical relationship between two variables",
      "Data cleaning process",
      "Type of chart",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What does the COUNTIF function do in Excel?",
    options: [
      "Counts all cells",
      "Counts cells that meet a specific condition",
      "Counts characters",
      "Counts worksheets",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is a database?",
    options: [
      "A single file",
      "Organized collection of structured information",
      "A type of chart",
      "A calculation method",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is the mode in statistics?",
    options: [
      "The middle value",
      "The most frequently occurring value",
      "The average value",
      "The highest value",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "Which function finds the maximum value in Excel?",
    options: ["MAX", "MAXIMUM", "HIGH", "TOP"],
    correctOption: 0,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is data visualization?",
    options: [
      "Making data invisible",
      "Graphical representation of information and data",
      "Storing data",
      "Deleting data",
    ],
    correctOption: 1,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "Simple Query Language",
      "Standard Query Language",
      "Sequential Query Language",
    ],
    correctOption: 0,
  },
  {
    competency: "Data Analysis",
    level: "B1",
    questionText: "What is a data type?",
    options: [
      "A way to type data",
      "Classification of data based on its characteristics",
      "A keyboard layout",
      "A file format",
    ],
    correctOption: 1,
  },

  // B2 Level - Programming (22 questions)
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is recursion in programming?",
    options: [
      "A function calling itself",
      "A loop that runs infinitely",
      "Storing data in variables",
      "A programming language",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "Which language is primarily used for web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is an API?",
    options: [
      "A programming language",
      "Application Programming Interface",
      "A type of database",
      "A web browser",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "Which of the following is a loop structure?",
    options: ["if", "for", "switch", "try"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is a variable in programming?",
    options: [
      "A constant value",
      "A storage location with an associated name",
      "A function",
      "A loop",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "HyperText Modern Language",
      "High Text Markup Language",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "Which data structure follows LIFO principle?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is debugging?",
    options: [
      "Writing code",
      "Finding and fixing errors in code",
      "Running code",
      "Deleting code",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is an array?",
    options: [
      "A single variable",
      "Collection of elements of the same type",
      "A function",
      "A loop structure",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "Which symbol is used for comments in Python?",
    options: ["//", "#", "/*", "<!--"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is object-oriented programming?",
    options: [
      "Programming with objects and classes",
      "Programming without functions",
      "Programming with only variables",
      "Programming with only loops",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is a function in programming?",
    options: [
      "A variable",
      "A reusable block of code that performs a specific task",
      "A loop",
      "A data type",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "Which data structure follows FIFO principle?",
    options: ["Stack", "Queue", "Array", "Tree"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is a compiler?",
    options: [
      "A text editor",
      "Program that translates source code into machine code",
      "A web browser",
      "A database",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText:
      "What is the difference between '==' and '===' in JavaScript?",
    options: [
      "No difference",
      "== checks value, === checks value and type",
      "=== checks value, == checks value and type",
      "Both are syntax errors",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is a boolean data type?",
    options: [
      "Numbers only",
      "Text only",
      "True or False values",
      "Decimal numbers",
    ],
    correctOption: 2,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is version control?",
    options: [
      "Controlling program versions",
      "System for tracking changes in files over time",
      "A programming language",
      "A type of loop",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is an algorithm?",
    options: [
      "A programming language",
      "Step-by-step procedure for solving a problem",
      "A data type",
      "A web browser",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What does JSON stand for?",
    options: [
      "JavaScript Object Notation",
      "Java Standard Object Notation",
      "JavaScript Online Notation",
      "Java Script Object Network",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "B2",
    questionText: "What is inheritance in OOP?",
    options: [
      "Creating new variables",
      "Mechanism where a class acquires properties of another class",
      "Deleting objects",
      "A type of loop",
    ],
    correctOption: 1,
  },

  // C1 Level - Programming (22 questions)
  {
    competency: "Programming",
    level: "C1",
    questionText:
      "What is the difference between synchronous and asynchronous programming?",
    options: [
      "Synchronous waits for tasks, asynchronous runs concurrently",
      "Both are the same",
      "Synchronous runs concurrently, asynchronous waits",
      "Neither",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "Simple Query Language",
      "Sequential Query Language",
      "Standard Query Language",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a closure in JavaScript?",
    options: [
      "A function bundled with its lexical environment",
      "A variable",
      "An object",
      "A syntax error",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the Big O notation used for?",
    options: [
      "Describing algorithm efficiency",
      "Writing code",
      "Debugging errors",
      "Networking",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "Which of these is NOT a NoSQL database?",
    options: ["MongoDB", "Cassandra", "MySQL", "Redis"],
    correctOption: 2,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is polymorphism in OOP?",
    options: [
      "Having multiple forms or behaviors",
      "Creating multiple objects",
      "Using multiple languages",
      "Multiple inheritance",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a hash table?",
    options: [
      "A type of array",
      "Data structure that maps keys to values using hash function",
      "A sorting algorithm",
      "A programming language",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText:
      "What is the difference between abstract class and interface?",
    options: [
      "Abstract class can have implementation, interface cannot",
      "Interface can have implementation, abstract class cannot",
      "Both are exactly the same",
      "Neither can have implementation",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is dependency injection?",
    options: [
      "Injecting bugs into code",
      "Design pattern for providing dependencies to an object",
      "A type of inheritance",
      "A database operation",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the purpose of middleware in web applications?",
    options: [
      "To slow down applications",
      "Software that sits between different applications or services",
      "A type of database",
      "A programming language",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a RESTful API?",
    options: [
      "API that follows REST architectural principles",
      "API for resting applications",
      "A type of database",
      "A programming framework",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the difference between composition and inheritance?",
    options: [
      "Composition uses 'has-a', inheritance uses 'is-a' relationship",
      "Both are the same",
      "Inheritance uses 'has-a', composition uses 'is-a' relationship",
      "Neither exists in programming",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a design pattern?",
    options: [
      "A way to design user interfaces",
      "Reusable solution to commonly occurring problems",
      "A type of algorithm",
      "A programming language feature",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the difference between deep copy and shallow copy?",
    options: [
      "Deep copy copies nested objects, shallow copy doesn't",
      "Shallow copy copies nested objects, deep copy doesn't",
      "Both are the same",
      "Neither exists",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a race condition?",
    options: [
      "A fast algorithm",
      "When multiple threads access shared data simultaneously",
      "A type of loop",
      "A sorting method",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the purpose of indexing in databases?",
    options: [
      "To slow down queries",
      "To improve query performance by creating shortcuts",
      "To delete data",
      "To encrypt data",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a lambda function?",
    options: [
      "A named function",
      "Anonymous function defined inline",
      "A type of variable",
      "A loop structure",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the difference between SQL and NoSQL databases?",
    options: [
      "SQL is structured, NoSQL is flexible with various data models",
      "NoSQL is structured, SQL is flexible",
      "Both are exactly the same",
      "Neither exists",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is encapsulation in OOP?",
    options: [
      "Hiding internal implementation details",
      "Creating multiple objects",
      "Inheriting from parent class",
      "Using multiple languages",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is the difference between stateful and stateless?",
    options: [
      "Stateful maintains state, stateless doesn't retain information",
      "Stateless maintains state, stateful doesn't",
      "Both are the same",
      "Neither concept exists",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText: "What is a callback function?",
    options: [
      "Function that calls back to server",
      "Function passed as argument to another function",
      "Function that returns a value",
      "Function that loops infinitely",
    ],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C1",
    questionText:
      "What is the difference between authentication and authorization?",
    options: [
      "Authentication verifies identity, authorization grants permissions",
      "Authorization verifies identity, authentication grants permissions",
      "Both are the same",
      "Neither is used in programming",
    ],
    correctOption: 0,
  },

  // C2 Level - Programming (22 questions)
  {
    competency: "Programming",
    level: "C2",
    questionText: "Explain the concept of memoization.",
    options: [
      "Caching results of expensive function calls",
      "A database optimization",
      "A type of recursion",
      "A sorting algorithm",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between event bubbling and event capturing in JavaScript?",
    options: [
      "Event bubbling propagates from child to parent, capturing is parent to child",
      "Both are the same",
      "Event capturing propagates from child to parent, bubbling is parent to child",
      "None of the above",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a monad in functional programming?",
    options: [
      "A design pattern to handle side effects",
      "A type of variable",
      "An object in JavaScript",
      "A loop structure",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "Which design pattern involves a single instance of a class?",
    options: ["Factory", "Singleton", "Observer", "Decorator"],
    correctOption: 1,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is tail recursion?",
    options: [
      "A recursion where the recursive call is the last operation",
      "A loop",
      "A database query",
      "A function that returns a promise",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between compile-time and runtime polymorphism?",
    options: [
      "Compile-time is resolved during compilation, runtime during execution",
      "Runtime is resolved during compilation, compile-time during execution",
      "Both are resolved at the same time",
      "Neither exists",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a higher-order function?",
    options: [
      "Function that takes functions as arguments or returns functions",
      "Function with high complexity",
      "Function that runs on server",
      "Function with many parameters",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between optimistic and pessimistic locking?",
    options: [
      "Optimistic assumes no conflicts, pessimistic locks immediately",
      "Pessimistic assumes no conflicts, optimistic locks immediately",
      "Both are the same",
      "Neither is used in databases",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is the CAP theorem in distributed systems?",
    options: [
      "Consistency, Availability, Partition tolerance - pick two",
      "Create, Access, Process theorem",
      "A programming paradigm",
      "A sorting algorithm",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between horizontal and vertical scaling?",
    options: [
      "Horizontal adds more machines, vertical adds more power to existing machine",
      "Vertical adds more machines, horizontal adds more power",
      "Both are the same",
      "Neither is used in system design",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a pure function in functional programming?",
    options: [
      "Function with no side effects and same output for same input",
      "Function that only uses pure languages",
      "Function that is very clean",
      "Function with many parameters",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between microservices and monolithic architecture?",
    options: [
      "Microservices are small independent services, monolithic is single deployable unit",
      "Monolithic are small services, microservices is single unit",
      "Both are the same",
      "Neither is an architecture pattern",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is eventual consistency in distributed systems?",
    options: [
      "System will become consistent over time without immediate consistency",
      "System is always consistent",
      "System is never consistent",
      "A type of database",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between composition and aggregation in UML?",
    options: [
      "Composition is stronger ownership, aggregation is weaker",
      "Aggregation is stronger ownership, composition is weaker",
      "Both are the same",
      "Neither exists in UML",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a functor in functional programming?",
    options: [
      "Type that can be mapped over",
      "A function that creates functions",
      "A type of variable",
      "A loop structure",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is the difference between ACID and BASE properties?",
    options: [
      "ACID ensures consistency, BASE allows eventual consistency",
      "BASE ensures consistency, ACID allows eventual consistency",
      "Both are the same",
      "Neither is used in databases",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a continuation in programming?",
    options: [
      "Abstract representation of control state of a program",
      "A type of loop",
      "A variable that continues",
      "A function parameter",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between covariance and contravariance?",
    options: [
      "Covariance preserves ordering, contravariance reverses it",
      "Contravariance preserves ordering, covariance reverses it",
      "Both are the same",
      "Neither exists in type systems",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a zipper data structure?",
    options: [
      "Data structure for efficient navigation and modification",
      "A compression algorithm",
      "A type of array",
      "A sorting method",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is the difference between eager and lazy evaluation?",
    options: [
      "Eager evaluates immediately, lazy evaluates when needed",
      "Lazy evaluates immediately, eager evaluates when needed",
      "Both evaluate at the same time",
      "Neither is an evaluation strategy",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText: "What is a phantom type in type systems?",
    options: [
      "Type parameter that doesn't appear in the data constructor",
      "A type that doesn't exist",
      "A type that causes errors",
      "A type used for ghosts",
    ],
    correctOption: 0,
  },
  {
    competency: "Programming",
    level: "C2",
    questionText:
      "What is the difference between structural and nominal typing?",
    options: [
      "Structural compares structure, nominal compares names",
      "Nominal compares structure, structural compares names",
      "Both are the same",
      "Neither is a typing system",
    ],
    correctOption: 0,
  },
];

async function seedQuestions() {
  try {
    console.log("Starting to seed questions...");
    await prisma.question.deleteMany({});
    console.log("Existing questions cleared.");

    for (const question of sampleQuestions) {
      await prisma.question.create({
        data: question,
      });
    }

    console.log(`Successfully seeded ${sampleQuestions.length} questions`);

    // Log summary by level and competency
    const summary = sampleQuestions.reduce((acc, q) => {
      const key = `${q.competency} - ${q.level}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    console.log("\nQuestions by level and competency:");
    Object.entries(summary).forEach(([key, count]) => {
      console.log(`${key}: ${count} questions`);
    });
  } catch (error) {
    console.error("Error seeding questions:", error);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  seedQuestions();
}

module.exports = { seedQuestions };
