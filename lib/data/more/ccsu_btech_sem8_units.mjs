// CCSU B.Tech Sem 8 - units and topics for each card, keyed by the card subtitle in ccsuBtech.mjs.
// Cards with several elective options get one unit per option (the student studies the one their college offers).
export const CCSU_BTECH_SEM8_UNITS = {
  // ---------- CSE ----------
  'Image Processing / Data Compression / Mobile Computing': [
    ['Image Processing', 'Digital Image Fundamentals:: Pixels, sampling, quantisation, resolution.', 'Image Enhancement:: Histogram equalisation, spatial filtering, smoothing and sharpening.', 'Frequency Domain:: Fourier transform, low-pass and high-pass filters.', 'Image Restoration and Segmentation:: Noise models; edge detection (Sobel, Canny), thresholding.', 'Morphology and Compression:: Erosion, dilation; JPEG basics.'],
    ['Data Compression', 'Compression Basics:: Lossless vs lossy, compression ratio, entropy.', 'Huffman and Arithmetic Coding:: Building codes, efficiency.', 'Dictionary Methods:: LZ77, LZ78, LZW.', 'Image and Audio Compression:: JPEG, DCT, MP3.', 'Video Compression:: MPEG, motion compensation.'],
    ['Mobile Computing', 'Wireless Basics:: Cellular concept, frequency reuse, handoff.', 'GSM and Beyond:: GSM architecture, GPRS, 3G, 4G LTE, 5G.', 'Mobile IP and Transport:: Mobile IP, TCP over wireless.', 'Ad Hoc and Sensor Networks:: MANET routing (AODV, DSR), WSN.', 'Mobile Apps:: Android platform, mobile security.'],
  ],
  'Cryptography & Network Security / Cloud Computing': [
    ['Cryptography & Network Security', 'Security Concepts:: CIA triad, attacks, services and mechanisms.', 'Classical and Symmetric Ciphers:: Substitution, transposition, DES, AES.', 'Public Key Cryptography:: RSA, Diffie-Hellman, elliptic curves.', 'Hashing and Signatures:: SHA, MAC, digital signatures, certificates (PKI).', 'Network Security:: SSL/TLS, IPSec, firewalls, IDS, email security (PGP).'],
    ['Cloud Computing', 'Cloud Basics:: Definition, characteristics, NIST model.', 'Service and Deployment Models:: IaaS, PaaS, SaaS; public, private, hybrid.', 'Virtualisation:: Hypervisors, VMs, containers (Docker).', 'Cloud Platforms:: AWS, Azure, Google Cloud - core services.', 'Cloud Security and Issues:: Data security, SLA, cost, MapReduce/Hadoop basics.'],
  ],
  'Project Management / Entrepreneurship Development': [
    ['Project Management', 'Project Basics:: Project life cycle, feasibility study.', 'Planning and Scheduling:: WBS, Gantt chart, CPM and PERT.', 'Cost and Risk:: Estimation, budgeting, risk management.', 'Execution and Control:: Monitoring, earned value, quality.', 'Software Project Management:: Agile, Scrum, project tools.'],
    ['Entrepreneurship Development', 'Entrepreneur:: Qualities, types, role in economy.', 'Idea to Business Plan:: Opportunity, market survey, business plan.', 'Finance:: Sources of funds, MUDRA, venture capital, angel investors.', 'Startup Ecosystem:: Startup India, Stand-Up India, MSME schemes, incubators.', 'Legal and Growth:: Company registration, GST, IPR; scaling a business.'],
  ],
  'Major Project - II & Seminar': [
    ['Project Planning', 'Problem Selection:: Choosing a real, useful problem.', 'Literature Survey:: Research papers and existing systems.', 'Requirements and Design:: SRS, architecture, diagrams.', 'Project Plan:: Timeline and team roles.'],
    ['Implementation and Testing', 'Development:: Building modules step by step.', 'Testing:: Unit, integration and system testing.', 'Results:: Observations, tables, graphs.', 'Version Control:: Git and teamwork.'],
    ['Report Writing', 'Report Format:: Abstract, chapters, references.', 'Plagiarism and Citation:: IEEE / APA style.', 'Figures and Tables:: Presentation.', 'Conclusion and Future Scope:: Writing.'],
    ['Seminar and Viva', 'Seminar Topic:: Selecting a current technology topic.', 'Presentation Skills:: Slides, timing, delivery.', 'Viva Preparation:: Common questions.', 'Demonstration:: Showing the working project.'],
  ],

  // ---------- Mechanical ----------
  'Power Plant Engineering / Total Quality Management (TQM)': [
    ['Power Plant Engineering', 'Power Scenario:: Energy sources, load curves, load factor.', 'Steam Power Plant:: Layout, boilers, turbines, condensers, cooling towers.', 'Hydro and Nuclear Plants:: Layout, turbines, reactors, safety.', 'Gas Turbine and Diesel Plants:: Combined cycle.', 'Economics:: Cost of power, tariffs, plant selection.'],
    ['Total Quality Management (TQM)', 'Quality Concepts:: Definitions, cost of quality.', 'Quality Gurus:: Deming, Juran, Crosby; PDCA.', 'TQM Tools:: Seven QC tools, Pareto, fishbone diagram.', 'Six Sigma and Kaizen:: DMAIC, 5S, continuous improvement.', 'Standards:: ISO 9001, benchmarking, QFD.'],
  ],
  'Non-Conventional Energy Resources / Operations Research': [
    ['Non-Conventional Energy Resources', 'Energy Scenario:: Need for renewable energy in India.', 'Solar Energy:: Solar radiation, collectors, photovoltaic cells.', 'Wind Energy:: Wind turbines, site selection.', 'Biomass and Geothermal:: Biogas plants, geothermal sources.', 'Ocean, Tidal and Fuel Cells:: OTEC, tidal power, hydrogen.'],
    ['Operations Research', 'OR Basics:: Models and applications.', 'Linear Programming:: Graphical and simplex method.', 'Transportation and Assignment:: VAM, Hungarian method.', 'Queuing and Inventory:: M/M/1 model, EOQ.', 'Game Theory and Simulation:: Saddle point, Monte Carlo.'],
  ],
  'Project Management / Industrial Safety': [
    ['Project Management', 'Project Basics:: Project life cycle, feasibility study.', 'Planning and Scheduling:: WBS, Gantt chart, CPM and PERT.', 'Crashing and Resources:: Time-cost trade-off, resource levelling.', 'Cost and Risk:: Estimation, budgeting, risk management.', 'Execution and Control:: Monitoring, earned value.'],
    ['Industrial Safety', 'Safety Basics:: Accidents, causes, cost of accidents.', 'Safety Management:: Safety policy, audit, HIRA.', 'Machine and Electrical Safety:: Guards, PPE, lockout-tagout.', 'Fire and Chemical Safety:: Fire classes, extinguishers, MSDS.', 'Laws:: Factories Act 1948, OSH Code 2020.'],
  ],

  // ---------- Civil ----------
  'Bridge Engineering / Ground Improvement Techniques': [
    ['Bridge Engineering', 'Bridge Basics:: Components, classification, site selection.', 'Loads on Bridges:: IRC loading, impact, wind, seismic.', 'Superstructure:: Slab, T-beam and box girder bridges.', 'Substructure:: Piers, abutments, foundations (well, pile).', 'Bearings and Maintenance:: Bearings, joints, inspection.'],
    ['Ground Improvement Techniques', 'Need:: Problematic soils - soft clay, loose sand, expansive soil.', 'Compaction and Densification:: Vibro-compaction, dynamic compaction.', 'Drainage and Consolidation:: Preloading, sand drains, PVDs.', 'Stabilisation and Grouting:: Lime, cement, chemical grouting.', 'Reinforcement:: Geosynthetics, stone columns, soil nailing.'],
  ],
  'Disaster Management / Environmental Impact Assessment': [
    ['Disaster Management', 'Disasters:: Types - natural and man-made; hazard, risk, vulnerability.', 'Earthquakes, Floods, Cyclones, Landslides:: Causes and effects.', 'Disaster Cycle:: Mitigation, preparedness, response, recovery.', 'Institutions:: Disaster Management Act 2005, NDMA, SDMA, NDRF.', 'Engineering Role:: Earthquake-resistant buildings, early warning.'],
    ['Environmental Impact Assessment', 'EIA Basics:: Purpose and history in India.', 'EIA Process:: Screening, scoping, baseline, prediction.', 'Methods:: Checklists, matrices, networks, overlays.', 'Public Hearing and EMP:: Environmental management plan.', 'Laws:: EIA Notification 2006, Environment Protection Act.'],
  ],
  'Construction Planning & Project Management': [
    ['Construction Planning', 'Construction Industry:: Stages of a project, stakeholders.', 'Planning:: Work breakdown, resource planning.', 'Scheduling:: Bar charts, CPM, PERT.', 'Site Organisation:: Layout, stores, labour.'],
    ['Equipment and Resources', 'Construction Equipment:: Excavators, cranes, concrete plants.', 'Equipment Selection:: Owning and operating cost.', 'Material Management:: Procurement, inventory.', 'Labour Management:: Productivity, safety.'],
    ['Cost and Contracts', 'Cost Estimation:: Rate analysis, budgets.', 'Tendering:: Tender process, e-tendering.', 'Contracts:: Types - lump sum, item rate, EPC.', 'Claims and Arbitration:: Disputes.'],
    ['Control and Quality', 'Project Control:: Monitoring, earned value.', 'Quality Control:: Tests and checks on site.', 'Safety:: Construction site safety.', 'Software:: MS Project, Primavera.'],
  ],

  // ---------- Electrical ----------
  'HVDC Transmission / Power Quality & FACTS': [
    ['HVDC Transmission', 'HVDC Basics:: Comparison with AC, types of HVDC links.', 'Converters:: 6-pulse and 12-pulse converters, analysis.', 'Control of HVDC:: Constant current and extinction angle control.', 'Harmonics and Filters:: AC and DC filters.', 'HVDC in India:: Projects, multi-terminal systems.'],
    ['Power Quality & FACTS', 'Power Quality Problems:: Sags, swells, harmonics, flicker.', 'Mitigation:: Filters, UPS, DVR.', 'FACTS Basics:: Need and types.', 'Shunt and Series Controllers:: SVC, STATCOM, TCSC.', 'UPFC:: Unified power flow controller.'],
  ],
  'Renewable Energy Systems / Energy Conservation & Auditing': [
    ['Renewable Energy Systems', 'Energy Scenario:: India\'s renewable targets.', 'Solar PV Systems:: PV cell, MPPT, grid-tied and off-grid.', 'Wind Energy Systems:: Wind generators, DFIG.', 'Other Sources:: Biomass, small hydro, fuel cells.', 'Grid Integration:: Storage, smart grid.'],
    ['Energy Conservation & Auditing', 'Energy Conservation:: Need, Energy Conservation Act 2001, BEE.', 'Energy Audit:: Types, methodology, instruments.', 'Electrical Systems:: Motors, lighting, power factor improvement.', 'Thermal Systems:: Boilers, steam, waste heat recovery.', 'Economics:: Payback period, star labelling.'],
  ],
};
