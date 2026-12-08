// CCSU NEP B.Sc (PCM / PCB) - chapters (units) and topics of every paper, keyed by the exact paper title in ccsuNep.mjs.
// [unit name, "Topic:: explanation", ...]
const LAB = (...exps) => [['List of Experiments', ...exps], ['Lab Record and Viva', 'Lab Safety:: Rules, apron, handling apparatus and chemicals.', 'Observation Table:: Recording readings neatly with units.', 'Calculation and Result:: Formula, working, result with error.', 'Precautions and Sources of Error:: What can go wrong.', 'Viva-Voce:: Common questions on the principle of each experiment.']];

export const CCSU_BSC_UNITS = {
  // ---------- Mathematics ----------
  'Differential Calculus & Integral Calculus': [
    ['Limits, Continuity and Differentiability', 'Limits:: ε-δ definition; standard limits.', 'Continuity:: Types of discontinuity.', 'Differentiability:: Relation with continuity.', 'Rolle\'s and Mean Value Theorems:: Lagrange and Cauchy.'],
    ['Successive Differentiation and Expansions', 'Successive Differentiation:: nth derivative.', 'Leibnitz Theorem:: nth derivative of a product.', 'Taylor\'s and Maclaurin\'s Series:: Expansion of functions.', 'Indeterminate Forms:: L\'Hospital\'s rule.'],
    ['Curvature, Asymptotes and Curve Tracing', 'Curvature:: Radius of curvature.', 'Asymptotes:: Of algebraic curves.', 'Partial Differentiation:: Euler\'s theorem.', 'Curve Tracing:: Cartesian and polar curves.'],
    ['Integral Calculus', 'Reduction Formulae:: For sinⁿx, cosⁿx.', 'Beta and Gamma Functions:: Properties.', 'Double and Triple Integrals:: Change of order.', 'Area, Volume and Surface:: Applications of integration.'],
  ],
  'Matrices, Differential Equations & Geometry': [
    ['Matrices', 'Rank of a Matrix:: Echelon form.', 'Linear Equations:: Consistency.', 'Eigenvalues and Eigenvectors:: Characteristic equation.', 'Cayley-Hamilton Theorem:: Inverse using it.'],
    ['First Order Differential Equations', 'Variable Separable and Homogeneous:: Methods.', 'Linear and Bernoulli Equations:: Integrating factor.', 'Exact Equations:: Condition of exactness.', 'Equations of Higher Degree:: Clairaut\'s form.'],
    ['Linear Differential Equations', 'Constant Coefficients:: Complementary function.', 'Particular Integral:: Standard forms.', 'Cauchy-Euler Equation:: Homogeneous linear.', 'Simultaneous Equations:: Basics.'],
    ['Geometry', 'Conics:: General equation; tracing.', 'Sphere:: Equation and tangent plane.', 'Cone and Cylinder:: Equations.', 'Central Conicoids:: Ellipsoid and hyperboloids.'],
  ],
  'Algebra & Mathematical Methods': [
    ['Group Theory Basics', 'Groups:: Definition and examples.', 'Subgroups and Cosets:: Lagrange\'s theorem.', 'Cyclic Groups:: Generators.', 'Normal Subgroups:: Quotient groups.'],
    ['Rings and Homomorphisms', 'Rings:: Integral domains and fields.', 'Homomorphism:: Kernel.', 'Isomorphism Theorems:: Statements.', 'Permutation Groups:: Even and odd permutations.'],
    ['Laplace Transforms', 'Laplace Transform:: Definition and properties.', 'Inverse Laplace Transform:: Partial fractions.', 'Convolution Theorem:: Statement and use.', 'Solving ODEs:: Using Laplace transforms.'],
    ['Fourier Series and Transforms', 'Fourier Series:: Euler\'s formulas.', 'Half-Range Series:: Sine and cosine.', 'Fourier Transform:: Definition.', 'Applications:: Boundary value problems.'],
  ],
  'Differential Equations & Mechanics': [
    ['Series Solution and Special Functions', 'Power Series Solution:: Ordinary points.', 'Frobenius Method:: Regular singular points.', 'Legendre Polynomials:: Properties.', 'Bessel Functions:: Properties.'],
    ['Partial Differential Equations', 'Formation of PDE:: Eliminating constants.', 'Lagrange\'s Method:: Linear first order.', 'Charpit\'s Method:: Non-linear.', 'Wave and Heat Equations:: Separation of variables.'],
    ['Statics', 'Forces:: Resultant; Lami\'s theorem.', 'Moments and Couples:: Equilibrium.', 'Friction:: Laws of friction.', 'Virtual Work:: Principle.'],
    ['Dynamics', 'Velocity and Acceleration:: Radial and transverse.', 'Simple Harmonic Motion:: Equations.', 'Projectiles:: Range and time of flight.', 'Central Orbits and Kepler\'s Laws:: Planetary motion.'],
  ],
  'Group & Ring Theory and Linear Algebra': [
    ['Advanced Group Theory', 'Automorphisms:: Inner automorphisms.', 'Conjugacy Classes:: Class equation.', 'Sylow Theorems:: Statements and uses.', 'Direct Products:: External and internal.'],
    ['Ring Theory', 'Ideals:: Prime and maximal ideals.', 'Quotient Rings:: Construction.', 'Polynomial Rings:: Division algorithm.', 'Euclidean and Principal Ideal Domains:: Properties.'],
    ['Vector Spaces', 'Vector Spaces and Subspaces:: Examples.', 'Linear Independence:: Basis and dimension.', 'Sum and Direct Sum:: Of subspaces.', 'Quotient Spaces:: Dimension.'],
    ['Linear Transformations', 'Linear Maps:: Kernel and range.', 'Rank-Nullity Theorem:: Statement.', 'Matrix of a Linear Map:: Change of basis.', 'Inner Product Spaces:: Gram-Schmidt process.'],
  ],
  'Number Theory & Game Theory / Graph Theory': [
    ['Divisibility', 'Division Algorithm:: GCD and LCM.', 'Euclidean Algorithm:: Finding GCD.', 'Prime Numbers:: Fundamental theorem of arithmetic.', 'Diophantine Equations:: Linear.'],
    ['Congruences', 'Congruences:: Properties.', 'Fermat\'s and Euler\'s Theorems:: Statements.', 'Chinese Remainder Theorem:: Solving systems.', 'Wilson\'s Theorem:: Statement.'],
    ['Game Theory', 'Two-Person Zero-Sum Games:: Pay-off matrix.', 'Saddle Point:: Pure strategies.', 'Mixed Strategies:: Graphical method.', 'Dominance:: Reducing the game.'],
    ['Graph Theory', 'Graphs:: Types; degree.', 'Euler and Hamiltonian Graphs:: Conditions.', 'Trees:: Spanning trees.', 'Planar Graphs and Colouring:: Euler\'s formula.'],
  ],
  'Metric Spaces & Complex Analysis': [
    ['Metric Spaces', 'Metric:: Examples.', 'Open and Closed Sets:: Neighbourhoods.', 'Convergence and Completeness:: Cauchy sequences.', 'Compactness and Connectedness:: Properties.'],
    ['Complex Functions', 'Complex Numbers:: Geometry.', 'Analytic Functions:: Cauchy-Riemann equations.', 'Harmonic Functions:: Conjugates.', 'Elementary Functions:: Exponential and logarithm.'],
    ['Complex Integration', 'Line Integrals:: Contours.', 'Cauchy\'s Theorem:: Statement.', 'Cauchy\'s Integral Formula:: Uses.', 'Taylor and Laurent Series:: Expansions.'],
    ['Residues and Mappings', 'Singularities:: Types.', 'Residue Theorem:: Evaluating integrals.', 'Conformal Mapping:: Basics.', 'Bilinear Transformation:: Properties.'],
  ],
  'Numerical Analysis & Operations Research': [
    ['Numerical Solution of Equations', 'Errors:: Types.', 'Bisection and Regula Falsi:: Methods.', 'Newton-Raphson Method:: Convergence.', 'Linear Systems:: Gauss elimination, Gauss-Seidel.'],
    ['Interpolation and Integration', 'Finite Differences:: Operators.', 'Newton and Lagrange Interpolation:: Formulas.', 'Numerical Integration:: Trapezoidal and Simpson\'s rules.', 'Numerical ODEs:: Euler and Runge-Kutta.'],
    ['Linear Programming', 'LPP Formulation:: Constraints.', 'Graphical Method:: Feasible region.', 'Simplex Method:: Steps.', 'Duality:: Primal-dual relation.'],
    ['Transportation and Assignment', 'Transportation Problem:: VAM and MODI.', 'Assignment Problem:: Hungarian method.', 'Sequencing:: n jobs on two machines.', 'Network Analysis:: CPM and PERT.'],
  ],

  // ---------- Physics ----------
  'Mathematical Physics & Newtonian Mechanics': [
    ['Vector Analysis', 'Scalars and Vectors:: Dot and cross products.', 'Gradient, Divergence, Curl:: Physical meaning.', 'Gauss, Stokes, Green Theorems:: Statements.', 'Coordinate Systems:: Cylindrical and spherical.'],
    ['Newtonian Mechanics', 'Newton\'s Laws:: Inertial frames.', 'Conservation Laws:: Momentum and energy.', 'Work-Energy Theorem:: Conservative forces.', 'Collisions:: Elastic and inelastic.'],
    ['Rotational Motion', 'Angular Momentum:: Torque.', 'Moment of Inertia:: Parallel and perpendicular axis theorems.', 'Rigid Body Motion:: Rolling.', 'Gravitation:: Kepler\'s laws; satellites.'],
    ['Properties of Matter', 'Elasticity:: Moduli and Poisson\'s ratio.', 'Bending of Beams:: Cantilever.', 'Surface Tension:: Capillarity.', 'Viscosity:: Poiseuille\'s formula.'],
  ],
  'Mechanical Properties of Matter Lab': LAB('Young\'s Modulus:: By bending of a beam.', 'Modulus of Rigidity:: By statical method / Maxwell\'s needle.', 'Moment of Inertia:: Of a flywheel.', 'Surface Tension:: By capillary rise method.', 'Viscosity:: Of a liquid by Stokes\' method.', 'Acceleration due to Gravity:: By compound pendulum.'),
  'Thermal Physics & Semiconductor Devices': [
    ['Thermodynamics', 'Zeroth and First Laws:: Internal energy.', 'Second Law:: Carnot engine.', 'Entropy:: Change in processes.', 'Thermodynamic Potentials:: Maxwell\'s relations.'],
    ['Kinetic Theory and Radiation', 'Kinetic Theory of Gases:: Maxwell distribution.', 'Mean Free Path:: Transport phenomena.', 'Black Body Radiation:: Planck\'s law.', 'Stefan and Wien Laws:: Statements.'],
    ['Semiconductor Basics', 'Band Theory:: Intrinsic and extrinsic.', 'p-n Junction Diode:: Characteristics.', 'Rectifiers:: Half-wave and full-wave.', 'Zener Diode:: Voltage regulator.'],
    ['Semiconductor Devices', 'Bipolar Junction Transistor:: CE, CB, CC configurations.', 'Transistor Amplifier:: Biasing.', 'FET and MOSFET:: Characteristics.', 'LED, Photodiode and Solar Cell:: Working.'],
  ],
  'Thermal Physics & Electronic Circuits Lab': LAB('Mechanical Equivalent of Heat:: By Callendar and Barnes method.', 'Thermal Conductivity:: By Lee\'s disc method.', 'p-n Diode Characteristics:: Forward and reverse bias.', 'Zener Diode:: Voltage regulation.', 'Transistor Characteristics:: CE configuration.', 'Rectifier Circuits:: Ripple factor with filters.'),
  'Electromagnetic Theory & Modern Optics': [
    ['Electrostatics and Magnetostatics', 'Gauss\'s Law:: Applications.', 'Electric Potential:: Poisson and Laplace equations.', 'Biot-Savart and Ampere\'s Laws:: Magnetic field.', 'Electromagnetic Induction:: Faraday\'s law.'],
    ['Electromagnetic Waves', 'Maxwell\'s Equations:: Displacement current.', 'EM Wave Equation:: In free space.', 'Poynting Vector:: Energy flow.', 'Reflection and Refraction:: Fresnel relations (basics).'],
    ['Interference and Diffraction', 'Interference:: Young\'s double slit; Newton\'s rings.', 'Michelson Interferometer:: Uses.', 'Fraunhofer Diffraction:: Single slit and grating.', 'Resolving Power:: Of a grating and telescope.'],
    ['Polarisation, Lasers and Holography', 'Polarisation:: Malus\'s law; Brewster\'s law.', 'Double Refraction:: Quarter and half-wave plates.', 'Lasers:: Stimulated emission; He-Ne laser.', 'Holography and Fibre Optics:: Applications.'],
  ],
  'Demonstrative Aspects of Optics & Lasers Lab': LAB('Newton\'s Rings:: Wavelength of sodium light.', 'Diffraction Grating:: Wavelength of spectral lines.', 'Prism Spectrometer:: Refractive index and dispersive power.', 'Polarimeter:: Specific rotation of sugar solution.', 'Laser Diffraction:: Wavelength of laser light.', 'Fresnel Biprism:: Wavelength of light.'),
  'Perspectives of Modern Physics & Basic Electronics': [
    ['Relativity', 'Michelson-Morley Experiment:: Null result.', 'Lorentz Transformations:: Postulates.', 'Length Contraction and Time Dilation:: Consequences.', 'Mass-Energy Relation:: E = mc².'],
    ['Quantum Ideas', 'Photoelectric Effect:: Einstein\'s equation.', 'Compton Effect:: Photon momentum.', 'de Broglie Waves:: Davisson-Germer experiment.', 'Uncertainty Principle:: Applications.'],
    ['Atomic Physics', 'Bohr Model:: Hydrogen spectrum.', 'Vector Atom Model:: Quantum numbers.', 'X-Rays:: Production and Moseley\'s law.', 'Pauli Exclusion Principle:: Electronic configuration.'],
    ['Basic Electronics', 'Amplifiers:: Gain and frequency response.', 'Feedback and Oscillators:: Barkhausen criterion.', 'Operational Amplifier:: Inverting and non-inverting.', 'Digital Basics:: Logic gates.'],
  ],
  'Basic Electronics Instrumentation Lab': LAB('CRO:: Measuring voltage and frequency.', 'Multimeter:: Using AC/DC ranges.', 'RC Circuit:: Charging and discharging.', 'Op-Amp:: Inverting and non-inverting amplifier.', 'Logic Gates:: Verifying truth tables.', 'Planck\'s Constant:: Using LEDs.'),
  'Classical & Statistical Mechanics': [
    ['Lagrangian Mechanics', 'Constraints:: Generalised coordinates.', 'D\'Alembert\'s Principle:: Virtual work.', 'Lagrange\'s Equations:: Applications.', 'Cyclic Coordinates:: Conservation laws.'],
    ['Hamiltonian Mechanics', 'Hamiltonian:: Legendre transformation.', 'Hamilton\'s Equations:: Applications.', 'Variational Principle:: Hamilton\'s principle.', 'Poisson Brackets:: Properties.'],
    ['Classical Statistics', 'Phase Space:: Microstates and macrostates.', 'Ensembles:: Micro-canonical, canonical.', 'Maxwell-Boltzmann Statistics:: Distribution.', 'Partition Function:: Thermodynamic quantities.'],
    ['Quantum Statistics', 'Bose-Einstein Statistics:: Photons; BEC.', 'Fermi-Dirac Statistics:: Electrons in metals.', 'Comparison of Statistics:: Three distributions.', 'Specific Heat of Solids:: Einstein and Debye models.'],
  ],
  'Quantum Mechanics & Spectroscopy': [
    ['Wave Mechanics', 'Wave Function:: Born interpretation.', 'Schrödinger Equation:: Time-dependent and independent.', 'Operators and Eigenvalues:: Postulates.', 'Expectation Values:: Ehrenfest theorem.'],
    ['Applications of Schrödinger Equation', 'Particle in a Box:: Energy levels.', 'Potential Step and Barrier:: Tunnelling.', 'Harmonic Oscillator:: Zero-point energy.', 'Hydrogen Atom:: Quantum numbers.'],
    ['Atomic Spectroscopy', 'Spectra of Alkali Atoms:: Fine structure.', 'Zeeman Effect:: Normal and anomalous.', 'Stark Effect:: Basics.', 'Spin-Orbit Coupling:: L-S and j-j coupling.'],
    ['Molecular Spectroscopy', 'Rotational Spectra:: Rigid rotor.', 'Vibrational Spectra:: Harmonic oscillator.', 'Raman Effect:: Stokes and anti-Stokes lines.', 'Electronic Spectra:: Franck-Condon principle.'],
  ],
  'Demonstrative Aspects of Optics & Spectroscopy Lab': LAB('Constant-Deviation Spectrometer:: Hydrogen spectrum - Rydberg constant.', 'e/m of Electron:: Thomson\'s method.', 'Planck\'s Constant:: Photoelectric cell.', 'Absorption Spectrum:: Of a coloured solution.', 'Ultrasonic Interferometer:: Velocity of sound in a liquid.', 'Michelson Interferometer:: Wavelength.'),
  'Solid State & Nuclear Physics': [
    ['Crystal Structure', 'Lattice and Unit Cell:: Bravais lattices.', 'Miller Indices:: Planes.', 'X-Ray Diffraction:: Bragg\'s law.', 'Bonding in Solids:: Ionic, covalent, metallic.'],
    ['Electrons in Solids', 'Free Electron Theory:: Drude and Sommerfeld.', 'Band Theory:: Kronig-Penney model.', 'Superconductivity:: Meissner effect; BCS (basics).', 'Magnetic Properties:: Dia, para, ferro.'],
    ['Nuclear Structure', 'Nuclear Properties:: Size, mass, binding energy.', 'Nuclear Models:: Liquid drop and shell models.', 'Radioactivity:: Alpha, beta, gamma decay.', 'Nuclear Reactions:: Q-value.'],
    ['Nuclear Applications and Particles', 'Fission and Fusion:: Reactors.', 'Particle Accelerators:: Cyclotron.', 'Detectors:: GM counter.', 'Elementary Particles:: Quarks and leptons.'],
  ],
  'Analog & Digital Principles & Applications': [
    ['Network Theorems and Circuits', 'Thevenin and Norton Theorems:: Equivalent circuits.', 'Superposition and Maximum Power:: Theorems.', 'Two-Port Networks:: h-parameters.', 'Filters:: Low-pass and high-pass.'],
    ['Analog Electronics', 'Transistor Amplifiers:: Multistage.', 'Power Amplifiers:: Class A, B, C.', 'Op-Amp Applications:: Adder, integrator, differentiator.', 'Oscillators:: RC phase shift, Wien bridge.'],
    ['Digital Electronics', 'Number Systems:: Binary arithmetic.', 'Boolean Algebra and K-Maps:: Simplification.', 'Combinational Circuits:: Adders, multiplexers.', 'Sequential Circuits:: Flip-flops, counters.'],
    ['Applications', 'ADC and DAC:: Conversion.', 'Microprocessor Basics:: 8085.', 'Communication:: AM and FM.', 'IC 555 Timer:: Astable and monostable.'],
  ],
  'Analog & Digital Circuits Lab': LAB('Op-Amp Adder and Subtractor:: Verification.', 'Wien Bridge Oscillator:: Frequency.', 'Logic Gates using NAND:: Universal gate.', 'Half and Full Adder:: Circuits.', 'Flip-Flops:: JK and D using ICs.', 'IC 555 Astable Multivibrator:: Frequency.'),

  // ---------- Chemistry (PCM and PCB) ----------
  'Fundamentals of Chemistry': [
    ['Atomic Structure and Periodicity', 'Quantum Numbers and Orbitals:: Shapes of orbitals.', 'Aufbau, Pauli and Hund\'s Rules:: Configuration.', 'Periodic Properties:: Radius, ionisation energy, electronegativity.', 'Effective Nuclear Charge:: Slater\'s rules.'],
    ['Chemical Bonding', 'Ionic Bond:: Lattice energy; Born-Haber cycle.', 'Covalent Bond:: VBT and hybridisation.', 'VSEPR Theory:: Shapes of molecules.', 'Molecular Orbital Theory:: Diatomic molecules.'],
    ['Basic Organic Chemistry', 'Electronic Effects:: Inductive, resonance, hyperconjugation.', 'Reaction Intermediates:: Carbocations, carbanions, free radicals.', 'Types of Reactions:: Substitution, addition, elimination.', 'Stereochemistry:: Optical and geometrical isomerism.'],
    ['States of Matter', 'Gaseous State:: Ideal and real gases; van der Waals equation.', 'Liquid State:: Surface tension, viscosity.', 'Solid State:: Crystal lattices.', 'Colloids:: Properties.'],
  ],
  'Quantitative Analysis Lab': LAB('Volumetric Analysis:: Preparing standard solutions.', 'Acid-Base Titration:: Strength of HCl using NaOH.', 'Redox Titration:: KMnO₄ against oxalic acid / Mohr\'s salt.', 'Iodometric Titration:: Copper estimation.', 'Complexometric Titration:: Hardness of water by EDTA.', 'Gravimetric Analysis:: Basics.'),
  'Bioorganic and Medicinal Chemistry': [
    ['Carbohydrates', 'Classification:: Mono, di, polysaccharides.', 'Glucose and Fructose:: Structure; mutarotation.', 'Disaccharides:: Sucrose, maltose, lactose.', 'Polysaccharides:: Starch and cellulose.'],
    ['Amino Acids, Proteins and Nucleic Acids', 'Amino Acids:: Zwitterion; isoelectric point.', 'Peptides and Proteins:: Structure levels.', 'Enzymes:: Mechanism of action.', 'Nucleic Acids:: DNA and RNA structure.'],
    ['Lipids and Vitamins', 'Lipids:: Fats and oils; saponification.', 'Steroids:: Cholesterol.', 'Vitamins:: Classification and deficiency.', 'Hormones:: Basics.'],
    ['Medicinal Chemistry', 'Drugs:: Classification.', 'Analgesics and Antipyretics:: Aspirin, paracetamol.', 'Antibiotics and Antimicrobials:: Penicillin, sulpha drugs.', 'Drug Design and Discovery:: Basics.'],
  ],
  'Biochemical Analysis Lab': LAB('Tests for Carbohydrates:: Molisch, Benedict, Fehling.', 'Tests for Proteins:: Biuret, xanthoproteic, ninhydrin.', 'Tests for Lipids:: Solubility, acrolein test.', 'Estimation of Glucose:: By Fehling\'s solution.', 'Saponification Value:: Of an oil.', 'Paper Chromatography:: Separation of amino acids.'),
  'Chemical Dynamics & Coordination Chemistry': [
    ['Chemical Kinetics', 'Rate of Reaction:: Order and molecularity.', 'Integrated Rate Laws:: Zero, first, second order.', 'Arrhenius Equation:: Activation energy.', 'Theories of Reaction Rates:: Collision and transition state.'],
    ['Equilibrium and Electrochemistry', 'Chemical Equilibrium:: Le Chatelier\'s principle.', 'Ionic Equilibrium:: pH, buffers.', 'Electrochemical Cells:: Nernst equation.', 'Conductance:: Kohlrausch\'s law.'],
    ['Coordination Compounds', 'Werner\'s Theory:: Primary and secondary valency.', 'Nomenclature and Isomerism:: IUPAC rules.', 'Valence Bond Theory:: Hybridisation.', 'Crystal Field Theory:: Splitting; colour and magnetism.'],
    ['Transition Elements', 'd-Block Elements:: Properties.', 'Lanthanides:: Lanthanide contraction.', 'Actinides:: Properties.', 'Organometallics:: Basics.'],
  ],
  'Physical Analysis Lab': LAB('Viscosity:: Using Ostwald viscometer.', 'Surface Tension:: Using stalagmometer.', 'Reaction Kinetics:: Hydrolysis of methyl acetate.', 'Partition Coefficient:: Iodine between water and CCl₄.', 'Conductometric Titration:: Acid-base.', 'pH-metric Titration:: Strong acid vs strong base.'),
  'Quantum Mechanics and Analytical Techniques': [
    ['Quantum Chemistry', 'Black Body and Photoelectric Effect:: Origin of quantum theory.', 'Schrödinger Equation:: Particle in a box.', 'Hydrogen Atom:: Wave functions.', 'Huckel Theory:: Basics.'],
    ['Spectroscopy', 'UV-Visible Spectroscopy:: Electronic transitions.', 'IR Spectroscopy:: Functional groups.', 'NMR Spectroscopy:: Chemical shift.', 'Mass Spectrometry:: Molecular ion.'],
    ['Separation Techniques', 'Chromatography:: Paper, TLC, column.', 'Gas and HPLC:: Basics.', 'Solvent Extraction:: Principle.', 'Ion Exchange:: Resins.'],
    ['Analytical Methods', 'Errors in Analysis:: Accuracy and precision.', 'Volumetric and Gravimetric Methods:: Principles.', 'Thermal Methods:: TGA and DTA.', 'Electroanalytical Methods:: Potentiometry.'],
  ],
  'Instrumental Analysis Lab': LAB('Colorimetry:: Verification of Beer-Lambert law.', 'pH Meter:: Dissociation constant of a weak acid.', 'Potentiometry:: Redox titration.', 'Conductometry:: Weak acid vs strong base.', 'TLC:: Separation of a mixture.', 'Refractometer:: Refractive index of liquids.'),
  'Organic Synthesis - A': [
    ['Alkyl and Aryl Halides', 'Preparation and Properties:: Halogenation.', 'SN1 and SN2:: Mechanisms.', 'Elimination Reactions:: E1 and E2.', 'Grignard Reagent:: Synthesis uses.'],
    ['Alcohols, Phenols and Ethers', 'Alcohols:: Preparation and reactions.', 'Phenols:: Acidity; Reimer-Tiemann reaction.', 'Ethers and Epoxides:: Reactions.', 'Name Reactions:: Kolbe, Williamson synthesis.'],
    ['Carbonyl Compounds', 'Aldehydes and Ketones:: Nucleophilic addition.', 'Aldol and Cannizzaro Reactions:: Mechanisms.', 'Carboxylic Acids:: Acidity.', 'Acid Derivatives:: Esters, amides, anhydrides.'],
    ['Nitrogen Compounds', 'Amines:: Basicity.', 'Diazonium Salts:: Synthetic uses.', 'Nitro Compounds:: Reduction.', 'Active Methylene Compounds:: Malonic and acetoacetic ester.'],
  ],
  'Rearrangements and Chemistry of Group Elements': [
    ['Molecular Rearrangements', 'Pinacol-Pinacolone:: Mechanism.', 'Beckmann and Hofmann Rearrangements:: Mechanisms.', 'Benzilic Acid and Claisen:: Rearrangements.', 'Wagner-Meerwein:: Carbocation shifts.'],
    ['s-Block and p-Block Elements', 'Alkali and Alkaline Earth Metals:: Properties.', 'Boron and Carbon Families:: Compounds.', 'Nitrogen and Oxygen Families:: Oxides and acids.', 'Halogens and Noble Gases:: Compounds.'],
    ['Inorganic Compounds', 'Silicates and Silicones:: Structure.', 'Boranes:: Bonding.', 'Interhalogen Compounds:: Types.', 'Xenon Compounds:: Structure.'],
    ['Bioinorganic Chemistry', 'Metal Ions in Biology:: Na, K, Ca, Mg.', 'Haemoglobin and Myoglobin:: Oxygen transport.', 'Chlorophyll:: Role of Mg.', 'Toxic Metals:: Pb, Hg, As.'],
  ],
  'Qualitative Analysis Lab': LAB('Inorganic Mixture Analysis:: Acid radicals (anions).', 'Basic Radicals:: Group separation of cations.', 'Interfering Radicals:: Removal of phosphate and borate.', 'Organic Compound Analysis:: Element detection (Lassaigne).', 'Functional Group Tests:: Alcohol, aldehyde, acid, amine.', 'Preparation of Derivatives:: Melting point.'),
  'Organic Synthesis - B': [
    ['Heterocyclic Compounds', 'Five-Membered Rings:: Pyrrole, furan, thiophene.', 'Six-Membered Rings:: Pyridine.', 'Fused Rings:: Indole, quinoline.', 'Synthesis Methods:: Name reactions.'],
    ['Reagents in Synthesis', 'Oxidising Agents:: KMnO₄, CrO₃, OsO₄.', 'Reducing Agents:: LiAlH₄, NaBH₄.', 'Organometallic Reagents:: Organolithium.', 'Protecting Groups:: Use in synthesis.'],
    ['Polymers and Dyes', 'Polymerisation:: Addition and condensation.', 'Synthetic Polymers:: Nylon, polyester, Bakelite.', 'Dyes:: Classification; azo dyes.', 'Biodegradable Polymers:: PHBV.'],
    ['Green Chemistry', 'Principles of Green Chemistry:: Twelve principles.', 'Green Solvents:: Water and ionic liquids.', 'Microwave and Ultrasound Synthesis:: Faster reactions.', 'Atom Economy:: Calculation.'],
  ],
  'Chemical Energetics and Radiochemistry': [
    ['Thermochemistry', 'Enthalpy:: Heats of reaction.', 'Hess\'s Law:: Applications.', 'Bond Energy:: Calculations.', 'Kirchhoff\'s Equation:: Temperature dependence.'],
    ['Thermodynamics in Chemistry', 'Entropy and Free Energy:: Spontaneity.', 'Gibbs-Helmholtz Equation:: Use.', 'Third Law:: Absolute entropy.', 'Phase Equilibrium:: Phase rule; one-component systems.'],
    ['Radiochemistry', 'Radioactivity:: Decay law; half-life.', 'Nuclear Reactions:: Fission and fusion.', 'Radioisotopes:: Applications in medicine and agriculture.', 'Carbon Dating:: Method.'],
    ['Photochemistry and Surface Chemistry', 'Laws of Photochemistry:: Quantum yield.', 'Photochemical Reactions:: H₂-Cl₂.', 'Adsorption:: Freundlich and Langmuir isotherms.', 'Catalysis:: Types.'],
  ],
  'Analytical and Physical Lab': LAB('Heat of Neutralisation:: Strong acid and strong base.', 'Heat of Solution:: Of a salt.', 'Phase Diagram:: Two-component system.', 'Adsorption Isotherm:: Acetic acid on charcoal.', 'Estimation of Metal Ions:: Colorimetrically.', 'Molecular Weight:: By Rast\'s method.'),

  // ---------- Zoology ----------
  'Cytology, Genetics and Infectious Diseases': [
    ['Cell Biology', 'Cell Theory:: Prokaryotic and eukaryotic cells.', 'Plasma Membrane:: Fluid mosaic model.', 'Cell Organelles:: Mitochondria, ER, Golgi, lysosomes.', 'Cell Division:: Mitosis and meiosis.'],
    ['Genetics', 'Mendel\'s Laws:: Monohybrid and dihybrid crosses.', 'Gene Interactions:: Epistasis.', 'Linkage and Crossing Over:: Chromosome maps.', 'Sex Determination and Sex-Linked Inheritance:: Haemophilia.'],
    ['Human Genetics', 'Chromosomal Disorders:: Down, Turner, Klinefelter syndromes.', 'Pedigree Analysis:: Inheritance patterns.', 'Mutations:: Types.', 'Genetic Counselling:: Uses.'],
    ['Infectious Diseases', 'Pathogens:: Viruses, bacteria, protozoa, helminths.', 'Diseases:: Malaria, TB, typhoid, dengue, COVID-19.', 'Transmission and Prevention:: Vectors and hygiene.', 'Immunisation:: Vaccines.'],
  ],
  'Cell Biology & Cytogenetics Lab': LAB('Microscopy:: Parts and use of a compound microscope.', 'Mitosis:: Onion root tip squash.', 'Meiosis:: Grasshopper testis (permanent slide).', 'Barr Body:: Buccal smear.', 'Karyotype:: Human chromosomes from photographs.', 'Genetics Problems:: Mendelian ratios.'),
  'Biochemistry and Physiology': [
    ['Biomolecules', 'Carbohydrates:: Structure and functions.', 'Proteins:: Structure levels.', 'Lipids:: Types.', 'Enzymes:: Kinetics; Michaelis-Menten.'],
    ['Metabolism', 'Glycolysis:: Steps.', 'Krebs Cycle:: Energy yield.', 'Electron Transport Chain:: ATP synthesis.', 'Metabolism of Proteins and Lipids:: Basics.'],
    ['Digestion, Respiration and Circulation', 'Digestion and Absorption:: Enzymes.', 'Respiration:: Gas transport.', 'Blood:: Composition; clotting.', 'Heart:: Cardiac cycle; ECG.'],
    ['Excretion, Nerves and Hormones', 'Excretion:: Nephron; urine formation.', 'Nerve Impulse:: Action potential; synapse.', 'Muscle Contraction:: Sliding filament theory.', 'Endocrine Glands:: Hormones and disorders.'],
  ],
  'Physiological, Biochemical & Hematology Lab': LAB('Blood Group:: ABO and Rh typing.', 'Haemoglobin Estimation:: Sahli\'s method.', 'RBC and WBC Count:: Haemocytometer.', 'Blood Smear:: Differential leucocyte count.', 'Tests for Biomolecules:: Carbohydrates, proteins, fats.', 'Enzyme Activity:: Salivary amylase on starch.'),
  'Molecular Biology, Bioinstrumentation & Biotechniques': [
    ['Molecular Biology', 'DNA Structure:: Watson-Crick model.', 'DNA Replication:: Semi-conservative.', 'Transcription:: RNA synthesis.', 'Translation and Genetic Code:: Protein synthesis.'],
    ['Gene Regulation', 'Lac Operon:: Prokaryotic regulation.', 'Eukaryotic Regulation:: Basics.', 'DNA Repair:: Mechanisms.', 'Mutations at Molecular Level:: Point mutations.'],
    ['Bioinstrumentation', 'Microscopy:: Light, phase contrast, electron microscope.', 'Centrifugation:: Principle and types.', 'Spectrophotometry:: Beer-Lambert law.', 'pH Meter:: Principle.'],
    ['Biotechniques', 'Chromatography:: Paper, TLC, column.', 'Electrophoresis:: Agarose and PAGE.', 'PCR:: Steps.', 'Blotting Techniques:: Southern, Northern, Western.'],
  ],
  'Bioinstrumentation & Molecular Biology Lab': LAB('Micrometry:: Measuring cell size.', 'Paper Chromatography:: Separation of amino acids.', 'Agarose Gel Electrophoresis:: DNA separation (demonstration).', 'DNA Isolation:: From onion / liver.', 'Spectrophotometry:: Protein estimation.', 'Centrifuge and pH Meter:: Working.'),
  'Gene Technology, Immunology and Computational Biology': [
    ['Recombinant DNA Technology', 'Restriction Enzymes:: Molecular scissors.', 'Vectors:: Plasmids, phages.', 'Gene Cloning:: Steps.', 'Transgenic Animals:: Applications.'],
    ['Applications of Biotechnology', 'DNA Fingerprinting:: Forensics.', 'Gene Therapy:: Basics.', 'Stem Cells:: Types.', 'Biosafety and Ethics:: Rules.'],
    ['Immunology', 'Immunity:: Innate and acquired.', 'Antigens and Antibodies:: Structure.', 'Immune Response:: Humoral and cell-mediated.', 'Hypersensitivity and Autoimmunity:: Disorders.'],
    ['Computational Biology', 'Bioinformatics:: Meaning and scope.', 'Biological Databases:: NCBI, PDB.', 'Sequence Alignment:: BLAST.', 'Phylogenetic Trees:: Construction.'],
  ],
  'Genetic Engineering & Coupling Lab': LAB('Plasmid Isolation:: Demonstration.', 'Restriction Digestion:: Demonstration.', 'Antigen-Antibody Reaction:: Blood typing.', 'ELISA:: Demonstration.', 'BLAST Search:: Using NCBI.', 'Bioinformatics Tools:: Sequence retrieval.'),
  'Diversity of Non-Chordates & Economic Zoology': [
    ['Protozoa to Coelenterata', 'Protozoa:: Amoeba, Paramecium, Plasmodium.', 'Porifera:: Canal system.', 'Coelenterata:: Obelia; coral reefs.', 'Classification:: Up to classes.'],
    ['Helminthes to Annelida', 'Platyhelminthes:: Liver fluke, tapeworm.', 'Nemathelminthes:: Ascaris.', 'Annelida:: Earthworm; metamerism.', 'Parasitic Adaptations:: Features.'],
    ['Arthropoda to Echinodermata', 'Arthropoda:: Cockroach; insects.', 'Mollusca:: Pila; torsion.', 'Echinodermata:: Water vascular system.', 'Hemichordata:: Balanoglossus.'],
    ['Economic Zoology', 'Apiculture:: Bee keeping.', 'Sericulture:: Silk production.', 'Lac Culture:: Lac insect.', 'Aquaculture and Vermiculture:: Fish and earthworm farming.'],
  ],
  'Diversity of Chordates & Comparative Anatomy': [
    ['Protochordates and Fishes', 'Protochordates:: Amphioxus, Herdmania.', 'Fishes:: Classification; migration.', 'Amphibia:: Frog; parental care.', 'Reptilia:: Poisonous snakes of India.'],
    ['Birds and Mammals', 'Aves:: Flight adaptations; migration.', 'Mammalia:: Classification; dentition.', 'Prototheria and Metatheria:: Egg-laying and pouched mammals.', 'Eutheria:: Placental mammals.'],
    ['Comparative Anatomy - I', 'Integument:: Skin derivatives.', 'Skeleton:: Skull and limbs.', 'Digestive System:: Comparison.', 'Respiratory System:: Gills and lungs.'],
    ['Comparative Anatomy - II', 'Heart and Aortic Arches:: Evolution.', 'Brain:: Comparison across vertebrates.', 'Urinogenital System:: Kidneys.', 'Sense Organs:: Eye and ear.'],
  ],
  'Lab on Virtual Dissection, Anatomy & Economic Zoology': LAB('Virtual Dissection:: Digestive and nervous system of cockroach / earthworm.', 'Museum Specimens:: Identification of non-chordates and chordates.', 'Permanent Slides:: Identification and comments.', 'Bones of Vertebrates:: Skull and limb bones.', 'Economic Zoology Specimens:: Silkworm, honey bee, lac insect.', 'Field Report:: Visit to an apiary or fish farm.'),
  'Evolutionary and Developmental Biology': [
    ['Origin of Life and Evolution', 'Origin of Life:: Oparin-Haldane; Miller\'s experiment.', 'Evidences of Evolution:: Fossils, embryology, molecular.', 'Theories:: Lamarck, Darwin, modern synthesis.', 'Speciation:: Isolation mechanisms.'],
    ['Population Genetics and Human Evolution', 'Hardy-Weinberg Law:: Equilibrium.', 'Natural Selection and Genetic Drift:: Forces.', 'Human Evolution:: Fossil humans.', 'Geological Time Scale:: Eras.'],
    ['Gametogenesis and Fertilisation', 'Spermatogenesis and Oogenesis:: Stages.', 'Fertilisation:: Mechanism.', 'Cleavage and Blastulation:: Types.', 'Gastrulation:: Germ layers.'],
    ['Development', 'Development of Frog and Chick:: Stages.', 'Extra-Embryonic Membranes:: Amnion, chorion.', 'Placenta:: Types.', 'Regeneration and Ageing:: Basics.'],
  ],
  'Ecology, Microbiology, Animal Behaviour & Wildlife': [
    ['Ecology', 'Ecosystem:: Structure and function.', 'Food Chains and Webs:: Energy flow.', 'Biogeochemical Cycles:: Carbon, nitrogen.', 'Population and Community Ecology:: Growth and succession.'],
    ['Microbiology', 'Bacteria and Viruses:: Structure.', 'Microbial Growth:: Growth curve.', 'Useful Microbes:: In industry and medicine.', 'Harmful Microbes:: Diseases.'],
    ['Animal Behaviour', 'Types of Behaviour:: Innate and learned.', 'Communication:: Bee dance.', 'Social Behaviour:: Insects and primates.', 'Biological Rhythms:: Circadian rhythm.'],
    ['Wildlife Conservation', 'Biodiversity:: Hotspots.', 'Threats:: Habitat loss, poaching.', 'Conservation:: National parks, sanctuaries, Project Tiger.', 'Wildlife Protection Act 1972:: Schedules.'],
  ],
  'Lab on Developmental Biology, Ecology & Field Study': LAB('Developmental Stages:: Frog and chick embryo slides.', 'Water Analysis:: pH, dissolved oxygen, hardness.', 'Population Density:: Quadrat method.', 'Microbial Culture:: Gram staining.', 'Animal Behaviour:: Phototaxis / chemotaxis experiment.', 'Field Study Report:: Visit to a zoo / wildlife sanctuary.'),

  // ---------- Botany ----------
  'Microbiology & Plant Pathology': [
    ['Viruses and Bacteria', 'Viruses:: Structure; TMV, bacteriophage.', 'Bacteria:: Structure and reproduction.', 'Mycoplasma:: Features.', 'Economic Importance:: Useful and harmful microbes.'],
    ['Fungi', 'General Characters:: Thallus and nutrition.', 'Classification:: Major groups.', 'Representative Genera:: Rhizopus, Penicillium, Agaricus.', 'Lichens and Mycorrhiza:: Symbiosis.'],
    ['Plant Pathology Basics', 'Plant Diseases:: Symptoms.', 'Pathogens:: Fungi, bacteria, viruses.', 'Disease Cycle:: Infection process.', 'Defence Mechanisms:: In plants.'],
    ['Important Plant Diseases', 'Fungal Diseases:: Rust of wheat, late blight of potato.', 'Bacterial Diseases:: Citrus canker.', 'Viral Diseases:: Tobacco mosaic.', 'Disease Control:: Chemical, biological, cultural.'],
  ],
  'Techniques in Microbiology & Plant Pathology': LAB('Sterilisation:: Autoclave and hot-air oven.', 'Culture Media:: Preparing PDA / nutrient agar.', 'Gram Staining:: Bacteria.', 'Fungal Specimens:: Rhizopus, Penicillium slides.', 'Diseased Plants:: Identification of symptoms.', 'Lichens:: Types.'),
  'Archegoniates & Plant Architecture': [
    ['Bryophytes', 'General Characters:: Amphibians of the plant kingdom.', 'Marchantia:: Structure and reproduction.', 'Funaria:: Life cycle.', 'Economic Importance:: Peat moss.'],
    ['Pteridophytes', 'General Characters:: First vascular plants.', 'Selaginella:: Heterospory.', 'Equisetum and Pteris:: Life cycles.', 'Stelar Evolution:: Types of steles.'],
    ['Gymnosperms', 'General Characters:: Naked seeds.', 'Cycas:: Structure and reproduction.', 'Pinus:: Life cycle.', 'Economic Importance:: Timber, resin.'],
    ['Plant Anatomy', 'Tissues:: Meristematic and permanent.', 'Anatomy of Root, Stem and Leaf:: Monocot and dicot.', 'Secondary Growth:: Annual rings.', 'Anomalous Secondary Growth:: Examples.'],
  ],
  'Land Plants Architecture Lab': LAB('Bryophytes:: Marchantia and Funaria specimens.', 'Pteridophytes:: Selaginella, Equisetum, Pteris.', 'Gymnosperms:: Cycas and Pinus parts.', 'Anatomy:: T.S. of dicot and monocot stem.', 'Secondary Growth:: T.S. of an old stem.', 'Section Cutting:: Staining and mounting.'),
  'Flowering Plants Identification & Aesthetic Characteristics': [
    ['Morphology of Angiosperms', 'Root, Stem and Leaf:: Modifications.', 'Inflorescence:: Types.', 'Flower:: Parts; floral formula and diagram.', 'Fruits and Seeds:: Types.'],
    ['Plant Taxonomy', 'Binomial Nomenclature:: ICN rules.', 'Systems of Classification:: Bentham and Hooker.', 'Herbarium:: Preparation.', 'Botanical Gardens:: Role.'],
    ['Important Families', 'Ranunculaceae and Brassicaceae:: Features.', 'Fabaceae and Asteraceae:: Features.', 'Solanaceae and Lamiaceae:: Features.', 'Poaceae and Liliaceae:: Features.'],
    ['Aesthetic Botany', 'Ornamental Plants:: Flowers and foliage.', 'Gardening:: Types of gardens.', 'Landscaping:: Principles.', 'Bonsai and Floriculture:: Basics.'],
  ],
  'Plant Identification, Herbarium & Gardening': LAB('Floral Description:: Of local flowering plants.', 'Family Identification:: Using keys.', 'Herbarium:: Preparing 10 sheets.', 'Floral Formula and Diagram:: Drawing.', 'Gardening:: Pot preparation, layering, grafting.', 'Field Trip:: Plant collection.'),
  'Economic Botany, Ethnomedicine & Phytochemistry': [
    ['Economic Botany', 'Cereals and Pulses:: Wheat, rice, gram.', 'Oil and Fibre Plants:: Mustard, cotton, jute.', 'Spices and Beverages:: Tea, coffee, turmeric.', 'Timber and Rubber:: Uses.'],
    ['Ethnobotany', 'Meaning and Scope:: Tribal knowledge.', 'Ethnomedicine:: Traditional medicine systems.', 'Medicinal Plants:: Neem, tulsi, ashwagandha, giloy.', 'Conservation of Medicinal Plants:: Methods.'],
    ['Phytochemistry', 'Primary and Secondary Metabolites:: Difference.', 'Alkaloids:: Examples.', 'Terpenoids and Phenolics:: Examples.', 'Extraction Methods:: Soxhlet.'],
    ['Herbal Products', 'Herbal Drugs:: Standardisation.', 'Pharmacognosy:: Basics.', 'Natural Dyes and Cosmetics:: Plant sources.', 'IPR and Biopiracy:: Neem and turmeric patents.'],
  ],
  'Commercial Botany & Phytochemical Analysis': LAB('Economic Plants:: Identification of products.', 'Starch Test:: In potato and cereals.', 'Oil Test:: Sudan III staining.', 'Alkaloid Test:: Dragendorff\'s reagent.', 'Phytochemical Screening:: Tannins and flavonoids.', 'Medicinal Plants:: Herbarium of 10 plants.'),
  'Plant Physiology, Metabolism & Biochemistry': [
    ['Water Relations', 'Diffusion and Osmosis:: Water potential.', 'Absorption of Water:: Root pressure.', 'Ascent of Sap:: Cohesion theory.', 'Transpiration:: Stomatal mechanism.'],
    ['Photosynthesis and Respiration', 'Photosynthesis:: Light and dark reactions.', 'C3, C4 and CAM Plants:: Differences.', 'Respiration:: Glycolysis, Krebs cycle.', 'Photorespiration:: Process.'],
    ['Nitrogen Metabolism and Enzymes', 'Nitrogen Fixation:: Biological.', 'Mineral Nutrition:: Essential elements.', 'Enzymes:: Classification and kinetics.', 'Plant Biomolecules:: Proteins, lipids.'],
    ['Growth and Development', 'Plant Hormones:: Auxins, gibberellins, cytokinins, ABA, ethylene.', 'Photoperiodism:: Flowering.', 'Vernalisation:: Cold treatment.', 'Seed Dormancy:: Germination.'],
  ],
  'Molecular Biology & Bioinformatics': [
    ['Nucleic Acids', 'DNA and RNA:: Structure.', 'Replication:: Mechanism.', 'Transcription:: In prokaryotes and eukaryotes.', 'Translation:: Genetic code.'],
    ['Gene Expression', 'Gene Regulation:: Operons.', 'Plant Genomes:: Chloroplast DNA.', 'Mutations:: Types.', 'Transposons:: Jumping genes.'],
    ['Plant Biotechnology', 'Tissue Culture:: Micropropagation.', 'Genetic Engineering:: Agrobacterium.', 'Transgenic Plants:: Bt cotton, golden rice.', 'Molecular Markers:: RFLP, RAPD.'],
    ['Bioinformatics', 'Databases:: NCBI, EMBL.', 'Sequence Analysis:: BLAST.', 'Phylogenetics:: Trees.', 'Genomics and Proteomics:: Basics.'],
  ],
  'Experiments in Physiology, Biochemistry & Molecular Biology': LAB('Osmosis:: Potato osmometer.', 'Transpiration:: Ganong\'s potometer.', 'Photosynthesis:: Oxygen evolution.', 'Chlorophyll Separation:: Paper chromatography.', 'Enzyme Activity:: Catalase / amylase.', 'DNA Isolation:: From plant tissue.'),
  'Cytogenetics, Plant Breeding & Nanotechnology': [
    ['Cytogenetics', 'Chromosome Structure:: Karyotype.', 'Chromosomal Aberrations:: Deletion, duplication.', 'Polyploidy:: Auto and allopolyploidy.', 'Linkage and Crossing Over:: Mapping.'],
    ['Plant Breeding', 'Objectives:: Higher yield and resistance.', 'Methods:: Selection, hybridisation.', 'Mutation Breeding:: Induced mutations.', 'Green Revolution:: Contribution of breeding.'],
    ['Modern Breeding', 'Heterosis:: Hybrid vigour.', 'Tissue Culture in Breeding:: Somaclonal variation.', 'Marker-Assisted Selection:: Basics.', 'Seed Technology:: Certified seeds.'],
    ['Nanotechnology in Plants', 'Nanomaterials:: Meaning.', 'Green Synthesis of Nanoparticles:: Using plant extracts.', 'Nano-Fertilisers and Pesticides:: Uses.', 'Safety and Ethics:: Risks.'],
  ],
  'Ecology & Environment': [
    ['Ecosystem', 'Structure and Function:: Producers to decomposers.', 'Energy Flow:: Ecological pyramids.', 'Biogeochemical Cycles:: Carbon, nitrogen, phosphorus.', 'Ecological Succession:: Hydrosere and xerosere.'],
    ['Plant Communities', 'Community Characteristics:: Frequency, density.', 'Ecological Adaptations:: Hydrophytes, xerophytes.', 'Phytogeography of India:: Vegetation types.', 'Biomes of the World:: Types.'],
    ['Biodiversity and Conservation', 'Biodiversity:: Levels; hotspots.', 'Threats:: Habitat loss, invasive species.', 'In-situ and Ex-situ Conservation:: Methods.', 'IUCN Red List:: Categories.'],
    ['Environmental Issues', 'Pollution:: Air, water, soil.', 'Climate Change:: Greenhouse effect.', 'Ozone Depletion:: Causes.', 'Environmental Laws:: Acts in India.'],
  ],
  'Cytogenetics, Conservation & Environment Lab': LAB('Mitosis and Meiosis:: Slide preparation.', 'Emasculation and Bagging:: Hybridisation technique.', 'Quadrat Study:: Frequency and density.', 'Ecological Adaptations:: Hydrophytes and xerophytes.', 'Soil and Water Analysis:: pH and texture.', 'Field Visit:: Report on a conservation area.'),
};
