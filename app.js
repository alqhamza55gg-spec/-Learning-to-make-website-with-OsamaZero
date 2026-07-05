/* =========================================================
   OsamaZero — Learning Platform
   Static HTML/CSS/JS app using localStorage for persistence.
   ========================================================= */

// ---------- Curated Elzero Web School course catalog ----------
const CATALOG = [
  {
    "id": "before-programming",
    "title": "Before Programming",
    "badge": "Foundations",
    "status": "In Progress",
    "desc": "Everything you should understand before writing your first line of code.",
    "lessons": [
      "Intro And Information About The List",
      "What Is Programming And Programming Language",
      "Text Editors vs IDE",
      "Hosting And Servers",
      "Hardest Programming Language",
      "Good PC Configuration To Learn Programming",
      "Packages, Libraries And Include",
      "Programming Is Not Just A Code",
      "What Is Variables ?",
      "What Is Function"
    ]
  },
  {
    "id": "bootstrap-designs",
    "title": "Bootstrap Designs",
    "badge": "Practice",
    "status": "Always Open",
    "desc": "Full designs built with Bootstrap from scratch.",
    "lessons": [
      [
        "Bootstrap 5 Design 01 – Bondi",
        "Always Open"
      ]
    ]
  },
  {
    "id": "cplusplus",
    "title": "C++",
    "badge": "Language",
    "status": "In Progress",
    "desc": "Learn programming fundamentals through the C++ language.",
    "lessons": [
      "Important Introduction About The Course",
      "Why C++",
      "Install Editor, Compiler And Debugger",
      "Install Visual Studio And Answer Questions",
      "How The C++ Works",
      "Preprocessing, Compiling And Linking",
      "C++ Language Syntax",
      "Comments",
      "Variables Basic Knowledge",
      "Variables Naming Rules And Best Practices",
      "Variables Advanced Knowledge",
      "Variables Scope",
      "Variables – Constant Variable",
      "Calculate Your Age Application",
      "Escape Sequences Characters",
      "Data Types – What Is Data ?",
      "Data Types, Sizes And Memory",
      "Data Types – Integer",
      "Data Types – Float And Double",
      "Data Types – Char And ASCII Value",
      "Data Types – Bool And Void",
      "Data Types – Modifiers And Type Aliases",
      "Data Types – Type Conversion",
      "Operators – Arithmetic Operators",
      "Operators – Assignment Operators",
      "Operators – Increment & Decrement Operators",
      "Operators – Comparison Operators",
      "Operators – Logical Operators",
      "Operators – Precedence",
      "Control Flow – If Condition Introduction",
      "Control Flow – If, Else If, Else",
      "Control Flow – Nested If Conditions",
      "Control Flow – Ternary Conditional Operator",
      "Control Flow – Nested Ternary Operator",
      "Condition Trainings – Create Four Applications",
      "Control Flow – Switch, Case",
      "Switch Training – Create Three Application",
      "Array – What Is Array",
      "Array – Access Elements & Memory Location",
      "Array – Add And Update Elements",
      "Array – Two Dimensional Array",
      "Array – Class Array",
      "Array – Methods Discussions",
      "Array Trainings – Guess The Number Game",
      "String – What Is A String",
      "String – Concatenation",
      "Loop With For",
      "Loop With For – Advanced Syntax",
      "Loop With For – Advanced Trainings",
      "Loop With For – Nested Loop",
      "Loop With While",
      "Loop With Do While",
      "Loop – Break, Continue",
      "Loop Training Create Three Apps",
      "Function Introduction",
      "Function With Parameters",
      "Function With Parameters Training",
      "Function Parameter Default Value",
      "Function – Passing Array As Parameter",
      "Function – Return Statement",
      "Function – Forward Declaration",
      "Built-In Functions – Math Functions",
      "Built-In Functions Training – Create 2 Applications",
      "Built-In Functions Training – Create 3 Applications",
      "Function Overloading",
      "Function Recursion",
      "Vector – What Is Vector",
      "Vector – Versus Array",
      "Vector – Access, Add, Update And Delete Elements",
      "Vector – Functions",
      "Vector – Iterator And Why To Use",
      "Vector – Traversing With Iterator",
      "Vector – Loop With Iterator And Ranged Loop",
      "Vector – Use Iterator To Count, Sort And Reverse",
      "Pointers – What Are Pointers",
      "Pointer – Pointing To Array",
      "Pointers – Void Pointer And Wild Pointer And Null",
      "Pointers – Arithmetic And Array"
    ]
  },
  {
    "id": "css-course",
    "title": "CSS",
    "badge": "Frontend",
    "status": "Completed",
    "desc": "Master CSS — selectors, box model, layout, and responsive design.",
    "lessons": [
      "Introduction And What I Need To Learn ?",
      "Your First Project And Syntax",
      "Elements Styling",
      "Name Conventions And Rules",
      "Background – Color, Image, Repeat",
      "Background – Attachment, Position, Size",
      "Padding",
      "Margin",
      "Border",
      "Outline",
      "Display – Block, Inline-Block, Inline",
      "Element Visibility And Use Case",
      "Grouping Multiple Selectors",
      "Nesting",
      "Dimensions – Width And Height",
      "Overflow – Overflow-X And Overflow-Y",
      "Text – Color And Shadow",
      "Text – Alignment",
      "Text – Decoration And Transform",
      "Text – Spacing",
      "Text – Overflow And Use Cases",
      "Inheritance",
      "Typography – Font Family",
      "Typography – Font Size And CSS Units",
      "Typography – Font Style And Variant And Weight",
      "Mouse Cursor",
      "Float And Clear",
      "Mastering The CSS Calculation",
      "Opacity",
      "Position",
      "Z-Index",
      "List Styling",
      "Table Styling",
      "Pseudo Classes",
      "Pseudo Elements – First Letter, First Line, Selection",
      "Pseudo Elements – Before, After, Content",
      "Pseudo Elements – Content And Training’s",
      "Vendors Prefixes",
      "Border Radius",
      "Box Shadows And Examples",
      "The Box Model And Box Sizing",
      "Transition",
      "!Important Declaration And Use Cases",
      "The Margin Collapse",
      "CSS Variables And Training’s",
      "Flex Box – Parent – Direction, Wrap, Flow",
      "Flex Box – Parent – Justify Content",
      "Flex Box – Parent – Align Items",
      "Flex Box – Parent – Align Content",
      "Flex Box – Child – Grow, Shrink, Order",
      "Flex Box – Child – Flex Basis, Flex Shorthand",
      "Flex Box – Child – Align Self And Task",
      "Flex Box – Finish The Flex Froggy Game",
      "Filters",
      "Gradients",
      "Pointer Event and Caret Color",
      "Grid – Parent – Template Columns",
      "Grid – Parent – Template Rows And Gap",
      "Grid – Parent – Justify And Align Content",
      "Grid – Parent – Complete Layout With Template Areas",
      "Grid – Child – Grid Column And Row",
      "Grid – Child – Grid Area And Trainings",
      "Grid – Min, Max And Autofill",
      "Finish The Grid Garden Game",
      "2D Transform – Scale",
      "2D Transform – Rotate",
      "2D Transform – Translate",
      "2D Transform – Skew",
      "2D Transform – Matrix",
      "Transform – Origin",
      "3D Transform – Rotate",
      "3D Transform – Translate, Perspective, Perspective Origin",
      "3D Transform – Backface Visibility And Flip Product",
      "Animation – KeyFrames, Name, Duration",
      "Animation – Iteration Count, Timing Function, Spinner Loading",
      "Animation – Direction, Fill Mode, Play State, Delay",
      "Up And Down Loading Animation Training",
      "Selectors Reference Part 1",
      "Selectors Reference Part 2",
      "Selectors Reference Part 3",
      "Selectors Reference Part 4",
      "Selectors Reference Part 5",
      "Media Queries And Responsive Design – Intro",
      "Media Queries And Responsive Design – Standards",
      "Media Queries And Responsive Design – Practice",
      "Create Your Framework",
      "CSS Global Values",
      "The End And How To Master HTML And CSS"
    ]
  },
  {
    "id": "css-features",
    "title": "CSS Useful Features",
    "badge": "CSS",
    "status": "Always Open",
    "desc": "Modern, less-known but powerful CSS features and pseudo-classes.",
    "lessons": [
      "CSS Nesting Module",
      "CSS – Border-Block",
      "CSS – Where Pseudo Class",
      "CSS – Balanced Text With Text Wrap",
      "CSS – Has() Pseudo Class",
      "CSS – Nth-Child Of",
      "CSS – Is Pseudo Class",
      "CSS Decorating Text Line, Style And Color",
      "CSS currentColor Keyword",
      "CSS :Empty Pseudo Class",
      "CSS Select All Text With User Select",
      "CSS Outline Offset And Challenge",
      "CSS Scroll Padding And Margin",
      "CSS Marker Pseudo Element"
    ]
  },
  {
    "id": "ecmascript6",
    "title": "ECMAScript 6",
    "badge": "JavaScript",
    "status": "Completed",
    "desc": "Everything new in ES6+ — let/const, arrow functions, destructuring, and more.",
    "lessons": [
      "Introduction and What’s ES6 ?",
      "New Way To Create Variable – Let",
      "New Way To Create Variable – Const",
      "Arrow Function – Syntax And Examples",
      "Arrow Function – And This Value",
      "Template Literals",
      "Spread Operator",
      "Default Parameters",
      "Rest Parameter",
      "New Strings Methods – startsWith, endsWith",
      "New Strings Methods – includes, repeat",
      "Destructuring Object Part 1",
      "Destructuring Object Part 2",
      "Destructuring Array Part 1",
      "Destructuring Array Part 2",
      "Destructuring Array Swap Variables",
      "Destructuring Mixed Content",
      "Destructuring Function Parameters",
      "Enhanced Object Literals",
      "Set vs Array",
      "Set Methods",
      "Map vs Object",
      "Map Methods",
      "Symbol Part 1",
      "Symbol Part 2",
      "forEach and Discussions",
      "forEach With Set And Map",
      "Set vs WeakSet And Garbage Collection",
      "Map vs WeakMap",
      "Symbol Iterator And For Of Loop",
      "Custom Iterable Object",
      "Generators Part 1 Intro And What’s Generators",
      "Generators Part 2 Functionality And Return",
      "Generators Part 3 Create Infinite Numbers",
      "Generators Part 4 Delegating Generators",
      "New Array Methods Part 1",
      "New Array Methods Part 2",
      "Modules Part 1 Export & Import",
      "Modules Part 2 Import All And Aliases",
      "Modules Part 3 Named Export vs Default Export",
      "Classes Part 1 – Old And New Syntax",
      "Classes Part 2 – Extend Class From Another Module",
      "Call Stack, Web API, Event Loop, Callback Queue",
      "Asynchronous vs Synchronous Programming",
      "Promise – Intro And Discussions",
      "Promise – Create Your First Promise",
      "Promise – Then And Catch Training’s",
      "Promise – And XMLHTTPRequest",
      "Promise – Ignoring The Pyramid Of Doom",
      "Promise – Fetch And Training’s",
      "Promise – All And Race",
      "The End And References"
    ]
  },
  {
    "id": "front-end-tutorials",
    "title": "Front-End Tutorials",
    "badge": "Practice",
    "status": "Always Open",
    "desc": "Real front-end mini-projects using HTML, CSS, and JavaScript.",
    "lessons": [
      "Guess The Word Game",
      "Create Page Scroll Progress",
      "Hangman Game",
      "How To Use Currency API",
      "Create Quiz Application",
      "Fetch Github Repositories",
      "Create Slider",
      "Memory Blocks Game",
      "Multiple Dotted Loader",
      "Mix Blend Loading",
      "Animated Wavy Background",
      "Burger Icon Transform Effects",
      "Typing Speed Test Game",
      "Increase Numbers On Scrolling",
      "Animate Width On Scrolling",
      "Create Countdown Timer",
      "Create Triangle With Clip-Path",
      "Count Input Characters And Fill Borders",
      "Customize Scrollbar With CSS",
      "Fullscreen Navigation",
      "Typewriter Effects With Pure CSS",
      "To Do Application With Local Storage",
      "Random Background Color",
      "Create Our Work Filter",
      "Generate Random Serial Number",
      "Random Element From Sequence",
      "Create Tabs",
      "Scroll To Top Button",
      "Customize Radio Input",
      "Fill Element Background From Other Element",
      "Create Ribbons Without Images",
      "Tooltip In All Directions",
      "Text Fill Effect On Hover",
      "Moving To Right Text Effect",
      "Centering Elements Horizontally And Vertically"
    ]
  },
  {
    "id": "functions-implement",
    "title": "Functions Implement",
    "badge": "Practice",
    "status": "Always Open",
    "desc": "Rebuild popular language functions from scratch across JS, PHP, and Python.",
    "lessons": [
      "Python String Is Lower",
      "PHP String Left Trim Function",
      "Python String Fill Function",
      "PHP String To Array Function",
      "PHP Implement String Length Function",
      "JavaScript String Reverse Function",
      "JavaScript String Length Function",
      "PHP Implement String Repeat Function",
      "Python Improve Your Programming Skills"
    ]
  },
  {
    "id": "git-and-github",
    "title": "Git & GitHub",
    "badge": "Tooling",
    "status": "Completed",
    "desc": "Version control for humans — commits, branches, and collaboration on GitHub.",
    "lessons": [
      "What Is Git And GitHub ? Part 1",
      "What Is Git And GitHub ? Part 2",
      "Create GitHub Repository And Clone It",
      "Add, Reset, Commit And Progress",
      "Push Local Changes To Remote Repository",
      "Pull Changes From Remote Repository",
      "Everything About Git Configurations",
      "Generate And Test Github Public Key",
      "Create Repository From Existing Project",
      "Pull Requests With Real Examples",
      "Everything About Aliases",
      "Branching And Merging",
      "Mastering Stash Part 1",
      "Mastering Stash Part 2",
      "Restore And Clean",
      "Resetting The Head",
      "Ignoring Files And Directories",
      "Tagging And Releasing Part 1",
      "Tagging And Releasing Part 2",
      "The End And Advices"
    ]
  },
  {
    "id": "html-course",
    "title": "HTML",
    "badge": "Frontend",
    "status": "Completed",
    "desc": "The building blocks of the web — tags, structure, forms, and semantic HTML.",
    "lessons": [
      "Introduction And What You Need To Learn ?",
      "Elements And Browser",
      "First Project And First Page",
      "Head And Nested Elements",
      "Comments And Use Cases",
      "Doctype And Standard And Quirks Mode",
      "Headings And Use Cases",
      "Syntax And Tests",
      "Paragraph Element",
      "Elements Attributes",
      "Formatting Elements",
      "Links – Anchor Tag",
      "Image And Deal With Paths",
      "Lists – Ul, Ol, DL",
      "Table",
      "Span And Break And Horizontal Rule",
      "Div And How To Use",
      "HTML Entities",
      "Semantic Elements",
      "Layout With Div And Classes",
      "Layout With Semantic Elements",
      "Audio",
      "Video",
      "Form Part 1 – Input Types And Label",
      "Form Part 2 – Required, Placeholder, Value",
      "Form Part 3 – Action, Name, Method",
      "Form Part 4 – Hidden, Reset, Color, Range, Number",
      "Form Part 5 – Read Only, Disabled, Auto Focus",
      "Form Part 6 – Radio And Checkbox",
      "Form Part 7 – Select And Textarea",
      "Form Part 8 – File, Search, URL, Time",
      "Form Part 9 – Data List, NoValidate, Target",
      "Q, BlockQuote, Wbr, Bdi, Button",
      "iFrame, Pre, Code",
      "Accessibility Intro",
      "ARIA And Screen Readers",
      "The End And What To Do"
    ]
  },
  {
    "id": "html-and-css-practice",
    "title": "HTML & CSS Practice",
    "badge": "Practice",
    "status": "Completed",
    "desc": "Full page templates built entirely with HTML and CSS.",
    "lessons": [
      "HTML And CSS Practice On Template One",
      "HTML And CSS Practice On Template Two",
      "HTML And CSS Practice On Template Three",
      "HTML And CSS Practice On Template Four"
    ]
  },
  {
    "id": "implement-functions-with-cpp",
    "title": "Implement Functions With C++",
    "badge": "C++",
    "status": "In Progress",
    "desc": "Implement ready-made language functions using C++.",
    "lessons": [
      "Introduction",
      "String Repeat",
      "zFill",
      "String Reverse",
      "Generate Range Of Letters",
      "Get Minimum And Maximum Number",
      "Get Sum Of Numbers",
      "UpperCase, LowerCase, SwapCase",
      "Parse Integer",
      "IsNaN",
      "Trim String",
      "Get Sub String",
      "Clean String",
      "Parse String",
      "Words Count",
      "Check If First Letter Is Capital",
      "If In Array",
      "Round, Floor, Ceil",
      "Join Elements",
      "Fill Container",
      "Create Range",
      "String Slice",
      "Chr, Ord",
      "String Starts With",
      "Push Items To Vector",
      "Money Format",
      "Replace String In Vector",
      "Generate Characters"
    ]
  },
  {
    "id": "javascript",
    "title": "Javascript",
    "badge": "JavaScript",
    "status": "Completed",
    "desc": "The classic JavaScript course covering the full language.",
    "lessons": [
      "Introduction And What Is JavaScript ?",
      "What You Need To Learn Javascript ?",
      "How To Work With Chrome Console",
      "Where To Put Javascript Code",
      "JavaScript Syntax",
      "Comments",
      "Variables",
      "Data Types",
      "Concatenation",
      "Output To Screen",
      "JavaScript Operators",
      "Control Flow – If, Else If, Else",
      "Conditional Operators",
      "Logical Operators",
      "Function – Basic",
      "Function – Return",
      "Function – With Parameters",
      "Function – Advanced And Self Invoked",
      "Switch, Case",
      "Scope Part 1",
      "Scope Part 2",
      "Events Part 1 – onload, onclick, ondblclick",
      "Events Part 2 – onkeydown, onkeypress, onkeyup",
      "Events Part 3 – onmouseover, onmouseout, onchange",
      "Array – Intro",
      "Array – Check Array",
      "Array – Get, Set Length",
      "Array – Convert To String",
      "Array – Adding Items To Array",
      "Array – Remove Items From Array",
      "Array – Sort Items",
      "Array – Combining And Slicing",
      "Array – Search",
      "Array – Methods Practice",
      "Strings Methods – Convert To String",
      "Strings Methods – Locate A String",
      "Strings Methods – Split And Extract String",
      "Strings Methods – Find And Replace String",
      "Strings Methods – Concatenating",
      "Strings Methods – Convert String Letters",
      "Strings Methods – All References",
      "Strings Methods – Chain",
      "Strings Methods – Practice",
      "Loop – For",
      "Loop – For … In",
      "Loop – For Advanced",
      "Loop – While, Do, While",
      "Loop – Control, Break, Continue, Label",
      "Loop – Practice",
      "Math – Ceil",
      "Math – Floor",
      "Math – Round",
      "Math – Min, Max",
      "Math – Random",
      "Regular Expression – Intro",
      "Regular Expression – Brackets",
      "Regular Expression – Quantifiers",
      "Date – Intro",
      "Date – Formatting Dates",
      "Date – Methods Part 1",
      "Date – Methods Part 2",
      "Date – Methods Part 3",
      "Numbers – Intro",
      "Numbers – Methods",
      "End Of The Course And References"
    ]
  },
  {
    "id": "javascript-bootcamp",
    "title": "JavaScript Bootcamp",
    "badge": "Bootcamp",
    "status": "Completed",
    "desc": "The complete JavaScript bootcamp — 188 lessons from basics to advanced.",
    "lessons": [
      "Introduction And What Is JavaScript ?",
      "How To Study The Course ?",
      "Setting Up Environment And Tools",
      "Work With Chrome Developer Tools",
      "Where To Put The Code",
      "Comments And Bad Practice",
      "Output To Screen",
      "Console Methods And Styling And Web API",
      "What Is ECMAScript ?",
      "Data Types And typeof Operator",
      "Variables Introduction",
      "Identifiers Name Conventions And Rules",
      "Var, Let, Const Compare",
      "String Syntax And Characters Escape Sequences",
      "Concatenation",
      "Template Literals (Template Strings)",
      "Variable And Concatenation Challenge",
      "Arithmetic Operators",
      "Unary Plus And Negation Operators",
      "Type Coercion",
      "Assignment Operators",
      "Operators Challenges",
      "Number",
      "Number Methods",
      "Math Object",
      "Number Challenge",
      "String Methods Part 1",
      "String Methods Part 2",
      "String Methods Part 3",
      "String Challenge",
      "Comparison Operators",
      "Logical Operators",
      "If Conditions",
      "Nested If Conditions",
      "Conditional Ternary Operator",
      "Nullish Coalescing Operator & Logical Or",
      "If Condition Challenge",
      "Switch Statement",
      "Switch And If Condition Challenge",
      "Array Big Introduction",
      "Using Length With Array",
      "Add And Remove From Array",
      "Searching Array",
      "Sorting Array",
      "Slicing Array",
      "Joining Arrays",
      "Array Challenge",
      "Loop – For and The Concept Of Loop",
      "Loop On Sequences",
      "Nested Loops And Trainings",
      "Loop Control – Break, Continue, Label",
      "Loop For – Advanced Example",
      "Practice – Add Products To Page",
      "Loop – While",
      "Loop – Do, While",
      "Loop Challenge",
      "Function Intro And Basic Usage",
      "Function Advanced Example",
      "Function Return Statement And Use Cases",
      "Function Default Parameters",
      "Function Rest Parameters",
      "Practice – Ultimate Function",
      "Random Arguments Function Challenge",
      "Anonymous Function and Use Cases",
      "Return Nested Function",
      "Arrow Function Syntax",
      "Scope – Global And Local",
      "Scope – Block",
      "Scope – Lexical (Static)",
      "Arrow Function Challenge",
      "Higher Order Functions – Map",
      "Higher Order Functions – Map Practice",
      "Higher Order Functions – Filter",
      "Higher Order Functions – Filter Practice",
      "Higher Order Functions – Reduce",
      "Higher Order Functions – Reduce Practice",
      "Higher Order Functions – ForEach And Practice",
      "Higher Order Functions Challenge",
      "Object – Introduction",
      "Dot Notation vs Bracket Notation",
      "Nested Object And Advanced Examples",
      "Create Object With New Keyword",
      "This Keyword",
      "Create Object With Create Method",
      "Create Object With Assign Method",
      "What Is DOM ? And Select Elements",
      "Get, Set Elements Content And Attributes",
      "Check Attributes And Examples",
      "Create And Append Elements",
      "Product With Heading And Paragraph Practice",
      "Deal With Childrens",
      "DOM Events",
      "Validate Form And Prevent Default",
      "Event Simulation – Click, Focus, Blur",
      "ClassList Object and Methods",
      "CSS Styling And Stylesheets",
      "Before, After, Prepend, Append, Remove",
      "DOM Traversing",
      "DOM Cloning",
      "addEventListener",
      "DOM Challenge",
      "What Is BOM ?",
      "Alert, Confirm, Prompt",
      "setTimeout and clearTimeout",
      "setInterval and clearInterval",
      "Window Location Object",
      "Window Open And Close",
      "Window History Object",
      "Scroll, ScrollTo, ScrollBy, Focus, Print, Stop",
      "Scroll To Top Using ScrollY Practice",
      "Local Storage",
      "Local Storage Color App Practice",
      "Session Storage And Use Cases",
      "BOM Challenge",
      "Destructuring Arrays Part 1",
      "Destructuring Arrays Part 2",
      "Destructuring Arrays Part 3 Swap Variables",
      "Destructuring Objects Part 1",
      "Destructuring Objects Part 2",
      "Destructuring Function Parameters",
      "Destructuring Mixed Content",
      "Destructuring Challenge",
      "Set Data Type And Methods",
      "Set vs WeakSet And Garbage Collector",
      "Map Data Type vs Object",
      "Map Methods",
      "Map vs WeakMap",
      "Array.from Method",
      "Array.copyWithin Method",
      "Array.some Method",
      "Array.every Method",
      "Spread Syntax And Use Cases",
      "Map And Set Challenge",
      "Intro And What Is Regular Expression?",
      "Regular Expression – Modifiers",
      "Regular Expression – Ranges Part 1",
      "Regular Expression – Ranges Part 2",
      "Regular Expression – Character Classes Part 1",
      "Regular Expression – Character Classes Part 2",
      "Regular Expression – Quantifiers Part 1",
      "Regular Expression – Quantifiers Part 2",
      "Regular Expression – Quantifiers Part 3",
      "Regular Expression – Replace With Pattern",
      "Regular Expression – Form Validation",
      "Test Your Regular Expression And Discussions",
      "Regular Expression Challenge",
      "OOP Introduction",
      "Constructor Function Introduction",
      "Constructor Function New Syntax",
      "Deal With Properties And Methods",
      "Update Properties & Built In Constructors",
      "Class Static Properties And Methods",
      "Class Inheritance",
      "Class Encapsulation",
      "Prototype Introduction",
      "Add To Prototype Chain",
      "Object Meta Data And Descriptor Part 1",
      "Object Meta Data And Descriptor Part 2",
      "Date And Time Introduction",
      "Get Date And Time",
      "Set Date And Time",
      "Formatting Date And Time",
      "Tracking Operations Time",
      "Generator Function Introduction",
      "Delegate Generator Function",
      "Generate Infinite Numbers",
      "Modules Import And Export",
      "Named vs Default Export And Import All",
      "What Is JSON",
      "JSON Syntax And Compare With JS Object",
      "What Is API",
      "Parse And Stringify",
      "Asynchronous vs Synchronous Programming",
      "Call Stack And Web API",
      "Event Loop And Callback Queue",
      "What Is AJAX And Network Informations",
      "Request And Response From Real API",
      "Loop On Data",
      "Callback Hell Or Pyramid Of Doom",
      "Promise Intro And Syntax",
      "Promise – Then, Catch And Finally",
      "Promise And XHR",
      "Fetch API",
      "Promise – All, All Settled, Race",
      "Async And Training",
      "Await And Training",
      "Try, Catch, Finally With Fetch",
      "The End And Advices"
    ]
  },
  {
    "id": "javascript-oop",
    "title": "Javascript OOP",
    "badge": "JavaScript",
    "status": "Completed",
    "desc": "Object-oriented programming in JavaScript, deeply explained.",
    "lessons": [
      "Introduction & Whats OOP?",
      "Playing With Window Object",
      "Defining Object With Object Literals Part 1",
      "Defining Object With Object Literals Part 2",
      "Dot Notation vs Bracket Notation",
      "Define Object With New Keyword",
      "Define Object With Object.create",
      "Define Object With Object.assign",
      "Delete Operator",
      "For In Loop With Object Properties",
      "Constructor Function Intro",
      "Constructor Function Advanced & New Keyword",
      "Constructor Function Dealing With Properties",
      "Constructor Function Trainings",
      "Constructor Function Built In Constructors",
      "Prototype Part 1 Intro",
      "Prototype Part 2 Add To Prototype Chain",
      "Prototype Part 3 Extend Constructors Features",
      "Prototype Part 4 Prototype Chain",
      "Class Syntax And Introduction",
      "Class Static Properties And Methods",
      "Class Inheritance",
      "JavaScript Accessors Getters And Setters",
      "Object Metadata And Descriptor",
      "Object Define Properties And Trainings",
      "Important Info And The End"
    ]
  },
  {
    "id": "jest-unit-testing",
    "title": "Jest Unit Testing",
    "badge": "Testing",
    "status": "Completed",
    "desc": "Write reliable JavaScript with Jest — TDD, matchers, mocks, and coverage.",
    "lessons": [
      "Introduction and What Is Unit Testing ?",
      "Setting Environment and Tools",
      "Test Driven Development And Your First Test",
      "Jest Global Methods – Test Part 1",
      "Jest Global Methods – Test Part 2",
      "Jest Global Methods – Describe",
      "Describe And Test Advanced Trainings",
      "Write Simple Comments From Tests",
      "Jest Global Methods Test Only And Skip",
      "Jest Global Methods BeforeAll, AfterAll",
      "Jest Matchers Part 1 And Training’s",
      "Jest Matchers Part 2 And Training’s",
      "Jest Matchers Part 3 And Training’s",
      "Create Your Own Matchers Part 1",
      "Create Your Own Matchers Part 2",
      "Expect Any And Anything And Array Containing",
      "Code Coverage",
      "Mock Functions",
      "Jest Options",
      "Outro And Where To Continue"
    ]
  },
  {
    "id": "mastering-python",
    "title": "Mastering Python",
    "badge": "Python",
    "status": "Completed",
    "desc": "The full Python journey — from syntax to data types, OOP, and advanced features.",
    "lessons": [
      "Introduction and What’s Python?",
      "What I Need To Learn ?",
      "Syntax And Your First App",
      "Comments",
      "Dealing With Data in Python",
      "Some Data Types Overviews",
      "Variables Part One",
      "Variables Part Two",
      "Escape Sequences Characters",
      "Concatenation And Training",
      "Strings",
      "Strings Indexing And Slicing",
      "Strings Methods Part 1",
      "Strings Methods Part 2",
      "Strings Methods Part 3",
      "Strings Methods Part 4",
      "Strings Formatting Old Way",
      "Strings Formatting New Ways",
      "Numbers",
      "Arithmetic Operators",
      "Lists",
      "Lists Methods Part 1",
      "Lists Methods Part 2",
      "Tuples And Methods Part 1",
      "Tuples And Methods Part 2",
      "Set",
      "Set Methods Part 1",
      "Set Methods Part 2",
      "Set Methods Part 3",
      "Dictionary",
      "Dictionary Methods Part 1",
      "Dictionary Methods Part 2",
      "Boolean",
      "Boolean Operators",
      "Assignment Operators",
      "Comparison Operators",
      "Type Converstion",
      "User Input",
      "Practical Email Slice",
      "Practical Your Age Full Details",
      "Control Flow If, Elif, Else",
      "Control Flow Nested If and Trainings",
      "Control Flow Ternary Conditional Operator",
      "Calculate Age Advanced Version and Training",
      "Membership Operators",
      "Practical Membership Control",
      "Loop – While and Else",
      "Loop – While Training’s",
      "Loop – While Training’s Bookmark Manager",
      "Loop – While Training’s Password Guess",
      "Loop – For and Else",
      "Loop – For Training’s",
      "Loop – For Nested Loops",
      "Break, Continue, Pass",
      "Loop Advanced Dictionary",
      "Function and Return",
      "Function Parameters and Arguments",
      "Function Packing, Unpacking Arguments",
      "Function Default Parameters",
      "Function Packing, Unpacking Keyword Arguments",
      "Function Packing, Unpacking Arguments Training’s",
      "Function Scope",
      "Function Recursion",
      "Function Lambda",
      "Files Handling – Part 1 Intro",
      "Files Handling – Part 2 Read Files",
      "Files Handling – Part 3 Write and Append in Files",
      "Files Handling – Part 4 Important Info",
      "Built In Functions Part 1",
      "Built In Functions Part 2",
      "Built In Functions Part 3",
      "Built In Functions Part 4 – Map",
      "Built In Functions Part 5 – Filter",
      "Built In Functions Part 6 – Reduce",
      "Built In Functions Part 7",
      "Modules – Part 1 – Intro And Built-In Modules",
      "Modules – Part 2 – Create Your Module",
      "Modules – Part 3 – Install External Packages",
      "Date And Time – Introduction",
      "Date And Time – Format Date",
      "Iterable vs Iterator",
      "Generators",
      "Decorators – Intro",
      "Decorators – Function with Parameters",
      "Decorators – Practical Speed Test",
      "Practical Loop on Many Iterators With Zip",
      "Practical Image Manipulation With Pillow",
      "Doc String & Commenting vs Documenting",
      "Installing And Use Pylint For Better Code",
      "Errors And Exceptions Raising",
      "Exceptions Handling Try, Except, Else, Finally",
      "Exceptions Handling Advanced Example",
      "Debugging Code",
      "Type Hinting",
      "Regular Expressions Part 1 Intro",
      "Regular Expressions Part 2 Quantifiers",
      "Regular Expressions Part 3 Characters Classes Training’s",
      "Regular Expressions Part 4 Assertions and Email Pattern",
      "Regular Expressions Part 5 Logical Or And Escaping",
      "Regular Expressions Part 6 Re Module Search And FindAll",
      "Regular Expressions Part 7 Re Module Split And Sub",
      "Regular Expressions Part 8 Group Trainings And Flags",
      "OOP – Part 1 Intro",
      "OOP – Part 2 Class Syntax And Info",
      "OOP – Part 3 Instance Attributes and Methods Part 1",
      "OOP – Part 4 Instance Attributes and Methods Part 2",
      "OOP – Part 5 Class Attributes",
      "OOP – Part 6 Class Methods and Static Methods",
      "OOP – Part 7 Class Magic Methods",
      "OOP – Part 8 Inheritance",
      "OOP – Part 9 Multiple Inheritance & Methods Override",
      "OOP – Part 10 Polymorphism",
      "OOP – Part 11 Encapsulation",
      "OOP – Part 12 Getters & Setters",
      "OOP – Part 13 @Property Decorator",
      "OOP – Part 14 ABC Abstract Base Class",
      "Databases – Intro About Databases",
      "Databases – SQLite Create Database And Connect",
      "Databases – SQLite Insert Data Into Database",
      "Databases – SQLite Retrieve Data From Database",
      "Databases – SQLite Training’s On Everything",
      "Databases – SQLite Update And Delete From Database",
      "Databases – SQLite Create Skills App Part 1",
      "Databases – SQLite Create Skills App Part 2",
      "Databases – SQLite Create Skills App Part 3",
      "Databases – SQLite Create Skills App Part 4",
      "Databases – SQLite Very Important Information",
      "Advanced Lessons – \_\_name\_\_ And “\_\_main\_\_”",
      "Advanced Lessons – Timing Your Code With Timeit",
      "Advanced Lessons – Add Logging To Your Code",
      "Advanced Lessons – Unit Testing With Unittest",
      "Advanced Lessons – Generate Random Serial Numbers",
      "Flask – Intro And Your First Page",
      "Flask – Create HTML Files",
      "Flask – Create And Extends HTML Templates",
      "Flask – Jinja Template",
      "Flask – Advanced CSS Task Using Jinja",
      "Flask – Skills Page Using List Data",
      "Flask – Customizing App With CSS",
      "Flask – Adding The JS Files",
      "Web Scraping – Control Browser With Selenium",
      "NumPy – Intro",
      "NumPy – Create Arrays",
      "NumPy – Compare Data Location And Type",
      "NumPy – Compare Performance And Memory Use",
      "NumPy – Array Slicing",
      "NumPy – Data Types And Control Array",
      "NumPy – Arithmetic And Useful Operations",
      "NumPy – Array Shape And ReShape",
      "Virtual Environment Part 1",
      "Virtual Environment Part 2",
      "The End And Resources"
    ]
  },
  {
    "id": "mysql-essential-training",
    "title": "MySQL Essential Training",
    "badge": "Database",
    "status": "Completed",
    "desc": "Learn relational databases with MySQL — schema, queries, joins, and PDO.",
    "lessons": [
      "Intro And What Is MySQL ?",
      "The Needed Tools",
      "Syntax And Some Info",
      "Connect With PDO And Examples",
      "Data Types – Numeric",
      "Data Types – Date And Time",
      "Data Types – String",
      "Deal With Databases",
      "Tables Part 1 – Create, Drop, Show Status",
      "Tables Part 2 – Rename, Change Type",
      "Tables Part 3 – Alter",
      "Tables Part 4 – Advanced",
      "Constraint – Intro",
      "Constraint – Not Null, Unique",
      "Constraint – Primary Key",
      "Constraint – Foreign Key – Intro",
      "Constraint – Foreign Key – Test Relation",
      "Constraint – Foreign Key – Update, Delete",
      "Constraint – Foreign Key – One To One",
      "Constraint – Foreign Key – One To Many",
      "Constraint – Foreign Key – Many To Many",
      "String Functions – Left, Right, Mid",
      "String Functions – Length, Char\_Length",
      "String Functions – Upper, Lower",
      "String Functions – Repeat, Reverse, Replace",
      "String Functions – Concat, Concat\_Ws",
      "String Functions – Insert",
      "String Functions – Trim, Ltrim, Rtrim",
      "String Functions – LPad, RPad",
      "Numeric Functions – Ceil, Floor, Round",
      "Numeric Functions – Mod, Truncate, Pow",
      "Date Functions – CurTime, CurDate, Now",
      "Date Functions – Day, DayName",
      "Date Functions – Month, Hour, Minute",
      "Date Functions – Date Diff + Examples",
      "Date Functions – Date Add, Date Sub, Last Day",
      "Comparison Functions – Between And Not Between",
      "Comparison Functions – In And Not In",
      "Comparison Functions – Like And Not Like",
      "Comparison Operators",
      "Logical Operators – And, Or, Xor, Not",
      "Control Flow – If",
      "Control Flow – Case",
      "Arithmetic Operators",
      "Information Functions",
      "Group, Order And Having",
      "Simulation Of Join",
      "Aliases In Deep",
      "Inner Join",
      "Left And Right Join",
      "The End And References"
    ]
  },
  {
    "id": "php-bootcamp",
    "title": "PHP Bootcamp",
    "badge": "Backend",
    "status": "In Progress",
    "desc": "The complete PHP bootcamp — modern PHP from zero to real applications.",
    "lessons": [
      "Introduction & Important Information",
      "What’s New And How To Study The Course ?",
      "Install PHP And Prepare Environment To Work",
      "PHP Tags And Instructions Separation",
      "Comments And Best Practices",
      "Introduction To Data Type",
      "Type Juggling And Automatic Type Conversion",
      "Type Casting",
      "Boolean And Converting To Boolean",
      "String And Escaping",
      "Heredoc And Nowdoc",
      "Array With Complex Tests",
      "Introduction To Variables And Naming Rules",
      "Testing Variable In Real Life",
      "Variable Variable",
      "Assign By Value And By Reference",
      "Predefined Variables And Test",
      "Introduction To Constants",
      "Predefined And Magic Constants",
      "Arithmetic Operators",
      "Assignment Operators",
      "Comparison Operators Part 1",
      "Comparison Operators Part 2",
      "Increment And Decrement Operators",
      "Logical Operators",
      "String Operators",
      "Array Operators",
      "Error Control Operator",
      "Operator Precedence",
      "If, Elseif, Else Basics",
      "If, Elseif, Else Real Life Examples",
      "If, Elseif, Else Advanced Practice",
      "If, Elseif, Else Alternate Syntax",
      "Nested If And Advanced Practices",
      "Ternary Conditional Operator – Short If",
      "Switch",
      "While Loop And The Concept Of Loop",
      "Do While",
      "Loop – For",
      "Loop – Foreach",
      "Break, Continue",
      "Include, Require",
      "Function Introduction And DRY Concept",
      "Advanced Examples With Parameters And Arguments",
      "Function Return vs Echo",
      "Function Default Parameter Value",
      "Function Variable Arguments List",
      "Function Training And Unpacking Arguments",
      "Variable Function And Function Exists",
      "Passing Arguments By Reference",
      "Anonymous Function",
      "Arrow Function",
      "String Access And Update",
      "String Functions – str\_replace, str\_ireplace",
      "String Functions – substr\_replace",
      "Current, Next, Prev, Reset, End",
      "Array Merge, Array Replace, Array Rand, Shuffle",
      "Array Shift, Array Pop, Array Push, Array Unshift",
      "Array Slice, Array Splice",
      "Array Map, Array Filter",
      "Array Reduce",
      "abs, mt\_rand, intdiv, fmod",
      "ceil, floor",
      "round",
      "sqrt, min, max",
      "filter\_list, filter\_id, filter\_var",
      "filter\_var Validate Filters Part 1",
      "filter\_var Validate Filters Part 2",
      "filter\_var Sanitize Filters",
      "filter\_input",
      "is\_dir, mkdir, rmdir",
      "chmod, fileperms, clearstatcache",
      "basename, dirname, realpath, pathinfo",
      "fopen Part 1 – fgets, fread, fclose",
      "fopen Part 2 – fwrite",
      "fopen Part 3 – feof And Loop Training",
      "Ftell, Fseek, Rewind",
      "Glob, Rename, Copy, Unlink",
      "File\_Get\_Contents, File\_Put\_Contents",
      "Datetime Functions Part 1 – Five Functions",
      "Datetime Functions Part 2 – Date Format Part 1",
      "Datetime Functions Part 3 – Date Format Part 2",
      "Datetime Functions Part 4 – Add, Sub, Modify",
      "Datetime Functions Part 5 – Time, Get\_Date, Parse\_Date",
      "Datetime Functions Part 6 – Date\_Diff, Strtotime",
      "How To Use Cookies Part 1",
      "How To Use Cookies Part 2",
      "Cookies Modify And Delete",
      "Cookies Practice",
      "Session Introduction",
      "Session Edit And Practice",
      "Session Destroy And Login Simulation",
      "Header And Redirect"
    ]
  },
  {
    "id": "problems-solving",
    "title": "Problems Solving",
    "badge": "Practice",
    "status": "Always Open",
    "desc": "Classic programming problems solved in JavaScript, Python, and PHP.",
    "lessons": [
      "Find Missing Letter in Sequence",
      "Number To Reversed List",
      "Number To Reversed Array",
      "Remove Duplicate Words From String",
      "Remove Character From A String",
      "Add Commas And Underscores To Number",
      "Find Longest Word In a String",
      "Remove Character From String"
    ]
  },
  {
    "id": "python-learn-by-examples",
    "title": "Python Learn By Examples",
    "badge": "Python",
    "status": "Always Open",
    "desc": "Practical Python mini-projects and real-world examples.",
    "lessons": [
      "Convert Text To CSV And Control Columns",
      "Create GUI Exe App To Calculate Your Age"
    ]
  },
  {
    "id": "sass-course",
    "title": "SASS",
    "badge": "CSS",
    "status": "Completed",
    "desc": "Level up your CSS with Sass — variables, nesting, mixins, and partials.",
    "lessons": [
      "Introduction and What Is SASS",
      "Sass Compilation Tools",
      "Import And Use And Advanced Architecture",
      "Variables",
      "Nesting And Parent Element",
      "Property Declarations And Placeholder",
      "Control Flow – If, Else",
      "Create Triangle With If and Else",
      "Interpolation",
      "Comments And Documenting",
      "Mixin And Include",
      "Loop – For",
      "Loop – Each And Maps",
      "Loop – While",
      "Create Bootstrap Grid System",
      "Function",
      "Practice Mixin With Content",
      "Practice Create Media Queries Mixin",
      "The End And How To Master SASS"
    ]
  },
  {
    "id": "typescript",
    "title": "Typescript",
    "badge": "Language",
    "status": "Completed",
    "desc": "Bring safety to JavaScript with static types, interfaces, and generics.",
    "lessons": [
      "Introduction And What Is Typescript",
      "Install Typescript And Transpile Files",
      "Create Configuration And Watch Files",
      "Statically vs Dynamically Typed Languages",
      "Type Annotations And Any Type",
      "Type Annotations With Array",
      "Type Annotations With Multi-Dimensional Array",
      "Type Annotations With Function",
      "Optional And Default Parameter",
      "Function Rest Parameter",
      "Anonymous And Arrow Function",
      "Type Alias",
      "Type Alias Advanced",
      "Literal Types",
      "Tuple",
      "Void And Never",
      "Enums Part 1",
      "Enums Part 2",
      "Type Assertions",
      "Union And Intersection Types",
      "Type Annotations With Object",
      "Interface Declaration",
      "Interface Method And Parameters",
      "Interface ReOpen And Use Cases",
      "Interface Extend",
      "Interface Final Discussion",
      "Class Type Annotations",
      "Class Access Modifiers",
      "Class Accessors",
      "Class Static Members",
      "Class Implement Interface",
      "Abstract Classes And Members",
      "Polymorphism & Method Override",
      "Generics Introduction",
      "Generics Multiple Types",
      "Generics Classes",
      "Generics And Interfaces",
      "The End And How To Master Typescript"
    ]
  }
]

