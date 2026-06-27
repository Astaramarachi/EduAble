import { Course, Assignment } from '../types';
import { BUILTIN_LECTURE_NOTES } from './lectureNotes';

const BUILTIN_COURSES_RAW: Course[] = [
  {
    id: 'builtin-csc401',
    title: 'Seminar',
    courseCode: 'CSC 401',
    description: 'This capstone course is designed to equip final-year students with academic research methodologies, comprehensive literature review techniques, technical report writing, and presentation skills. Students select a contemporary research topic in Computer Science, conduct an extensive survey of state-of-the-art developments, draft a professional seminar paper, and deliver an oral defense before a faculty panel.\n\nLearning Objectives:\n1. Formulate rigorous research questions and conduct systematic searches across academic repositories.\n2. Critically appraise and synthesize peer-reviewed literature in a specific sub-field of Computer Science.\n3. Write structured technical reports conforming to IEEE or ACM guidelines.\n4. Deliver clear, engaging oral presentations and defend research findings in a professional academic forum.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Chidi Egwu',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    pdfMaterials: [
      'https://www.ieee.org/content/dam/ieee-org/ieee/web/org/pubs/ieee-latex-template-instructions.pdf',
      'https://www.ieee.org/content/dam/ieee-org/ieee/web/org/conferences/style_references_m.pdf',
      'https://www.acm.org/binaries/content/assets/publications/word-templates/acm_primary_article_template_instructions.pdf'
    ],
    transcript: 'Welcome to CSC 401: Seminar. In this introductory session, we lay the critical foundations for your final-year seminar requirements.\n\nFirst, let’s discuss topic selection. Your seminar topic must be current, scientifically relevant, and tightly focused. Avoid broad topics like "The History of Computers." Instead, focus on narrow, active research areas, such as "A Survey of Security Protocols in Decentralized Identity Management Systems."\n\nSecond, conducting a comprehensive literature review. You must go beyond a simple search. Utilize academic indexing services like IEEE Xplore, Google Scholar, and ACM Digital Library. Focus on peer-reviewed journal papers published within the last five years. As you read, extract the specific methodology, dataset, constraints, and contributions of each author. This forms your literature matrix.\n\nThird, technical structure. Your seminar paper is not an essay; it is a scientific survey. It must contain: an abstract summarizing the problem, methodology, and key findings; an introduction highlighting the problem statement and scope; a literature review section grouping papers by theme; a theoretical analysis or system comparison; and a bibliography strictly formatted to the IEEE standard.\n\nFinally, the oral defense. You will have exactly 15 minutes to pitch your research. Focus on the core problem, why previous approaches fell short, and the insights your survey provides. Rehearse with a timer and be prepared for robust questioning from the panel.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc411',
    title: 'Organization of Programming Languages',
    courseCode: 'CSC 411',
    description: 'An in-depth analysis of programming language paradigms, compilation stages, and runtime execution models. Students explore language design choices across imperative, object-oriented, functional, and logic paradigms. Key topics include formal grammar specification (BNF/EBNF), binding times, scope rules, type systems (strong, weak, static, dynamic), memory allocation (static, stack, heap), and subprogram implementation.\n\nLearning Objectives:\n1. Classify and compare programming language paradigms with respect to execution speed, abstraction, and safety.\n2. Construct formal syntax specifications using Backus-Naur Form (BNF) and parse statements using parse trees.\n3. Analyze scoping rules, activation records, and variable-to-memory binding lifetimes.\n4. Evaluate memory management models, garbage collection algorithms, and runtime overheads.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Prof. Adebayo Babalola',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtube.com/playlist?list=PLB1enDd0fV0i5SWGe-A1YjmD8MmlGavIj&si=VBs4QYgKW0Q507Vf',
    pdfMaterials: [
      'https://docs.oracle.com/javase/specs/jls/se17/jls17.pdf',
      'https://www.gnu.org/software/bison/manual/bison.pdf',
      'https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html'
    ],
    transcript: 'Welcome to CSC 411: Organization of Programming Languages.\n\nToday, we explore the structural anatomy of programming languages and how they shape runtime performance and software reliability.\n\nWe start with Formal Syntax Specification. How do we define what makes a program "syntactically valid"? We use Context-Free Grammars (CFGs), typically represented using Backus-Naur Form (BNF). A grammar consists of a set of terminal symbols, non-terminal symbols, start symbols, and production rules. For example, a simple expression rule might state that an <expr> can be a terminal variable or another <expr> plus an <expr>. If a statement can produce more than one unique parse tree from the same grammar, the grammar is considered ambiguous. This is a critical language design defect.\n\nNext, let’s discuss Variable Bindings and Lifetimes. Binding is an association between an attribute and an entity, such as a variable name and its memory location or data type. Static binding happens before execution (at compile-time) and is fixed. Dynamic binding occurs at runtime and can change during execution. Static typing (as seen in Java) offers early safety and optimization, while dynamic typing (as seen in Python) prioritizes developer flexibility but introduces runtime validation overheads.\n\nFinally, we cover runtime memory layouts. The executable program allocates memory across three zones: the static segment for global/static variables; the stack for active function call frames (also called activation records) storing parameters, return addresses, and local variables; and the heap for dynamic allocations. Managing stack frames and heap pointer lifetimes is central to modern virtual machine design.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc412',
    title: 'System Modeling and Simulation',
    courseCode: 'CSC 412',
    description: 'An introduction to mathematical modeling and simulation techniques for analyzing complex physical and computational systems. Focuses on discrete-event simulation, queuing theory, pseudo-random number generation, statistical verification, and performance evaluation. Students learn to model queues, server loads, and network congestion to identify and resolve performance bottlenecks.\n\nLearning Objectives:\n1. Differentiate between continuous and discrete-event simulation systems.\n2. Apply queuing theory equations (such as M/M/1 and M/M/c models) to analyze queuing systems.\n3. Design and implement pseudo-random number generators (e.g., LCG) and apply uniform distribution tests.\n4. Verify and validate simulation models against real-world data distributions.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Esther Uchenna',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtu.be/Wp3jyLkfBQs?si=NUKtM7kDNwQY_yX9',
    pdfMaterials: [
      'https://simpy.readthedocs.io/en/latest/simpy_intro/index.html',
      'https://numpy.org/doc/stable/reference/random/index.html',
      'https://www.stat.berkeley.edu/~aldous/150/Goldie-Queues.pdf'
    ],
    transcript: 'Welcome to CSC 412: System Modeling and Simulation.\n\nIn this lecture, we discuss why modeling is an indispensable tool in computer science and engineering. Simulation allows us to experiment with virtual representations of systems that are either too expensive, too dangerous, or mathematically impossible to evaluate directly.\n\nLet’s start with the difference between Discrete-Event and Continuous Simulations. In a continuous simulation, system state variables change continuously over time (e.g., fluid dynamics, climate models). In a Discrete-Event Simulation (DES), state variables change only at specific, instant points in time when an "event" occurs. For example, in a bank checkout queue, the state variable "number of customers in line" changes instantly when a customer arrives or departs.\n\nNext, Queuing Theory. A queue consists of an arrival process, a queue discipline, and a service mechanism. We use Kendall’s Notation (e.g., M/M/1) to classify them. The first "M" stands for Markovian arrivals (Poisson distribution), the second "M" represents Markovian service times (exponential distribution), and "1" indicates a single server. Using Little’s Law (L = lambda * W), we can calculate the average queue size (L) based on arrival rate (lambda) and average wait time (W).\n\nFinally, we must generate random behavior to simulate real-world uncertainty. Computers cannot generate truly random numbers, so we use Linear Congruential Generators (LCG) defined by the recurrence relation: X_(n+1) = (a * X_n + c) mod m. We must carefully select multiplier "a", increment "c", and modulus "m" to maximize the generator’s period before it repeats.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc413',
    title: 'Expert Systems and Artificial Intelligence',
    courseCode: 'CSC 413',
    description: 'A study of Artificial Intelligence concepts, heuristics, knowledge representation models, and the design of rule-based Expert Systems. Topics include blind and heuristic search strategies (A*, minimax, alpha-beta pruning), propositional and first-order predicate logic, semantic networks, frame systems, production rules, and inference algorithms (forward and backward chaining).\n\nLearning Objectives:\n1. Apply and evaluate state-space search algorithms including heuristic-guided A* search.\n2. Model complex domain knowledge using predicate logic, frames, and semantic nets.\n3. Formulate production rules and implement forward and backward chaining inference cycles.\n4. Design and build a functional expert system architecture with a knowledge base, inference engine, and explanation facility.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Joseph Kalu',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtube.com/playlist?list=PLzkMouYverAJ1hQLXScQB7FSM0XOwBHLg&si=mkRGSo7LkYUJzRxt',
    pdfMaterials: [
      'https://aima.cs.berkeley.edu/slides-pdf/',
      'https://www.w3.org/TR/owl-features/',
      'https://docs.python.org/3/library/ast.html'
    ],
    transcript: 'Welcome to CSC 413: Expert Systems and Artificial Intelligence.\n\nOur focus today is on how computers can represent human knowledge and use logic to infer new facts and solve complex diagnostic or planning problems.\n\nLet’s start with state-space search. A search problem consists of a start state, transition actions, a goal test, and a path cost. Blind search strategies like Depth-First Search (DFS) or Breadth-First Search (BFS) navigate without direction. To solve complex problems, we use Heuristic Search. The A* search algorithm is highly popular because it minimizes total estimated cost: f(n) = g(n) + h(n), where g(n) is the actual cost incurred to reach node n, and h(n) is the heuristic estimate of the cost to reach the goal. If h(n) never overestimates the actual goal cost, it is considered admissible, which guarantees finding the optimal path.\n\nNow, let’s define Expert Systems. An Expert System is an AI program designed to solve complex diagnostic, design, or planning problems in a narrow domain by emulating a human expert. Its core architecture decouples knowledge from reasoning. It features three components: 1. The Knowledge Base (storing domain rules and facts). 2. The Inference Engine (the active reasoning brain). 3. The User Interface (including an explanation utility detailing "why" a recommendation was made).\n\nIn reasoning, we have two primary inference types. Forward Chaining is data-driven: it starts with a set of known facts and applies rules (IF-THEN) in a loop to infer new facts until a goal is reached. Backward Chaining is goal-driven: it starts with a hypothesis or goal, and searches backward through the rule base to verify if there are supporting facts to prove it.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc414',
    title: 'Internet and Web Technology',
    courseCode: 'CSC 414',
    description: 'An advanced exploration of internetworking architectures, web standards, protocols, and application development. Key concepts include DNS resolution, TCP/IP networking, HTTP/HTTPS transaction mechanics, client-side UI engineering (semantic HTML5, responsive CSS3, JavaScript DOM), and server-side backend architectures (RESTful APIs, session management, web caching, and security against OWASP vulnerabilities).\n\nLearning Objectives:\n1. Deconstruct the network layers, DNS lookups, and TCP/IP mechanics underlying a web request.\n2. Design and deploy modern, responsive client interfaces using CSS grids, flexbox, and dynamic DOM handlers.\n3. Construct secure RESTful APIs using standard JSON schemas and HTTP response status structures.\n4. Implement robust mitigations against common web security threats including XSS, CSRF, and SQL injections.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Funmi Alao',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtu.be/v3tybFgjJJs?si=72vIocEd5RsXoFyA',
    pdfMaterials: [
      'https://developer.mozilla.org/en-US/docs/Web/HTTP',
      'https://owasp.org/www-project-top-ten/',
      'https://html.spec.whatwg.org/multipage/'
    ],
    transcript: 'Welcome to CSC 414: Internet and Web Technology.\n\nToday, we dissect the absolute life-cycle of a web request. What actually happens when you enter a URL like "https://example.com/api/student" into your browser?\n\nFirst, the browser must find the host. It queries the local DNS cache. If not found, it sends recursive queries to the ISP resolver, root name server, TLD server, and finally the authoritative name server to resolve the domain to an IP address. Once the IP is retrieved, the browser opens a TCP socket connection, typically on port 80 for HTTP or 443 for HTTPS. For HTTPS, a TLS handshake is executed to exchange keys and establish a secure, encrypted channel.\n\nSecond, the client issues an HTTP request. This text block includes a request line (e.g., "GET /api/student HTTP/1.1"), request headers (detailing User-Agent, Accept-Type, Cookies), and an optional request body. The server processes this request and returns an HTTP response containing a three-digit status code (such as 200 OK, 301 Redirect, 401 Unauthorized, 404 Not Found, or 500 Internal Server Error) and a response body payload, usually in HTML or JSON format.\n\nThird, rendering. The browser parses the HTML and constructs the Document Object Model (DOM). It parses CSS to build the CSSOM, combines them into a Render Tree, calculates layout positions, and paints the pixels. Dynamic Javascript is executed by the JS engine (like V8) to bind event listeners and modify the DOM dynamically, providing rich client-side interactivity.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc416',
    title: 'System Analysis and Design',
    courseCode: 'CSC 416',
    description: 'A study of methodologies, tools, and paradigms for analyzing, designing, and implementing complex software-based systems. Students explore the Systems Development Life Cycle (SDLC), feasibility studies (Technical, Economic, Operational), structured analysis using Data Flow Diagrams (DFDs), and Object-Oriented analysis using Unified Modeling Language (UML) diagrams (Use Case, Class, Sequence, Activity).\n\nLearning Objectives:\n1. Conduct and document comprehensive feasibility reviews for multi-tier industrial applications.\n2. Draft hierarchical Process models (Data Flow Diagrams Levels 0, 1, and 2) showing inputs, stores, and processes.\n3. Formulate unified object-oriented models using UML diagrams to represent system structures and interactions.\n4. Design database schemas, interfaces, and architecture topologies aligning with gathered user requirements.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Prof. Innocent Eze',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtube.com/playlist?list=PL2jyS-sS0dRksreANpewiFdZVwYOXij9M&si=NPkk7U1deJj-p6S8',
    pdfMaterials: [
      'https://www.omg.org/spec/UML/2.5.1/PDF',
      'https://www.agilealliance.org/agile101/',
      'https://mermaid.js.org/intro/'
    ],
    transcript: 'Welcome to CSC 416: System Analysis and Design.\n\nBefore you write a single line of code for any major organization, you must analyze and design the solution. Systems Analysis answers the question: "What must the system do?" Systems Design answers the question: "How will the system satisfy those requirements?"\n\nWe start with the SDLC: Systems Development Life Cycle. This structured framework guides the creation of systems through planning, analysis, design, implementation, and maintenance. During the planning phase, we conduct Feasibility Studies. Economic feasibility uses Net Present Value (NPV) and Return on Investment (ROI) calculations to see if the project makes financial sense. Technical feasibility reviews if the company has the computing resources and skill set to deliver. Operational feasibility assesses if users will accept and use the system.\n\nDuring requirements gathering, we use Process Modeling. We model data movement with Data Flow Diagrams (DFDs). A Context DFD (Level 0) represents the entire system as a single process connected to external entities (the sources and sinks of data). A Level 1 DFD decomposes this context process into the main functional processes, data stores, and internal data flows.\n\nFor object-oriented projects, we use Unified Modeling Language (UML). UML consists of structural diagrams (like Class Diagrams showing fields and relations) and behavioral diagrams (like Sequence Diagrams showing the chronological interactions between actors and software objects). Defining these architectures early prevents catastrophic failures during the coding phase.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc417',
    title: 'Software Engineering',
    courseCode: 'CSC 417',
    description: 'A comprehensive exploration of software development engineering principles. Focuses on requirements engineering, software architecture design patterns, clean coding practices (SOLID principles), software testing methodologies (unit, integration, system, regression), agile project management, version control (Git), and continuous integration/continuous deployment (CI/CD) pipelines.\n\nLearning Objectives:\n1. Translate vague user requirements into measurable, structured Software Requirement Specifications (SRS).\n2. Apply SOLID design principles to construct flexible, modular, and refactorable class structures.\n3. Design rigorous, deterministic testing plans comprising unit test cases, edge cases, and boundary tests.\n4. Implement robust agile delivery cycles utilizing version control, branch rules, and code review workflows.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Kelechi Nwosu',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtube.com/playlist?list=PL_pbwdIyffslgxMVyXhnHiSn_EWTvx1G-&si=2oK5sfRAJo5EBWo1',
    pdfMaterials: [
      'https://junit.org/junit5/docs/current/user-guide/',
      'https://git-scm.com/book/en/v2',
      'https://refactoring.guru/design-patterns'
    ],
    transcript: 'Welcome to CSC 417: Software Engineering.\n\nLet’s dispel a common myth: Software Engineering is not just "coding." Coding is merely a sub-step. Software Engineering is the systematic, disciplined, quantifiable application of engineering principles to the development, operation, and maintenance of software.\n\nLet’s dive into the SOLID principles of Object-Oriented Design:\n\n1. Single Responsibility Principle (SRP): A class should have one, and only one, reason to change. If a class holds both SQL queries and PDF generation logic, it is violating SRP.\n\n2. Open/Closed Principle (OCP): Software entities should be open for extension but closed for modification. You should be able to add new features by adding new classes, not by altering existing, working code.\n\n3. Liskov Substitution Principle (LSP): Subclasses must be substitutable for their base classes without breaking the correctness of the program.\n\n4. Interface Segregation Principle (ISP): Clients should not be forced to depend on interfaces they do not use. Prefer many small, specific interfaces over a single monolithic interface.\n\n5. Dependency Inversion Principle (DIP): High-level modules should not depend on low-level modules; both should depend on abstractions.\n\nApplying these guidelines yields software that is robust, testable, and highly adaptive. In this class, we will also implement automated testing, checking your code coverage with unit testing libraries before pushing it to staging.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc418',
    title: 'Data Structure and Algorithm',
    courseCode: 'CSC 418',
    description: 'Advanced analysis of algorithmic complexity, data structures, and optimization techniques. Covers asymptotic notation (Big-O, Omega, Theta), advanced trees (AVL, Red-Black, B-Trees), graph algorithms (traversals, shortest paths, minimum spanning trees), dynamic programming, divide-and-conquer, greedy heuristics, and NP-completeness theory.\n\nLearning Objectives:\n1. Determine and prove the mathematical time and space complexity of algorithms using asymptotic notations.\n2. Design and implement complex graph algorithms including Dijkstra’s and Kruskal’s algorithms.\n3. Apply dynamic programming and divide-and-conquer paradigms to solve complex, overlapping optimization problems.\n4. Analyze AVL tree balancing techniques and calculate node balance factors during insertions.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Opeyemi Balogun',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtu.be/8hly31xKli0?si=fmIWkVr86zG1Fr1g',
    pdfMaterials: [
      'https://visualgo.net/en',
      'https://algs4.cs.princeton.edu/home/',
      'https://docs.python.org/3/tutorial/datastructures.html'
    ],
    transcript: 'Welcome to CSC 418: Advanced Data Structures and Algorithms.\n\nToday, we analyze how algorithmic efficiency dictates the limits of computational systems. If an algorithm is poorly written, no amount of raw hardware power can save it as the input size scales.\n\nWe start with Asymptotic Notation. We use Big-O notation to establish an upper bound on an algorithm’s runtime. For example, binary search operates in O(log n) time, whereas a nested-loop bubble sort operates in quadratic time, O(n^2). If n is 1 million, binary search takes ~20 operations, while bubble sort would require 1 trillion operations. The difference is immense.\n\nNext, Graph Algorithms. A graph consists of vertices and edges. To find the shortest path in a weighted graph with non-negative edge costs, we use Dijkstra’s Algorithm. Dijkstra maintains a priority queue of unvisited nodes, greedily selecting the node with the shortest tentative distance, updating its neighbors. For spanning trees—finding a tree that connects all vertices with the minimum possible total edge weight—we use Kruskal’s Algorithm, which uses a Disjoint-Set (Union-Find) data structure to greedily add the cheapest edges without forming cycles.\n\nFinally, Dynamic Programming. When a problem can be broken down into overlapping subproblems with optimal substructure, we avoid duplicate calculations by storing previous results in a table. This is called memoization or tabulating, turning exponential-time recursive processes into highly efficient linear or polynomial-time solutions.',
    isBuiltIn: true
  },
  {
    id: 'builtin-gnt411',
    title: 'Practicum',
    courseCode: 'GNT 411',
    description: 'A supervised, work-integrated learning course. Students are placed in IT corporations, software houses, telecommunications companies, or state research bureaus to acquire hands-on industry experience. Requires students to maintain a detailed technical daily logbook, submit weekly progress reports, and deliver a comprehensive final technical thesis and presentation detailing their contributions and achievements.\n\nLearning Objectives:\n1. Apply theoretical computer science knowledge to solve industry-level system, database, or network challenges.\n2. Master agile software development, code reviews, and enterprise collaboration technologies.\n3. Document daily professional contributions and draft clear, objective technical reports.\n4. Present and defend technical work before academic evaluators during industrial training defense panels.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Prof. Olumide Johnson',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    pdfMaterials: [
      'https://scrumguides.org/scrum-guide.html',
      'https://docs.github.com/en/get-started/quickstart',
      'https://agilemanifesto.org/'
    ],
    transcript: 'Welcome to GNT 411: Practicum. This represents your industrial work-integrated training.\n\nDuring your industrial placement, you are an ambassador of our computer science department. You will be exposed to real-world software engineering pipelines, version-control strategies, client requests, server deployments, and hardware architectures.\n\nYou must keep a precise, hand-written or digital logbook of daily activities. Every single day, you are required to document: 1. Your department and active technical section. 2. Specific tasks completed (e.g., debugged responsive layouts, integrated RESTful authentication endpoints, configured firewalls, seeded databases). 3. Specific tools or technologies utilized (e.g., React, Git, PostgreSQL, Nginx, Docker).\n\nYour industry supervisor must sign off on your logbook every week. When you return to campus, you must submit a highly detailed technical report summarizing your projects, and deliver an oral defense before a panel of internal and external examiners. This practicum carries substantial credit units and is critical to your professional growth.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc421',
    title: 'Data Communication and Computer Networks',
    courseCode: 'CSC 421',
    description: 'An exploration of computer networking architectures, network topologies, transmission media, and communication protocols. Focuses on the OSI 7-layer reference model, TCP/IP stack, physical layer signaling, error control algorithms (CRC, parity), network routing protocols (RIP, OSPF, BGP), transport protocols (TCP congestion control, UDP), and IP addressing (CIDR, Variable Length Subnet Masking - VLSM).\n\nLearning Objectives:\n1. Contrast the structural divisions, functions, and standard protocols of the OSI 7-layer and TCP/IP reference models.\n2. Apply Variable Length Subnet Masking (VLSM) algorithms to optimize address allocation for multi-segment networks.\n3. Compute Cyclic Redundancy Checks (CRC) to verify frame transmission integrity.\n4. Analyze congestion control window parameters and routing metrics in global internetworking.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Amina Yusuf',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtube.com/playlist?list=PLiBvgS5MGf05_0mitNoB3fi_RYH0s_0B9&si=EoH3Fe0T25pGobJV',
    pdfMaterials: [
      'https://tools.ietf.org/html/rfc793',
      'https://tools.ietf.org/html/rfc791',
      'https://www.wireshark.org/docs/'
    ],
    transcript: 'Welcome to CSC 421: Data Communication and Computer Networks.\n\nIn this lecture, we examine the structural framework of global communications. How does a single bit of data travel halfway across the world to its destination? We partition these complex processes into the OSI 7-Layer Reference Model:\n\n1. Physical Layer: Transmits raw, unstructured bit streams over physical media (cables, fiber, wireless).\n\n2. Data Link Layer: Groups bits into frames, handles physical MAC addresses, and resolves channel access and transmission errors (using checksums or CRC).\n\n3. Network Layer: Manages logical addressing and routing across sub-networks. This is where IP (Internet Protocol) and routers operate.\n\n4. Transport Layer: Establishes end-to-end reliability via TCP (Transmission Control Protocol) using three-way handshakes and sliding window congestion control, or speed via UDP (User Datagram Protocol).\n\n5. Session Layer: Manages communication sessions and active connection states between applications.\n\n6. Presentation Layer: Formats, encrypts, and compresses data (e.g., SSL/TLS, JSON format conversions).\n\n7. Application Layer: Direct interface for user applications (e.g., HTTP, DNS, SMTP).\n\nUnderstanding these layers enables you to isolate and troubleshoot network faults, design robust architectures, and configure optimal protocols.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc423',
    title: 'Database Design and Management',
    courseCode: 'CSC 423',
    description: 'An advanced study of database systems, relational database modeling, and schema normalization. Topics include Entity-Relationship Diagrams (ERDs), logical schema mappings, SQL DDL/DML, normal forms (1NF, 2NF, 3NF, BCNF) to reduce data redundancies, transaction processing, concurrency control (locks, timestamping), ACID properties, and query optimization.\n\nLearning Objectives:\n1. Design relational schemas and represent business domains using Entity-Relationship Diagrams (ERDs) with cardinality.\n2. Apply normalization theory to decompose redundant, anomalous database relations into 3rd Normal Form (3NF).\n3. Construct advanced, nested SQL queries involving aggregates, inner/outer joins, and window functions.\n4. Explain ACID properties and database locking protocols for robust transactional processing.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Emeka Okafor',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtu.be/ztHopE5Wnpc?si=eskyeDise_86eEMn',
    pdfMaterials: [
      'https://www.postgresql.org/docs/current/',
      'https://sqlite.org/docs.html',
      'https://www.w3schools.com/sql/'
    ],
    transcript: 'Welcome to CSC 423: Database Design and Management.\n\nToday, we study Database Normalization. Why do we normalize? We do so to eliminate update, deletion, and insertion anomalies, reducing data redundancies while maintaining relational integrity.\n\nLet’s review the classic Normal Forms:\n\nFirst Normal Form (1NF) requires that all domain attributes contain only atomic (indivisible) values, and that there are no repeating groups or nested tables.\n\nSecond Normal Form (2NF) is achieved if a table is in 1NF and every non-prime attribute is fully functionally dependent on the primary key. If you have a composite primary key (e.g., StudentID, CourseCode), any attribute that depends on only one of those keys must be split into a separate table to remove partial dependencies.\n\nThird Normal Form (3NF) requires 2NF and that no non-prime attribute is transitively dependent on the primary key. In other words, non-prime fields cannot rely on other non-prime fields that depend on the primary key. If "LecturerOffice" depends on "LecturerName", which in turn depends on "CourseCode", we have a transitive dependency. We must extract Lecturer Details to a dedicated table.\n\nAchieving 3NF guarantees your relational database remains clean, compact, and free from logical inconsistencies.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc425',
    title: 'Operational Research',
    courseCode: 'CSC 425',
    description: 'An introduction to mathematical modeling, linear optimization, and decision theory. Focuses on formulating real-world scheduling, logistics, and resource allocation problems as Linear Programming (LP) models. Covers the graphical method, the Simplex Method, duality, transportation models, assignment algorithms, and critical path analysis (PERT/CPM).\n\nLearning Objectives:\n1. Formulate complex industrial optimization problems as mathematical Linear Programs.\n2. Solve multi-variable Linear Programs using the algebraic iterative Simplex Method.\n3. Resolve transportation and assignment models using techniques like the Vogel Approximation Method.\n4. Calculate early start, late finish, total slack, and critical paths for scheduling network graphs.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Dr. Tariq Ibrahim',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtube.com/playlist?list=PLgA4wLGrqI-ll9OSJmR5nU4lV4_aNTgKx&si=DIt1sJdcubwoOsfG',
    pdfMaterials: [
      'https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linprog.html',
      'https://pulp.readthedocs.io/en/latest/',
      'https://math.mit.edu/~goemans/18310S15/lpnotes.pdf'
    ],
    transcript: 'Welcome to CSC 425: Operational Research.\n\nOperational Research is the science of decision making. In computing and business, our resources (time, money, servers, labor) are strictly limited. We use linear optimization to find the best possible outcome (such as maximizing profit or minimizing transit delay) under these constraints.\n\nA Linear Programming model has three key parts: 1. Decision Variables (the quantities we want to determine, e.g., x1, x2). 2. Objective Function (a mathematical expression we want to maximize or minimize). 3. Constraints (linear inequalities representing resource limits).\n\nIf we have only two decision variables, we can plot the constraints on a 2D plane to find the Feasible Region. The fundamental theorem of linear programming states that the optimal solution always lies at one of the corner vertices. For three or more variables, we use the Simplex Method. The Simplex algorithm starts at a corner vertex and systematically moves along the boundaries of the feasible region polyhedron, always climbing in the direction of the objective function, until it reaches the optimal vertex.\n\nWe will also examine project scheduling using PERT (Program Evaluation and Review Technique) and CPM (Critical Path Method) to calculate slack times and identify critical sequences in software project management.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc428',
    title: 'Information Technology Law',
    courseCode: 'CSC 428',
    description: 'An overview of the legal, regulatory, and ethical landscapes of digital technologies. Topics cover cybercrime legislation (with deep focus on the Nigerian Cybercrimes Act 2015), data privacy standards (NDPR, GDPR), intellectual property frameworks (software copyrights, patents, trademarks), e-commerce contracts, electronic signatures, and digital forensic compliance.\n\nLearning Objectives:\n1. Analyze compliance criteria for collecting and processing user data under the Nigeria Data Protection Regulation (NDPR).\n2. Differentiate between copyright, patent, and trade secret protections for software developments.\n3. Evaluate cyber offenses, electronic signatures, and corporate liabilities under the Cybercrimes Act 2015.\n4. Design secure, legally compliant user onboarding, consent, and data retention workflows.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Prof. Helen Nwachukwu',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    videoLink: 'https://youtu.be/9HOpanT0GRs?si=R_dPMrnV9ej8O4Ky',
    pdfMaterials: [
      'https://ndpb.gov.ng/',
      'https://gdpr-info.eu/',
      'https://opensource.org/licenses'
    ],
    transcript: 'Welcome to CSC 428: Information Technology Law.\n\nAs computer scientists and developers, you do not operate in a legal vacuum. The applications you write, the databases you host, and the security systems you audit are governed by local and international statutes.\n\nLet’s start with Data Privacy. The Nigeria Data Protection Regulation (NDPR) regulates the processing of personal data. Under the NDPR, data collection must be based on a lawful purpose, with explicit and informed consent. Data must be secured against breaches, and users maintain the right to object to processing, access their records, or demand deletion (the "right to be forgotten"). Companies must appoint a Data Protection Officer (DPO) and undergo annual audits if they handle large datasets.\n\nNext, the Cybercrimes (Prohibition, Prevention, etc.) Act 2015. This act establishes the legal framework for prosecuting electronic crimes in Nigeria. It penalizes unauthorized system access ("hacking"), system interference, identity theft, electronic fraud, cybersquatting, and spamming. It also mandates that financial and telecom service providers retain traffic logs to facilitate cyber investigation.\n\nLastly, Intellectual Property (IP). Software code is automatically protected under Copyright Law as a "literary work" from the moment it is written. However, copyright only covers the literal code expression, not the underlying ideas. To protect innovative processes or novel algorithms, developers sometimes seek patents, though software patentability varies significantly across jurisdictions.',
    isBuiltIn: true
  },
  {
    id: 'builtin-csc499',
    title: 'Project',
    courseCode: 'CSC 499',
    description: 'The final-year capstone design course. Students individually design, develop, test, and document a substantial computing or software system to solve a real-world problem. Under supervisor guidance, students submit a five-chapter research thesis (Introduction, Literature Review, System Methodology, Implementation, and Conclusion) and defend their system before a panel of external examiners.\n\nLearning Objectives:\n1. Apply software engineering paradigms (agile, structured, waterfall) to build a robust computing prototype.\n2. Compose a comprehensive, five-chapter academic thesis detailing the system’s design and deployment.\n3. Conduct rigorous testing protocols including functional, performance, and unit-level verifications.\n4. Defend technical work, demonstrate operational software, and justify design choices to external examiners.',
    level: '400 Level',
    instructorId: 'system-builtin',
    lecturerName: 'Prof. Olumide Johnson',
    createdAt: '2026-06-24T00:00:00.000Z',
    students: [],
    pdfMaterials: [
      'https://www.overleaf.com/learn',
      'https://www.ieee.org/conferences/publishing/templates.html',
      'https://github.com/readme'
    ],
    transcript: 'Welcome to CSC 499: Capstone Project. This is the ultimate milestone of your Computer Science degree.\n\nYour capstone project is an individual effort. It tests your ability to apply all of the theoretical and practical knowledge you’ve gathered over the last four years to resolve a concrete problem in computing.\n\nYour written project thesis must follow a strict five-chapter format:\n\nChapter 1: Introduction. Establishes the background, problem statement, research questions, project objectives, and structural scope of study.\n\nChapter 2: Literature Review. Reviews existing academic work, historical solutions, and theoretical technologies (e.g., comparing databases, APIs, or AI models).\n\nChapter 3: Research Methodology & System Design. Details your system specifications, functional/non-functional requirements, and design UML models (Class, Use Case, Sequence, ERDs) along with network schemas.\n\nChapter 4: Implementation and Results. Describes your development tools, server architectures, database configurations, unit testing results, and features screenshots of the working UI.\n\nChapter 5: Summary, Conclusion, and Recommendations. Summarizes findings, addresses limitations, and proposes future enhancements.\n\nDuring your final defense, you will have 10 minutes to present your slides and 5 minutes to run a live demonstration of your software. Ensure your code is thoroughly tested, seed data is ready, and your deployment is fully operational.',
    isBuiltIn: true
  }
];

