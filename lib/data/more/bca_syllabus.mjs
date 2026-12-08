// BCA - CCSU Meerut semester scheme (Sem 1 to Sem 6): every paper with its units (chapters) and textbook topics.
// Format: semester → [[subject, "Paper code · title", [[unit name, "Topic:: explanation", ...], ...]], ...]
// Semester 1 also keeps the site's older BCA subjects (C Programming, Computer Fundamentals) from college_more.mjs.
export const BCA_SEMS = {
  1: [
    ['Programming Principles', 'BCA-102 · Programming Principles and Algorithms', [
      ['Problem Solving', 'Problem Solving Steps:: Understand the problem, plan, write the program, test and debug.', 'Algorithms:: A finite, clear, step-by-step method; properties - input, output, definiteness, finiteness, effectiveness.', 'Flowcharts:: Symbols - terminal, process, decision, input/output, connector; drawing simple flowcharts.', 'Pseudocode:: Writing algorithms in plain structured English.', 'Examples:: Largest of three numbers, sum of digits, swapping two numbers.'],
      ['Programming Concepts', 'Types of Languages:: Machine, assembly and high-level languages; generations of languages.', 'Translators:: Compiler, interpreter and assembler; linker and loader.', 'Programming Paradigms:: Procedural, structured, object-oriented, functional.', 'Program Development Cycle:: Analysis, design, coding, testing, documentation, maintenance.', 'Errors:: Syntax, logical and run-time errors; debugging.'],
      ['Control Structures in Algorithms', 'Sequence:: Steps one after another.', 'Selection:: if-then-else and case decisions.', 'Iteration:: Loops - while, repeat-until, for.', 'Modular Programming:: Top-down design; functions and procedures.', 'Recursion:: A function calling itself; factorial and Fibonacci.'],
      ['Searching, Sorting and Complexity', 'Linear and Binary Search:: Algorithms and comparison.', 'Bubble, Selection and Insertion Sort:: Step-by-step working.', 'Time and Space Complexity:: Measuring the efficiency of an algorithm.', 'Big-O Notation:: O(1), O(log n), O(n), O(n log n), O(n²).', 'Good Programming Practices:: Indentation, comments, meaningful names.'],
    ]],
    ['Mathematics - I', 'BCA-103 · Mathematics - I', [
      ['Sets, Relations and Functions', 'Sets:: Types of sets; union, intersection, difference, complement; Venn diagrams.', 'Laws of Sets:: De Morgan\'s laws; cartesian product.', 'Relations:: Reflexive, symmetric, transitive; equivalence relations.', 'Functions:: One-one, onto, bijective, inverse and composite functions.', 'Applications:: Sets and functions in computer science.'],
      ['Matrices and Determinants', 'Types of Matrices:: Square, diagonal, identity, symmetric, skew-symmetric.', 'Matrix Operations:: Addition, multiplication, transpose.', 'Determinants:: Properties; evaluating 2×2 and 3×3 determinants.', 'Inverse of a Matrix:: Adjoint method.', 'Linear Equations:: Solving by Cramer\'s rule and the matrix method.'],
      ['Differential Calculus', 'Limits and Continuity:: Standard limits; continuity of a function.', 'Differentiation:: Rules - product, quotient, chain rule.', 'Derivatives of Standard Functions:: Algebraic, trigonometric, exponential, logarithmic.', 'Successive Differentiation:: Higher-order derivatives.', 'Maxima and Minima:: Applications of derivatives.'],
      ['Integral Calculus', 'Indefinite Integrals:: Standard integrals.', 'Methods of Integration:: Substitution, by parts, partial fractions.', 'Definite Integrals:: Properties.', 'Area Under a Curve:: Applications of definite integrals.', 'Numerical Problems:: Practice of standard types.'],
    ]],
    ['Principles of Management', 'BCA-104 · Principles of Management', [
      ['Introduction to Management', 'Meaning and Nature:: Management as an art, a science and a profession.', 'Functions:: Planning, organising, staffing, directing, controlling.', 'Levels of Management:: Top, middle and lower levels.', 'Management Thought:: Taylor\'s scientific management; Fayol\'s 14 principles.', 'Managerial Skills:: Technical, human and conceptual skills.'],
      ['Planning and Decision Making', 'Planning:: Nature, importance and steps.', 'Types of Plans:: Objectives, policies, procedures, rules, budgets.', 'MBO:: Management by objectives - process and benefits.', 'Decision Making:: Steps; programmed and non-programmed decisions.', 'Forecasting:: Meaning and techniques.'],
      ['Organising and Staffing', 'Organisation Structure:: Line, line-and-staff, functional, matrix.', 'Delegation:: Authority, responsibility, accountability.', 'Centralisation and Decentralisation:: Merits and demerits.', 'Staffing:: Recruitment, selection, training.', 'Span of Control:: Wide and narrow spans.'],
      ['Directing and Controlling', 'Motivation:: Maslow\'s needs, Herzberg\'s two factors, McGregor\'s X and Y.', 'Leadership:: Autocratic, democratic, laissez-faire styles.', 'Communication:: Process and barriers.', 'Controlling:: Steps - standards, measuring, comparing, correcting.', 'Coordination:: The essence of management.'],
    ]],
    ['Business Communication', 'BCA-105 · Business Communication', [
      ['Communication Basics', 'Process of Communication:: Sender, encoding, channel, decoding, receiver, feedback.', 'Types:: Verbal and non-verbal; formal and informal; upward, downward, horizontal.', '7 Cs of Communication:: Clear, concise, concrete, correct, coherent, complete, courteous.', 'Barriers:: Physical, semantic, psychological, organisational.', 'Listening:: Types and tips for active listening.'],
      ['Business Correspondence', 'Layout of a Business Letter:: Block and semi-block formats.', 'Letters:: Enquiry, order, complaint, adjustment, sales letters.', 'Emails and Memos:: Format and etiquette.', 'Job Application:: Cover letter and resume.', 'Circulars and Notices:: Writing for many readers.'],
      ['Reports and Meetings', 'Reports:: Types and structure of a business report.', 'Report Writing Steps:: Collecting data, outline, drafting, editing.', 'Meetings:: Notice, agenda and minutes.', 'Presentations:: Planning, visual aids and delivery.', 'Group Discussion:: Rules and skills.'],
      ['Spoken and Digital Communication', 'Interviews:: Types and preparation.', 'Telephone Etiquette:: Making and receiving business calls.', 'Body Language:: Gestures, posture, eye contact.', 'Digital Communication:: Video calls, social media and professional networking.', 'Soft Skills:: Teamwork, time management, positive attitude.'],
    ]],
  ],
  2: [
    ['Digital Electronics', 'BCA-203 · Digital Electronics and Computer Organisation', [
      ['Number Systems and Codes', 'Number Systems:: Binary, octal, decimal, hexadecimal and conversions.', 'Binary Arithmetic:: Addition, subtraction using 1\'s and 2\'s complement.', 'Codes:: BCD, Excess-3, Gray code, ASCII.', 'Error Detection:: Parity bit; Hamming code (basics).', 'Signed Numbers:: Sign-magnitude and complement representation.'],
      ['Boolean Algebra and Logic Gates', 'Logic Gates:: AND, OR, NOT, NAND, NOR, XOR, XNOR; truth tables.', 'Universal Gates:: Making all gates from NAND or NOR.', 'Boolean Laws:: De Morgan\'s theorems; simplification.', 'K-Map:: Simplifying 2, 3 and 4 variable expressions.', 'SOP and POS Forms:: Minterms and maxterms.'],
      ['Combinational and Sequential Circuits', 'Adders and Subtractors:: Half and full adders.', 'Multiplexer and Demultiplexer:: Data selectors.', 'Encoder and Decoder:: Code conversion circuits.', 'Flip-Flops:: SR, JK, D and T flip-flops.', 'Registers and Counters:: Shift registers; synchronous and asynchronous counters.'],
      ['Computer Organisation', 'Basic Computer Structure:: CPU, memory, I/O and buses.', 'Memory:: RAM, ROM, cache, secondary memory; memory hierarchy.', 'Instruction Cycle:: Fetch, decode, execute.', 'Addressing Modes:: Immediate, direct, indirect, register.', 'I/O Organisation:: Interrupts and DMA.'],
    ]],
    ['Organisation Behaviour', 'BCA-202 · Organisation Behaviour', [
      ['Introduction to OB', 'Meaning and Nature of OB:: Study of human behaviour at work.', 'Importance:: Better productivity and job satisfaction.', 'Contributing Disciplines:: Psychology, sociology, anthropology.', 'Models of OB:: Autocratic, custodial, supportive, collegial.', 'Challenges:: Diversity, globalisation, ethics.'],
      ['Individual Behaviour', 'Personality:: Determinants; Big Five traits.', 'Perception:: Process and errors in perception.', 'Learning:: Classical and operant conditioning.', 'Attitudes and Values:: Job satisfaction.', 'Motivation:: Theories and application at work.'],
      ['Group Behaviour', 'Groups:: Formal and informal groups; stages of group development.', 'Teams:: Types and building effective teams.', 'Leadership:: Trait, behavioural and situational theories.', 'Conflict:: Causes and resolution.', 'Power and Politics:: Sources of power.'],
      ['Organisational Processes', 'Organisational Culture:: Meaning and types.', 'Organisational Change:: Resistance to change and managing change.', 'Stress Management:: Causes and coping.', 'Communication in Organisations:: Networks and grapevine.', 'Organisational Development:: OD interventions.'],
    ]],
    ['Mathematics - II', 'BCA-204 · Mathematics - II (Discrete Mathematics)', [
      ['Mathematical Logic', 'Propositions:: Logical connectives and truth tables.', 'Tautology and Contradiction:: Logical equivalence.', 'Predicates and Quantifiers:: Universal and existential.', 'Rules of Inference:: Valid arguments.', 'Proof Methods:: Direct, contradiction, induction.'],
      ['Combinatorics', 'Counting Principles:: Sum and product rules.', 'Permutations and Combinations:: Formulas and problems.', 'Pigeonhole Principle:: Applications.', 'Recurrence Relations:: Solving simple recurrences.', 'Binomial Theorem:: Expansion and coefficients.'],
      ['Graph Theory', 'Graphs:: Vertices, edges, degree; types of graphs.', 'Paths and Circuits:: Euler and Hamiltonian paths.', 'Trees:: Properties; spanning trees.', 'Shortest Path:: Dijkstra\'s algorithm (basics).', 'Graph Representation:: Adjacency matrix and list.'],
      ['Algebraic Structures', 'Binary Operations:: Closure, associativity, identity, inverse.', 'Groups:: Definition and examples.', 'Lattices:: Partial order and Hasse diagrams.', 'Boolean Algebra:: As a lattice.', 'Applications:: In computer science.'],
    ]],
    ['Financial Accounting', 'BCA-205 · Financial Accounting and Management', [
      ['Accounting Basics', 'Meaning and Objectives:: Recording, classifying, summarising.', 'Concepts and Conventions:: Entity, going concern, accrual, consistency.', 'Accounting Equation:: Assets = Liabilities + Capital.', 'Double Entry System:: Rules of debit and credit.', 'Accounting Standards:: Role of ICAI.'],
      ['Books of Accounts', 'Journal:: Recording transactions.', 'Ledger:: Posting and balancing.', 'Cash Book:: Single, double and triple column.', 'Trial Balance:: Preparation and errors.', 'Bank Reconciliation Statement:: Causes of difference.'],
      ['Final Accounts', 'Trading Account:: Gross profit.', 'Profit and Loss Account:: Net profit.', 'Balance Sheet:: Assets and liabilities.', 'Adjustments:: Closing stock, outstanding and prepaid, depreciation.', 'Depreciation:: Straight-line and written-down value methods.'],
      ['Financial Management', 'Financial Statements Analysis:: Comparative and common-size statements.', 'Ratio Analysis:: Liquidity, profitability, turnover ratios.', 'Fund Flow and Cash Flow:: Basics.', 'Budgeting:: Types of budgets.', 'Computerised Accounting:: Tally and accounting software.'],
    ]],
  ],
  3: [
    ['C++ Programming', 'BCA-302 · Object Oriented Programming using C++', [
      ['OOP Concepts', 'Procedural vs Object-Oriented:: Differences.', 'Features of OOP:: Class, object, encapsulation, abstraction, inheritance, polymorphism.', 'Structure of a C++ Program:: Headers, namespace, main().', 'Tokens and Data Types:: Keywords, identifiers, references.', 'Input/Output:: cin and cout.'],
      ['Classes and Objects', 'Defining Classes:: Data members and member functions.', 'Access Specifiers:: public, private, protected.', 'Constructors and Destructors:: Default, parameterised, copy constructors.', 'Static Members and Friend Functions:: Shared data and outside access.', 'Inline Functions and this Pointer:: Speed and self-reference.'],
      ['Inheritance and Polymorphism', 'Inheritance:: Single, multiple, multilevel, hierarchical, hybrid.', 'Function Overloading:: Same name, different parameters.', 'Operator Overloading:: Unary and binary operators.', 'Virtual Functions:: Run-time polymorphism.', 'Abstract Classes:: Pure virtual functions.'],
      ['Templates, Exceptions and Files', 'Templates:: Function and class templates.', 'Exception Handling:: try, catch, throw.', 'File Handling:: ifstream, ofstream, fstream.', 'STL Basics:: vector, list, map.', 'Programs:: Bank account, student record.'],
    ]],
    ['Data Structures', 'BCA-303 · Data Structures using C and C++', [
      ['Introduction and Arrays', 'Data Structures:: Linear and non-linear; abstract data types.', 'Arrays:: Representation, insertion, deletion.', 'Sparse Matrices:: Storage.', 'Searching:: Linear and binary search.', 'Complexity:: Time and space; Big-O.'],
      ['Stacks and Queues', 'Stack:: Push, pop; array and linked implementation.', 'Applications of Stack:: Infix to postfix, expression evaluation, recursion.', 'Queue:: Enqueue, dequeue.', 'Circular Queue and Deque:: Variations.', 'Priority Queue:: Concept and uses.'],
      ['Linked Lists', 'Singly Linked List:: Insertion, deletion, traversal.', 'Doubly Linked List:: Two-way links.', 'Circular Linked List:: Last node points to first.', 'Polynomial Addition:: Using linked lists.', 'Stack and Queue using Linked List:: Dynamic implementation.'],
      ['Trees and Graphs', 'Binary Tree:: Terminology and representation.', 'Tree Traversals:: Inorder, preorder, postorder.', 'Binary Search Tree:: Insertion, deletion, search.', 'Graphs:: Representation; BFS and DFS.', 'Sorting:: Quick sort, merge sort, heap sort.'],
    ]],
    ['System Analysis and Design', 'BCA-301 · System Analysis and Design', [
      ['System Concepts', 'System:: Characteristics and elements.', 'Types of Systems:: Open, closed, physical, abstract.', 'Information Systems:: TPS, MIS, DSS.', 'Role of the System Analyst:: Skills and duties.', 'System Development Life Cycle:: Phases of SDLC.'],
      ['System Analysis', 'Preliminary Investigation:: Problem definition.', 'Feasibility Study:: Technical, economic, operational.', 'Fact-Finding Techniques:: Interviews, questionnaires, observation.', 'Data Flow Diagrams:: Levels and symbols.', 'Data Dictionary and Decision Tables:: Recording data and logic.'],
      ['System Design', 'Logical and Physical Design:: Differences.', 'Input and Output Design:: Forms and reports.', 'File and Database Design:: File organisation.', 'Structured Design:: Structure charts, coupling and cohesion.', 'User Interface Design:: Principles.'],
      ['Implementation and Maintenance', 'Testing:: Unit, integration, system, acceptance testing.', 'Conversion:: Direct, parallel, pilot, phased.', 'Training and Documentation:: User manuals.', 'Maintenance:: Types of maintenance.', 'System Security and Audit:: Controls.'],
    ]],
    ['Computer Architecture', 'BCA-304 · Computer Architecture and Assembly Language', [
      ['CPU Organisation', 'Register Organisation:: General and special registers.', 'ALU and Control Unit:: Hardwired and microprogrammed control.', 'Instruction Formats:: Zero, one, two and three address.', 'Addressing Modes:: Types with examples.', 'RISC and CISC:: Comparison.'],
      ['Memory Organisation', 'Memory Hierarchy:: Registers to secondary storage.', 'Cache Memory:: Mapping techniques.', 'Virtual Memory:: Paging and segmentation.', 'Main Memory:: RAM and ROM chips.', 'Auxiliary Memory:: Magnetic and optical disks.'],
      ['Input-Output Organisation', 'I/O Interface:: Ports and buses.', 'Modes of Transfer:: Programmed I/O, interrupt-driven, DMA.', 'Interrupts:: Types and priority.', 'I/O Processors:: Channels.', 'Pipelining:: Instruction pipeline (basics).'],
      ['Assembly Language (8085)', '8085 Architecture:: Registers, flags, pins.', 'Instruction Set:: Data transfer, arithmetic, logical, branch.', 'Simple Programs:: Addition, subtraction, largest number.', 'Stack and Subroutines:: CALL and RET.', 'Assembler Directives:: ORG, END, DB.'],
    ]],
    ['Business Economics', 'BCA-305 · Business Economics', [
      ['Introduction', 'Meaning and Scope:: Economics for business decisions.', 'Micro and Macro Economics:: Differences.', 'Basic Problems:: What, how and for whom to produce.', 'Opportunity Cost:: Choice under scarcity.', 'Role of a Business Economist:: Duties.'],
      ['Demand and Supply', 'Law of Demand:: Demand curve; exceptions.', 'Elasticity of Demand:: Price, income, cross; measurement.', 'Demand Forecasting:: Methods.', 'Law of Supply:: Supply curve.', 'Market Equilibrium:: Price determination.'],
      ['Production and Cost', 'Production Function:: Law of variable proportions.', 'Returns to Scale:: Increasing, constant, decreasing.', 'Cost Concepts:: Fixed, variable, average, marginal.', 'Break-Even Analysis:: Uses.', 'Revenue Concepts:: Total, average, marginal.'],
      ['Markets and Macro Concepts', 'Perfect Competition and Monopoly:: Price and output.', 'Monopolistic Competition and Oligopoly:: Features.', 'National Income:: Concepts and measurement.', 'Inflation:: Causes and control.', 'Business Cycles:: Phases.'],
    ]],
  ],
  4: [
    ['Operating System', 'BCA-402 · Operating System', [
      ['Introduction to OS', 'Functions of an OS:: Resource manager.', 'Types of OS:: Batch, multiprogramming, time-sharing, real-time, distributed.', 'OS Structure:: Monolithic, layered, microkernel.', 'System Calls:: Types.', 'Booting:: How a computer starts.'],
      ['Process Management', 'Process:: States and PCB.', 'CPU Scheduling:: FCFS, SJF, Priority, Round Robin.', 'Threads:: User and kernel threads.', 'Process Synchronisation:: Critical section; semaphores.', 'Deadlock:: Conditions, prevention, avoidance (Banker\'s algorithm).'],
      ['Memory Management', 'Contiguous Allocation:: Fixed and variable partitions; fragmentation.', 'Paging:: Page table.', 'Segmentation:: Logical division.', 'Virtual Memory:: Demand paging.', 'Page Replacement:: FIFO, LRU, Optimal.'],
      ['File and Device Management', 'File Concepts:: Attributes and operations.', 'Directory Structures:: Single, two-level, tree.', 'Allocation Methods:: Contiguous, linked, indexed.', 'Disk Scheduling:: FCFS, SSTF, SCAN, C-SCAN.', 'Linux and Windows:: Case studies.'],
    ]],
    ['Software Engineering', 'BCA-403 · Software Engineering', [
      ['Introduction', 'Software and its Characteristics:: Software crisis.', 'Software Process Models:: Waterfall, prototype, spiral, incremental.', 'Agile Model:: Scrum basics.', 'Software Development Life Cycle:: Phases.', 'Role of Software Engineering:: Quality and cost.'],
      ['Requirements and Design', 'Requirement Engineering:: Elicitation and analysis.', 'SRS:: Software requirement specification.', 'Design Concepts:: Abstraction, modularity, cohesion, coupling.', 'UML Diagrams:: Use case, class, sequence.', 'DFD and ER Diagrams:: Modelling data.'],
      ['Testing', 'Testing Principles:: Verification and validation.', 'Black Box Testing:: Equivalence partitioning, boundary values.', 'White Box Testing:: Path coverage.', 'Levels of Testing:: Unit, integration, system, acceptance.', 'Debugging:: Techniques.'],
      ['Project Management and Quality', 'Software Metrics:: LOC, function points.', 'Cost Estimation:: COCOMO model.', 'Risk Management:: Identification and planning.', 'Software Quality:: ISO 9000, CMM levels.', 'Maintenance and Configuration Management:: Version control.'],
    ]],
    ['Computer Graphics', 'BCA-401 · Computer Graphics and Multimedia Application', [
      ['Graphics Basics', 'Applications of Computer Graphics:: Games, CAD, animation.', 'Display Devices:: CRT, raster and random scan, LCD.', 'Input Devices:: Mouse, tablet, light pen.', 'Pixels and Resolution:: Frame buffer.', 'Graphics Software:: Packages and standards.'],
      ['Drawing Algorithms', 'DDA Line Algorithm:: Steps.', 'Bresenham\'s Line Algorithm:: Integer method.', 'Circle Drawing:: Midpoint circle algorithm.', 'Polygon Filling:: Scan-line, flood fill, boundary fill.', 'Clipping:: Cohen-Sutherland line clipping.'],
      ['Transformations', '2D Transformations:: Translation, rotation, scaling.', 'Reflection and Shearing:: Other transformations.', 'Homogeneous Coordinates:: Matrix form.', '3D Graphics Basics:: Projections - parallel and perspective.', 'Window to Viewport:: Mapping.'],
      ['Multimedia', 'Multimedia Elements:: Text, image, audio, video, animation.', 'Image Formats:: JPEG, PNG, GIF.', 'Audio and Video Formats:: MP3, MP4; compression.', 'Animation:: Types and tools.', 'Multimedia Applications:: Education, entertainment, advertising.'],
    ]],
    ['Optimization Techniques', 'BCA-404 · Optimization Techniques', [
      ['Linear Programming', 'Operations Research:: Meaning and scope.', 'LPP Formulation:: Objective function and constraints.', 'Graphical Method:: Feasible region.', 'Simplex Method:: Steps.', 'Duality:: Primal and dual.'],
      ['Transportation and Assignment', 'Transportation Problem:: NWCR, least cost, VAM.', 'Optimality Test:: MODI method.', 'Assignment Problem:: Hungarian method.', 'Unbalanced Problems:: Dummy rows and columns.', 'Travelling Salesman Problem:: Basics.'],
      ['Network Analysis', 'Network Diagram:: Activities and events.', 'CPM:: Critical path method.', 'PERT:: Three time estimates.', 'Float:: Total and free float.', 'Crashing:: Time-cost trade-off.'],
      ['Game Theory and Queuing', 'Game Theory:: Two-person zero-sum games; saddle point.', 'Mixed Strategies:: Dominance.', 'Queuing Theory:: Elements of a queue.', 'M/M/1 Model:: Formulas.', 'Inventory Control:: EOQ model.'],
    ]],
    ['Mathematics - III', 'BCA-405 · Mathematics - III (Statistics and Probability)', [
      ['Statistics Basics', 'Data:: Collection, classification and tabulation.', 'Frequency Distribution:: Graphs - histogram, ogive.', 'Measures of Central Tendency:: Mean, median, mode.', 'Measures of Dispersion:: Range, quartile deviation, standard deviation.', 'Skewness and Kurtosis:: Shape of data.'],
      ['Correlation and Regression', 'Correlation:: Karl Pearson\'s coefficient.', 'Rank Correlation:: Spearman\'s method.', 'Regression Lines:: Equations.', 'Properties of Regression Coefficients:: Uses.', 'Curve Fitting:: Least squares method.'],
      ['Probability', 'Basic Concepts:: Sample space and events.', 'Addition and Multiplication Theorems:: Rules.', 'Conditional Probability:: Bayes\' theorem.', 'Random Variables:: Discrete and continuous.', 'Expectation:: Mean and variance.'],
      ['Probability Distributions', 'Binomial Distribution:: Properties.', 'Poisson Distribution:: Rare events.', 'Normal Distribution:: Bell curve; standard normal.', 'Sampling:: Population and sample.', 'Tests of Hypothesis:: Basics of t, chi-square tests.'],
    ]],
  ],
  5: [
    ['DBMS', 'BCA-501 · Introduction to Database Management System', [
      ['Database Concepts', 'File System vs DBMS:: Advantages of DBMS.', 'DBMS Architecture:: Three-schema architecture.', 'Data Independence:: Logical and physical.', 'Data Models:: Hierarchical, network, relational.', 'Database Users and DBA:: Roles.'],
      ['ER Model and Relational Model', 'ER Diagrams:: Entities, attributes, relationships.', 'Keys:: Primary, candidate, foreign, super keys.', 'Relational Model:: Tables, tuples, attributes.', 'Relational Algebra:: Select, project, join, union.', 'ER to Table Conversion:: Mapping.'],
      ['SQL', 'DDL Commands:: CREATE, ALTER, DROP.', 'DML Commands:: INSERT, UPDATE, DELETE, SELECT.', 'Clauses and Functions:: WHERE, GROUP BY, HAVING, ORDER BY; aggregate functions.', 'Joins and Subqueries:: Inner, outer joins.', 'Views, Constraints and DCL:: GRANT, REVOKE.'],
      ['Normalisation and Transactions', 'Functional Dependency:: Concept.', 'Normal Forms:: 1NF, 2NF, 3NF, BCNF.', 'Transactions:: ACID properties.', 'Concurrency Control:: Locking.', 'Recovery:: Backup and log-based recovery.'],
    ]],
    ['Java Programming', 'BCA-502 · Java Programming and Dynamic Webpage Design', [
      ['Java Basics', 'Features of Java:: Platform independence; JVM, JRE, JDK.', 'Data Types, Variables and Operators:: Basics.', 'Control Statements:: if, switch, loops.', 'Arrays and Strings:: String class methods.', 'Classes and Objects:: Constructors; this keyword.'],
      ['OOP in Java', 'Inheritance:: extends and super.', 'Polymorphism:: Overloading and overriding.', 'Abstract Classes and Interfaces:: Multiple inheritance.', 'Packages:: Creating and importing.', 'Exception Handling:: try, catch, finally, throw, throws.'],
      ['Advanced Java', 'Multithreading:: Thread class and Runnable.', 'Collections:: ArrayList, HashMap.', 'File I/O:: Streams.', 'AWT and Swing:: GUI components and events.', 'JDBC:: Connecting Java to a database.'],
      ['Dynamic Web Pages', 'HTML and CSS Review:: Page structure and styling.', 'JavaScript:: Validation and DOM.', 'Servlets:: Life cycle.', 'JSP:: Tags and scripting elements.', 'Web Application:: Forms with a database.'],
    ]],
    ['Computer Network', 'BCA-503 · Computer Network', [
      ['Network Basics', 'Uses of Networks:: Sharing resources.', 'Types:: LAN, MAN, WAN, PAN.', 'Topologies:: Bus, star, ring, mesh, tree.', 'Transmission Media:: Twisted pair, coaxial, optical fibre, wireless.', 'Network Devices:: Hub, switch, router, gateway.'],
      ['Reference Models', 'OSI Model:: Seven layers and their functions.', 'TCP/IP Model:: Four layers.', 'Comparison of OSI and TCP/IP:: Differences.', 'Data Link Layer:: Framing, error control, flow control.', 'MAC Protocols:: ALOHA, CSMA/CD.'],
      ['Network and Transport Layers', 'IP Addressing:: IPv4 classes and subnetting.', 'IPv6:: Basics.', 'Routing:: Distance vector and link state.', 'TCP and UDP:: Differences.', 'Congestion Control:: Basics.'],
      ['Application Layer and Internet', 'DNS:: Domain name system.', 'Email Protocols:: SMTP, POP3, IMAP.', 'HTTP and WWW:: Web working.', 'FTP and Telnet:: File transfer and remote login.', 'Network Security Basics:: Firewall.'],
    ]],
    ['Numerical Methods', 'BCA-504 · Numerical Methods', [
      ['Errors and Roots of Equations', 'Errors:: Absolute, relative, percentage; round-off and truncation.', 'Bisection Method:: Steps.', 'Regula Falsi Method:: False position.', 'Newton-Raphson Method:: Fast convergence.', 'Iteration Method:: Fixed point.'],
      ['Interpolation', 'Finite Differences:: Forward, backward, central.', 'Newton\'s Forward and Backward Formulas:: Equal intervals.', 'Lagrange\'s Interpolation:: Unequal intervals.', 'Newton\'s Divided Difference:: Formula.', 'Applications:: Estimating values.'],
      ['Numerical Integration and Differentiation', 'Numerical Differentiation:: Using interpolation formulas.', 'Trapezoidal Rule:: Formula.', 'Simpson\'s 1/3 Rule:: Formula.', 'Simpson\'s 3/8 Rule:: Formula.', 'Error in Integration:: Comparison.'],
      ['Linear Equations and ODEs', 'Gauss Elimination:: Direct method.', 'Gauss-Jordan Method:: Reduced form.', 'Gauss-Seidel Method:: Iterative method.', 'Euler\'s Method:: Solving ODEs.', 'Runge-Kutta Method:: Fourth-order method.'],
    ]],
    ['Minor Project', 'BCA-505 · Minor Project', [
      ['Project Planning', 'Choosing a Topic:: Real-life problem; scope.', 'Feasibility:: Time, tools and skills.', 'Requirement Gathering:: Users and needs.', 'Project Schedule:: Gantt chart.', 'Team Roles:: Division of work.'],
      ['Design and Development', 'System Design:: DFD, ER diagram.', 'Database Design:: Tables.', 'Front-End and Back-End:: Technology choice.', 'Coding Standards:: Clean code.', 'Version Control:: Git basics.'],
      ['Testing and Report', 'Testing:: Test cases.', 'Project Report Format:: Certificate, abstract, chapters, references.', 'Screenshots and Results:: Output.', 'Presentation and Viva:: Demo tips.', 'Future Scope:: Improvements.'],
    ]],
  ],
  6: [
    ['Network Security', 'BCA-601 · Computer Network Security', [
      ['Security Basics', 'Security Goals:: Confidentiality, integrity, availability.', 'Threats and Attacks:: Passive and active attacks.', 'Malware:: Virus, worm, Trojan, ransomware.', 'Security Services and Mechanisms:: OSI security architecture.', 'Cyber Laws:: IT Act 2000.'],
      ['Cryptography', 'Classical Ciphers:: Caesar, substitution, transposition.', 'Symmetric Key:: DES and AES (basics).', 'Asymmetric Key:: RSA algorithm.', 'Hash Functions:: MD5, SHA.', 'Digital Signatures and Certificates:: Authentication.'],
      ['Network Security', 'Authentication:: Passwords, Kerberos.', 'Email Security:: PGP.', 'IP Security:: IPSec.', 'Web Security:: SSL/TLS, HTTPS.', 'Wireless Security:: WPA2.'],
      ['System Security', 'Firewalls:: Types.', 'Intrusion Detection Systems:: IDS and IPS.', 'Access Control:: Models.', 'Security Policies:: Planning.', 'Ethical Hacking Basics:: Penetration testing.'],
    ]],
    ['Information System', 'BCA-602 · Information System: Analysis, Design and Implementation', [
      ['Information Systems', 'Data and Information:: Difference; quality of information.', 'Types of IS:: TPS, MIS, DSS, ESS, expert systems.', 'IS in Organisations:: Strategic role.', 'Components of IS:: People, hardware, software, data, procedures.', 'ERP:: Integrated systems.'],
      ['Analysis', 'Requirements Analysis:: Methods.', 'Process Modelling:: DFDs.', 'Data Modelling:: ER diagrams.', 'Object-Oriented Analysis:: Use cases.', 'Feasibility and Cost-Benefit Analysis:: Justifying a system.'],
      ['Design and Implementation', 'Architecture Design:: Client-server, cloud.', 'Database and Interface Design:: Forms and reports.', 'Implementation:: Coding, testing, installation.', 'Change Management:: Training users.', 'Evaluation and Maintenance:: Post-implementation review.'],
      ['Emerging Trends', 'Cloud Computing:: SaaS, PaaS, IaaS.', 'Big Data and Analytics:: Uses.', 'Artificial Intelligence in IS:: Examples.', 'Mobile and Web Applications:: Trends.', 'Ethical and Social Issues:: Privacy.'],
    ]],
    ['E-Commerce', 'BCA-603 · E-Commerce', [
      ['Introduction', 'Meaning and Scope:: Buying and selling online.', 'E-Commerce vs E-Business:: Differences.', 'Models:: B2B, B2C, C2C, C2B.', 'Advantages and Limitations:: Benefits and challenges.', 'Indian E-Commerce:: Flipkart, Amazon, ONDC.'],
      ['Technology of E-Commerce', 'Internet and WWW:: Infrastructure.', 'Website Design:: Features of a good e-store.', 'Mobile Commerce:: Apps.', 'EDI:: Electronic data interchange.', 'Supply Chain and Logistics:: Delivery.'],
      ['Electronic Payments', 'Payment Systems:: Cards, net banking, wallets.', 'UPI:: India\'s payment system.', 'Payment Gateways:: Working.', 'Security in Payments:: Encryption, OTP.', 'Digital Currency:: Basics.'],
      ['Marketing and Legal Issues', 'Digital Marketing:: SEO, social media, email.', 'Customer Relationship Management:: Online CRM.', 'Cyber Laws:: IT Act; consumer protection.', 'Privacy and Security:: Data protection.', 'Ethical Issues:: Fair practices.'],
    ]],
    ['Knowledge Management', 'BCA-604 · Knowledge Management', [
      ['Introduction', 'Data, Information and Knowledge:: Hierarchy.', 'Types of Knowledge:: Tacit and explicit.', 'Knowledge Management:: Meaning and need.', 'KM Cycle:: Create, capture, share, apply.', 'Knowledge Economy:: Importance.'],
      ['Knowledge Creation and Sharing', 'SECI Model:: Nonaka\'s knowledge spiral.', 'Knowledge Capture:: Interviews, documentation.', 'Communities of Practice:: Groups sharing knowledge.', 'Organisational Learning:: Learning organisation.', 'Barriers to Sharing:: Culture and trust.'],
      ['KM Systems and Tools', 'KM Systems:: Components.', 'Tools:: Intranet, portals, wikis, search.', 'Expert Systems:: Rule-based systems.', 'Data Mining:: Finding patterns.', 'AI in KM:: Chatbots and recommendation.'],
      ['Implementing KM', 'KM Strategy:: Codification and personalisation.', 'Measuring KM:: Metrics.', 'Role of the CKO:: Chief knowledge officer.', 'Case Studies:: Infosys, TCS.', 'Challenges:: Cost, culture.'],
    ]],
    ['Major Project', 'BCA-605 · Major Project', [
      ['Project Selection', 'Problem Identification:: Real-world need.', 'Literature Review:: Existing solutions.', 'Objectives:: Clear goals.', 'Methodology:: Model and tools.', 'Synopsis:: Writing the proposal.'],
      ['Development', 'SRS:: Requirements.', 'Design:: Architecture, DFD, ER, UML.', 'Implementation:: Coding modules.', 'Testing:: Test plan and results.', 'Deployment:: Hosting the project.'],
      ['Documentation and Viva', 'Report Writing:: Chapters and formatting.', 'Results and Discussion:: Screenshots and analysis.', 'Conclusion and Future Scope:: Summary.', 'References:: Citing sources.', 'Viva Preparation:: Common questions.'],
    ]],
  ],
};