const TOTAL_LESSONS = CATALOG.reduce((sum, c) => sum + c.lessons.length, 0);
const TOTAL_COURSES = CATALOG.length;

// ---------- Storage helpers ----------
const USERS_KEY = 'osamazero.users';
const SESSION_KEY = 'osamazero.session';

const loadUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
const saveUsers = (u) => localStorage.setItem(USERS_KEY, JSON.stringify(u));
const getSession = () => localStorage.getItem(SESSION_KEY);
const setSession = (id) => localStorage.setItem(SESSION_KEY, id);
const clearSession = () => localStorage.removeItem(SESSION_KEY);

const findUser = (identifier) => {
  const list = loadUsers();
  const q = identifier.trim().toLowerCase();
  return list.find(u => u.username.toLowerCase() === q || u.email.toLowerCase() === q);
};
const findUserById = (id) => loadUsers().find(u => u.id === id);
const updateUser = (updated) => {
  const list = loadUsers().map(u => u.id === updated.id ? updated : u);
  saveUsers(list);
};

const defaultAvatar = (name) => {
  const initials = (name || '?').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='%237c5cff'/><stop offset='1' stop-color='%2322d3ee'/>
    </linearGradient></defs>
    <rect width='200' height='200' fill='url(%23g)'/>
    <text x='50%' y='55%' text-anchor='middle' fill='white'
      font-family='Outfit, sans-serif' font-size='84' font-weight='700'>${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + svg.replace(/\n/g, '').replace(/#/g, '%23');
};

// ---------- Toast ----------
let toastTimer;
function toast(msg, type = '') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = 'toast'), 2600);
}

