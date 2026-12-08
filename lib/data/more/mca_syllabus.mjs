// MCA (2 years): every paper with its units (chapters) and topics.
// Sem 1-4 follow the "MCA Syllabus 2025" subject list given by the site owner (core, Domain Electives, labs, Domain Project; Sem 4 = full-time industry project).
// Format: semester → [[subject, title, [[unit name, "Topic:: explanation", ...], ...]], ...]
// Papers shared with B.Tech CSE use the same units (btech_units_common.mjs).
import { BTECH_COMMON as B } from './btech_units_common.mjs';

const LAB = (...exps) => [['List of Experiments', ...exps], ['Lab Record and Viva', 'Lab Record:: Aim, code, output for every program.', 'Program Writing:: Clean, commented code.', 'Debugging:: Finding and fixing errors.', 'Viva-Voce:: Questions on each experiment.']];

const NEW = {
  // ---------- Sem 1 ----------
  'Web Technologies Through PHP': [
    ['Web Basics, HTML and CSS', 'Internet and WWW:: Client-server, HTTP.', 'HTML5:: Tags, forms, tables, media.', 'CSS3:: Selectors, box model, Flexbox.', 'Responsive Design:: Media queries, Bootstrap.'],
    ['JavaScript', 'JavaScript Basics:: Variables, functions, events.', 'DOM:: Manipulation.', 'Form Validation:: Client side.', 'AJAX and JSON:: Fetch API.'],
    ['PHP Basics', 'PHP:: Features, XAMPP setup.', 'Variables, Data Types, Operators:: Basics.', 'Control Statements and Loops:: Use.', 'Arrays and Functions:: Indexed, associative; built-ins.'],
    ['PHP with Forms and Sessions', 'Form Handling:: GET and POST.', 'Validation and Sanitisation:: Security.', 'Sessions and Cookies:: Login systems.', 'File Handling and Uploads:: Use.'],
    ['PHP with MySQL', 'MySQL:: Database and tables.', 'PHP-MySQL Connectivity:: MySQLi and PDO.', 'CRUD Application:: Insert, view, update, delete.', 'OOP in PHP and Frameworks:: Classes; Laravel basics.'],
  ],
  'Software Engineering and Project Management': [
    ['Software Process', 'Software Engineering:: Need, characteristics.', 'SDLC Models:: Waterfall, spiral, incremental.', 'Agile:: Scrum, Kanban.', 'DevOps:: CI/CD basics.'],
    ['Requirements and Design', 'Requirement Engineering:: Process, feasibility study.', 'Functional and Non-Functional Requirements:: SRS document.', 'Software Prototyping:: Throwaway and evolutionary.', 'Structured Analysis:: DFD and functional models.', 'Design Concepts:: Modularity, cohesion, coupling.', 'Architecture:: Layered, MVC, microservices.'],
    ['Testing and Quality', 'Testing Levels:: Unit to acceptance.', 'Black-Box and White-Box:: Techniques.', 'Software Quality:: ISO 9126, CMMI.', 'Maintenance:: Types, re-engineering.'],
    ['Project Planning', 'Project Management:: Life cycle.', 'Estimation:: LOC, function points, COCOMO.', 'Scheduling:: WBS, Gantt, CPM, PERT.', 'Tools:: Jira, MS Project.'],
    ['Risk and Configuration Management', 'Risk Management:: Identification, RMMM.', 'Configuration Management:: Version control (Git).', 'Team Management:: Roles, communication.', 'Project Monitoring:: Earned value.'],
  ],
  'Business Communication and Ethics': [
    ['Communication Basics', 'Communication:: Process and types.', 'Barriers:: Overcoming.', 'Listening:: Active listening.', 'Non-Verbal Communication:: Body language.'],
    ['Business Writing', 'Letters and Emails:: Formal formats.', 'Reports and Proposals:: Structure.', 'Technical Documentation:: For software.', 'Minutes and Notices:: Format.'],
    ['Oral and Employment Skills', 'Presentations:: Planning and delivery.', 'Group Discussion:: Skills.', 'Resume and Interviews:: Preparation.', 'Meetings and Negotiation:: Skills.'],
    ['Business Ethics', 'Ethics:: Meaning and theories.', 'Ethical Decision Making:: Models.', 'Corporate Governance and CSR:: Basics.', 'Whistle-blowing:: Issues.'],
    ['IT Ethics', 'Professional Codes:: ACM, IEEE.', 'Privacy and Data Protection:: DPDP Act 2023.', 'Intellectual Property:: Software licences, plagiarism.', 'Cyber Laws:: IT Act 2000.'],
  ],
  'Domain Elective 1': [
    ['Data Science Track: Data Science', 'Data, Relations and Preprocessing:: Data types, cleaning, missing values with Pandas.', 'Correlation and Regression:: Pearson correlation; linear regression.', 'Association Rule Mining and Classification:: Apriori; decision trees, KNN.', 'Clustering and Time Series Analysis:: K-means; trend, seasonality, ARIMA.', 'Visualisation and Applications:: Matplotlib, Seaborn; business, health, market trends.'],
    ['AI / ML Track: Artificial Intelligence', 'Introduction to Artificial Intelligence:: Agents, environments, history.', 'Local Search Algorithms:: Hill climbing, simulated annealing, genetic algorithms.', 'Knowledge Representation:: Propositional and first-order logic, semantic networks.', 'Game Playing:: Minimax, alpha-beta pruning.', 'Natural Language Processing:: Tokenisation, parsing, language models.'],
    ['Cyber Security Track: Cyber Security Fundamentals', 'Security Concepts:: CIA, threats.', 'Malware and Attacks:: Types.', 'Network Security Basics:: Firewalls.', 'Security Practices:: Passwords, 2FA.'],
    ['Cloud Track: Cloud Fundamentals', 'Cloud Models:: IaaS, PaaS, SaaS.', 'Virtualisation:: VMs, containers.', 'Cloud Providers:: AWS, Azure, GCP.', 'Cloud Storage:: Types.'],
    ['Full Stack Track: Front-End Development', 'Modern JavaScript:: ES6+.', 'React Basics:: Components, props, state.', 'Styling:: Tailwind CSS.', 'Version Control:: Git and GitHub.'],
    ['Core Computing Track: Microprocessors', '8085 / 8086 Architecture:: Registers, ALU, bus, segmentation.', 'Instruction Set and Addressing Modes:: Assembly programs.', 'Interrupts and Timing Diagrams:: Machine cycles.', 'Interfacing:: Memory, 8255 PPI, 8253 timer, 8259 PIC.', 'Microcontrollers:: 8051 and ARM basics.'],
  ],
  'Python Programming Lab': LAB('Basics:: Programs on operators, input-output.', 'Control Flow:: Prime, factorial, patterns.', 'Lists, Tuples, Dictionaries:: Operations.', 'Functions and Recursion:: Programs.', 'File Handling:: Read and write files.', 'OOP:: Classes, inheritance.', 'Exception Handling:: try-except programs.', 'Libraries:: NumPy arrays, Pandas DataFrame, Matplotlib chart.'),
  'Web Technologies Through PHP Lab': LAB('HTML Page:: Forms and tables.', 'CSS:: Responsive layout.', 'JavaScript:: Form validation.', 'PHP Basics:: Arrays and functions.', 'Form Processing:: GET and POST.', 'Login System:: Sessions and cookies.', 'PHP-MySQL:: CRUD application.', 'Mini Project:: Student record / shopping cart website.'),

  // ---------- Sem 2 ----------
  'Object-Oriented Analysis and Design Using UML': [
    ['Object-Oriented Concepts', 'Objects and Classes:: Basics.', 'Encapsulation, Inheritance, Polymorphism:: Principles.', 'OO Development Life Cycle:: Phases.', 'OO Methodologies:: Booch, Rumbaugh, Jacobson.'],
    ['UML Basics', 'UML:: Building blocks.', 'Use Case Diagrams:: Actors and relationships.', 'Use Case Specification:: Writing.', 'UML Tools:: StarUML, draw.io.'],
    ['Structural Modelling', 'Class Diagrams:: Associations, aggregation, composition.', 'Object Diagrams:: Use.', 'Package Diagrams:: Organisation.', 'Component and Deployment Diagrams:: Use.'],
    ['Behavioural Modelling', 'Sequence Diagrams:: Messages.', 'Communication Diagrams:: Use.', 'State Machine Diagrams:: States, transitions.', 'Activity Diagrams:: Swimlanes.'],
    ['Design Patterns and Case Studies', 'Design Principles:: SOLID.', 'Design Patterns:: Singleton, Factory, Observer, MVC.', 'Forward and Reverse Engineering:: Code from UML.', 'Case Studies:: ATM, library, online shopping.'],
  ],
  'Venture Ideation and Entrepreneurship': [
    ['Entrepreneurship', 'Entrepreneur:: Traits and types.', 'Tech Entrepreneurship:: Software startups.', 'Startup Ecosystem in India:: Unicorns.', 'Entrepreneurial Mindset:: Risk-taking.'],
    ['Ideation', 'Idea Generation:: Design thinking.', 'Problem Validation:: Customer interviews.', 'Opportunity Assessment:: Market size.', 'Business Model Canvas and Lean Canvas:: Use.'],
    ['Building the Venture', 'Minimum Viable Product:: Building fast.', 'Product-Market Fit:: Signs.', 'Go-to-Market Strategy:: Channels.', 'Pricing Models:: SaaS, freemium.'],
    ['Funding and Legal', 'Funding Stages:: Bootstrapping to Series A.', 'Angel Investors and VCs:: Pitch deck.', 'Government Support:: Startup India, MUDRA.', 'Legal:: Company registration, IPR.'],
    ['Growth', 'Scaling:: Teams and processes.', 'Digital Marketing for Startups:: Growth hacking.', 'Financial Basics:: Burn rate, runway.', 'Case Studies:: Indian startups.'],
  ],
  'Domain Elective 2': [
    ['Data Science Track: Data Mining', 'Data Processing:: Cleaning, integration, reduction, transformation; data warehouse and OLAP.', 'Mining Frequent Patterns and Advanced Pattern Mining:: Apriori, FP-growth, sequential patterns.', 'Classification Techniques:: Decision trees, Naive Bayes, SVM, evaluation.', 'Clustering Techniques:: K-means, hierarchical, DBSCAN.', 'Outlier Detection and Applications:: Statistical and distance-based methods; fraud detection.'],
    ['AI / ML Track: Machine Learning', 'Supervised Learning:: Regression, classification.', 'Decision Trees and SVM:: Use.', 'Unsupervised Learning:: K-means.', 'Model Evaluation:: Metrics.'],
    ['Cyber Security Track: Cryptography', 'Symmetric Ciphers:: DES, AES.', 'Public Key Cryptography:: RSA.', 'Hash and Signatures:: SHA, DSS.', 'PKI:: Certificates.'],
    ['Cloud Track: Virtualisation and Containers', 'Hypervisors:: Types.', 'Docker:: Images, containers.', 'Kubernetes:: Pods, deployments.', 'Infrastructure as Code:: Terraform basics.'],
    ['Full Stack Track: Back-End Development', 'Node.js:: Event loop.', 'Express:: REST APIs.', 'MongoDB:: CRUD.', 'Authentication:: JWT.'],
    ['Core Computing Track: Compiler Design', 'Overview of a Compiler:: Phases and passes.', 'Lexical Analyser:: Tokens, regular expressions, LEX.', 'Syntax Analysis:: CFG, PDA and NPDA; top-down and bottom-up parsers.', 'Parsers:: Recursive descent, operator precedence, LR (SLR, CLR, LALR).', 'Semantic Analysis and Code Optimisation:: Type checking; loop and peephole optimisation.'],
  ],
  'Domain Elective 3': [
    ['Data Science Track: Statistical Methods for Data Science', 'Hypothesis Testing:: t, chi-square.', 'Regression Analysis:: Multiple regression.', 'ANOVA:: Use.', 'Time Series:: ARIMA basics.'],
    ['AI / ML Track: Soft Computing', 'Fuzzy Logic:: Sets and rules.', 'Neural Networks:: Perceptron, backpropagation.', 'Genetic Algorithms:: Operators.', 'Hybrid Systems:: Neuro-fuzzy.'],
    ['Cyber Security Track: Network Security', 'Network Attacks:: Sniffing, spoofing, DoS.', 'Firewalls and IDS/IPS:: Types.', 'VPN and IPSec:: Working.', 'Wireless Security:: WPA2, WPA3.'],
    ['Cloud Track: Cloud Architecture', 'Cloud Design Patterns:: Scalability.', 'Load Balancing and Auto Scaling:: Use.', 'Serverless:: AWS Lambda.', 'Cloud Cost Management:: Basics.'],
    ['Full Stack Track: Full Stack Frameworks', 'MERN Stack:: Architecture.', 'Next.js:: Pages and APIs.', 'State Management:: Redux.', 'Deployment:: Vercel, Netlify.'],
    ['IoT Track: Internet of Things', 'IoT Introduction:: Physical design, logical design, communication models.', 'IoT Programming:: Arduino, Raspberry Pi with Python.', 'IoT Applications:: Smart home, city, agriculture, health.', 'Network of Wireless Sensor Nodes:: WSN architecture, sensor node hardware.', 'MAC, Routing and Transport Control in WSN:: S-MAC, LEACH, energy-aware routing, transport protocols.'],
    ['Core Computing Track: Wireless Networks', 'Wireless Networks:: Introduction, wireless transmission.', 'Modulation:: Analogue and digital modulation.', 'Spread Spectrum:: FHSS, DSSS.', 'Wireless MAC:: CSMA/CA, IEEE 802.11.', 'Mobility:: Mobile IP, TCP over wireless, mobile ad hoc networks.'],
  ],
  'Java Programming 1': [
    ['Java Basics', 'JDK, JRE and JVM:: Bytecode and how Java runs.', 'Data Types, Keywords, Operators:: Type conversion and casting.', 'Control Statements:: Loops, switch.', 'Arrays:: 1-D, 2-D and ragged (jagged) arrays.', 'ArrayList and Strings:: Dynamic lists, String methods.'],
    ['Classes and Objects', 'Classes:: Objects, constructors.', 'Inheritance:: Types, super.', 'Polymorphism:: Overloading, overriding.', 'Abstract Classes and Interfaces:: Use.'],
    ['Packages and Exceptions', 'Packages:: Access modifiers.', 'Exception Handling:: try, catch, finally, throw.', 'Custom Exceptions:: Creating.', 'Wrapper Classes:: Autoboxing.'],
    ['Multithreading and I/O', 'Threads:: Life cycle, Runnable.', 'Synchronisation:: Locks.', 'File I/O:: Streams.', 'Serialization:: Use.'],
    ['Collections and JDBC', 'Collections Framework:: List, Set, Map.', 'Generics and Lambda:: Use.', 'JDBC:: Database connectivity.', 'GUI Basics:: Swing / JavaFX.'],
  ],
  'DBMS Lab': LAB('DDL:: CREATE, ALTER, DROP tables.', 'DML:: INSERT, UPDATE, DELETE.', 'Constraints:: Primary key, foreign key, check.', 'Queries:: WHERE, ORDER BY, GROUP BY, HAVING.', 'Joins and Subqueries:: Types.', 'Views and Indexes:: Creation.', 'PL/SQL:: Procedures, functions, triggers, cursors.', 'Mini Project:: Database for a library / hospital.'),
  'Domain Elective 2 Lab': LAB('Data Science / ML:: Data preprocessing and a classification model in Python.', 'Clustering:: K-means on a dataset.', 'Cyber Security:: Encryption with AES and RSA in Python.', 'Cloud:: Run an app in a Docker container.', 'Kubernetes:: Deploy a container (minikube).', 'Full Stack:: REST API with Node.js and Express.', 'Database:: MongoDB CRUD from Node.js.', 'Mini Project:: In the chosen domain.'),
  'Java Programming Lab': LAB('Basics:: Programs on loops and arrays.', 'Classes and Objects:: Constructors.', 'Inheritance and Interfaces:: Programs.', 'Exception Handling:: Custom exceptions.', 'Multithreading:: Thread programs.', 'File Handling:: Read and write.', 'Collections:: ArrayList, HashMap programs.', 'JDBC:: Connect Java to MySQL.'),
  'Object-Oriented Analysis and Design Using UML Lab': LAB('Problem Statement:: For a case study system.', 'Use Case Diagram:: With specifications.', 'Class Diagram:: With relationships.', 'Sequence and Communication Diagrams:: Use.', 'State Machine Diagram:: Use.', 'Activity Diagram:: With swimlanes.', 'Component and Deployment Diagrams:: Use.', 'Case Studies:: ATM, library, railway reservation in StarUML.'),

  // ---------- Sem 3 ----------
  'Modelling and Simulation': [
    ['Introduction', 'System and Model:: Types of models.', 'Simulation:: When to use it.', 'Steps in a Simulation Study:: Process.', 'Discrete and Continuous Systems:: Examples.'],
    ['Statistical Models', 'Probability Distributions:: Discrete and continuous.', 'Queuing Models:: M/M/1, M/M/c.', 'Inventory Models:: Basics.', 'Performance Measures:: Waiting time.'],
    ['Random Numbers', 'Random Number Generation:: Linear congruential method.', 'Tests for Random Numbers:: Frequency, runs.', 'Random Variate Generation:: Inverse transform.', 'Monte Carlo Simulation:: Examples.'],
    ['Simulation Modelling', 'Discrete-Event Simulation:: Event list.', 'Simulation of Queuing Systems:: Single server.', 'Input Modelling:: Data fitting.', 'Simulation Languages:: GPSS, SimPy, Arena.'],
    ['Output Analysis', 'Verification and Validation:: Of models.', 'Output Analysis:: Confidence intervals.', 'Comparing Systems:: Alternatives.', 'Case Studies:: Bank, network, manufacturing.'],
  ],
  'Domain Elective 4': [
    ['Data Science Track: Big Data Analytics', 'Hadoop:: HDFS, MapReduce.', 'Spark:: RDDs, DataFrames.', 'NoSQL:: MongoDB, Cassandra.', 'Stream Processing:: Kafka basics.'],
    ['AI / ML Track: Deep Learning', 'Neural Networks:: Training.', 'CNN:: Image recognition.', 'RNN and LSTM:: Sequences.', 'Frameworks:: TensorFlow, PyTorch.'],
    ['Cyber Security Track: Ethical Hacking', 'Ethical Hacking:: Phases.', 'Reconnaissance and Scanning:: Nmap.', 'Exploitation:: Metasploit basics.', 'Web Vulnerabilities:: OWASP Top 10.'],
    ['Cloud Track: DevOps', 'DevOps:: Culture and practices.', 'CI/CD:: Jenkins, GitHub Actions.', 'Configuration Management:: Ansible.', 'Monitoring:: Prometheus, Grafana.'],
    ['Full Stack Track: Mobile App Development', 'Android Basics:: Activities, layouts.', 'Flutter / React Native:: Cross-platform.', 'APIs in Apps:: Networking.', 'Publishing:: Play Store.'],
    ['Core Computing Track: Advanced Data Structure and Algorithms', 'Review of Basic Data Structures:: Arrays, lists, stacks, queues, trees.', 'Dynamic Data Structures:: Red-black trees, B-trees, skip lists, tries.', 'Expected Time Complexity:: Average-case and amortised analysis.', 'Approximation Algorithms:: Vertex cover, TSP.', 'Probabilistic and Randomised Algorithms:: Randomised quicksort, Monte Carlo vs Las Vegas.'],
    ['Core Computing Track: Parallel and Distributed Systems', 'Parallel Systems:: Hardware; Flynn classification - SIMD, MISD, MIMD.', 'Multiprocessor Systems:: Shared memory multiprocessors, synchronisation.', 'Parallel Programming:: Parallel algorithms; shared memory, message passing (MPI), data parallel.', 'Distributed Systems:: Distributed object-based systems (RMI, CORBA).', 'Distributed File Systems:: NFS, HDFS.'],
  ],
  'Domain Elective 5': [
    ['Data Science Track: Data Visualisation and BI', 'Visualisation Principles:: Charts.', 'Power BI:: Dashboards.', 'Tableau:: Basics.', 'Storytelling with Data:: Reports.'],
    ['AI / ML Track: Natural Language Processing', 'Text Preprocessing:: Tokenisation.', 'Word Embeddings:: Word2Vec.', 'Transformers:: Attention.', 'Large Language Models:: Uses and prompting.'],
    ['Cyber Security Track: Digital Forensics', 'Forensics Process:: Evidence handling.', 'Disk and File Forensics:: Tools.', 'Network Forensics:: Packet analysis.', 'Cyber Laws:: Evidence in court.'],
    ['Cloud Track: Cloud Security', 'Shared Responsibility:: Model.', 'IAM:: Policies.', 'Data Encryption:: At rest and in transit.', 'Compliance:: Standards.'],
    ['Full Stack Track: Software Testing and Automation', 'Testing Types:: Functional, performance.', 'Selenium:: Web automation.', 'Unit Testing:: JUnit, Jest.', 'API Testing:: Postman.'],
    ['Core Computing Track: Advanced Computer Architecture', 'Register Transfer Language:: Register, bus and memory transfer.', 'Micro-operations:: Arithmetic, logic and shift micro-operations.', 'Arithmetic Logic Shift Unit:: Design.', 'Computer Arithmetic:: Booth multiplication, division, floating point.', 'Parallelism:: Pipelining, superscalar, multiprocessors.'],
    ['Wireless Track: Wireless and Mobile Networks', 'Wireless Telecommunication Systems and Networks:: Evolution 1G to 5G.', 'Common Cellular System Components:: Cells, BTS, BSC, MSC; frequency reuse, handoff.', 'Wireless Network Architecture and Operation:: Call setup, roaming.', 'GSM and TDMA Technology:: GSM architecture, channels.', 'CDMA, CDPD and EDGE Data Networks:: Spread spectrum; packet data.', 'Wireless LAN / PAN:: IEEE 802.11 Wi-Fi, Bluetooth, Zigbee.'],
  ],
  'Domain Elective 6': [
    ['Data Science Track: Predictive Analytics', 'Predictive Models:: Regression, trees.', 'Ensemble Methods:: Random forest, XGBoost.', 'Model Deployment:: Flask APIs.', 'Case Studies:: Sales, churn prediction.'],
    ['AI / ML Track: Computer Vision', 'Image Processing:: OpenCV.', 'Object Detection:: YOLO basics.', 'Image Segmentation:: Basics.', 'Applications:: Face recognition.'],
    ['Cyber Security Track: Security Operations', 'SOC:: Roles.', 'SIEM:: Tools.', 'Incident Response:: Steps.', 'Threat Intelligence:: Basics.'],
    ['Cloud Track: Multi-Cloud and Edge', 'Multi-Cloud:: Strategy.', 'Edge Computing:: Use.', 'IoT and Cloud:: Integration.', 'Migration:: Moving apps to the cloud.'],
    ['Full Stack Track: Microservices', 'Microservices:: Architecture.', 'API Gateway:: Use.', 'Message Queues:: RabbitMQ.', 'Containers in Production:: Docker, Kubernetes.'],
    ['Core Computing Track: Web-Based Programming', 'World Wide Web:: Web servers, client-server model, browser architecture.', 'Search Engines and Caching:: SEO, browser caching, CGI interface.', 'Hypertext:: HTML, DHTML, HTTP.', 'Scripting:: JSP, ASP.', 'Java for the Web:: Java Beans, Swing, Servlets, Applets, RMI.'],
    ['Core Computing Track: Cloud Computing and IoT', 'Cloud Fundamentals:: Cloud services, benefits and challenges.', 'Types of Cloud:: Public, private, hybrid, community; key characteristics.', 'Grid and Cluster Computing:: Grid vs cloud computing.', 'IoT:: Architecture, sensors, protocols (MQTT).', 'Cloud for IoT:: IoT platforms, data storage and analytics.'],
    ['Digital Marketing Track: Digital Marketing', 'Going Digital - The Evolution of Marketing:: Traditional vs digital marketing, digital channels.', 'The Search for Success:: Search marketing, Google Ads (PPC), keywords.', 'Search Engine Optimisation:: On-page, off-page, technical SEO.', 'Email Marketing and Social Media Marketing:: Campaigns, Facebook, Instagram, LinkedIn, YouTube.', 'Web Analytics:: Google Analytics; acquisition, conversion and retention metrics.'],
  ],
  'Computer Graphics': [
    ['Introduction', 'Computer Graphics:: Applications.', 'Display Devices:: Raster and random scan.', 'Input Devices:: Types.', 'Graphics Software:: OpenGL basics.'],
    ['Output Primitives', 'Line Drawing:: DDA, Bresenham.', 'Circle Drawing:: Midpoint algorithm.', 'Ellipse Drawing:: Midpoint algorithm.', 'Polygon Filling:: Scan-line, flood fill, boundary fill.'],
    ['2D Transformations and Clipping', '2D Transformations:: Translation, rotation, scaling.', 'Homogeneous Coordinates:: Composite transformations.', 'Window to Viewport:: Mapping.', 'Clipping:: Cohen-Sutherland, Sutherland-Hodgman.'],
    ['3D Graphics', '3D Transformations:: Basics.', 'Projections:: Parallel and perspective.', 'Curves:: Bezier, B-spline.', 'Hidden Surface Removal:: Z-buffer.'],
    ['Rendering and Animation', 'Illumination Models:: Phong.', 'Shading:: Gouraud, Phong shading.', 'Colour Models:: RGB, CMY, HSV.', 'Animation:: Techniques, key frames.'],
  ],
  'Domain Elective 5 Lab': LAB('Data Science:: Dashboard in Power BI / Tableau.', 'NLP:: Text classification in Python.', 'LLM:: Using an AI API with prompts.', 'Forensics:: Recovering deleted files with a forensic tool.', 'Cloud Security:: IAM users and policies.', 'Testing:: Selenium test for a web page.', 'API Testing:: Postman collection.', 'Mini Project:: In the chosen domain.'),
  'Domain Project': [
    ['Project Selection', 'Choosing a Domain Problem:: From your elective track.', 'Literature Survey:: Existing solutions.', 'Objectives and Scope:: Writing.', 'Synopsis:: Approval.'],
    ['Analysis and Design', 'Requirements:: SRS.', 'Design:: UML and database design.', 'Technology Stack:: Selection.', 'Project Plan:: Milestones.'],
    ['Implementation', 'Development:: Modules.', 'Version Control:: Git.', 'Testing:: Test cases.', 'Deployment:: Cloud / app store.'],
    ['Report and Presentation', 'Project Report:: Format.', 'Results:: Screenshots and analysis.', 'Presentation and Demo:: Delivery.', 'Viva:: Preparation.'],
  ],

  // ---------- Sem 4 ----------
  'Full-time Industry Project and Seminar': [
    ['Getting the Industry Project', 'Choosing a Company:: IT company, startup or research lab.', 'Project Allotment:: Problem from the industry mentor.', 'Joining Formalities:: NOC, offer letter, college approval.', 'Work Plan:: 16-20 week timeline.'],
    ['Requirement Analysis and Design', 'Understanding the Domain:: Company product and users.', 'Requirements:: SRS with the mentor.', 'System Design:: Architecture, UML, database.', 'Tools and Tech Stack:: As used in the company.'],
    ['Development in Industry', 'Agile Work:: Sprints, stand-ups, Jira.', 'Coding Standards:: Code reviews, Git workflow.', 'Testing:: Unit, integration, QA.', 'Deployment:: CI/CD, cloud.'],
    ['Seminar', 'Seminar Topic:: A current technology related to the project.', 'Research:: Papers and articles.', 'Slides:: Clear and visual.', 'Delivery:: 15-20 minute talk with Q&A.'],
    ['Report, Evaluation and Viva', 'Weekly Diary:: Progress record signed by the mentor.', 'Project Report:: Abstract, chapters, screenshots, references.', 'Evaluation:: Mid-term and final by college and company.', 'Viva-Voce and Placement:: Demo; turning the project into a job offer.'],
  ],
};
const U = { ...B, ...NEW };
// Popular books and authors (from the "MCA Syllabus 2025" books table given by the site owner), by paper title
export const MCA_BOOKS = {
  "Data Base Management Systems": "Database System Concepts - Abraham Silberschatz, Henry Korth, S. Sudarshan; Database Management Systems - Raghu Ramakrishnan, Johannes Gehrke.",
  "DBMS Lab": "Database System Concepts - Abraham Silberschatz, Henry Korth, S. Sudarshan; Database Management Systems - Raghu Ramakrishnan, Johannes Gehrke.",
  "Operating Systems": "Operating System Concepts - Abraham Silberschatz, Peter B. Galvin, Greg Gagne; An Introduction to Operating Systems - H. M. Deitel.",
  "Software Engineering and Project Management": "Software Engineering - Ian Sommerville; Software Engineering Concepts - Richard Fairley; Software Project Management in Practice - Pankaj Jalote.",
  "Java Programming 1": "Java: The Complete Reference - Herbert Schildt; Core Java Volume I - Fundamentals - Cay S. Horstmann. OOP concepts: The Complete Reference C++ - Herbert Schildt; Object Oriented Programming in C++ - Robert Lafore.",
  "Java Programming Lab": "Java: The Complete Reference - Herbert Schildt; Core Java Volume I - Fundamentals - Cay S. Horstmann. OOP concepts: The Complete Reference C++ - Herbert Schildt; Object Oriented Programming in C++ - Robert Lafore.",
  "Web Technologies Through PHP": "Fundamentals of Web Development - Randy Connolly, Ricardo Hoar; PHP and MySQL Web Development - Luke Welling, Laura Thomson.",
  "Web Technologies Through PHP Lab": "Fundamentals of Web Development - Randy Connolly, Ricardo Hoar; PHP and MySQL Web Development - Luke Welling, Laura Thomson.",
  "Domain Elective 1": "Data Analytics: Making Sense of Data I - Glenn J. Myatt, Wayne P. Johnson; Data Mining for Business Intelligence - Galit Shmueli, Nitin R. Patel, Peter C. Bruce.",
  "Domain Elective 2": "Data Analytics: Making Sense of Data I - Glenn J. Myatt, Wayne P. Johnson; Data Mining for Business Intelligence - Galit Shmueli, Nitin R. Patel, Peter C. Bruce. Machine Learning: Introduction to Machine Learning - Ethem Alpaydin; Machine Learning: A Probabilistic Perspective - Kevin P. Murphy; Pattern Recognition and Machine Learning - Christopher M. Bishop.",
  "Domain Elective 2 Lab": "Data Analytics: Making Sense of Data I - Glenn J. Myatt, Wayne P. Johnson; Data Mining for Business Intelligence - Galit Shmueli, Nitin R. Patel, Peter C. Bruce. Machine Learning: Introduction to Machine Learning - Ethem Alpaydin; Machine Learning: A Probabilistic Perspective - Kevin P. Murphy; Pattern Recognition and Machine Learning - Christopher M. Bishop.",
  "Domain Elective 3": "Machine Learning: Introduction to Machine Learning - Ethem Alpaydin; Machine Learning: A Probabilistic Perspective - Kevin P. Murphy; Pattern Recognition and Machine Learning - Christopher M. Bishop. Internet of Things: Internet of Things - A Hands-on Approach - Arshdeep Bahga, Vijay Madisetti; Architecting the Internet of Things - Dieter Uckelmann, Mark Harrison, Florian Michahelles.",
  "Domain Elective 4": "Data Analytics: Making Sense of Data I - Glenn J. Myatt, Wayne P. Johnson; Data Mining for Business Intelligence - Galit Shmueli, Nitin R. Patel, Peter C. Bruce. Data Structures and Algorithms: Data Structures - A Pseudocode Approach with C - Richard F. Gilberg, Behrouz A. Forouzan; Design and Analysis of Algorithms - S. Sridhar.",
  "Computer Networks": "TCP/IP Protocol Suite - Behrouz A. Forouzan; Computer Networks - Andrew S. Tanenbaum.",
  "Domain Elective 6": "Internet of Things: Internet of Things - A Hands-on Approach - Arshdeep Bahga, Vijay Madisetti; Architecting the Internet of Things - Dieter Uckelmann, Mark Harrison, Florian Michahelles.",
};
const P = (name, title = name) => {
  if (!U[name]) throw new Error(`MCA: no units for ${name}`);
  return [title, `MCA · ${title}`, U[name], MCA_BOOKS[title]];
};

export const MCA_SEMS = {
  1: [
    P('Python Programming'),
    P('Web Technologies Through PHP'),
    P('Software Engineering and Project Management'),
    P('Business Communication and Ethics'),
    P('Domain Elective 1'),
    P('Python Programming Lab'),
    P('Web Technologies Through PHP Lab'),
  ],
  2: [
    P('Database Management Systems', 'Data Base Management Systems'),
    P('Operating Systems'),
    P('Object-Oriented Analysis and Design Using UML'),
    P('Venture Ideation and Entrepreneurship'),
    P('Domain Elective 2'),
    P('Domain Elective 3'),
    P('Java Programming 1'),
    P('DBMS Lab'),
    P('Domain Elective 2 Lab'),
    P('Java Programming Lab'),
    P('Object-Oriented Analysis and Design Using UML Lab'),
  ],
  3: [
    P('Modelling and Simulation'),
    P('Computer Networks'),
    P('Domain Elective 4'),
    P('Domain Elective 5'),
    P('Domain Elective 6'),
    P('Computer Graphics'),
    P('Domain Elective 5 Lab'),
    P('Domain Project'),
  ],
  4: [
    P('Full-time Industry Project and Seminar'),
  ],
};