export const BUILTIN_COURSES: Course[] = BUILTIN_COURSES_RAW.map(course => ({
  ...course,
  pdfMaterials: undefined, // Replace external links with internal notes
  lectureNotes: BUILTIN_LECTURE_NOTES[course.courseCode] || []
}));

export const BUILTIN_ASSIGNMENTS: Assignment[] = [
  {
    id: 'builtin-assign-csc401',
    courseId: 'builtin-csc401',
    courseName: 'Seminar',
    title: 'Research Proposal and Literature Matrix',
    description: 'Draft a three-page Research Proposal on a contemporary Computer Science topic (e.g., Federated Learning, Decentralized Identity, edge computing security). Your submission must contain: 1. A clear Problem Statement highlighting the research gap. 2. A structured Literature Matrix reviewing at least 5 peer-reviewed journal papers (published after 2022), summarizing their specific methodologies, results, and limitations. 3. A list of references strictly formatted in the IEEE style.',
    dueDate: '2026-11-15',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Chidi Egwu',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc411',
    courseId: 'builtin-csc411',
    courseName: 'Organization of Programming Languages',
    title: 'BNF Grammars and Variable Scoping Exercises',
    description: 'Complete the following theoretical exercises: 1. Write a formal context-free grammar in Backus-Naur Form (BNF) that generates all valid decimal floating-point numbers in scientific notation (e.g., -3.14e+2, 0.5e-4). 2. Construct a pseudo-code block containing nested function declarations and global/local variables. Tracing step-by-step, determine the values printed by variables under Static Scoping and Dynamic Scoping. Explain your call-stack execution flow clearly.',
    dueDate: '2026-11-20',
    lecturerId: 'system-builtin',
    lecturerName: 'Prof. Adebayo Babalola',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc412',
    courseId: 'builtin-csc412',
    courseName: 'System Modeling and Simulation',
    title: 'Linear Congruential Generator & M/M/1 Router Simulation',
    description: '1. Given a Linear Congruential Generator (LCG) with parameters: multiplier a = 13, increment c = 43, modulus m = 128, and seed X0 = 5. Calculate the first 10 pseudo-random numbers generated. Determine the period of this generator. 2. Solve the following queuing problem: A computer router receives packets at an average rate of 45 packets/second (Poisson arrivals). The router processes packets at an average rate of 60 packets/second (exponential service times). Calculate: a) Router utilization factor. b) Average number of packets in the router. c) Average delay spent in the router.',
    dueDate: '2026-11-25',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Esther Uchenna',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc413',
    courseId: 'builtin-csc413',
    courseName: 'Expert Systems and Artificial Intelligence',
    title: 'Heuristic Search Admissibility and Backward Chaining Proofs',
    description: '1. Prove mathematically that if a heuristic h(n) is admissible (never overestimates the cost), the A* search algorithm is guaranteed to find the optimal path. 2. Given a medical diagnostics rule base consisting of 6 production rules relating to malaria and typhoid indicators (e.g., fever, headache, high pulse, positive blood smear). Trace the step-by-step inference actions of a Backward Chaining engine tasked with proving the goal: "diagnose_malaria(Patient)". Show the goal-stack states at each rule check.',
    dueDate: '2026-11-30',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Joseph Kalu',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc414',
    courseId: 'builtin-csc414',
    courseName: 'Internet and Web Technology',
    title: 'RESTful API Schema Design and OWASP Mitigation Plan',
    description: '1. Design a complete RESTful API specification for a university Course Registration system. Provide the JSON request and response schemas for 4 endpoints: registering a course (POST), listing registered courses (GET), updating student profiles (PUT), and dropping a course (DELETE). Specify standard HTTP response codes (200, 201, 400, 401, 404, 500) for all. 2. For a provided vulnerable login form, write a detailed technical audit report outlining how Cross-Site Scripting (XSS) and SQL Injection are executed, and write secure, parameterized Node.js/Typescript code blocks to fully remediate them.',
    dueDate: '2026-12-05',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Funmi Alao',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc416',
    courseId: 'builtin-csc416',
    courseName: 'System Analysis and Design',
    title: 'UML Modeling and Data Flow Diagrams for e-Portal',
    description: 'Analyze, design, and document an online Student e-Portal system. Your submission must include: 1. A Context Data Flow Diagram (DFD Level 0) and a detailed DFD Level 1 highlighting at least 4 processes (course registration, hostel allocation, fee payment, grade query). 2. A comprehensive UML Class Diagram showing fields, access modifiers, methods, and relationships (association, composition, inheritance). 3. A Sequence Diagram modeling the chronological student login and authentication loop.',
    dueDate: '2026-12-10',
    lecturerId: 'system-builtin',
    lecturerName: 'Prof. Innocent Eze',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc417',
    courseId: 'builtin-csc417',
    courseName: 'Software Engineering',
    title: 'SOLID Refactoring and Deterministic Unit Testing',
    description: '1. You are given a monolithic class "UserManager" that establishes raw database connections, performs user validation, writes audit logs to disk, and sends SMTP notifications. Refactor this class into a set of modular, single-responsibility components adhering strictly to the SOLID design principles. Show your refactored classes in TypeScript. 2. Write 5 unit test cases using mock dependencies for a core system component (e.g., a checkout calculator). For each test case, define: the purpose, input inputs, mock returns, expected output, and assertion checks.',
    dueDate: '2026-12-15',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Kelechi Nwosu',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc418',
    courseId: 'builtin-csc418',
    courseName: 'Data Structure and Algorithm',
    title: 'Dijkstra Routing and AVL Tree Balancing/Rotations',
    description: '1. Given a weighted graph representing network routers in 7 campus zones with their respective delay costs (e.g., Host -> Router A -> Router B -> Server). Manually trace Dijkstra’s Shortest Path algorithm to find the lowest-cost path from the Host to the Server. Construct your step-by-step distance table. 2. Given a sequence of keys: [45, 68, 90, 23, 11, 40, 50, 48]. Insert them one-by-one into an initially empty Binary Search Tree. At each step where a balance factor exceeds +/-1, calculate balance factors, identify the imbalance type (LL, RR, LR, RL), draw the tree, and show the rotations required to balance it.',
    dueDate: '2026-12-20',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Opeyemi Balogun',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-gnt411',
    courseId: 'builtin-gnt411',
    courseName: 'Practicum',
    title: 'Technical Logbook Draft & Industry Stack Analysis',
    description: 'Submit an introductory mid-placement technical brief including: 1. Profile of your host company (infrastructure, business domain, scale). 2. Detailed architectural analysis of your company’s technology stack (e.g., front-end frameworks, databases, servers, cloud hosting providers). 3. A draft week of five consecutive logbook entries detailing specific engineering challenges you participated in solving, the troubleshooting steps you executed, and the tools utilized.',
    dueDate: '2026-10-30',
    lecturerId: 'system-builtin',
    lecturerName: 'Prof. Olumide Johnson',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc421',
    courseId: 'builtin-csc421',
    courseName: 'Data Communication and Computer Networks',
    title: 'VLSM IP Subnetting Design and CRC Verification',
    description: '1. A software firm is allocated the network address block 172.16.0.0/20. Design a Variable Length Subnet Masking (VLSM) subnet plan to support 4 subnetworks: Subnet Alpha (1,000 hosts), Subnet Beta (500 hosts), Subnet Gamma (250 hosts), and Subnet Delta (100 hosts). Provide the network address, subnet mask (in slash and decimal formats), usable IP address range, and broadcast address for each subnet. 2. A frame containing message M = 1101011011 is to be transmitted. Given the generator polynomial G(x) = x^4 + x + 1 (binary pattern 10011). Calculate the transmitted frame code using Cyclic Redundancy Check (CRC). Show your binary long division steps.',
    dueDate: '2027-03-15',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Amina Yusuf',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc423',
    courseId: 'builtin-csc423',
    courseName: 'Database Design and Management',
    title: 'Normalization to 3NF and SQL Join Queries',
    description: '1. You are given an unnormalized, flat spreadsheet relation detailing invoice records (InvoiceNo, InvoiceDate, CustomerID, CustomerName, CustomerAddress, ItemCode, ItemDescription, UnitPrice, Quantity, SubTotal). Step-by-step, normalize this table into 1NF, 2NF, and 3NF. Show the fields, primary keys, and foreign keys for all resulting tables. 2. Given a database schema containing tables: Students, Enrolled, and Grades. Write ANSI-SQL compliant queries to: a) List the top 10 students by GPA who have enrolled in more than 3 courses. b) Group course averages, showing only courses where average is below 45% (use HAVING).',
    dueDate: '2027-03-20',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Emeka Okafor',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc425',
    courseId: 'builtin-csc425',
    courseName: 'Operational Research',
    title: 'Simplex Tabular Iteration and PERT Critical Path Project',
    description: '1. Solve the following Linear Program using the tabular Simplex Method: Maximize Z = 4x1 + 6x2 under constraints: x1 + x2 <= 40; 2x1 + x2 <= 60; x1, x2 >= 0. Show the initial simplex tableau, pivot element identification, and intermediate tableau transformations. State final values for x1, x2, and Z. 2. A construction project contains 9 activities (A through I) with known dependencies and three duration estimates (optimistic, pessimistic, most likely). Calculate the expected duration and variance for each. Draw the project network diagram, calculate slack times, and identify the Critical Path.',
    dueDate: '2027-03-25',
    lecturerId: 'system-builtin',
    lecturerName: 'Dr. Tariq Ibrahim',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc428',
    courseId: 'builtin-csc428',
    courseName: 'Information Technology Law',
    title: 'NDPR Compliance Case Review and Software Copyright analysis',
    description: 'Read the provided case study of a financial services application that collects user names, phone numbers, BVNs, and credit histories, storing them unencrypted on a shared public drive. Draft a professional 1,500-word regulatory compliance report detailing: 1. Specific data processing violations under the Nigeria Data Protection Regulation (NDPR). 2. Potential corporate and individual liabilities under the Cybercrimes Act 2015. 3. Detailed technical and administrative security recommendations to achieve compliance. 4. A theoretical copyright and licensing analysis advising on whether to release their proprietary hashing library under copyright, patents, or an open-source license.',
    dueDate: '2027-03-30',
    lecturerId: 'system-builtin',
    lecturerName: 'Prof. Helen Nwachukwu',
    createdAt: '2026-06-24T00:00:00.000Z'
  },
  {
    id: 'builtin-assign-csc499',
    courseId: 'builtin-csc499',
    courseName: 'Project',
    title: 'Chapters 1 to 3 Thesis Draft and UML Schemas',
    description: 'Submit a comprehensive academic draft containing the first three chapters of your Capstone Project thesis: Chapter 1 (Introduction, Problem Statement, Objectives, Scope), Chapter 2 (Literature Review, comparative matrices of current solutions, underlying frameworks), and Chapter 3 (Methodology, system specifications, database schemas, and complete UML modeling diagrams including Class, Use Case, and Sequence Diagrams). All references must be strictly formatted in IEEE format.',
    dueDate: '2027-04-15',
    lecturerId: 'system-builtin',
    lecturerName: 'Prof. Olumide Johnson',
    createdAt: '2026-06-24T00:00:00.000Z'
  }
];