// ---------- Auth screen ----------
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === tab));
    const target = tab.dataset.tab;
    document.querySelectorAll('.auth-form').forEach(f => {
      f.classList.toggle('active', f.id === target + 'Form');
    });
  });
});

document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('signupMsg');
  const data = Object.fromEntries(new FormData(e.target));
  const users = loadUsers();

  if (users.some(u => u.username.toLowerCase() === data.username.toLowerCase())) {
    msg.className = 'form-msg error'; msg.textContent = 'Username already taken.'; return;
  }
  if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
    msg.className = 'form-msg error'; msg.textContent = 'Email already registered.'; return;
  }

  const user = {
    id: 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    fullName: data.fullName.trim(),
    username: data.username.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    password: data.password, // NOTE: static demo — plain text only. Do not reuse real passwords.
    avatar: '',
    completedLessons: {}, // { courseId: [lessonIndex, ...] }
    createdAt: Date.now(),
  };
  users.push(user);
  saveUsers(users);
  setSession(user.id);
  msg.className = 'form-msg success'; msg.textContent = 'Account created!';
  setTimeout(() => enterApp(user), 350);
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('loginMsg');
  const data = Object.fromEntries(new FormData(e.target));
  const user = findUser(data.identifier);
  if (!user || user.password !== data.password) {
    msg.className = 'form-msg error'; msg.textContent = 'Invalid credentials.'; return;
  }
  setSession(user.id);
  msg.className = 'form-msg success'; msg.textContent = 'Welcome back!';
  setTimeout(() => enterApp(user), 300);
});

