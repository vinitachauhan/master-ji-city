// BBA - CCSU Meerut semester scheme (Sem 1 to Sem 6): every paper with its units (chapters) and textbook topics.
// Format: semester → [[subject, "Paper code · title", [[unit name, "Topic:: explanation", ...], ...]], ...]
// Semester 1 also keeps the site's older BBA subjects (Principles of Management, Business Communication) from college_more.mjs.
export const BBA_SEMS = {
  1: [
    ['Micro Economics', 'BBA-102 · Business Economics - I (Micro Economics)', [
      ['Introduction to Economics', 'Definitions:: Adam Smith (wealth), Marshall (welfare), Robbins (scarcity).', 'Micro and Macro Economics:: Scope and differences.', 'Central Problems of an Economy:: What, how, for whom.', 'Production Possibility Curve:: Scarcity and opportunity cost.', 'Economic Systems:: Capitalist, socialist, mixed.'],
      ['Demand and Consumer Behaviour', 'Law of Demand:: Determinants and exceptions.', 'Elasticity of Demand:: Price, income, cross; measurement methods.', 'Utility Analysis:: Law of diminishing marginal utility; equi-marginal utility.', 'Indifference Curve Analysis:: Properties and consumer equilibrium.', 'Consumer Surplus:: Meaning and measurement.'],
      ['Supply, Production and Cost', 'Law of Supply:: Elasticity of supply.', 'Production Function:: Law of variable proportions.', 'Returns to Scale:: Economies and diseconomies of scale.', 'Cost Concepts:: Short-run and long-run cost curves.', 'Revenue Curves:: TR, AR, MR.'],
      ['Market Structures', 'Perfect Competition:: Price and output in the short and long run.', 'Monopoly:: Price discrimination.', 'Monopolistic Competition:: Selling costs; product differentiation.', 'Oligopoly:: Kinked demand curve.', 'Factor Pricing:: Rent, wages, interest, profit (basics).'],
    ]],
    ['Business Mathematics', 'BBA-103 · Business Mathematics', [
      ['Commercial Arithmetic', 'Ratio, Proportion and Percentage:: Business uses.', 'Simple and Compound Interest:: Formulas.', 'Annuities:: Present and future value.', 'Discount:: True and banker\'s discount.', 'Profit and Loss:: Problems.'],
      ['Algebra', 'Indices and Logarithms:: Rules.', 'Equations:: Linear and quadratic.', 'Progressions:: AP and GP.', 'Permutations and Combinations:: Business problems.', 'Set Theory:: Venn diagrams.'],
      ['Matrices', 'Types of Matrices:: Basics.', 'Matrix Operations:: Addition and multiplication.', 'Determinants:: Properties.', 'Inverse of a Matrix:: Adjoint method.', 'Solving Equations:: Matrix method in business problems.'],
      ['Calculus in Business', 'Differentiation:: Basic rules.', 'Marginal Concepts:: Marginal cost and revenue.', 'Maxima and Minima:: Profit maximisation, cost minimisation.', 'Integration:: Basics.', 'Applications:: Total cost from marginal cost; consumer surplus.'],
    ]],
    ['Financial Accounting', 'BBA-104 · Financial Accounting', [
      ['Introduction to Accounting', 'Meaning, Objectives and Users:: Who uses accounts.', 'Accounting Concepts and Conventions:: GAAP.', 'Accounting Standards and IFRS:: Basics.', 'Accounting Equation:: Effect of transactions.', 'Double Entry System:: Rules of debit and credit.'],
      ['Recording Transactions', 'Journal:: Journal entries.', 'Ledger:: Posting and balancing.', 'Subsidiary Books:: Cash book, purchase and sales books.', 'Trial Balance:: Preparation; errors and rectification.', 'Bank Reconciliation Statement:: Preparation.'],
      ['Final Accounts', 'Capital and Revenue:: Expenditure and receipts.', 'Trading and Profit and Loss Account:: Preparation.', 'Balance Sheet:: Marshalling of assets and liabilities.', 'Adjustments:: Closing stock, outstanding, prepaid, bad debts.', 'Depreciation:: SLM and WDV methods.'],
      ['Special Accounts', 'Bills of Exchange:: Accounting.', 'Consignment Accounts:: Basics.', 'Joint Venture:: Accounts.', 'Non-Profit Organisations:: Receipts and payments; income and expenditure account.', 'Computerised Accounting:: Tally basics.'],
    ]],
    ['Computer Applications', 'BBA-106 · Fundamentals of Computers and Applications', [
      ['Computer Basics', 'Characteristics and Generations:: Evolution of computers.', 'Components:: Input, output, CPU, memory.', 'Hardware and Software:: Types of software.', 'Number Systems:: Binary basics.', 'Computers in Business:: Uses.'],
      ['Operating Systems and Internet', 'Windows:: Files and folders.', 'Internet:: Browsers, search engines, email.', 'Cloud Services:: Google Drive, online office.', 'Cyber Security:: Safe passwords, phishing.', 'Digital Payments:: UPI and net banking.'],
      ['Office Applications', 'MS Word:: Letters, tables, mail merge.', 'MS Excel:: Formulas, functions, charts.', 'MS PowerPoint:: Business presentations.', 'Excel for Business:: Payroll, sales report.', 'Google Workspace:: Docs, Sheets, Slides.'],
      ['Information Systems', 'Data and Information:: Difference.', 'Database Basics:: Tables and queries.', 'MIS:: Management information system.', 'E-Commerce:: Basics.', 'Emerging Technologies:: AI, IoT, blockchain.'],
    ]],
  ],
  2: [
    ['Organisational Behaviour', 'BBA-201 · Organisational Behaviour', [
      ['Introduction to OB', 'Meaning, Nature and Scope:: Behaviour of people at work.', 'Contributing Disciplines:: Psychology, sociology, anthropology.', 'Models of OB:: Autocratic, custodial, supportive, collegial.', 'Challenges and Opportunities:: Diversity, globalisation.', 'Hawthorne Studies:: Human relations movement.'],
      ['Individual Behaviour', 'Personality:: Determinants; Big Five; MBTI.', 'Perception:: Process; attribution theory.', 'Learning:: Theories and reinforcement.', 'Attitudes and Job Satisfaction:: Components.', 'Motivation:: Maslow, Herzberg, McClelland, Vroom.'],
      ['Group Behaviour', 'Group Dynamics:: Formation and stages.', 'Teams:: Effective teamwork.', 'Leadership:: Trait, behavioural, contingency theories.', 'Power and Politics:: Bases of power.', 'Conflict and Negotiation:: Conflict-handling styles.'],
      ['Organisation Dynamics', 'Organisational Culture:: Creating and sustaining culture.', 'Organisational Change:: Lewin\'s model; resistance.', 'Stress Management:: Causes and coping.', 'Organisational Development:: Interventions.', 'Work-Life Balance:: Wellbeing.'],
    ]],
    ['Macro Economics', 'BBA-202 · Business Economics - II (Macro Economics)', [
      ['National Income', 'Concepts:: GDP, GNP, NNP, NI, PI, DPI.', 'Measurement:: Product, income and expenditure methods.', 'Circular Flow of Income:: Two, three and four sectors.', 'Difficulties in Measurement:: Problems.', 'National Income and Welfare:: Limitations.'],
      ['Income and Employment', 'Classical Theory:: Say\'s law.', 'Keynesian Theory:: Effective demand.', 'Consumption Function:: APC and MPC.', 'Investment and Multiplier:: Working of the multiplier.', 'Saving and Investment:: Equilibrium.'],
      ['Money, Banking and Inflation', 'Money:: Functions; money supply.', 'Commercial Banks:: Credit creation.', 'Reserve Bank of India:: Monetary policy tools.', 'Inflation:: Types, causes, control.', 'Deflation and Stagflation:: Meaning.'],
      ['Macro Policies', 'Business Cycles:: Phases and theories.', 'Fiscal Policy:: Taxes and government spending.', 'Monetary Policy:: Repo rate and CRR.', 'Balance of Payments:: Current and capital accounts.', 'Foreign Exchange:: Exchange rate.'],
    ]],
    ['Business Statistics', 'BBA-203 · Business Statistics', [
      ['Introduction and Data', 'Meaning and Scope of Statistics:: Uses in business.', 'Collection of Data:: Primary and secondary; census and sampling.', 'Classification and Tabulation:: Frequency distribution.', 'Diagrams and Graphs:: Bar, pie, histogram, ogive.', 'Limitations of Statistics:: Misuse.'],
      ['Measures of Central Tendency and Dispersion', 'Mean, Median, Mode:: Calculation and uses.', 'Geometric and Harmonic Mean:: Uses.', 'Range and Quartile Deviation:: Spread.', 'Mean Deviation and Standard Deviation:: Calculation.', 'Coefficient of Variation:: Comparing consistency.'],
      ['Correlation, Regression and Index Numbers', 'Correlation:: Karl Pearson and Spearman.', 'Regression:: Regression lines.', 'Index Numbers:: Laspeyres, Paasche, Fisher.', 'Cost of Living Index:: Uses.', 'Time Series:: Trend - moving average, least squares.'],
      ['Probability and Sampling', 'Probability:: Rules and theorems.', 'Distributions:: Binomial, Poisson, normal.', 'Sampling Methods:: Random and non-random.', 'Hypothesis Testing:: Basics.', 'Business Applications:: Forecasting.'],
    ]],
    ['Cost Accounting', 'BBA-204 · Cost Accounting', [
      ['Introduction to Costing', 'Meaning and Objectives:: Cost accounting vs financial accounting.', 'Cost Concepts:: Cost unit, cost centre.', 'Elements of Cost:: Material, labour, overheads.', 'Classification of Costs:: Fixed, variable, direct, indirect.', 'Cost Sheet:: Preparation.'],
      ['Material and Labour', 'Material Control:: EOQ, stock levels.', 'Pricing of Issues:: FIFO, LIFO, weighted average.', 'Labour Cost:: Time and piece rate.', 'Incentive Plans:: Halsey and Rowan.', 'Labour Turnover:: Causes and costs.'],
      ['Overheads', 'Classification:: Production, office, selling.', 'Allocation and Apportionment:: Bases.', 'Absorption:: Machine-hour rate.', 'Under and Over Absorption:: Treatment.', 'Activity-Based Costing:: Basics.'],
      ['Methods of Costing', 'Job and Batch Costing:: Uses.', 'Contract Costing:: Profit on incomplete contracts.', 'Process Costing:: Normal and abnormal losses.', 'Operating Costing:: Transport.', 'Reconciliation:: Cost and financial accounts.'],
    ]],
    ['Business Environment', 'BBA-205 · Business Environment', [
      ['Introduction', 'Meaning and Components:: Internal and external environment.', 'Micro and Macro Environment:: Factors.', 'Environmental Scanning:: SWOT and PESTLE.', 'Importance:: For business decisions.', 'Business and Society:: Social responsibility.'],
      ['Economic Environment', 'Economic Systems:: Mixed economy of India.', 'Economic Planning:: NITI Aayog.', 'New Economic Policy 1991:: LPG - liberalisation, privatisation, globalisation.', 'Industrial Policy:: MSMEs and Make in India.', 'Fiscal and Monetary Policy:: Basics.'],
      ['Political, Legal and Social Environment', 'Political Environment:: Government and business.', 'Legal Environment:: Consumer Protection Act, Competition Act.', 'Social and Cultural Environment:: Values and demographics.', 'Technological Environment:: Innovation and digital India.', 'Natural Environment:: Sustainability.'],
      ['Global Environment', 'Globalisation:: Meaning and effects.', 'WTO:: Functions and agreements.', 'FDI and FPI:: Foreign investment.', 'Multinational Corporations:: Role in India.', 'International Institutions:: IMF and World Bank.'],
    ]],
  ],
  3: [
    ['Human Resource Management', 'BBA-301 · Human Resource Management', [
      ['Introduction to HRM', 'Meaning, Scope and Functions:: Managerial and operative functions.', 'HRM vs Personnel Management:: Differences.', 'Role of the HR Manager:: Changing role.', 'Human Resource Planning:: Process.', 'Job Analysis:: Job description and specification.'],
      ['Acquiring Human Resources', 'Recruitment:: Internal and external sources.', 'Selection:: Process and tests.', 'Interviews:: Types.', 'Placement and Induction:: Joining.', 'E-Recruitment:: Job portals.'],
      ['Developing Human Resources', 'Training and Development:: Methods.', 'Performance Appraisal:: Methods - 360 degree, MBO.', 'Career Planning:: Stages.', 'Promotion and Transfer:: Bases.', 'Training Evaluation:: Kirkpatrick model.'],
      ['Compensation and Relations', 'Wage and Salary Administration:: Job evaluation.', 'Incentives and Benefits:: Fringe benefits.', 'Employee Welfare:: Health and safety.', 'Industrial Relations:: Trade unions; grievance.', 'HR Analytics:: Basics.'],
    ]],
    ['Marketing Management', 'BBA-302 · Marketing Management', [
      ['Introduction to Marketing', 'Meaning and Core Concepts:: Needs, wants, demand, value.', 'Marketing Philosophies:: Production, product, selling, marketing, societal.', 'Marketing Environment:: Micro and macro.', 'Marketing Mix:: 4 Ps and 7 Ps.', 'Consumer Behaviour:: Buying process.'],
      ['STP and Product', 'Market Segmentation:: Bases.', 'Targeting and Positioning:: Strategies.', 'Product Decisions:: Levels and classification.', 'Product Life Cycle:: Stages and strategies.', 'Branding and Packaging:: Brand equity.'],
      ['Price and Place', 'Pricing Objectives:: Factors.', 'Pricing Methods:: Cost-plus, competition-based, value-based.', 'Channels of Distribution:: Types and levels.', 'Retailing and Wholesaling:: Formats.', 'Logistics:: Supply chain.'],
      ['Promotion and Trends', 'Promotion Mix:: Advertising, sales promotion, personal selling, PR.', 'Advertising:: Media and appeals.', 'Digital Marketing:: Social media, SEO, email.', 'Rural Marketing:: Indian villages.', 'Green and Ethical Marketing:: Trends.'],
    ]],
    ['Financial Management', 'BBA-303 · Financial Management', [
      ['Introduction', 'Meaning and Scope:: Finance functions.', 'Objectives:: Profit vs wealth maximisation.', 'Role of the Finance Manager:: Decisions.', 'Time Value of Money:: Compounding and discounting.', 'Risk and Return:: Basics.'],
      ['Investment Decisions', 'Capital Budgeting:: Meaning and process.', 'Payback Period and ARR:: Traditional methods.', 'NPV and IRR:: Discounted cash flow methods.', 'Profitability Index:: Ranking projects.', 'Capital Rationing:: Basics.'],
      ['Financing Decisions', 'Sources of Finance:: Shares, debentures, loans.', 'Cost of Capital:: Cost of debt, equity; WACC.', 'Leverage:: Operating, financial, combined.', 'Capital Structure:: Theories - NI, NOI, MM.', 'Venture Capital:: Startups.'],
      ['Dividend and Working Capital', 'Dividend Policy:: Walter and Gordon models.', 'Forms of Dividend:: Cash and stock.', 'Working Capital:: Concepts and determinants.', 'Cash and Receivables Management:: Techniques.', 'Inventory Management:: EOQ and ABC analysis.'],
    ]],
    ['Management Accounting', 'BBA-304 · Management Accounting', [
      ['Introduction', 'Meaning and Scope:: Accounting for decisions.', 'Management vs Financial Accounting:: Differences.', 'Tools of Management Accounting:: List.', 'Role of the Management Accountant:: Duties.', 'Limitations:: Weaknesses.'],
      ['Analysis of Financial Statements', 'Comparative and Common-Size Statements:: Methods.', 'Trend Analysis:: Over years.', 'Ratio Analysis:: Liquidity, solvency, profitability, turnover.', 'Fund Flow Statement:: Sources and uses.', 'Cash Flow Statement:: AS-3.'],
      ['Marginal Costing', 'Marginal Costing:: Contribution.', 'CVP Analysis:: Break-even point.', 'Margin of Safety and P/V Ratio:: Uses.', 'Decision Making:: Make or buy, product mix.', 'Key Factor:: Limiting factor.'],
      ['Budgetary and Standard Costing', 'Budgets:: Types - sales, production, cash, flexible.', 'Budgetary Control:: Process.', 'Zero-Based Budgeting:: Concept.', 'Standard Costing:: Setting standards.', 'Variance Analysis:: Material and labour variances.'],
    ]],
    ['Business Law', 'BBA-305 · Business Law', [
      ['Indian Contract Act 1872', 'Contract:: Essentials of a valid contract.', 'Offer and Acceptance:: Rules.', 'Consideration and Capacity:: Rules.', 'Void and Voidable Contracts:: Free consent.', 'Breach of Contract:: Remedies.'],
      ['Special Contracts', 'Indemnity and Guarantee:: Differences.', 'Bailment and Pledge:: Rights and duties.', 'Agency:: Creation and termination.', 'Sale of Goods Act 1930:: Conditions and warranties.', 'Caveat Emptor:: Buyer beware.'],
      ['Partnership and Negotiable Instruments', 'Partnership Act 1932:: Partnership deed.', 'LLP Act 2008:: Limited liability partnership.', 'Negotiable Instruments Act:: Promissory note, bill, cheque.', 'Crossing and Dishonour of Cheques:: Types.', 'Holder in Due Course:: Rights.'],
      ['Company and Consumer Law', 'Companies Act 2013:: Types of companies.', 'Memorandum and Articles:: Documents.', 'Consumer Protection Act 2019:: Rights and forums.', 'Information Technology Act:: E-contracts.', 'Competition Act:: Anti-competitive practices.'],
    ]],
  ],
  4: [
    ['Production Management', 'BBA-401 · Production and Operations Management', [
      ['Introduction', 'Production and Operations:: Meaning and scope.', 'Production Systems:: Job, batch, mass, continuous.', 'Functions of Production Management:: Planning to control.', 'Plant Location:: Factors.', 'Plant Layout:: Product, process, fixed layouts.'],
      ['Planning and Control', 'Production Planning and Control:: Routing, scheduling, dispatching, follow-up.', 'Capacity Planning:: Measurement.', 'Forecasting:: Methods.', 'Materials Requirement Planning:: MRP.', 'Work Study:: Method study and time study.'],
      ['Materials and Quality', 'Inventory Control:: EOQ, ABC, JIT.', 'Purchasing:: Process.', 'Quality Control:: Statistical quality control - control charts.', 'Total Quality Management:: Kaizen, Six Sigma.', 'ISO Standards:: ISO 9001.'],
      ['Modern Operations', 'Maintenance Management:: Preventive and breakdown.', 'Lean Manufacturing:: Waste reduction.', 'Supply Chain Management:: Basics.', 'Automation and Industry 4.0:: Robots and IoT.', 'Service Operations:: Banking and hospitals.'],
    ]],
    ['Business Research Methods', 'BBA-402 · Business Research Methods', [
      ['Introduction to Research', 'Meaning and Objectives:: Research in business.', 'Types of Research:: Exploratory, descriptive, causal.', 'Research Process:: Steps.', 'Research Problem:: Defining.', 'Hypothesis:: Types.'],
      ['Research Design and Sampling', 'Research Design:: Types.', 'Sampling Design:: Probability and non-probability.', 'Sample Size:: Factors.', 'Measurement and Scaling:: Likert scale.', 'Errors in Research:: Sampling and non-sampling.'],
      ['Data Collection', 'Primary Data:: Observation, interview, questionnaire.', 'Questionnaire Design:: Rules.', 'Secondary Data:: Sources.', 'Online Surveys:: Google Forms.', 'Data Processing:: Editing, coding, tabulation.'],
      ['Analysis and Report', 'Descriptive Analysis:: Mean, percentage.', 'Testing Hypothesis:: t-test, chi-square.', 'Using Excel and SPSS:: Basics.', 'Report Writing:: Format.', 'Research Ethics:: Plagiarism.'],
    ]],
    ['Income Tax', 'BBA-403 · Income Tax Law and Practice', [
      ['Basic Concepts', 'Income Tax Act 1961:: Key terms - person, assessee, previous year, assessment year.', 'Residential Status:: Resident, non-resident, RNOR.', 'Incidence of Tax:: Scope of total income.', 'Exempted Incomes:: Section 10.', 'Old and New Tax Regime:: Comparison.'],
      ['Heads of Income - I', 'Income from Salary:: Allowances, perquisites.', 'Standard Deduction:: Rules.', 'Income from House Property:: Annual value.', 'Deductions from House Property:: Section 24.', 'Problems:: Computation.'],
      ['Heads of Income - II', 'Profits and Gains of Business or Profession:: Computation.', 'Capital Gains:: Short-term and long-term.', 'Income from Other Sources:: Interest, dividends.', 'Clubbing of Income:: Rules.', 'Set-off and Carry Forward of Losses:: Rules.'],
      ['Assessment', 'Deductions:: 80C, 80D and others.', 'Computation of Total Income:: Individuals.', 'Tax Liability:: Slabs and rebate.', 'Return Filing:: ITR forms; e-filing.', 'TDS and Advance Tax:: Basics.'],
    ]],
    ['Management Information System', 'BBA-404 · Management Information System', [
      ['Introduction to MIS', 'Data and Information:: Value of information.', 'MIS:: Meaning and characteristics.', 'Systems Approach:: System concepts.', 'Role of MIS in Decision Making:: Levels of management.', 'MIS and Computers:: Hardware and software.'],
      ['Types of Information Systems', 'TPS:: Transaction processing.', 'DSS:: Decision support.', 'ESS:: Executive support.', 'Expert Systems:: AI basics.', 'Office Automation Systems:: Tools.'],
      ['Business Applications', 'ERP:: Modules.', 'CRM:: Customer relationship management.', 'SCM:: Supply chain systems.', 'E-Business:: Online processes.', 'Knowledge Management Systems:: Sharing knowledge.'],
      ['Development and Security', 'SDLC:: Phases.', 'Database Management:: DBMS basics.', 'Data Warehousing and Mining:: Business intelligence.', 'Information Security:: Threats and controls.', 'Ethical and Social Issues:: Privacy.'],
    ]],
    ['Entrepreneurship Development', 'BBA-405 · Entrepreneurship Development', [
      ['Entrepreneurship', 'Entrepreneur:: Meaning, qualities, types.', 'Entrepreneurship:: Process and importance.', 'Theories:: Schumpeter, McClelland.', 'Women and Rural Entrepreneurship:: Opportunities.', 'Social Entrepreneurship:: Examples.'],
      ['Starting a Business', 'Idea Generation:: Sources and creativity.', 'Opportunity Assessment:: Feasibility.', 'Business Plan:: Contents.', 'Forms of Ownership:: Proprietorship to company.', 'Legal Formalities:: Registration, GST, Udyam.'],
      ['Finance and Support', 'Sources of Finance:: Bank loans, venture capital, angel investors.', 'Government Schemes:: Startup India, Mudra, Stand-Up India, PMEGP.', 'Institutions:: SIDBI, NABARD, DIC.', 'Incubators:: Support for startups.', 'Crowdfunding:: Online funding.'],
      ['Managing Growth', 'MSMEs:: Role and problems.', 'Marketing for Small Business:: Low-cost methods.', 'Growth Strategies:: Expansion and diversification.', 'Sickness in Small Units:: Causes and remedies.', 'Case Studies:: Indian startups.'],
    ]],
  ],
  5: [
    ['Strategic Management', 'BBA-501 · Strategic Management', [
      ['Introduction', 'Strategy and Strategic Management:: Meaning.', 'Strategic Management Process:: Steps.', 'Vision, Mission and Objectives:: Hierarchy.', 'Levels of Strategy:: Corporate, business, functional.', 'Strategic Decision Makers:: Board and CEO.'],
      ['Environmental Analysis', 'SWOT Analysis:: Strengths, weaknesses, opportunities, threats.', 'PESTLE Analysis:: External factors.', 'Porter\'s Five Forces:: Industry analysis.', 'Value Chain Analysis:: Internal activities.', 'Core Competence:: Competitive advantage.'],
      ['Strategy Formulation', 'Corporate Strategies:: Growth, stability, retrenchment.', 'Business Strategies:: Cost leadership, differentiation, focus.', 'BCG Matrix:: Portfolio analysis.', 'GE Nine-Cell Matrix:: Portfolio analysis.', 'Mergers, Acquisitions and Alliances:: Growth routes.'],
      ['Implementation and Control', 'Strategy Implementation:: Structure and resources.', 'Leadership and Culture:: Role.', 'Strategic Control:: Types.', 'Balanced Scorecard:: Performance measurement.', 'Case Studies:: Tata, Reliance, Infosys.'],
    ]],
    ['International Business', 'BBA-502 · International Business', [
      ['Introduction', 'International Business:: Meaning and scope.', 'Reasons for Going Global:: Motives.', 'Modes of Entry:: Exporting, licensing, franchising, joint venture, FDI.', 'Globalisation:: Drivers.', 'International Business Environment:: Political, cultural, economic.'],
      ['Trade Theories and Policy', 'Trade Theories:: Mercantilism, absolute and comparative advantage.', 'Trade Barriers:: Tariff and non-tariff.', 'India\'s Foreign Trade Policy:: Export promotion.', 'Balance of Payments:: Components.', 'Exchange Rates:: Fixed and floating.'],
      ['International Institutions', 'WTO:: Agreements.', 'IMF and World Bank:: Roles.', 'Regional Blocs:: EU, ASEAN, SAARC, BRICS.', 'UNCTAD:: Role.', 'Export-Import Procedure:: Documents.'],
      ['Managing Global Business', 'MNCs:: Role and issues.', 'Cross-Cultural Management:: Hofstede.', 'International Marketing:: Global brands.', 'International HRM:: Expatriates.', 'Global Ethics:: Responsible business.'],
    ]],
    ['Business Ethics', 'BBA-503 · Business Ethics and Corporate Governance', [
      ['Business Ethics', 'Meaning and Importance:: Right and wrong in business.', 'Ethical Theories:: Utilitarian, deontology, virtue ethics.', 'Indian Ethos:: Values from Gita and Indian thought.', 'Ethical Dilemmas:: Resolving.', 'Code of Ethics:: In companies.'],
      ['Ethics in Functional Areas', 'Ethics in Marketing:: Advertising truth.', 'Ethics in Finance:: Insider trading, frauds.', 'Ethics in HR:: Discrimination, harassment.', 'Whistle Blowing:: Protection.', 'Environmental Ethics:: Sustainability.'],
      ['Corporate Governance', 'Meaning and Principles:: Transparency, accountability.', 'Board of Directors:: Independent directors.', 'Committees:: Audit and nomination committees.', 'SEBI Guidelines:: Listing regulations.', 'Corporate Frauds:: Satyam case.'],
      ['CSR', 'Corporate Social Responsibility:: Meaning.', 'CSR under Companies Act 2013:: Section 135.', 'Stakeholder Theory:: Interests of all.', 'Triple Bottom Line:: People, planet, profit.', 'CSR Case Studies:: Indian companies.'],
    ]],
    ['Banking and Insurance', 'BBA-504 · Banking and Insurance', [
      ['Banking System', 'Banks:: Meaning and functions.', 'Types of Banks:: Commercial, cooperative, RRBs, small finance, payments banks.', 'Reserve Bank of India:: Functions.', 'Banker-Customer Relationship:: Types.', 'KYC:: Norms.'],
      ['Banking Operations', 'Deposits:: Savings, current, fixed, recurring.', 'Loans and Advances:: Types and principles of lending.', 'NPAs:: Non-performing assets.', 'Digital Banking:: UPI, NEFT, RTGS, IMPS.', 'Financial Inclusion:: Jan Dhan Yojana.'],
      ['Insurance Basics', 'Insurance:: Meaning and principles - utmost good faith, indemnity, insurable interest.', 'Risk Management:: Types of risk.', 'IRDAI:: Regulator.', 'Insurance Contract:: Proposal and policy.', 'Reinsurance:: Meaning.'],
      ['Types of Insurance', 'Life Insurance:: Term, endowment, ULIP.', 'Health Insurance:: Ayushman Bharat.', 'General Insurance:: Fire, marine, motor.', 'Claims Settlement:: Procedure.', 'Bancassurance:: Banks selling insurance.'],
    ]],
    ['Summer Training Project', 'BBA-505 · Summer Training Report', [
      ['Training Planning', 'Choosing an Organisation:: Industry and role.', 'Objectives of Training:: Learning goals.', 'Company Profile:: History, products, structure.', 'Department Study:: Marketing, finance or HR.', 'Daily Diary:: Recording work.'],
      ['Project Work', 'Problem Statement:: Topic.', 'Data Collection:: Survey and records.', 'Analysis:: Tables and charts.', 'Findings and Suggestions:: Results.', 'Learning Outcomes:: Skills gained.'],
      ['Report and Viva', 'Report Format:: Certificate, index, chapters, bibliography.', 'Presentation:: Slides.', 'Viva:: Common questions.', 'Plagiarism:: Avoiding copying.', 'Feedback:: Improving.'],
    ]],
  ],
  6: [
    ['Project Management', 'BBA-601 · Project Management', [
      ['Introduction', 'Project:: Characteristics and life cycle.', 'Project Management:: Scope and role of the project manager.', 'Project Identification:: Ideas.', 'Feasibility Study:: Market, technical, financial.', 'Project Report:: Contents.'],
      ['Project Appraisal', 'Market Analysis:: Demand forecasting.', 'Technical Analysis:: Location and technology.', 'Financial Appraisal:: NPV, IRR.', 'Social Cost-Benefit Analysis:: Basics.', 'Risk Analysis:: Sensitivity.'],
      ['Planning and Scheduling', 'Work Breakdown Structure:: WBS.', 'Network Techniques:: PERT and CPM.', 'Resource Allocation:: Levelling.', 'Gantt Charts:: Scheduling.', 'Project Software:: MS Project.'],
      ['Execution and Control', 'Project Organisation:: Structures.', 'Monitoring and Control:: Earned value.', 'Time and Cost Overruns:: Causes.', 'Project Closure:: Review.', 'Agile Projects:: Scrum basics.'],
    ]],
    ['E-Commerce', 'BBA-602 · E-Commerce and Digital Business', [
      ['Introduction', 'E-Commerce:: Meaning and evolution.', 'Business Models:: B2B, B2C, C2C, D2C.', 'Revenue Models:: Advertising, subscription, commission.', 'Benefits and Limitations:: Pros and cons.', 'E-Commerce in India:: Growth and ONDC.'],
      ['Infrastructure', 'Internet Basics:: Web and apps.', 'Website and App Building:: Platforms.', 'M-Commerce:: Mobile shopping.', 'Logistics:: Last-mile delivery.', 'Cloud and Hosting:: Basics.'],
      ['Payments and Security', 'E-Payments:: Cards, UPI, wallets.', 'Payment Gateways:: Razorpay, PayU.', 'Cyber Security:: Threats.', 'Encryption and SSL:: Protection.', 'Fraud Prevention:: Tips.'],
      ['Digital Marketing and Law', 'SEO and SEM:: Search marketing.', 'Social Media Marketing:: Instagram, YouTube.', 'Email and Content Marketing:: Strategy.', 'Analytics:: Google Analytics basics.', 'Cyber Laws:: IT Act and consumer rules.'],
    ]],
    ['Consumer Behaviour', 'BBA-603 · Consumer Behaviour (Marketing Elective)', [
      ['Introduction', 'Consumer Behaviour:: Meaning and importance.', 'Consumer Decision Process:: Steps.', 'Types of Buying Behaviour:: Complex to habitual.', 'Consumer Research:: Methods.', 'Models:: Howard-Sheth, Nicosia.'],
      ['Individual Factors', 'Motivation:: Needs.', 'Perception:: Selective attention.', 'Learning:: Brand loyalty.', 'Personality and Self-Concept:: Brand personality.', 'Attitudes:: Formation and change.'],
      ['Social and Cultural Factors', 'Reference Groups:: Influence.', 'Family:: Decision roles.', 'Social Class:: Lifestyles.', 'Culture and Subculture:: Indian diversity.', 'Opinion Leaders and Influencers:: Social media.'],
      ['Applications', 'Diffusion of Innovation:: Adopter categories.', 'Post-Purchase Behaviour:: Cognitive dissonance.', 'Online Consumer Behaviour:: E-shopping.', 'Rural Consumers:: Indian villages.', 'Consumer Protection:: Rights.'],
    ]],
    ['Investment Management', 'BBA-604 · Investment Management (Finance Elective)', [
      ['Investment Basics', 'Investment:: Meaning, objectives.', 'Investment vs Speculation:: Difference.', 'Avenues:: Shares, bonds, mutual funds, gold, real estate.', 'Risk and Return:: Types of risk.', 'Investment Process:: Steps.'],
      ['Securities Market', 'Primary Market:: IPO.', 'Secondary Market:: NSE, BSE.', 'SEBI:: Regulator.', 'Trading Process:: Demat, brokers.', 'Stock Indices:: Sensex and Nifty.'],
      ['Security Analysis', 'Fundamental Analysis:: Economy, industry, company.', 'Technical Analysis:: Charts and indicators.', 'Efficient Market Hypothesis:: Forms.', 'Valuation:: Bond and equity valuation.', 'Derivatives:: Futures and options (basics).'],
      ['Portfolio Management', 'Portfolio:: Diversification.', 'Markowitz Model:: Basics.', 'CAPM:: Beta.', 'Mutual Funds:: SIP.', 'Portfolio Evaluation:: Sharpe and Treynor ratios.'],
    ]],
    ['Industrial Relations', 'BBA-605 · Industrial Relations and Labour Laws (HR Elective)', [
      ['Industrial Relations', 'Meaning and Importance:: Employer-employee relations.', 'Parties to IR:: Employers, workers, government.', 'Approaches:: Unitary, pluralist, Marxist.', 'Industrial Disputes:: Causes.', 'Strikes and Lockouts:: Forms.'],
      ['Trade Unions and Bargaining', 'Trade Unions:: Functions and problems in India.', 'Collective Bargaining:: Process.', 'Workers\' Participation in Management:: Forms.', 'Grievance Handling:: Procedure.', 'Discipline:: Domestic enquiry.'],
      ['Labour Codes', 'Code on Wages 2019:: Minimum wages.', 'Industrial Relations Code 2020:: Disputes and unions.', 'Social Security Code 2020:: PF, ESI, gratuity.', 'Occupational Safety Code 2020:: Working conditions.', 'Factories and Shops Rules:: Basics.'],
      ['Dispute Settlement', 'Conciliation:: Officers and boards.', 'Arbitration:: Voluntary.', 'Adjudication:: Labour courts and tribunals.', 'ILO:: Role.', 'Case Studies:: Indian industry.'],
    ]],
    ['Research Project', 'BBA-606 · Research Project and Viva-Voce', [
      ['Project Proposal', 'Choosing a Topic:: Relevance.', 'Review of Literature:: Past studies.', 'Objectives and Hypothesis:: Clear statements.', 'Research Methodology:: Design and sample.', 'Synopsis:: Writing.'],
      ['Field Work and Analysis', 'Questionnaire:: Design and pilot test.', 'Data Collection:: Field survey.', 'Data Analysis:: Excel charts and tests.', 'Interpretation:: Meaning of results.', 'Findings:: Key points.'],
      ['Report and Viva', 'Report Structure:: Chapters.', 'Suggestions and Conclusion:: Recommendations.', 'Bibliography:: APA style.', 'Presentation:: Slides.', 'Viva-Voce:: Preparation.'],
    ]],
  ],
};
