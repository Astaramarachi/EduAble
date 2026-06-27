import { LectureNoteSection } from '../types';

export const BUILTIN_LECTURE_NOTES: Record<string, LectureNoteSection[]> = {
  'CSC 401': [
    {
      title: 'Section 1: Academic Research Foundations & Topic Selection',
      content: `### 1.1 Defining Academic Research
Academic research in Computer Science is a systematic investigation aimed at discovering new facts, validating existing theories, or developing novel systems, algorithms, or methodologies. Unlike general writing, academic research must be rigorous, reproducible, and contribute to the broader body of computer science knowledge.

### 1.2 The Topic Selection Funnel
Choosing a seminar topic is a critical first step. A common mistake is selecting a topic that is too broad (e.g., "Artificial Intelligence in Medicine"). An effective topic should follow a funnel approach:
1. **Broad Domain:** Machine Learning
2. **Sub-field:** Federated Learning
3. **Target Issue:** Privacy leaks during client model updates
4. **Focused Topic:** "A Survey of Security Protocols and Differential Privacy in Decentralized Federated Learning Systems"

### 1.3 Characteristics of a Good Research Topic
- **Relevance:** Addresses a current and active challenge in the technology field.
- **Feasibility:** Resources, datasets, and literature are accessible to the student.
- **Specificity:** Deals with a narrow, defined problem rather than generic summaries.`
    },
    {
      title: 'Section 2: Systematic Literature Reviews',
      content: `### 2.1 What is a Literature Review?
A literature review is not a chronological list of summaries. It is a critical synthesis of existing peer-reviewed publications. Your goal is to identify trends, compare methodologies, highlight contradictions, and locate research gaps (areas where existing research is insufficient).

### 2.2 Using Academic Repositories
Always utilize peer-reviewed, high-impact repositories:
- **IEEE Xplore:** Excellent for hardware, networking, and applied engineering.
- **ACM Digital Library:** Great for theoretical computer science and software systems.
- **Google Scholar:** Broad coverage of all scientific publications.

### 2.3 Creating a Literature Matrix
To organize your findings, compile a literature matrix with the following columns:
1. **Author & Year:** e.g., (Okafor et al., 2024)
2. **Core Problem:** The specific challenge addressed.
3. **Proposed Methodology:** Algorithms, architectures, or frameworks used.
4. **Key Contributions:** What they successfully achieved or proved.
5. **Limitations:** Flaws, computational overheads, or assumptions that limit applicability.`
    },
    {
      title: 'Section 3: Technical Writing and Presentation Skills',
      content: `### 3.1 Structuring a Seminar Paper
A professional technical report typically follows IEEE/ACM conventions:
- **Abstract:** A 150-250 word summary of the problem, approach, and main findings.
- **Introduction:** Introduces the background, state of the art, and paper outline.
- **Literature Review:** The core survey grouping previous work into thematic areas.
- **Comparative Analysis:** A dedicated section or table comparing existing systems.
- **Conclusion & Future Directions:** Summarizes findings and suggests next steps.
- **References:** Formatted strictly in the IEEE style (e.g., [1] A. Author, "Title," Journal, vol. 1, 2026).

### 3.2 Visual & Structural Best Practices
- Use active, objective, third-person language.
- Avoid vague terms like "very fast" or "extremely secure"; use quantified data (e.g., "reduced latency by 14.5%").
- Create neat diagrams to represent architecture models.

### 3.3 Mastering the 15-Minute Defense
When presenting to the faculty panel:
- **Slide 1-3:** Problem statement and why existing work falls short.
- **Slide 4-8:** Your comparative analysis of state-of-the-art solutions.
- **Slide 9-11:** Key insights, lessons learned, and the identified gaps.
- **Slide 12:** Clear conclusions.
- **Rule of Thumb:** Use brief talking points on slides, not dense paragraphs. Keep eye contact with the evaluators.`
    }
  ],
  'CSC 411': [
    {
      title: 'Section 1: Programming Language Paradigms',
      content: `### 1.1 What is a Programming Paradigm?
A programming paradigm is a fundamental style or approach to computer programming. It dictates how programs are structured, how execution is conceptualized, and how state changes are managed.

### 1.2 Core Paradigms
- **Imperative/Procedural:** Focuses on *how* to calculate. Code consists of sequences of statements that modify mutable state (e.g., C, Fortran).
- **Object-Oriented (OOP):** Models software as objects combining state (attributes) and behavior (methods). Principles include encapsulation, inheritance, and polymorphism (e.g., Java, C++).
- **Functional:** Treats computation as the evaluation of mathematical functions, avoiding mutable state and side effects. Uses first-class, higher-order functions (e.g., Haskell, Lisp).
- **Logic:** Declarative style focusing on *what* the problem is. Programs are composed of facts and logical rules, and execution is an inference process (e.g., Prolog).

### 1.3 Trade-offs in Paradigm Design
- **Imperative:** High performance and close control of hardware, but prone to concurrency errors and hard-to-track side effects.
- **Functional:** High mathematical safety, easier parallel processing, but potentially higher memory consumption due to immutability.`
    },
    {
      title: 'Section 2: Formal Syntax Specification (BNF/EBNF)',
      content: `### 2.1 Formal Grammars
A programming language’s syntax is specified formally using Context-Free Grammars (CFGs). A grammar $G$ consists of:
- **Terminals ($T$):** The literal characters or tokens of the language (e.g., \`if\`, \`+\`, \`数字\`).
- **Non-terminals ($N$):** Syntactic variables representing structures (e.g., \`<expr>\`, \`<statement>\`).
- **Production Rules ($P$):** Rules defining how non-terminals expand.
- **Start Symbol ($S$):** The primary non-terminal starting point.

### 2.2 Backus-Naur Form (BNF)
BNF is a meta-language used to describe syntax. The symbol \`::=\` means "is defined as", and \`|\` denotes alternatives.
\`\`\`bnf
<expr> ::= <expr> + <term> | <term>
<term> ::= <term> * <factor> | <factor>
<factor> ::= ( <expr> ) | id
\`\`\`

### 2.3 Syntax Trees and Ambiguity
- **Parse Tree:** A hierarchical representation of the derivation of a string.
- **Ambiguity:** A grammar is ambiguous if a single string can produce two or more distinct parse trees. Ambiguity must be resolved (e.g., by establishing operator precedence rules) to ensure compiler predictability.`
    },
    {
      title: 'Section 3: Bindings, Scope, and Runtime Memory Models',
      content: `### 3.1 Variable Bindings and Lifetimes
- **Binding:** An association between an attribute and an entity (e.g., binding a data type to a variable name).
- **Static Binding:** Happens before runtime (at compile-time) and remains unchanged (e.g., static types in Java).
- **Dynamic Binding:** Happens during execution and can change (e.g., dynamic types in Python).

### 3.2 Scoping Rules
- **Static/Lexical Scope:** Scoping is determined at compile-time based on nesting in the source code. Most modern languages use static scoping.
- **Dynamic Scope:** Scoping is determined at runtime based on the call stack. Prone to errors but highly flexible.

### 3.3 Runtime Memory Layout
When a program runs, its memory space is divided into distinct regions:
1. **Code (Text) Segment:** Stores compiled machine instructions (read-only).
2. **Static/Global Segment:** Stores global variables and static fields initialized before runtime.
3. **The Stack:** Manages active function call records (activation records). Stores local variables, return addresses, and parameters. Works in Last-In-First-Out (LIFO) order.
4. **The Heap:** Used for dynamic, developer-managed memory allocations. Pro-active memory management (or automated Garbage Collection) is required here to prevent memory leaks.`
    }
  ],
  'CSC 412': [
    {
      title: 'Section 1: Foundations of System Modeling and Simulation',
      content: `### 1.1 What is Simulation?
Simulation is the process of designing a mathematical or logical model of a real system and conducting experiments with it on a computer to understand system behavior or evaluate performance strategies under various operating conditions.

### 1.2 Continuous vs. Discrete-Event Simulation
- **Continuous Simulation:** State variables change continuously and smoothly over time. Modeled using differential equations (e.g., modeling heat dissipation in a CPU, airflow over a wing).
- **Discrete-Event Simulation (DES):** State variables change instantaneously only at discrete points in time. These points are triggered by "events" (e.g., packet arrival in a network router, customer checking out at a supermarket register).

### 1.3 Key Elements of a DES Model
- **Entities:** Objects that flow through the system (e.g., customers, packets).
- **Attributes:** Unique properties of entities (e.g., file size, priority level).
- **Resources:** System elements that provide service to entities (e.g., servers, CPU cores).
- **Events:** Incidents that trigger a change in the state of the system.`
    },
    {
      title: 'Section 2: Queuing Theory and Performance Metrics',
      content: `### 2.1 Queuing System Structure
A queuing system is characterized by:
- **Arrival Pattern:** How entities arrive (typically represented by a Poisson distribution, reflecting independent random arrivals).
- **Service Mechanism:** How quickly servers process requests (typically represented by an Exponential distribution).
- **Queue Discipline:** The order of service (e.g., FIFO, LIFO, Priority).

### 2.2 Kendall's Notation
Queues are classified using the shorthand notation $A/B/c/K$, where:
- **$A$:** Probability distribution of arrival times (e.g., $M$ for Markovian/Poisson).
- **$B$:** Probability distribution of service times (e.g., $M$ for Exponential).
- **$c$:** Number of parallel server channels.
- **$K$:** System capacity limit (omitted if infinite).
- *Example:* An $M/M/1$ queue describes a system with Poisson arrivals, exponential service, and a single server.

### 2.3 Little's Law
A fundamental relation in queuing theory:
$$L = \\lambda W$$
Where:
- $L$ = Average number of entities in the system.
- $\\lambda$ = Arrival rate of entities.
- $W$ = Average time an entity spends in the system.`
    },
    {
      title: 'Section 3: Random Number Generation & Verification',
      content: `### 3.1 Pseudo-Random Numbers
True random numbers are difficult to generate algorithmically. Computers generate *pseudo-random* numbers using deterministic algorithms that produce sequences mimicking statistical randomness.

### 3.2 Linear Congruential Generators (LCG)
The most classic pseudo-random number generator is the LCG, defined by the recurrence relation:
$$X_{n+1} = (a X_n + c) \\pmod m$$
Where:
- $X_n$ = Current state/seed.
- $a$ = Multiplier.
- $c$ = Increment.
- $m$ = Modulus (defines maximum sequence period).

### 3.3 Statistical Tests for Randomness
Every random number generator must undergo rigorous tests to verify properties:
- **Uniformity Test (Chi-Square Test):** Ensures that generated numbers are uniformly distributed across the interval $[0, 1)$.
- **Independence Test (Runs Test):** Confirms that there is no predictable correlation or pattern between consecutive numbers in the sequence.`
    }
  ],
  'CSC 413': [
    {
      title: 'Section 1: Intelligent Agents and Heuristic Search',
      content: `### 1.1 Artificial Intelligence Defined
Artificial Intelligence (AI) is the study of how to build computers and software that are capable of intelligent behavior—rational thinking, problem-solving, and adapting based on experiences.

### 1.2 State Space Search
Many problems in AI are modeled as state-spaces:
- **States:** All possible configurations of the problem environment.
- **Initial State:** Where the search starts.
- **Actions:** Moves that transition the system from one state to another.
- **Goal Test:** Condition that identifies a target state.

### 1.3 A* Heuristic Search
Blind search algorithms (like Breadth-First or Depth-First Search) are slow for large spaces. A* search uses heuristics to guide the search. The algorithm minimizes total estimated cost:
$$f(n) = g(n) + h(n)$$
Where:
- $g(n)$ = Actual cost incurred from the start state to reach node $n$.
- $h(n)$ = Estimated heuristic cost from node $n$ to the goal.
- **Admissibility:** A heuristic is admissible if it never overestimates the actual cost to reach the goal. Admissibility guarantees that A* will find the mathematically optimal path.`
    },
    {
      title: 'Section 2: Knowledge Representation Models',
      content: `### 2.1 The Knowledge Principle
An AI system cannot reason about concepts it cannot represent. Knowledge representation is the study of how formal logic, rules, and symbols can capture real-world domain knowledge.

### 2.2 Representation Structures
- **Predicate Logic (First-Order Logic):** Represents objects, properties, and relations using quantifiers (e.g., $\\forall x \\text{ Student}(x) \\implies \\text{Strives}(x)$).
- **Semantic Networks:** Graphic representation showing entities as nodes and relationships as labeled directed edges (e.g., "Apple" -- \`is_a\` --> "Fruit").
- **Frames:** Record-like structures representing stereotypical situations or entities. Frames contain "slots" that hold attributes and values.
- **Production Rules:** Rules written in an IF-THEN structure that link preconditions to consequences:
  - *Example:* IF \`patient_fever == high\` AND \`throat_swab == positive\` THEN \`diagnosis = strep_throat\`.`
    },
    {
      title: 'Section 3: Expert Systems and Inference Engines',
      content: `### 3.1 Expert Systems Architecture
An Expert System emulates the decision-making ability of a human expert in a narrow domain. Key components:
1. **Knowledge Base:** Holds domain rules and facts.
2. **Inference Engine:** Applies rules to active facts to deduce new insights or recommendations.
3. **Explanation Facility:** Explains the reasoning chain (tells the user *how* and *why* a conclusion was reached).

### 3.2 Reasoning: Chaining Methods
The inference engine operates in two directions:
- **Forward Chaining (Data-Driven):** Starts with known facts, matches rules, and derives new facts in a loop until a goal is reached.
- **Backward Chaining (Goal-Driven):** Starts with a hypothesis (goal), finds rules that can conclude this hypothesis, and recursively attempts to prove the preconditions of those rules from known facts.`
    }
  ],
  'CSC 414': [
    {
      title: 'Section 1: The Lifecycle of a Web Request',
      content: `### 1.1 DNS Resolution
When a user enters a URL like \`https://example.com\` into a browser, the hostname must first be resolved into an IP address.
1. The browser checks its local cache.
2. If not found, it queries the recursive resolver (provided by the ISP or public services like Cloudflare/Google).
3. The recursive resolver queries root name servers, Top-Level Domain (TLD) servers (e.g., \`.com\`), and finally the domain’s Authoritative Name Server to get the target IP.

### 1.2 TCP Connections & Handshakes
Once the IP is resolved, a connection is established using TCP (typically over port 80 for HTTP, 443 for HTTPS).
- **TCP Three-Way Handshake:**
  1. **SYN:** Client sends a synchronization flag.
  2. **SYN-ACK:** Server acknowledges and sends its own synchronization.
  3. **ACK:** Client acknowledges.

### 1.3 Secure Channels (TLS/SSL)
For HTTPS, a TLS handshake is performed right after TCP is established:
- Cryptographic keys are exchanged securely.
- The server provides a digital certificate to prove its identity, preventing Man-in-the-Middle (MITM) attacks.`
    },
    {
      title: 'Section 2: Client-Server Architecture & APIs',
      content: `### 2.1 HTTP Transaction Mechanics
HTTP is a stateless, client-server protocol. A request consists of:
- **Method:** GET (retrieve), POST (create), PUT (update), DELETE (remove).
- **Headers:** Metadata (Content-Type, User-Agent, Cookies).
- **Body:** Data payload (usually JSON or HTML form data).

### 2.2 HTTP Status Codes
Servers respond with standardized three-digit status codes:
- **2xx (Success):** e.g., 200 OK, 201 Created.
- **3xx (Redirection):** e.g., 301 Moved Permanently.
- **4xx (Client Error):** e.g., 400 Bad Request, 401 Unauthorized, 404 Not Found.
- **5xx (Server Error):** e.g., 500 Internal Server Error.

### 2.3 RESTful API Design
Representational State Transfer (REST) is an architectural style for APIs. Standard patterns:
- URIs identify resources (e.g., \`/api/students\`).
- Standard HTTP methods perform operations.
- Data exchange uses lightweight formats like JSON.`
    },
    {
      title: 'Section 3: Web Security Essentials (OWASP)',
      content: `### 3.1 OWASP Top 10 Framework
The Open Web Application Security Project (OWASP) identifies the most critical web application security risks.

### 3.2 Common Vulnerabilities and Remediation
- **SQL Injection (SQLi):** Occurs when untrusted user input is concatenated directly into SQL queries. Remediation: Use prepared statements or parameterized queries.
- **Cross-Site Scripting (XSS):** Occurs when an application reflects malicious scripts into a victim's browser. Remediation: Sanitize inputs and HTML-encode outputs.
- **Cross-Site Request Forgery (CSRF):** Forces an authenticated user to execute unwanted actions on a web application. Remediation: Utilize anti-CSRF tokens and configure \`SameSite\` cookie policies.`
    }
  ],
  'CSC 416': [
    {
      title: 'Section 1: Systems Development Life Cycle & Feasibility',
      content: `### 1.1 What is System Analysis and Design?
System Analysis is the process of studying an existing business system and gathering user requirements to answer: "What must the system do?"
System Design is the process of planning a new business system or replacing an existing one to answer: "How will the system satisfy those requirements?"

### 1.2 The Systems Development Life Cycle (SDLC)
A structured framework with phased steps:
1. **Planning:** Define scope, identify problems, and complete feasibility.
2. **Analysis:** Gather user requirements and model system workflows.
3. **Design:** Create interface prototypes, database schemas, and architectural layouts.
4. **Implementation:** Code, test, and deploy the system.
5. **Maintenance:** Audit, patch, and expand the system over time.

### 1.3 Feasibility Studies
Before spending resources, three feasibility areas are assessed:
- **Technical Feasibility:** Does the firm have the hardware, software, and development skills required?
- **Economic Feasibility:** Do the benefits outweigh the costs? Evaluated via Return on Investment (ROI) and Net Present Value (NPV).
- **Operational Feasibility:** Will the end-users accept and integrate this system into their daily workflows?`
    },
    {
      title: 'Section 2: Process Modeling with Data Flow Diagrams',
      content: `### 2.1 Process Modeling Defined
Process modeling is a graphical representation of how data moves through a system and how internal business logic modifies that data.

### 2.2 Data Flow Diagram (DFD) Components
DFDs use four basic symbols:
- **Processes:** Conversions or actions that transform incoming data (represented by rounded rectangles).
- **Data Flows:** Directed arrows showing path of data movement.
- **Data Stores:** Storage structures (represented by open rectangles).
- **External Entities:** Sources or destinations outside the system boundaries (represented by squares).

### 2.3 Hierarchical DFD Levels
- **Context Diagram (Level 0 DFD):** Represents the entire system as a single process connected only to external entities. No data stores are visible.
- **Level 1 DFD:** Decomposes the single process into major functional processes, showing data flows and internal data stores.`
    },
    {
      title: 'Section 3: Object-Oriented Modeling with UML',
      content: `### 3.1 Unified Modeling Language (UML)
UML is a standardized graphical language used to specify, visualize, construct, and document software systems.

### 3.2 UML Diagram Classification
UML diagrams are divided into:
- **Structural Diagrams:** Focus on system elements and relations (e.g., Class Diagrams showing fields, methods, and inheritance/association).
- **Behavioral Diagrams:** Focus on interactions over time (e.g., Use Case Diagrams showing relations between actors and actions; Sequence Diagrams showing message exchange chronology between software objects).

### 3.3 Best Practices in System Design
- Keep interfaces decoupled (high cohesion, low coupling).
- Align diagrams directly with gathered requirements to prevent feature creep.`
    }
  ],
  'CSC 417': [
    {
      title: 'Section 1: Requirements Engineering & Software Quality',
      content: `### 1.1 What is Software Engineering?
Software engineering is the systematic, disciplined, and quantifiable application of engineering principles to the development, operation, and maintenance of software.

### 1.2 Software Requirements Specification (SRS)
An SRS is the official agreement document between developers and stakeholders. It contains:
- **Functional Requirements:** Specific inputs, operations, and behaviors the system must perform (e.g., "A student must be able to drop a course").
- **Non-Functional Requirements:** System properties and constraints, such as security, scalability, and performance (e.g., "The login page must load within 1.5 seconds").

### 1.3 Software Quality Models
Software quality is evaluated against ISO/IEC standards using metrics like reliability, security, maintainability, usability, and performance efficiency.`
    },
    {
      title: 'Section 2: SOLID Design Principles',
      content: `### 2.1 The Value of Clean Design
As software grows, it becomes harder to maintain. Design principles prevent software "rot" (rigidity, fragility, and immobility).

### 2.2 SOLID Principles
- **S - Single Responsibility Principle (SRP):** A class should have only one reason to change. Separate concerns early.
- **O - Open/Closed Principle (OCP):** Software entities should be open for extension but closed for modification. Extend features via polymorphism.
- **L - Liskov Substitution Principle (LSP):** Subclasses must be substitutable for their base classes without breaking correctness.
- **I - Interface Segregation Principle (ISP):** Clients should not be forced to depend on interfaces they do not use. Prefer small, focused interfaces.
- **D - Dependency Inversion Principle (DIP):** High-level modules should not depend on low-level modules; both should depend on abstractions (interfaces).`
    },
    {
      title: 'Section 3: Verification, Validation, and Testing',
      content: `### 3.1 Verification vs. Validation
- **Verification:** "Are we building the system right?" (Checks conformance to specifications).
- **Validation:** "Are we building the right system?" (Checks if the system meets actual user needs).

### 3.2 Testing Methodologies
- **Unit Testing:** Tests individual components or functions in isolation (often utilizing mocks to simulate dependencies).
- **Integration Testing:** Verifies that multiple interacting modules work correctly together.
- **System Testing:** Evaluates the complete, integrated software application as a whole.
- **Regression Testing:** Re-running existing tests to confirm new changes have not introduced fresh bugs.

### 3.3 CI/CD Pipelines
Modern software teams use Continuous Integration (CI) and Continuous Deployment (CD) to run automated linting and unit testing suites before merging changes into production code branches.`
    }
  ],
  'CSC 418': [
    {
      title: 'Section 1: Algorithmic Complexity & Asymptotic Notation',
      content: `### 1.1 Algorithmic Efficiency
Algorithmic efficiency is critical when handling large datasets. A poorly designed algorithm may work fine for small lists but crash or stall when input sizes increase.

### 1.2 Big-O Notation (Upper Bound)
We use Big-O notation to establish an asymptotic upper bound on an algorithm’s time or space complexity as a function of the input size $n$.
- **$O(1)$ (Constant):** Running time is independent of input size (e.g., array index lookup).
- **$O(\\log n)$ (Logarithmic):** Input space is halved at each step (e.g., Binary Search).
- **$O(n)$ (Linear):** Direct scan of elements (e.g., Linear Search).
- **$O(n \\log n)$ (Linearithmic):** Optimal sorting algorithms (e.g., Merge Sort, Quick Sort).
- **$O(n^2)$ (Quadratic):** Nested loops over inputs (e.g., Bubble Sort).

### 1.3 Space-Time Trade-offs
In many engineering tasks, we can trade memory space to achieve faster execution times (e.g., using Hash Tables for $O(1)$ lookups at the expense of dynamic memory allocation).`
    },
    {
      title: 'Section 2: Advanced Graph Algorithms',
      content: `### 2.1 Graph Foundations
A graph is a data structure consisting of vertices (nodes) and edges (connections). Graphs can be weighted/unweighted and directed/undirected.

### 2.2 Dijkstra's Shortest Path Algorithm
Finds the shortest path from a single source node to all other nodes in a weighted graph with non-negative edge weights.
- **Approach:** Maintains a list of unvisited nodes and greedily selects the node with the minimum tentative distance. It then updates ("relaxes") the tentative distances of its neighbors.

### 2.3 Minimum Spanning Trees (MST)
An MST is a subset of edges in a connected, weighted graph that connects all vertices without forming cycles, while minimizing the total edge weight.
- **Kruskal's Algorithm:** A greedy MST algorithm. Sorts all edges by weight and uses a Disjoint-Set (Union-Find) structure to add edges to the tree without creating cycles.`
    },
    {
      title: 'Section 3: Algorithmic Paradigms',
      content: `### 3.1 Divide-and-Conquer
Breaks a problem into smaller independent subproblems, solves them recursively, and combines their solutions (e.g., Merge Sort).

### 3.2 Dynamic Programming (DP)
Used when a problem can be broken down into *overlapping* subproblems with optimal substructure.
- **Memoization (Top-Down):** Caches recursive function results in a table to prevent redundant calculations.
- **Tabulation (Bottom-Up):** Fills an iterative array or matrix from the base cases up.

### 3.3 Greedy Heuristics
Makes locally optimal choices at each stage with the hope of finding a global optimum (e.g., Huffman Coding, Kruskal's).`
    }
  ],
  'GNT 411': [
    {
      title: 'Section 1: Workplace Ethics and Corporate Engineering',
      content: `### 1.1 Preparing for Industry Placement
The practicum (Industrial Training) serves as a bridge between classroom theory and enterprise-level engineering practice. Professionalism is paramount.

### 1.2 Enterprise Workplace Ethics
- **Confidentiality:** Do not share proprietary code, API keys, or database schemas outside company environments.
- **Collaboration:** Master version-control workflows (Git branch management, pull request conventions) and active communication channels (Slack, Microsoft Teams).
- **Agile Process Integration:** Active participation in daily stand-up meetings, sprint planning, and retrospective sessions is expected.`
    },
    {
      title: 'Section 2: Technical Logging and Documentation',
      content: `### 2.1 Keeping a Scientific Logbook
A daily logbook is a legal and academic record of tasks completed during your placement. It must be detailed, structured, and verified by your industry supervisor.

### 2.2 Structure of a Great Logbook Entry
For each day, document:
1. **The Core Objective:** e.g., "Configure automated Nginx reverse proxy for client-facing API routes."
2. **Technological Stack Used:** e.g., Nginx, Bash, Ubuntu Server 22.04 LTS.
3. **Troubleshooting Actions:** Detail any challenges faced and steps executed to resolve them (e.g., "Encountered a port conflict; resolved by editing block listeners and running safety tests").
4. **Outcome:** A clear summary of the functioning state.`
    },
    {
      title: 'Section 3: Writing Technical Reports & Defence Preparation',
      content: `### 3.1 Structuring Your IT Technical Report
Your final thesis should include:
- **Chapter 1: Background:** Company history, organogram, and operations.
- **Chapter 2: Technical Summary:** The projects you built, architectures designed, and codebases managed.
- **Chapter 3: Problem Solving:** Deep-dive analysis of a complex problem you resolved.
- **Chapter 4: Evaluation:** Assessment of lessons learned and recommendations.

### 3.2 Facing the Defense Panel
Be prepared to justify your work. Avoid vague summaries; focus heavily on the *how* and *why* of the tools and designs you utilized.`
    }
  ],
  'CSC 421': [
    {
      title: 'Section 1: Reference Models and Layers',
      content: `### 1.1 The OSI 7-Layer Reference Model
A conceptual framework partitioning network communications into seven logical layers:
1. **Physical:** Transmission of raw bits over physical media (cables, fiber, RF).
2. **Data Link:** Framing, physical addressing (MAC), and error detection (CRC).
3. **Network:** Routing, logical addressing (IP), and subnet pathfinding.
4. **Transport:** End-to-end data delivery (TCP flow/congestion control, UDP speed).
5. **Session:** Establishes and manages session connections between applications.
6. **Presentation:** Data formatting, compression, and encryption (TLS/SSL).
7. **Application:** User interaction protocols (HTTP, SMTP, DNS).

### 1.2 The TCP/IP Stack
A simplified four-layer implementation model matching global internet standards:
- **Link Layer:** Corresponds to OSI Layers 1 and 2.
- **Internet Layer:** Corresponds to OSI Layer 3.
- **Transport Layer:** Corresponds to OSI Layer 4.
- **Application Layer:** Corresponds to OSI Layers 5, 6, and 7.`
    },
    {
      title: 'Section 2: Variable Length Subnet Masking (VLSM)',
      content: `### 2.1 The IPv4 Address Challenge
IPv4 addresses are limited. Classful routing causes substantial address waste.

### 2.2 VLSM Subnetting Principles
VLSM allows network designers to apply different subnet masks to individual subnets within a single address block, optimizing allocation matching specific host counts.
- **Subnetting Strategy:**
  1. Sort subnets by size (largest host requirements first).
  2. Allocate the smallest power of 2 block capable of hosting the requirement (including network and broadcast addresses).
  3. Divide remaining space for subsequent, smaller subnets.`
    },
    {
      title: 'Section 3: Error and Flow Control Algorithms',
      content: `### 3.1 Framing and Data Integrity
When transmitting frames, electrical noise can flip bits. Algorithms are needed to verify data integrity.

### 3.2 Cyclic Redundancy Checks (CRC)
CRC is a mathematically rigorous error detection technique utilizing polynomial division.
- **Approach:**
  1. Append $k$ zero bits to the frame.
  2. Divide the appended frame by a generator polynomial divisor using binary XOR division.
  3. The remainder forms the CRC checksum, which is appended to the original frame.
  4. The receiver divides the arriving sequence by the same polynomial; any non-zero remainder indicates transmission corruption.`
    }
  ],
  'CSC 423': [
    {
      title: 'Section 1: Relational Database Modeling & ERDs',
      content: `### 1.1 Relational Database Systems
A database is an organized collection of structured information. Relational Databases store data in tables (relations) with rows (tuples) and columns (attributes), managing constraints to protect logical integrity.

### 1.2 Entity-Relationship Diagrams (ERDs)
ERDs are used to design and model database structures visually before implementation. Key components:
- **Entities:** Real-world objects (represented by rectangles).
- **Attributes:** Properties of entities (represented by ovals).
- **Relationships:** Associations between entities (represented by diamonds).
- **Cardinality:** Constraints on relations (e.g., One-to-One, One-to-Many, Many-to-Many).`
    },
    {
      title: 'Section 2: Database Normalization Theory',
      content: `### 2.1 Why Normalize?
Database normalization is a systematic process of organizing fields and tables to eliminate data redundancies and protect against update, insertion, and deletion anomalies.

### 2.2 The Normal Forms
- **First Normal Form (1NF):** Table attributes must contain only atomic values. There can be no repeating groups or nested tables.
- **Second Normal Form (2NF):** Achieved if in 1NF and every non-prime attribute is fully functionally dependent on the entire primary key (no partial dependencies).
- **Third Normal Form (3NF):** Achieved if in 2NF and there are no transitive dependencies (non-prime fields depending on other non-prime fields).
- **Boyce-Codd Normal Form (BCNF):** A stronger version of 3NF; requires that for every functional dependency $X \\implies Y$, $X$ must be a superkey.`
    },
    {
      title: 'Section 3: Transaction Processing & ACID Properties',
      content: `### 3.1 Database Transactions
A transaction is a logical unit of work consisting of one or more SQL commands.

### 3.2 The ACID Principle
To guarantee database consistency despite concurrent operations or hardware crashes, transactions must satisfy:
- **Atomicity:** "All or nothing." Either all operations succeed, or the database is rolled back to its original state.
- **Consistency:** Transactions must transition the database from one valid state to another, obeying all integrity rules.
- **Isolation:** Concurrent transactions must execute without interfering with one another.
- **Durability:** Once committed, transaction results are permanently saved in persistent storage.`
    }
  ],
  'CSC 425': [
    {
      title: 'Section 1: Mathematical Linear Programming Models',
      content: `### 1.1 What is Operational Research?
Operational Research is an analytical method of problem-solving and decision-making that is useful in the management of organizations. It uses mathematical modeling to find optimal allocations for limited resources (e.g., raw materials, cash, CPU compute cycles).

### 1.2 Components of a Linear Program (LP)
An LP model consists of:
1. **Decision Variables:** The unknown quantities we wish to calculate (e.g., $x_1, x_2$).
2. **Objective Function:** A linear expression to be maximized (e.g., profit) or minimized (e.g., cost).
3. **Constraints:** A set of linear inequalities or equations representing resource limits.`
    },
    {
      title: 'Section 2: Solving Linear Programs (Graphical & Simplex)',
      content: `### 2.1 The Graphical Method
When an LP model contains only two decision variables:
1. Plot the linear constraints on a 2D Cartesian plane.
2. Locate the intersection boundaries forming the "Feasible Region".
3. Evaluate the objective function at each corner vertex to determine the optimal solution.

### 2.2 The Simplex Method
For LP models with three or more decision variables, we use the Simplex Method—an algebraic iterative algorithm.
- **Approach:** Starts at a baseline corner vertex, checks if adjacent vertices yield a better objective score, and navigates along the outer edges of the multi-dimensional feasible polyhedron until no further improvements are possible.`
    },
    {
      title: 'Section 3: Project Scheduling (PERT/CPM)',
      content: `### 3.1 Project Networks
Complex software and engineering tasks are modeled as directed graphs where nodes represent tasks and directed edges represent order dependencies.

### 3.2 Critical Path Method (CPM)
CPM calculates the minimum total duration required to complete a project.
- **Calculations:** Conducts a "Forward Pass" to determine Early Start ($ES$) and Early Finish ($EF$) times, followed by a "Backward Pass" to determine Late Start ($LS$) and Late Finish ($LF$) times.
- **Slack (Float):** $Slack = LF - EF$.
- **Critical Path:** The continuous path of tasks from start to finish where $Slack = 0$. Any delay on this path directly delays the entire project.`
    }
  ],
  'CSC 428': [
    {
      title: 'Section 1: Data Privacy & Security Frameworks',
      content: `### 1.1 The Digital Legal Landscape
As computer scientists, the software platforms you build must operate within complex regulatory compliance guidelines regarding personal data collection, processing, and security.

### 1.2 Nigeria Data Protection Regulation (NDPR)
Established in 2019 to regulate personal data processing:
- **Principles:** Data must be collected with informed, unambiguous consent, processed lawfully, and secured against unauthorized access.
- **Rights of Data Subjects:** Access records, request corrections, and demand deletion (the "Right to be Forgotten").

### 1.3 General Data Protection Regulation (GDPR)
The European Union’s highly strict privacy law, which applies globally to any organization offering goods or services to EU residents. Violations carry substantial fines.`
    },
    {
      title: 'Section 2: The Nigerian Cybercrimes Act 2015',
      content: `### 2.1 Tackling Electronic Offenses
The Cybercrimes (Prohibition, Prevention, etc.) Act 2015 provides a comprehensive legal and regulatory framework for preventing and prosecuting cyber-related crimes in Nigeria.

### 2.2 Regulated Offenses and Liabilities
- **System Intrusion (Hacking):** Accessing computer systems without authorization.
- **Identity Theft:** Stealing credentials, credit card details, or impersonating individuals online.
- **Electronic Fraud:** Executing financial cyber-scams.
- **Corporate Log Obligations:** Telecom and financial service providers must retain traffic logs to facilitate security investigations.`
    },
    {
      title: 'Section 3: Intellectual Property & Software Copyrights',
      content: `### 3.1 Intellectual Property (IP)
IP refers to creations of the mind—inventions, artistic works, and symbols.

### 3.2 Protecting Software Implementations
- **Copyright:** Automatically protects written source code as a "literary work" from creation. It covers the literal code expression, not the underlying ideas.
- **Patents:** Protect innovative, novel, and non-obvious processes or hardware designs. Software patents are difficult to secure and vary significantly across jurisdictions.
- **Trade Secrets:** Proprietary company code or algorithms protected through corporate non-disclosure agreements (NDAs).`
    }
  ],
  'CSC 499': [
    {
      title: 'Section 1: Research Methodology and Problem Formulation',
      content: `### 1.1 The Capstone Journey
The final-year project is the ultimate milestone of your computer science degree, proving your ability to formulate, design, and implement an individual computing solution.

### 1.2 Formulation of Chapter 1
Your thesis begins with a structured introduction:
- **Background of Study:** Highlights the general technical domain and current developments.
- **Problem Statement:** Identifies the precise issue, technical gap, or limitation you aim to resolve.
- **Project Objectives:** Clear, measurable targets defining what your software system will achieve.
- **Scope of Study:** Explicit boundaries detailing what your system will and *will not* do.`
    },
    {
      title: 'Section 2: System Architecture Design & Implementation Reporting',
      content: `### 2.1 System Architecture
Your methodology chapter (Chapter 3) defines the system specifications and blueprint:
- **Functional Requirements:** Use Case diagrams showing actor-system relations.
- **Database Architecture:** Entity-Relationship Diagrams (ERDs) mapped into relational tables.
- **Interaction Flows:** Sequence diagrams mapping chronological operations.

### 2.2 Reporting on Implementation
Chapter 4 details the actual creation of your software:
- **Development Stack:** Justification for the selected languages, databases, and frameworks.
- **Testing Protocols:** Detailed documentation of unit test suites, integration results, and edge-case validations.
- **UI Walkthrough:** Screenshots of key interfaces.`
    },
    {
      title: 'Section 3: Structuring the Five-Chapter Capstone Thesis',
      content: `### 3.1 Standard Dissertation Outline
Academic computer science projects are structured into five comprehensive chapters:
- **Chapter 1: Introduction:** Scope, objectives, and problem statement.
- **Chapter 2: Literature Review:** Critical review and comparison of existing work.
- **Chapter 3: Methodology and Design:** UML models, system blueprints, and architecture schemas.
- **Chapter 4: Implementation and Testing:** Development stack, unit tests, and system walkthrough.
- **Chapter 5: Summary, Conclusions, & Recommendations:** Summarizes findings, addresses limitations, and recommends future work.`
    }
  ]
};