// ---------- App ----------
let currentUser = null;

function enterApp(user) {
  currentUser = user;
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  renderAll();
}

function exitApp() {
  clearSession();
  currentUser = null;
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  document.getElementById('loginForm').reset();
  document.getElementById('signupForm').reset();
}

document.getElementById('logoutBtn').addEventListener('click', exitApp);
document.getElementById('navAvatarBtn').addEventListener('click', () => switchView('settings'));

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => switchView(link.dataset.view));
});

function switchView(name) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.view === name));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.dataset.view === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Rendering ----------
function renderAll() {
  const avatar = currentUser.avatar || defaultAvatar(currentUser.fullName);
  document.getElementById('navAvatar').src = avatar;
  document.getElementById('settingsAvatar').src = avatar;
  document.getElementById('greetName').textContent = currentUser.fullName.split(' ')[0];

  // Profile form
  const pf = document.getElementById('profileForm');
  pf.fullName.value = currentUser.fullName;
  pf.username.value = currentUser.username;
  pf.email.value = currentUser.email;
  pf.phone.value = currentUser.phone;
  pf.password.value = '';

  renderStats();
  renderCourses();
  renderContinue();
}

function computeProgress() {
  const cl = currentUser.completedLessons || {};
  let doneLessons = 0, doneCourses = 0;
  CATALOG.forEach(c => {
    const arr = cl[c.id] || [];
    doneLessons += arr.length;
    if (arr.length >= c.lessons.length) doneCourses += 1;
  });
  return { doneLessons, doneCourses, percent: TOTAL_LESSONS ? Math.round((doneLessons / TOTAL_LESSONS) * 100) : 0 };
}

