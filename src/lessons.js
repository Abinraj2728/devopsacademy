// Helper to quickly generate lessons for the sidebar
const createLesson = (id, title, category, language) => ({
  id, title, category, language,
  explanation: `This is the theoretical overview for ${title}. In a complete platform, this section would contain the detailed documentation and examples for this specific concept.`,
  starterCode: `# This is a theoretical lesson.\n# Click 'Run Code' to see a simulated output.\n`,
  expectedOutput: "Theoretical Lesson",
  hints: ["This is a concept lesson. Check the explanation panel."]
});

// Generates a whole category of lessons at once
const generateCategory = (baseId, categoryName, language, topics) => {
  return topics.reduce((acc, topic) => {
    // Format the title nicely (e.g., "if-else" -> "If Else")
    const title = `${language === 'html' || language === 'css' ? language.toUpperCase() : language === 'javascript' ? 'JS' : language === 'cpp' ? 'C++' : language === 'csharp' ? 'C#' : language.toUpperCase()} ${topic.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}`;
    acc[`${baseId}-${topic}`] = createLesson(`${baseId}-${topic}`, title, categoryName, language);
    return acc;
  }, {});
};

export const lessonsData = {
  // ==========================================
  // PYTHON (Full W3Schools Structure)
  // ==========================================
  "python-home": {
    id: "python-home", title: "Python HOME", category: "Python Tutorial", language: "python",
    explanation: "Python is a popular programming language. It is used for web development, software creation, and system scripting.",
    starterCode: "print('Hello, World!')\n", expectedOutput: "Hello, World!", hints: ["Use print()"]
  },
  ...generateCategory("python", "Python Tutorial", "python", [
    "intro", "get-started", "syntax", "output", "comments", "variables", "datatypes", "numbers", "casting", "strings", "booleans", "operators", "lists", "tuples", "sets", "dictionaries", "if-else", "match", "while-loops", "for-loops", "functions", "range", "arrays", "iterators", "modules", "dates", "math", "json", "regex", "pip", "try-except", "string-formatting", "none", "user-input", "virtualenv"
  ]),
  ...generateCategory("python", "Python Classes", "python", [
    "oop", "classes-objects", "init-method", "self-parameter", "class-properties", "class-methods", "magic-methods", "inheritance", "polymorphism", "encapsulation", "inner-classes"
  ]),
  ...generateCategory("python", "File Handling", "python", [
    "file-handling", "read-files", "write-create-files", "delete-files"
  ]),
  ...generateCategory("python", "Python Modules", "python", [
    "numpy", "pandas", "scipy", "django"
  ]),
  ...generateCategory("python", "Machine Learning", "python", [
    "getting-started", "mean-median-mode", "standard-deviation", "percentile", "data-distribution", "normal-data-distribution", "scatter-plot", "linear-regression", "polynomial-regression", "multiple-regression", "scale", "train-test", "decision-tree", "confusion-matrix", "hierarchical-clustering", "logistic-regression", "grid-search", "categorical-data", "k-means", "bootstrap-aggregation", "cross-validation", "auc-roc-curve", "k-nearest-neighbors"
  ]),

  // ==========================================
  // JAVASCRIPT (Full W3Schools Structure)
  // ==========================================
  "javascript-home": {
    id: "javascript-home", title: "JS HOME", category: "JS Tutorial", language: "javascript",
    explanation: "JavaScript is the programming language of the Web.",
    starterCode: "console.log('Hello, World!');\n", expectedOutput: "Hello, World!", hints: ["Use console.log()"]
  },
  ...generateCategory("javascript", "JS Tutorial", "javascript", [
    "intro", "where-to", "output", "syntax", "comments", "variables", "let", "const", "operators", "datatypes", "functions", "objects", "events", "strings", "string-methods", "numbers", "arrays", "array-methods", "dates", "math", "random", "booleans", "if-else", "switch", "loops", "breaks", "typeof", "type-conversion", "errors", "classes"
  ]),
  ...generateCategory("javascript", "JS Versions", "javascript", [
    "versions", "es5", "es6"
  ]),
  ...generateCategory("javascript", "JS Objects", "javascript", [
    "object-definition", "object-properties", "object-methods", "object-display", "object-accessors", "object-constructors", "object-prototypes"
  ]),

  // ==========================================
  // HTML (Full W3Schools Structure)
  // ==========================================
  "html-home": {
    id: "html-home", title: "HTML HOME", category: "HTML Tutorial", language: "html",
    explanation: "HTML is the standard markup language for creating Web pages.",
    starterCode: "<h1>Hello HTML</h1>\n", expectedOutput: "<h1>Hello HTML</h1>", hints: ["Use <h1>"]
  },
  ...generateCategory("html", "HTML Tutorial", "html", [
    "intro", "editors", "basic", "elements", "attributes", "headings", "paragraphs", "styles", "formatting", "quotations", "comments", "colors", "css", "links", "images", "favicon", "page-title", "tables", "lists", "block-inline", "div", "classes", "id", "iframes", "javascript", "file-paths", "head", "layout", "responsive", "computercode", "semantics", "style-guide", "entities", "symbols", "emojis", "charsets", "url-encode", "url-decode", "forms", "form-attributes", "form-elements", "input-types", "input-attributes", "input-form-attributes"
  ]),
  ...generateCategory("html", "HTML Graphics", "html", [
    "canvas", "svg"
  ]),

  // ==========================================
  // CSS (Full W3Schools Structure)
  // ==========================================
  "css-home": {
    id: "css-home", title: "CSS HOME", category: "CSS Tutorial", language: "css",
    explanation: "CSS is the language we use to style an HTML document.",
    starterCode: "<style>\n  body { background-color: lightblue; }\n</style>\n<h1>Hello CSS</h1>\n", expectedOutput: "Theoretical Lesson", hints: ["Use <style>"]
  },
  ...generateCategory("css", "CSS Tutorial", "css", [
    "intro", "syntax", "selectors", "how-to", "comments", "colors", "backgrounds", "borders", "margins", "padding", "height-width", "box-model", "outline", "text", "fonts", "icons", "links", "lists", "tables", "display", "max-width", "position", "z-index", "overflow", "float", "inline-block", "align", "combinators", "pseudo-class", "pseudo-element", "opacity", "navigation-bar", "dropdowns", "image-gallery", "image-sprites", "attr-selectors", "forms", "counters", "website-layout", "units", "specificity", "important"
  ]),

  // ==========================================
  // JAVA (Full W3Schools Structure)
  // ==========================================
  "java-home": {
    id: "java-home", title: "Java HOME", category: "Java Tutorial", language: "java",
    explanation: "Java is a popular programming language. It is used to develop mobile apps, web apps, desktop apps, games, and much more.",
    starterCode: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}",
    expectedOutput: "Hello Java", hints: ["Use System.out.println()"]
  },
  ...generateCategory("java", "Java Tutorial", "java", [
    "intro", "get-started", "syntax", "output", "comments", "variables", "datatypes", "type-casting", "operators", "strings", "math", "booleans", "if-else", "switch", "while-loop", "for-loop", "break-continue", "arrays", "methods", "method-parameters", "method-overloading", "scope", "recursion", "oop", "classes-objects", "attributes", "class-methods", "constructors", "modifiers", "encapsulation", "packages-api", "inheritance", "polymorphism", "inner-classes", "abstraction", "interfaces", "enums", "user-input", "date", "arraylist", "linkedlist", "hashmap", "hashset", "iterator", "wrapper-classes", "exceptions", "regex", "threads", "lambda", "files", "create-write-files", "read-files", "delete-files"
  ]),

  // ==========================================
  // C++ (Full W3Schools Structure)
  // ==========================================
  "cpp-home": {
    id: "cpp-home", title: "C++ HOME", category: "C++ Tutorial", language: "cpp",
    explanation: "C++ is a popular programming language. C++ is used to create computer programs, and is one of the most used languages in game development.",
    starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Hello C++\";\n  return 0;\n}",
    expectedOutput: "Hello C++", hints: ["Use cout"]
  },
  ...generateCategory("cpp", "C++ Tutorial", "cpp", [
    "intro", "get-started", "syntax", "output", "comments", "variables", "datatypes", "operators", "strings", "math", "booleans", "if-else", "switch", "while-loop", "for-loop", "break-continue", "arrays", "structures", "references", "pointers", "functions", "function-parameters", "function-overloading", "recursion", "classes-objects", "class-methods", "constructors", "access-specifiers", "encapsulation", "inheritance", "polymorphism", "files"
  ]),

  // ==========================================
  // C# (Full W3Schools Structure)
  // ==========================================
  "csharp-home": {
    id: "csharp-home", title: "C# HOME", category: "C# Tutorial", language: "csharp",
    explanation: "C# is a programming language developed by Microsoft that runs on the .NET Framework.",
    starterCode: "using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine(\"Hello C#\");\n  }\n}",
    expectedOutput: "Hello C#", hints: ["Use Console.WriteLine()"]
  },
  ...generateCategory("csharp", "C# Tutorial", "csharp", [
    "intro", "get-started", "syntax", "output", "comments", "variables", "datatypes", "type-casting", "user-input", "operators", "math", "strings", "booleans", "if-else", "switch", "while-loop", "for-loop", "break-continue", "arrays", "methods", "method-parameters", "method-overloading", "classes-objects", "class-members", "constructors", "access-modifiers", "properties", "inheritance", "polymorphism", "abstraction", "interfaces", "enums", "files", "exceptions"
  ]),

  // ==========================================
  // SQL (Full W3Schools Structure)
  // ==========================================
  "sql-home": {
    id: "sql-home", title: "SQL HOME", category: "SQL Tutorial", language: "sql",
    explanation: "SQL is a standard language for storing, manipulating and retrieving data in databases.",
    starterCode: "SELECT * FROM Customers;\n", expectedOutput: "Theoretical Lesson", hints: ["Use SELECT"]
  },
  ...generateCategory("sql", "SQL Tutorial", "sql", [
    "intro", "syntax", "select", "select-distinct", "where", "order-by", "and", "or", "not", "insert-into", "null-values", "update", "delete", "min-max", "count", "sum", "avg", "like", "wildcards", "in", "between", "aliases", "joins", "inner-join", "left-join", "right-join", "full-join", "self-join", "union", "group-by", "having", "exists", "any-all", "case", "comments"
  ]),

  // ==========================================
  // DEVOPS TOOLS
  // ==========================================
  "linux-basics": {
    id: "linux-basics", title: "Linux Navigation", category: "Linux Tutorial", language: "linux",
    explanation: "In DevOps, you will live in the terminal. The `pwd` command stands for 'Print Working Directory'.",
    starterCode: "# Type the command to see your current directory\n\n", expectedOutput: "Theoretical Lesson", hints: ["Type: pwd"]
  },
  "git-basics": {
    id: "git-basics", title: "Git Initialization", category: "Git Tutorial", language: "linux",
    explanation: "Git is the standard version control system. To start tracking a folder with Git, use `git init`.",
    starterCode: "# Type the command to initialize a new git repository\n\n", expectedOutput: "Theoretical Lesson", hints: ["Type: git init"]
  },

  // ==========================================
  // SMART CITY SERVICE PORTAL (JavaScript)
  // ==========================================
  "javascript-string-1-reverse": {
    id: "javascript-string-1-reverse", title: "JS String - Reverse Complaint", category: "Smart City Portal", language: "javascript",
    explanation: "1. Accept a citizen's complaint description and display it in reverse order.",
    starterCode: `// 1. Reverse a complaint description
const complaint = "Broken street light at Main Street";
const reversed = complaint.split('').reverse().join('');
console.log("Original:", complaint);
console.log("Reversed:", reversed);
`,
    expectedOutput: "Reversed: tligaS tnaM taht tfil trerts noorB",
    hints: ["Use split().reverse().join()"]
  },

  "javascript-string-2-chars": {
    id: "javascript-string-2-chars", title: "JS String - Extract Characters", category: "Smart City Portal", language: "javascript",
    explanation: "2. Extract the first, second, and last characters from a complaint reference.",
    starterCode: `// 2. Extract first, second, and last characters
const reference = "ABC123XYZ";
const first = reference[0];
const second = reference[1];
const last = reference[reference.length - 1];
console.log("First:", first);
console.log("Second:", second);
console.log("Last:", last);
`,
    expectedOutput: "First: A\nSecond: B\nLast: Z",
    hints: ["Use index access [0], [1], [length-1]"]
  },

  "javascript-string-3-longest-word": {
    id: "javascript-string-3-longest-word", title: "JS String - Longest Word", category: "Smart City Portal", language: "javascript",
    explanation: "3. Find the longest word in a citizen's complaint.",
    starterCode: `// 3. Find the longest word in a complaint
const complaint = "Water pipe is leaking near the park entrance";
const words = complaint.split(' ');
const longest = words.reduce((max, word) => word.length > max.length ? word : max, '');
console.log("Complaint:", complaint);
console.log("Longest word:", longest);
`,
    expectedOutput: "Longest word: entrance",
    hints: ["Split into words, use reduce to find max length"]
  },

  "javascript-string-4-uppercase": {
    id: "javascript-string-4-uppercase", title: "JS String - Uppercase Complaint", category: "Smart City Portal", language: "javascript",
    explanation: "4. Convert a complaint description into uppercase.",
    starterCode: `// 4. Convert complaint to uppercase
const complaint = "pothole on main road needs repair";
const upperCase = complaint.toUpperCase();
console.log("Original:", complaint);
console.log("Uppercase:", upperCase);
`,
    expectedOutput: "Uppercase: POTHOLE ON MAIN ROAD NEEDS REPAIR",
    hints: ["Use toUpperCase()"]
  },

  "javascript-string-5-replace": {
    id: "javascript-string-5-replace", title: "JS String - Replace Word", category: "Smart City Portal", language: "javascript",
    explanation: "5. Replace a selected word in a citizen's complaint with another word.",
    starterCode: `// 5. Replace a word in complaint
const complaint = "The road pothole is blocking the driveway";
const replaced = complaint.replace("pothole", "sinkhole");
console.log("Original:", complaint);
console.log("Replaced:", replaced);
`,
    expectedOutput: "Replaced: The road sinkhole is blocking the driveway",
    hints: ["Use replace() with old and new string"]
  },

  "javascript-string-6-count-chars": {
    id: "javascript-string-6-count-chars", title: "JS String - Count Words Spaces Chars", category: "Smart City Portal", language: "javascript",
    explanation: "6. Count the number of words, spaces, and special characters in a complaint.",
    starterCode: `// 6. Count words, spaces, and special characters
const complaint = "Broken @ window! Please fix soon.";
const words = complaint.trim().split(/\s+/).filter(w => w.length > 0);
const spaces = complaint.split(' ').length - 1;
const specialChars = complaint.replace(/[a-zA-Z0-9\s]/g, '').length;
console.log("Complaint:", complaint);
console.log("Words:", words.length);
console.log("Spaces:", spaces);
console.log("Special characters:", specialChars);
`,
    expectedOutput: "Words: 5\nSpaces: 4\nSpecial characters: 3",
    hints: ["Use regex to identify different character types"]
  },

  "javascript-arrays-7-categories": {
    id: "javascript-arrays-7-categories", title: "JS Arrays - Service Categories", category: "Smart City Portal", language: "javascript",
    explanation: "7. Create an array containing five city service categories and display them.",
    starterCode: `// 7. Service categories array
const categories = ["Water", "Electricity", "Road Maintenance", "Trash Collection", "Street Lighting"];
console.log("Service Categories:");
categories.forEach((cat, i) => console.log(\`\${i+1}. \${cat}\`));
`,
    expectedOutput: "1. Water\n2. Electricity\n3. Road Maintenance\n4. Trash Collection\n5. Street Lighting",
    hints: ["Use array literal with 5 items"]
  },

  "javascript-arrays-8-second-category": {
    id: "javascript-arrays-8-second-category", title: "JS Arrays - Second Category", category: "Smart City Portal", language: "javascript",
    explanation: "8. Display the second service category.",
    starterCode: `// 8. Display second service category
const categories = ["Water", "Electricity", "Road Maintenance", "Trash Collection", "Street Lighting"];
console.log("Second category:", categories[1]);
`,
    expectedOutput: "Second category: Electricity",
    hints: ["Arrays are 0-indexed, so second is index 1"]
  },

  "javascript-arrays-9-issues-array": {
    id: "javascript-arrays-9-issues-array", title: "JS Arrays - Issues Array Popup", category: "Smart City Portal", language: "javascript",
    explanation: "9. Use popup input to create an array of reported issues and display its final element.",
    starterCode: `// 9. Issues array with popup input (simulated)
let issues = [];
let more = true;
while (more) {
  const issue = prompt("Enter a reported issue (or press Cancel to stop):");
  if (issue) {
    issues.push(issue);
    more = confirm("Add another issue?");
  } else {
    more = false;
  }
}
console.log("Issues recorded:", issues);
console.log("Final issue:", issues[issues.length - 1]);
`,
    expectedOutput: "Final issue: [Last entered issue]",
    hints: ["Use prompt() for input, push() to add to array"]
  },

  "javascript-arrays-10-find-index": {
    id: "javascript-arrays-10-find-index", title: "JS Arrays - Find Index", category: "Smart City Portal", language: "javascript",
    explanation: "10. Find the index of a selected service category.",
    starterCode: `// 10. Find index of category
const categories = ["Water", "Electricity", "Road Maintenance", "Trash Collection", "Street Lighting"];
const searchCategory = "Road Maintenance";
const index = categories.indexOf(searchCategory);
console.log("Category:", searchCategory);
console.log("Index:", index);
`,
    expectedOutput: "Index: 2",
    hints: ["Use indexOf() method"]
  },

  "javascript-arrays-11-map-increase": {
    id: "javascript-arrays-11-map-increase", title: "JS Arrays - Map Increase 10%", category: "Smart City Portal", language: "javascript",
    explanation: "11. Use map() to increase every service charge by 10%.",
    starterCode: `// 11. Increase service charges by 10%
const charges = [150, 200, 75, 300, 125];
const increasedCharges = charges.map(charge => charge * 1.10);
console.log("Original charges:", charges);
console.log("Increased charges:", increasedCharges);
`,
    expectedOutput: "Increased charges: [165, 220, 82.5, 330, 137.5]",
    hints: ["map() returns new array with transformed values"]
  },

  "javascript-arrays-12-sort-charges": {
    id: "javascript-arrays-12-sort-charges", title: "JS Arrays - Sort Charges Ascending", category: "Smart City Portal", language: "javascript",
    explanation: "12. Sort a list of service charges in ascending order.",
    starterCode: `// 12. Sort charges ascending
const charges = [150, 200, 75, 300, 125];
const sorted = [...charges].sort((a, b) => a - b);
console.log("Original:", charges);
console.log("Sorted:", sorted);
`,
    expectedOutput: "Sorted: [75, 125, 150, 200, 300]",
    hints: ["Use sort() with comparison function a-b"]
  },

  "javascript-arrays-13-splice-remove": {
    id: "javascript-arrays-13-splice-remove", title: "JS Arrays - Splice Remove Service", category: "Smart City Portal", language: "javascript",
    explanation: "13. Use splice() to remove a discontinued city service.",
    starterCode: `// 13. Remove discontinued service using splice
const services = ["Water Connection", "Electricity Bill", "Gas Service", "Internet", "Cable TV"];
console.log("Before:", services);
services.splice(3, 1); // Remove index 3 (Internet)
console.log("After:", services);
`,
    expectedOutput: "After: ['Water Connection', 'Electricity Bill', 'Gas Service', 'Cable TV']",
    hints: ["splice(index, count) removes count items starting at index"]
  },

  "javascript-arrays-14-splice-replace": {
    id: "javascript-arrays-14-splice-replace", title: "JS Arrays - Splice Replace Category", category: "Smart City Portal", language: "javascript",
    explanation: "14. Use splice() to replace a service category with a new one.",
    starterCode: `// 14. Replace category using splice
const categories = ["Water", "Electricity", "Gas", "Internet", "Cable"];
console.log("Before:", categories);
categories.splice(2, 1, "Solar Energy"); // Replace index 2 with "Solar Energy"
console.log("After:", categories);
`,
    expectedOutput: "After: ['Water', 'Electricity', 'Solar Energy', 'Internet', 'Cable']",
    hints: ["splice(index, 1, newItem) replaces one item"]
  },

  "javascript-functions-15-calculator": {
    id: "javascript-functions-15-calculator", title: "JS Functions - Service Calculator", category: "Smart City Portal", language: "javascript",
    explanation: "15. Create a service charge calculator supporting addition, subtraction, multiplication, and division.",
    starterCode: `// 15. Service charge calculator
function calculate(a, b, operation) {
  switch(operation) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : "Cannot divide by zero";
    default: return "Invalid operation";
  }
}

console.log("100 + 50 =", calculate(100, 50, '+'));
console.log("100 - 50 =", calculate(100, 50, '-'));
console.log("100 * 50 =", calculate(100, 50, '*'));
console.log("100 / 50 =", calculate(100, 50, '/'));
`,
    expectedOutput: "100 + 50 = 150\n100 - 50 = 50\n100 * 50 = 5000\n100 / 50 = 2",
    hints: ["Use switch statement for operation selection"]
  },

  "javascript-functions-16-total-services": {
    id: "javascript-functions-16-total-services", title: "JS Functions - Total Cost Three Services", category: "Smart City Portal", language: "javascript",
    explanation: "16. Create a function to calculate the total cost of three selected city services.",
    starterCode: `// 16. Calculate total cost of three services
function calculateTotal(service1, service2, service3) {
  return service1 + service2 + service3;
}

const total = calculateTotal(150, 75, 200);
console.log("Service 1: $150");
console.log("Service 2: $75");
console.log("Service 3: $200");
console.log("Total cost:", total);
`,
    expectedOutput: "Total cost: 425",
    hints: ["Function takes 3 parameters and returns their sum"]
  },

  "javascript-functions-17-tax-calculator": {
    id: "javascript-functions-17-tax-calculator", title: "JS Functions - Tax Calculator", category: "Smart City Portal", language: "javascript",
    explanation: "17. Create a function to calculate the tax amount on a service charge using a user-provided percentage.",
    starterCode: `// 17. Tax calculator function
function calculateTax(amount, taxPercent) {
  return amount * (taxPercent / 100);
}

const serviceCharge = 200;
const taxPercent = 8.5;
const taxAmount = calculateTax(serviceCharge, taxPercent);
console.log("Service Charge: $${serviceCharge}");
console.log("Tax Rate:", taxPercent + "%");
console.log("Tax Amount: $${taxAmount}");
`,
    expectedOutput: "Tax Amount: $17",
    hints: ["Tax = amount * (percent/100)"]
  },

  "javascript-functions-18-palindrome": {
    id: "javascript-functions-18-palindrome", title: "JS Functions - Palindrome Check", category: "Smart City Portal", language: "javascript",
    explanation: "18. Create a function to check whether a complaint reference number is a palindrome.",
    starterCode: `// 18. Check if reference is palindrome
function isPalindrome(str) {
  const cleaned = str.toLowerCase();
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

console.log("12321 is palindrome:", isPalindrome("12321"));
console.log("12345 is palindrome:", isPalindrome("12345"));
console.log("RACECAR is palindrome:", isPalindrome("RACECAR"));
`,
    expectedOutput: "12321 is palindrome: true\n12345 is palindrome: false\nRACECAR is palindrome: true",
    hints: ["Compare string to its reverse"]
  },

  "javascript-functions-19-count-requests": {
    id: "javascript-functions-19-count-requests", title: "JS Functions - Count Requests", category: "Smart City Portal", language: "javascript",
    explanation: "19. Create a function to calculate the total number of service requests from multiple categories.",
    starterCode: `// 19. Count total service requests
function countTotalRequests(categories) {
  return Object.values(categories).reduce((total, count) => total + count, 0);
}

const requests = {
  "Water": 45,
  "Electricity": 32,
  "Road Maintenance": 28,
  "Trash Collection": 51,
  "Street Lighting": 19
};

console.log("Requests by category:", requests);
console.log("Total requests:", countTotalRequests(requests));
`,
    expectedOutput: "Total requests: 175",
    hints: ["Use reduce to sum array of values"]
  },

  "javascript-validation-20-reference-number": {
    id: "javascript-validation-20-reference-number", title: "JS Validation - 10 Digit Reference", category: "Smart City Portal", language: "javascript",
    explanation: "20. Create a popup that accepts a citizen reference number containing exactly 10 numeric digits.",
    starterCode: `// 20. Validate 10-digit reference number (simulated with prompt)
function validateReferenceNumber() {
  const input = prompt("Enter a 10-digit reference number:");
  const isValid = /^\d{10}$/.test(input);
  if (isValid) {
    console.log("Valid reference number:", input);
    return input;
  } else {
    console.log("Invalid! Must be exactly 10 digits.");
    return null;
  }
}

validateReferenceNumber();
`,
    expectedOutput: "Valid reference number: [10 digit number]",
    hints: ["Use regex /^\d{10}$/ for validation"]
  },

  "javascript-validation-21-popup-operations": {
    id: "javascript-validation-21-popup-operations", title: "JS Validation - Popup Operations", category: "Smart City Portal", language: "javascript",
    explanation: "21. Accept two values through popup inputs. Apply arithmetic operations to numeric inputs and concatenation to string inputs.",
    starterCode: `// 21. Popup operations with type detection
function processInputs() {
  const val1 = prompt("Enter first value:");
  const val2 = prompt("Enter second value:");

  const isNum1 = !isNaN(val1) && !isNaN(parseFloat(val1));
  const isNum2 = !isNaN(val2) && !isNaN(parseFloat(val2));

  console.log("Input 1:", val1, "- Numeric:", isNum1);
  console.log("Input 2:", val2, "- Numeric:", isNum2);

  if (isNum1 && isNum2) {
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);
    console.log("Addition:", n1 + n2);
    console.log("Multiplication:", n1 * n2);
  } else {
    console.log("Concatenation:", val1 + val2);
  }
}

processInputs();
`,
    expectedOutput: "Addition: [sum]\nMultiplication: [product]",
    hints: ["Use isNaN() to check if values are numeric"]
  },

  "javascript-validation-22-validate-numbers": {
    id: "javascript-validation-22-validate-numbers", title: "JS Validation - Reference Only Numbers", category: "Smart City Portal", language: "javascript",
    explanation: "22. Validate that a service request reference contains only numbers.",
    starterCode: `// 22. Validate reference contains only numbers
function validateReference(ref) {
  return /^\d+$/.test(ref);
}

const references = ["ABC123", "12345", "REF-2026", "9876543210"];
references.forEach(ref => {
  console.log(\`\${ref}: \${validateReference(ref) ? 'Valid' : 'Invalid'}\`);
});
`,
    expectedOutput: "ABC123: Invalid\n12345: Valid\nREF-2026: Invalid\n9876543210: Valid",
    hints: ["Use regex /^\\d+$/ for numeric-only validation"]
  },

  "javascript-validation-23-validate-age": {
    id: "javascript-validation-23-validate-age", title: "JS Validation - Age 18+", category: "Smart City Portal", language: "javascript",
    explanation: "23. Validate that a citizen's age is at least 18 before allowing registration.",
    starterCode: `// 23. Validate age for registration
function validateAge(age) {
  if (age >= 18) {
    console.log("Registration allowed. Age:", age);
    return true;
  } else {
    console.log("Registration denied. Must be 18 or older.");
    return false;
  }
}

validateAge(25);
validateAge(16);
`,
    expectedOutput: "Registration allowed. Age: 25\nRegistration denied. Must be 18 or older.",
    hints: ["Simple comparison: age >= 18"]
  },

  "javascript-forms-24-service-form": {
    id: "javascript-forms-24-service-form", title: "JS Forms - Service Request Form", category: "Smart City Portal", language: "javascript",
    explanation: "24. Create a citizen service request form containing name, email, mobile number, service category, complaint description, and submission date.",
    starterCode: `// 24. Service request form structure
const serviceForm = {
  name: "",
  email: "",
  mobile: "",
  serviceCategory: "",
  complaint: "",
  submissionDate: new Date().toISOString().split('T')[0]
};

console.log("Form fields:", Object.keys(serviceForm));
console.log("Form object:", serviceForm);
`,
    expectedOutput: "Form fields: name,email,mobile,serviceCategory,complaint,submissionDate",
    hints: ["Store form fields in an object with initial values"]
  },

  "javascript-forms-25-complaints-table": {
    id: "javascript-forms-25-complaints-table", title: "JS Forms - Complaints Table", category: "Smart City Portal", language: "javascript",
    explanation: "25. Display submitted complaints in a table with their category and submission date.",
    starterCode: `// 25. Display complaints in table format
const complaints = [
  { name: "John Smith", category: "Water", date: "2026-12-01", complaint: "Leaky faucet" },
  { name: "Jane Doe", category: "Electricity", date: "2026-12-02", complaint: "Power outage" },
  { name: "Bob Wilson", category: "Road Maintenance", date: "2026-12-03", complaint: "Pothole report" }
];

console.log("Complaints Table:");
console.log("Name | Category | Date | Complaint");
console.log("-----|----------|------|----------");
complaints.forEach(c => console.log(\`\${c.name} | \${c.category} | \${c.date} | \${c.complaint}\`));
`,
    expectedOutput: "Complaints Table:\nJohn Smith | Water | 2026-12-01 | Leaky faucet",
    hints: ["Store complaints as array of objects, display with forEach"]
  },

  "javascript-forms-26-submit-reset": {
    id: "javascript-forms-26-submit-reset", title: "JS Forms - Submit And Reset", category: "Smart City Portal", language: "javascript",
    explanation: "26. Display a success message after valid submission and clear the displayed results when the Reset button is clicked.",
    starterCode: `// 26. Submit and Reset functionality
let complaints = [];

function submitComplaint(complaint) {
  if (complaint.name && complaint.email && complaint.complaint) {
    complaints.push(complaint);
    console.log("✅ Success! Complaint submitted.");
    console.log("Total complaints:", complaints.length);
  } else {
    console.log("❌ Please fill all required fields.");
  }
}

function resetForm() {
  complaints = [];
  console.log("🔄 Form reset. All complaints cleared.");
}

// Simulate submission
submitComplaint({name: "Alice", email: "alice@test.com", complaint: "Broken window"});
console.log("Complaints count:", complaints.length);
resetForm();
`,
    expectedOutput: "✅ Success! Complaint submitted.\nTotal complaints: 1\nComplaints count: 1\n🔄 Form reset. All complaints cleared.",
    hints: ["Keep array for storage, clear with = [] for reset"]
  },

  "javascript-objects-27-citizen-object": {
    id: "javascript-objects-27-citizen-object", title: "JS Objects - Citizen Object", category: "Smart City Portal", language: "javascript",
    explanation: "27. Create a citizen object containing name, age, city, and contact number.",
    starterCode: `// 27. Create a citizen object
const citizen = {
  name: "Maria Rodriguez",
  age: 34,
  city: "New York",
  contactNumber: "555-123-4567"
};

console.log("Citizen Object:");
console.log("Name:", citizen.name);
console.log("Age:", citizen.age);
console.log("City:", citizen.city);
console.log("Contact:", citizen.contactNumber);
`,
    expectedOutput: "Name: Maria Rodriguez\nAge: 34\nCity: New York\nContact: 555-123-4567",
    hints: ["Object with name, age, city, contactNumber properties"]
  },

  "javascript-objects-28-citizen-cards": {
    id: "javascript-objects-28-citizen-cards", title: "JS Objects - Citizen Cards Array", category: "Smart City Portal", language: "javascript",
    explanation: "28. Store three citizen service requests as objects in an array and display their properties in separate cards.",
    starterCode: `// 28. Store citizens in array and display as cards
const citizens = [
  { id: 1, name: "John Smith", age: 42, request: "Water leak fix", status: "Pending" },
  { id: 2, name: "Jane Doe", age: 28, request: "Broken light", status: "In Progress" },
  { id: 3, name: "Bob Wilson", age: 35, request: "Pothole report", status: "Completed" }
];

console.log("Service Request Cards:");
citizens.forEach(citizen => {
  console.log(\`--- Card #\${citizen.id} ---\`);
  console.log(\`Name: \${citizen.name}\`);
  console.log(\`Age: \${citizen.age}\`);
  console.log(\`Request: \${citizen.request}\`);
  console.log(\`Status: \${citizen.status}\`);
  console.log("");
});
`,
    expectedOutput: "Card #1: Name: John Smith\nAge: 42\nRequest: Water leak fix",
    hints: ["Array of objects, forEach for display"]
  },

  "javascript-objects-29-timer": {
    id: "javascript-objects-29-timer", title: "JS Objects - Service Timer", category: "Smart City Portal", language: "javascript",
    explanation: "29. Create a service request processing timer with Start, Pause, and Reset controls.",
    starterCode: `// 29. Service request processing timer
const timer = {
  time: 0,
  interval: null,

  start() {
    if (!this.interval) {
      this.interval = setInterval(() => {
        this.time++;
        console.log("Processing time:", this.time + "s");
      }, 1000);
    }
  },

  pause() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
      console.log("Timer paused at", this.time + "s");
    }
  },

  reset() {
    clearInterval(this.interval);
    this.interval = null;
    this.time = 0;
    console.log("Timer reset to 0s");
  }
};

// Simulate timer controls
console.log("Press Start, Pause, or Reset");
timer.start();
setTimeout(() => timer.pause(), 3500);
setTimeout(() => timer.start(), 4000);
setTimeout(() => timer.reset(), 8000);
`,
    expectedOutput: "Processing time: 1s\nProcessing time: 2s\nProcessing time: 3s\nTimer paused at 3s\nProcessing time: 4s\nProcessing time: 5s\nTimer reset to 0s",
    hints: ["Use setInterval for timer, clearInterval to pause"]
  },

  "javascript-objects-30-double-click": {
    id: "javascript-objects-30-double-click", title: "JS Objects - Double Click Event", category: "Smart City Portal", language: "javascript",
    explanation: "30. Implement a double-click event on a service request card that clears its displayed result area.",
    starterCode: `// 30. Double-click event handler (simulated for Node.js)
const card = {
  id: 1,
  name: "Service Request #1",
  result: "Processing completed in 45 seconds"
};

function handleDoubleClick(cardElement) {
  cardElement.result = "";
  console.log("Card #\${cardElement.id} doubled-click cleared result area");
}

// Simulate initial state
console.log("Card before double-click:");
console.log(\`ID: \${card.id}, Result: "\${card.result}"\`);

// Simulate double-click
handleDoubleClick(card);
console.log("Card after double-click:");
console.log(\`ID: \${card.id}, Result: "\${card.result}"\`);
`,
    expectedOutput: "Card before double-click: ID: 1, Result: \"Processing completed in 45 seconds\"\nCard after double-click: ID: 1, Result: \"\"",
    hints: ["Event handler clears result property on double-click"]
  }
};