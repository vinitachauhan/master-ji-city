// CCSU B.Tech Sem 1-7 card units, keyed by the card subtitle in ccsuBtech.mjs.
// A card like "Engineering Physics / Engineering Chemistry" gets the units of both papers (each unit name starts with its paper).
import { BTECH_COMMON } from './btech_units_common.mjs';
import { BTECH_CORE } from './btech_units_core.mjs';

const ELECTIVES = {
  'Departmental Elective - I': [
    ['CSE Options', 'Data Warehousing & Data Mining:: OLAP, data cubes, mining techniques.', 'Computer Graphics:: Line and circle algorithms, transformations.', 'Object Oriented System Design:: UML, OOP with C++/Java.', 'Web Designing:: HTML, CSS, JavaScript, responsive sites.'],
    ['Mechanical Options', 'Mechatronics:: Sensors, actuators, PLC.', 'Non-Destructive Testing:: Ultrasonic, radiography, dye penetrant.', 'Composite Materials:: Types, manufacturing.', 'Advanced Welding:: Friction stir, laser welding.'],
    ['Civil Options', 'Engineering Geology:: Rocks, minerals, geological structures.', 'Concrete Technology:: Admixtures, special concretes.', 'Building Planning and Drawing:: Bye-laws, plans.', 'Advanced Surveying:: Total station, GPS.'],
    ['Electrical Options', 'Special Electrical Machines:: BLDC, stepper, SRM.', 'Industrial Electronics:: Thyristor applications.', 'Digital Control Systems:: Z-domain analysis.', 'Electrical Materials:: Conducting, insulating, magnetic.'],
  ],
  'Departmental Elective - II': [
    ['CSE Options', 'Machine Learning Techniques:: Regression, classification.', 'Big Data:: Hadoop, Spark.', 'Image Processing:: Enhancement, segmentation.', 'Blockchain Architecture:: Consensus, smart contracts.'],
    ['Mechanical Options', 'Finite Element Methods:: 1D and 2D elements.', 'Tool Design:: Jigs, fixtures, dies.', 'Additive Manufacturing:: 3D printing processes.', 'Advanced Fluid Mechanics:: Turbulence, CFD basics.'],
    ['Civil Options', 'Advanced Structural Analysis:: Matrix methods.', 'Traffic Engineering:: Traffic flow, signals.', 'Foundation Engineering:: Pile and raft foundations.', 'Water Resources Systems:: Optimisation.'],
    ['Electrical Options', 'Electrical Machine Design:: Transformer and motor design.', 'Utilisation of Electrical Energy:: Heating, welding, traction.', 'Power Plant Engineering:: Thermal, hydro, nuclear.', 'Neural Networks and Fuzzy Logic:: Applications.'],
  ],
  'Departmental Elective - III & IV': [
    ['CSE Options', 'Deep Learning:: CNN, RNN, transformers.', 'Natural Language Processing:: Text processing, models.', 'Distributed Systems:: Clocks, consensus.', 'Software Testing:: Test design, automation.'],
    ['Mechanical Options', 'Robotics:: Kinematics, control.', 'Gas Dynamics and Jet Propulsion:: Compressible flow.', 'Product Development:: Design process.', 'Maintenance Engineering:: TPM, reliability.'],
    ['Civil Options', 'Earthquake Engineering:: Seismic design (IS 1893).', 'Prestressed Concrete:: Methods, losses.', 'Pavement Design:: Flexible and rigid.', 'Solid and Hazardous Waste Management:: Treatment.'],
    ['Electrical Options', 'Smart Grid:: Technologies.', 'Electric Vehicles:: Batteries, motors, charging.', 'Power System Protection Advanced:: Numerical relays.', 'High Voltage Engineering:: Generation, testing.'],
  ],
  'Open Elective - I': [
    ['Renewable Energy Resources', 'Energy Scenario:: Need.', 'Solar Energy:: PV and thermal.', 'Wind and Biomass:: Systems.', 'Other Sources:: Geothermal, tidal, fuel cells.'],
    ['Entrepreneurship Development', 'Entrepreneur:: Qualities.', 'Business Plan:: Preparation.', 'Funding:: MUDRA, venture capital.', 'Startup India:: Schemes.'],
    ['Introduction to MEMS', 'MEMS:: Basics.', 'Materials:: Silicon, polymers.', 'Fabrication:: Lithography, etching.', 'Applications:: Sensors, actuators.'],
    ['Computerised Process Control', 'Process Control:: Basics.', 'Controllers:: PID.', 'PLC and DCS:: Use.', 'SCADA:: Applications.'],
  ],
  'Open Elective - II': [
    ['Digital and Social Media Marketing', 'Digital Marketing:: Channels.', 'SEO and SEM:: Basics.', 'Social Media Marketing:: Platforms.', 'Analytics:: Measuring campaigns.'],
    ['Product Development', 'Product Life Cycle:: Stages.', 'Design Thinking:: Steps.', 'Prototyping:: Methods.', 'IPR:: Patents.'],
    ['Automation and Robotics', 'Automation:: Types.', 'Robots:: Configurations, sensors.', 'Robot Programming:: Basics.', 'Applications:: Industry.'],
    ['Disaster Management', 'Disasters:: Types.', 'Risk Assessment:: Methods.', 'Disaster Management Cycle:: Phases.', 'NDMA:: Institutions.'],
  ],
  'Project - I & Industrial Training': [
    ['Industrial Training', 'Choosing an Industry:: Relevant to branch.', 'Learning on Site:: Processes, safety.', 'Daily Diary:: Recording work.', 'Training Certificate:: Requirements.'],
    ['Training Report', 'Report Format:: Chapters.', 'Company Profile:: Writing.', 'Technical Learning:: Explaining processes.', 'Presentation:: Training seminar.'],
    ['Project - I Planning', 'Problem Selection:: Real problems.', 'Literature Survey:: Papers.', 'Objectives and Methodology:: Planning.', 'Synopsis:: Writing.'],
    ['Project - I Work and Viva', 'Design and Initial Work:: Progress.', 'Results:: Preliminary.', 'Project Report:: Format.', 'Viva:: Preparation.'],
  ],
};

const BASE = { ...BTECH_COMMON, ...BTECH_CORE, ...ELECTIVES };
const ALIAS = { 'AI for Engineering': 'AI For Engineering', 'Emerging Technology': 'Emerging Technology for Engineering' };

// units for one card subtitle; undefined if any part is unknown
export function btechCardUnits(subtitle) {
  if (BASE[subtitle]) return BASE[subtitle];
  const parts = subtitle.split(' / ').map((p) => ALIAS[p] || p);
  if (parts.length < 2 || parts.some((p) => !BASE[p])) return undefined;
  return parts.flatMap((p) => BASE[p].map(([name, ...topics]) => [`${p}: ${name}`, ...topics]));
}
export const BTECH_BASE_NAMES = Object.keys(BASE);