function renderStats() {
  const { doneLessons, doneCourses, percent } = computeProgress();
  document.getElementById('statCourses').innerHTML = `${doneCourses}<span>/${TOTAL_COURSES}</span>`;
  document.getElementById('statLessons').innerHTML = `${doneLessons}<span>/${TOTAL_LESSONS}</span>`;
  document.getElementById('statPercent').textContent = percent + '%';
  document.getElementById('statBar').style.width = percent + '%';
}

function renderContinue() {
  const cl = currentUser.completedLessons || {};
  const grid = document.getElementById('continueGrid');
  // Show up to 3 courses that are in-progress or not started
  const picks = CATALOG
    .map(c => ({ c, done: (cl[c.id] || []).length }))
    .filter(x => x.done < x.c.lessons.length)
    .sort((a, b) => b.done - a.done)
    .slice(0, 3);

  if (!picks.length) {
    grid.innerHTML = `<div class="continue-card"><h4>🎉 All caught up!</h4><p>You've completed every lesson. Amazing work.</p></div>`;
    return;
  }
  grid.innerHTML = picks.map(({ c, done }) => {
    const pct = Math.round((done / c.lessons.length) * 100);
    return `<div class="continue-card" data-course="${c.id}">
      <h4>${c.title}</h4>
      <p>${done} of ${c.lessons.length} lessons done</p>
      <div class="progress"><div class="bar" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');
  grid.querySelectorAll('.continue-card').forEach(el => {
    el.addEventListener('click', () => {
      switchView('courses');
      setTimeout(() => {
        const card = document.querySelector(`[data-course-card="${el.dataset.course}"]`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.querySelector('.lessons-list')?.classList.add('open');
        }
      }, 200);
    });
  });
}

function renderCourses() {
  const cl = currentUser.completedLessons || {};
  const grid = document.getElementById('coursesGrid');
  grid.innerHTML = CATALOG.map(c => {
    const done = (cl[c.id] || []).length;
    const pct = Math.round((done / c.lessons.length) * 100);
    return `
      <article class="course-card glass" data-course-card="${c.id}">
        <div class="course-head">
          <h3>${c.title}</h3>
          <span class="course-badge">${c.badge}</span>
        </div>
        <p class="course-desc">${c.desc}</p>
        <div class="course-progress"><span>${done}/${c.lessons.length} lessons</span><span>${pct}%</span></div>
        <div class="progress"><div class="bar" style="width:${pct}%"></div></div>
        <button class="lessons-toggle">${done ? 'Continue' : 'View'} lessons ↓</button>
        <ul class="lessons-list">
          ${c.lessons.map((l, i) => {
            const isDone = (cl[c.id] || []).includes(i);
            return `<li class="lesson-item ${isDone ? 'done' : ''}" data-course="${c.id}" data-lesson="${i}">
              <span class="lesson-check">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span>${i + 1}. ${l}</span>
            </li>`;
          }).join('')}
        </ul>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.lessons-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const list = e.target.closest('.course-card').querySelector('.lessons-list');
      list.classList.toggle('open');
      btn.textContent = list.classList.contains('open') ? 'Hide lessons ↑' : 'View lessons ↓';
    });
  });

  grid.querySelectorAll('.lesson-item').forEach(item => {
    item.addEventListener('click', () => {
      const cid = item.dataset.course;
      const idx = Number(item.dataset.lesson);
      const cl = currentUser.completedLessons || {};
      const arr = new Set(cl[cid] || []);
      if (arr.has(idx)) arr.delete(idx); else arr.add(idx);
      cl[cid] = Array.from(arr);
      currentUser.completedLessons = cl;
      updateUser(currentUser);
      item.classList.toggle('done');
      // Update per-card counters + global stats
      const card = item.closest('.course-card');
      const total = CATALOG.find(c => c.id === cid).lessons.length;
      const doneNow = cl[cid].length;
      const pct = Math.round((doneNow / total) * 100);
      card.querySelector('.course-progress').innerHTML = `<span>${doneNow}/${total} lessons</span><span>${pct}%</span>`;
      card.querySelector('.progress .bar').style.width = pct + '%';
      renderStats();
      renderContinue();
    });
  });
}

// ---------- Settings ----------
document.getElementById('avatarInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 800 * 1024) { toast('Image is too large (max 800KB).', 'error'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    currentUser.avatar = reader.result;
    updateUser(currentUser);
    document.getElementById('navAvatar').src = reader.result;
    document.getElementById('settingsAvatar').src = reader.result;
    toast('Avatar updated', 'success');
  };
  reader.readAsDataURL(file);
});

document.getElementById('removeAvatarBtn').addEventListener('click', () => {
  currentUser.avatar = '';
  updateUser(currentUser);
  const fallback = defaultAvatar(currentUser.fullName);
  document.getElementById('navAvatar').src = fallback;
  document.getElementById('settingsAvatar').src = fallback;
  toast('Avatar removed');
});

document.getElementById('profileForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('profileMsg');
  const data = Object.fromEntries(new FormData(e.target));
  const users = loadUsers();

  const conflictUser = users.find(u => u.id !== currentUser.id &&
    (u.username.toLowerCase() === data.username.toLowerCase() ||
     u.email.toLowerCase() === data.email.toLowerCase()));
  if (conflictUser) {
    msg.className = 'form-msg error'; msg.textContent = 'Username or email already used by another account.'; return;
  }

  currentUser.fullName = data.fullName.trim();
  currentUser.username = data.username.trim();
  currentUser.email = data.email.trim();
  currentUser.phone = data.phone.trim();
  if (data.password) currentUser.password = data.password;
  updateUser(currentUser);

  msg.className = 'form-msg success'; msg.textContent = 'Profile saved.';
  renderAll();
  toast('Profile updated', 'success');
  setTimeout(() => (msg.textContent = ''), 2500);
});

// ---------- Boot ----------
(function boot() {
  const sid = getSession();
  if (sid) {
    const user = findUserById(sid);
    if (user) { enterApp(user); return; }
    clearSession();
  }
})();
