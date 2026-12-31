import { useRef, useState } from 'react';

const navItems = [
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Publications', href: '#publications' },
  { label: 'Talks', href: '#talks' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Awards', href: '#awards' },
  { label: 'Leadership & Service', href: '#activities' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];

// Update these placeholder links before publishing.
const links = {
  cv: `${import.meta.env.BASE_URL}cv.pdf`,
  email: 'mailto:hayatgcmhs@gmail.com',
  github: 'https://github.com/hayatkhan20',
  linkedin: 'https://www.linkedin.com/in/hayat-gis/',
  twitter: 'https://x.com/yousafzai_hayat',
  scholar: 'https://scholar.google.com/citations?user=_1o81_cAAAAJ&hl=en',
};

const profileImage = `${import.meta.env.BASE_URL}profile.jpg`;

const researchInterests = [
  {
    title: 'GeoAI and Spatial Data Science',
    description:
      'Machine learning, deep learning, spatial modeling, geospatial intelligence, and AI-assisted decision support.',
  },
  {
    title: 'Remote Sensing for Agriculture and Climate Applications',
    description:
      'Satellite imagery, crop monitoring, cropland classification, land surface temperature, and environmental analysis.',
  },
  {
    title: 'Disaster Risk and Early Warning Systems',
    description:
      'Multi-hazard platforms, GLOF risk, glacier inventories, climate risk, and geospatial decision support.',
  },
  {
    title: 'Web GIS and Geospatial Infrastructure',
    description:
      'Interactive mapping, spatial databases, GeoServer, PostGIS, APIs, dashboards, and scalable GIS platforms.',
  },
  {
    title: 'Land Information Systems and Cadastral GIS',
    description:
      'Land records, parcel systems, cadastral mapping, land governance, and spatial planning.',
  },
  {
    title: 'IoT, Telemetry, and Real-Time Geospatial Systems',
    description:
      'GPS tracking, sensor integration, cloud-based telemetry, and real-time geospatial monitoring.',
  },
];

const education = [
  {
    degree: 'B.E. Geo-Informatics Engineering',
    school: 'National University of Sciences and Technology, Islamabad, Pakistan',
    period: 'September 2020 to June 2024',
    details: ['GPA: 3.74/4.00', 'High Achiever Scholarship', 'NUST High Achiever Award'],
  },
  {
    degree: 'A-levels, Science',
    school: 'Roots IVY International, Islamabad, Pakistan',
    period: '2017 to 2020',
    details: ['Grade: A'],
  },
  {
    degree: 'O-levels, Science',
    school: 'The Fazle Haq College, Mardan, Pakistan',
    period: '2015 to 2017',
    details: [
      "Grade: 7 A's",
      'Fully Funded Scholarship, Government of Pakistan, KPK',
      'School awards for second place in annual, O-level, and AS-level examinations, 2013–2017',
    ],
  },
];

const experience = [
  {
    role: 'Research Assistant, Precision Agriculture',
    organization: 'Institute of Geographical Information Systems, NUST',
    organizationUrl: 'https://igis.nust.edu.pk/',
    period: 'March 2024 to February 2025',
    links: [{ label: 'IGIS', href: 'https://igis.nust.edu.pk/' }],
    points: [
      'Used high-resolution satellite imagery and field observations to characterize cropping systems on small farms.',
      'Interpolated field-sampled soil pH, organic matter, electrical conductivity, phosphorus, and potassium across tobacco-growing areas.',
      'Supported the development and validation of methods for site-specific crop and soil management.',
    ],
  },
  {
    role: 'Full-Stack Web GIS Developer, Research Collaboration',
    organization: 'Independent collaboration with Dr. Jason Windett, UNC Charlotte',
    organizationUrl: 'https://sds.charlotte.edu/directory/jason-windett/',
    period: 'May 2025 to April 2026',
    links: [{ label: 'North Carolina Election Portal', href: 'https://ncelectionslive.com/' }],
    points: [
      'Developed a public platform for exploring voter registration, election history, and demographic data.',
      'Built spatial database and analysis workflows to compare election and census data across time and geographic boundaries.',
    ],
  },
  {
    role: 'Full Stack GIS Developer',
    organization: 'Geometro GmbH, Barbing, Germany',
    organizationUrl: 'https://geometro.de/',
    period: 'July 2024 to Present',
    links: [
      { label: 'GeoMetro', href: 'https://geometro.de/' },
      { label: 'GeoMetro Cockpit', href: 'https://territory-sales-management.com' },
    ],
    points: [
      'Lead development of GeoMetro Cockpit, an enterprise Web GIS platform serving more than 300 companies, and contribute to ASB Viewer.',
      'Supported the Cockpit’s expansion from Germany to Austria, Switzerland, France, Belgium, and Italy.',
      'Delivered 50+ feature enhancements including ZIP-code management, dynamic visualization, authentication, and country-wide layers.',
      'Integrated GeoServer layers, updated MySQL databases, and built Auth0-based user administration for sales territory planning.',
      'Implemented PDF and CSV export tools for geospatial data reporting.',
      'Improved application performance, usability, and backend stability across geospatial systems.',
    ],
  },
  {
    role: 'GIS Engineer',
    organization: 'KFA Software Pvt. Ltd., Islamabad, Pakistan',
    organizationUrl: 'https://kfasoftware.com/',
    period: 'May 2023 to July 2024',
    links: [
      { label: 'KFA Software', href: 'https://kfasoftware.com/' },
      { label: 'PMD', href: 'https://kfasoftware.com/' },
      { label: 'NDMA', href: 'https://www.ndma.gov.pk/' },
    ],
    points: [
      'Developed GIS algorithms for automated weather map interpolation.',
      'Engineered a web-based disaster management platform for multi-hazard early warning systems.',
      'Contributed to national glacier and glacial lake inventories for Pakistan.',
      'Prepared standardized geospatial datasets for integration into the Global Glaciers Inventory.',
    ],
  },
  {
    role: 'Web GIS Intern',
    organization: 'GIS Plus Total Solution Pvt. Ltd., Islamabad, Pakistan',
    organizationUrl: 'https://www.gisplus.net/',
    period: 'June 2022 to March 2023',
    links: [{ label: 'GIS Plus', href: 'https://www.gisplus.net/' }],
    points: [
      'Collaborated on Web GIS application development and spatial analysis projects.',
      'Performed map digitization and geospatial data preparation.',
      'Assisted in GIS programming and visualization tasks.',
    ],
  },
];

const projects = [
  {
    title: 'Urban Heat Decision Intelligence — Building-Level Heat Exposure and Cooling Prioritization',
    context: 'FortyGuard Hackathon ’26 · August 18–30, 2026',
    description:
      'Led a two-person team in a pilot at the University of Maryland, College Park. We combined FortyGuard 60 m temperature estimates, Overture Maps buildings, Sentinel-2 leaf area index, and a NAIP-derived canopy height model. We modeled sun and tree shade on roofs and façades at four times on August 29 to rank buildings for cooling assessment.',
    outcome:
      'Linked 12,088 temperature estimates to 3,694 building profiles. Ranked 739 buildings in the highest relative priority group and screened 308 preliminary tree-planting zones for field verification. Delivered six reproducible notebooks and helped build and present the public dashboard. FortyGuard recognized the project with a certificate of demonstrated excellence.',
    tags: ['Urban Heat', 'Python', 'Google Earth Engine', 'Solar Modeling', 'React', 'MapLibre GL JS'],
    links: [
      { label: 'Live Dashboard', href: 'https://urban-heat-decision-intelligence.onrender.com/' },
      { label: 'Code and Notebooks', href: 'https://github.com/hayatkhan20/umd-urban-heat-exposure' },
    ],
  },
  {
    title: '3D Roof Reconstruction and Solar Panel Placement',
    context: 'Personal Learning Project · October–November 2026',
    description:
      'Built a Python workflow to reconstruct a roof from a digital surface model and aerial RGB imagery at 10 cm resolution. Used slope and aspect to identify roof faces, fitted planes, detected obstructions, and placed panels on sloping surfaces with clearances.',
    outcome:
      'Reconstructed 493.21 m² of roof plan area across 11 main roof regions. Placed 55 panels with a combined surface area of 109.90 m² and passed all nine geometry checks. Delivered a reproducible notebook, GIS layers, and an interactive 3D model.',
    details: [
      'Fitted roof planes and built a triangular mesh from the elevation and aerial imagery inputs.',
      'Measured 0.079 m root-mean-square error against the input DSM outside detected obstructions.',
    ],
    tags: ['Python', 'Rasterio', 'SciPy', '3D Reconstruction', 'Solar PV'],
    links: [{ label: 'Code and 3D Outputs', href: 'https://github.com/hayatkhan20/YPL' }],
  },
  {
    title: 'Uncounted Solar Gigawatts — Rooftop Solar PV Web GIS Dashboard',
    context: 'HeraldX · Individual Learning Project · August 2026',
    description:
      'Built the interactive map and backend APIs for selected study areas in Islamabad, Lahore, and Karachi. Integrated supplied GeoJSON for buildings, solar PV polygons, and study-area boundaries. Added multi-area filtering, rooftop popups, GeoJSON caching, and automated tests.',
    outcome:
      'Summarized 5,055 mapped PV features covering 124,771 m². Estimated 28.05 MW of installed capacity across the three study areas using assumptions of 2.58 m² and 580 W per panel. Delivered a public dashboard and a Dockerized application.',
    details: [
      'Integrated 3,604 building features and displayed study-area totals alongside building-level map popups.',
      'Built an Express API for spatial filtering and cached GeoJSON responses. Added automated tests for the analysis and API.',
    ],
    tags: ['Web GIS', 'React', 'TypeScript', 'MapLibre GL JS', 'Node.js', 'Docker'],
    links: [
      { label: 'Live Dashboard', href: 'https://uncounted-solar-gigawatts.onrender.com/' },
      { label: 'Source Code', href: 'https://github.com/hayatkhan20/solar-gigawatts' },
    ],
  },
  {
    title: 'Precision Agriculture: Remote Sensing-Based System Characterization',
    context: 'Precision Agriculture Flagship Initiative, IGIS–NUST · 2024–2025',
    description:
      'Combined high-resolution satellite imagery and field observations to study within-field variation and support site-specific crop and soil management on small farms.',
    details: [
      'Interpolated field samples to map variation in soil pH, organic matter, electrical conductivity, phosphorus, and potassium across tobacco-growing areas.',
      'Helped develop and validate methods for targeting agricultural inputs to local field conditions.',
    ],
    tags: ['Remote Sensing', 'Precision Agriculture', 'Spatial Interpolation', 'Soil Mapping'],
  },
  {
    title: 'Glacier and Glacial Lake Inventory of Northern Pakistan',
    context: 'GLOF-II, Pakistan Meteorological Department · November 2023–July 2024',
    description:
      'Contributed to glacier and glacial lake inventories across the Hindu Kush, Karakoram, and Himalayan regions of northern Pakistan.',
    details: [
      'Supported glacier delineation and characterization using satellite imagery, spectral indices, and digital elevation models.',
      'Standardized the data for comparison with regional and international inventories and for glacial lake outburst flood assessment.',
    ],
    tags: ['Remote Sensing', 'Glacier Inventory', 'GLOF', 'Climate Risk'],
  },
  {
    title: 'National Common Operating Picture for Disaster Management',
    context: 'National Disaster Management Authority, Pakistan · May–September 2023',
    description:
      'Developed geospatial components of a national Web GIS platform for multi-hazard monitoring, early warning, and risk assessment.',
    details: [
      'Developed spatial interpolation algorithms for automated weather mapping and environmental data processing.',
      'Integrated map services and datasets for centralized hazard visualization and analysis.',
    ],
    tags: ['Disaster Management', 'Web GIS', 'GeoServer', 'GDAL', 'Django', 'React'],
    links: [{ label: 'NDMA', href: 'https://www.ndma.gov.pk/' }],
  },
  {
    title: 'Cropland Mapping Using Random Forest and ANN',
    description:
      'Fused optical and radar satellite data to compare Random Forest and artificial neural networks for cropland classification.',
    outcome: 'In the project evaluation, Random Forest achieved 99.62% classification accuracy and the neural network achieved 99.82%.',
    tags: ['Machine Learning', 'Random Forest', 'ANN', 'Cropland Mapping', 'Remote Sensing'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/hayatkhan20/Precision-Cropland-Mapping-Unveiling-Agricultural-Patterns-with-Machine-Learning',
      },
    ],
  },
  {
    title: 'Sustainable Rural Development in Shangla: Organic Farming Site Selection',
    description:
      'Built a spatial suitability model to identify opportunities for organic farming and livelihood diversification in Shangla, Pakistan.',
    details: [
      'Used the Analytic Hierarchy Process and weighted overlay to combine soil, topography, land cover, drainage, and road accessibility.',
      'The model classified 47.19% of the assessed area as highly or most suitable and 73.74% as moderately suitable or better.',
    ],
    tags: ['GIS', 'AHP', 'Site Suitability', 'Rural Development', 'SDSS'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/hayatkhan20/Identification-of-suitable-sites-for-organic-farming-in-Shangla',
      },
      { label: 'Conference Paper', href: 'https://doi.org/10.31428/10317/24292' },
    ],
  },
  {
    title: 'GeoMetro Cockpit: Multi-Country Territory Planning and Web GIS Platform',
    description:
      'Contributed to a multi-country Web GIS cockpit supporting Germany, Austria, Switzerland, France, Belgium, and Italy. Implemented ZIP-code mapping, visualization, legends, popups, export tools, and country-specific viewers.',
    tags: ['Web GIS', 'React', 'Geospatial Visualization', 'Enterprise GIS'],
    links: [
      { label: 'Project', href: 'https://territory-sales-management.com' },
      { label: 'GeoMetro', href: 'https://geometro.de/' },
    ],
  },
  {
    title: 'AI-Based Geospatial Common Operating Picture',
    description:
      'Designed an AI-driven geospatial decision-support system for real-time situational awareness, workflow automation, and intelligent map-based analysis using computer vision and deep learning.',
    tags: ['GeoAI', 'Computer Vision', 'Decision Support', 'Deep Learning'],
  },
  {
    title: 'LULC Classification, Accuracy Assessment, and Future Prediction in GEE',
    description:
      'Implemented land use and land cover classification workflows in Google Earth Engine, including accuracy assessment and future land-cover prediction for spatial change analysis.',
    tags: ['Google Earth Engine', 'LULC', 'Remote Sensing', 'Accuracy Assessment'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/hayatkhan20/LULC-Classification-Accuracy-Assessment-and-Future-Prediction-in-GEE',
      },
    ],
  },
  {
    title: 'Image Classification with CNNs Using TensorFlow and Keras',
    description:
      'Built a convolutional neural network workflow for image classification using TensorFlow and Keras, covering model training, evaluation, and prediction.',
    tags: ['Deep Learning', 'CNN', 'TensorFlow', 'Keras'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/hayatkhan20/Image-Classification-with-Convolutional-Neural-Networks-using-TensorFlow-and-Keras',
      },
    ],
  },
  {
    title: 'North Carolina Election Portal',
    context: 'Independent collaboration with Dr. Jason Windett, UNC Charlotte · May 2025–April 2026',
    description:
      'Built a public research platform that connects voter registration, election history, census demographics, and historical electoral boundaries.',
    details: [
      'Designed PostgreSQL/PostGIS workflows for processing and querying electoral, demographic, and spatial data.',
      'Implemented demographic filters, choropleth maps, and spatial comparisons across counties, precincts, state legislative districts, and congressional districts.',
      'Enabled comparisons across boundary vintages so researchers can inspect geographic changes alongside changes in registration and election results.',
    ],
    tags: ['React', 'Web GIS', 'PostgreSQL/PostGIS', 'Electoral Geography'],
    links: [
      { label: 'Live Portal', href: 'https://ncelectionslive.com/' },
      { label: 'GitHub', href: 'https://github.com/hayatkhan20/demo-nc' },
    ],
  },
  {
    title: 'Reserve Sites Management Plan, AlUla',
    context: 'IUCN conservation planning project, Saudi Arabia · September–December 2023',
    description:
      'Contributed spatial analysis to a reserve management plan in AlUla, identifying areas of high biodiversity value and informing conservation zoning.',
    details: [
      'Applied systematic conservation planning with Marxan and CLUZ to evaluate land-use patterns and biodiversity priorities.',
      'Used spatial optimization and multi-criteria analysis to identify priority areas for ecosystem management.',
    ],
    tags: ['Conservation Planning', 'Marxan', 'CLUZ', 'Spatial Optimization'],
  },
  {
    title: 'Real-Time Geo-Environmental Monitoring System',
    context: 'Integrated Geo-Technologies Research Project · September 2023–January 2024',
    description:
      'Built a sensor-to-dashboard workflow for recording and exploring environmental measurements with GPS locations.',
    details: [
      'Used NodeMCU, a DHT11 sensor, and GPS to stream environmental and location observations to a Linux-hosted database.',
      'Developed a Django dashboard for real-time visualization and exploratory analysis.',
    ],
    tags: ['IoT', 'NodeMCU', 'GPS', 'Django', 'Environmental Monitoring'],
  },
  {
    title: 'Land Cover and Surface Temperature in Swat Valley',
    context: 'Research manuscript, Swat Valley, Pakistan',
    description:
      'Used machine learning and satellite remote sensing to map land use and land cover and assess how land-cover patterns relate to surface temperature.',
    tags: ['Machine Learning', 'Remote Sensing', 'Land Cover', 'Land Surface Temperature'],
  },
  {
    title: 'Cross-Border Logistics Tracking and Geo-Analytics',
    context: 'International logistics project · October 2025–March 2026',
    description:
      'Developed a geospatial system for fleet tracking, routing, and telemetry analysis on cross-border routes.',
    details: [
      'Implemented offline GPS synchronization to preserve tracking continuity on routes with intermittent connectivity.',
      'Integrated AWS IoT, S3, Valkey, and GraphHopper for telemetry ingestion, routing, and fleet monitoring.',
    ],
    tags: ['GPS Tracking', 'AWS IoT', 'GraphHopper', 'Telemetry'],
  },
  {
    title: 'UAV-Based Photogrammetric Terrain and Elevation Modeling Using Pix4D',
    description:
      'Generated terrain and elevation products from UAV imagery using photogrammetric processing workflows in Pix4D for geospatial surface analysis.',
    tags: ['UAV', 'Photogrammetry', 'Pix4D', 'Terrain Modeling', 'Elevation Modeling'],
    links: [
      {
        label: 'Project',
        href: 'https://www.upwork.com/freelancers/~01eda5ebab383ff0f4?p=1926209692458889216',
      },
    ],
  },
];

const talks = [
  {
    title: 'GeoAI for Land Cover Mapping',
    type: 'Invited Lecture',
    date: '2026-09-28',
    dateLabel: 'September 28, 2026',
    description:
      'Used satellite imagery to explain how training labels and spectral features support land cover classification, how to assess model accuracy, and how to use historical change to project future land cover.',
  },
  {
    title: 'Studying Geo-Informatics at NUST',
    type: 'Alumni Talk for First-Year Students',
    date: '2026-09-03',
    dateLabel: 'September 3, 2026',
    description:
      'Introduced incoming students to geo-informatics, the role of GIS, remote sensing, and spatial programming in the degree, and what to expect from student life at NUST.',
  },
  {
    title: 'Geospatial Data Science and Web GIS in Industry',
    type: 'Alumni Talk for Graduating Students',
    date: '2025-04-16',
    dateLabel: 'April 16, 2025',
    description:
      'Spoke with graduating students about how industry teams use spatial data analysis and Web GIS in applied projects.',
  },
];

const skillGroups = [
  {
    title: 'Geospatial and Remote Sensing',
    skills: [
      'ArcGIS Pro',
      'ArcGIS Desktop',
      'QGIS',
      'GDAL',
      'Rasterio',
      'GeoPandas',
      'Google Earth Engine',
      'Erdas Imagine',
      'Pix4D',
    ],
  },
  {
    title: 'Web GIS',
    skills: ['Leaflet', 'React-Leaflet', 'Mapbox', 'MapLibre', 'OpenLayers', 'GeoServer', 'WMS', 'WFS', 'WMTS', 'OSM'],
  },
  {
    title: 'Programming',
    skills: ['Python', 'JavaScript', 'React', 'Node.js', 'Express', 'Django', 'R', 'C++', 'C#', 'Git'],
  },
  {
    title: 'Spatial Databases and Backend',
    skills: ['PostgreSQL', 'PostGIS', 'MySQL', 'MongoDB', 'REST APIs', 'Spatial indexing', 'AWS RDS', 'AWS S3', 'DynamoDB'],
  },
  {
    title: 'Machine Learning and GeoAI',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Random Forest', 'CNN', 'ANN', 'YOLO', 'Computer Vision', 'LLM Integration'],
  },
  {
    title: 'IoT and Telemetry',
    skills: ['AWS IoT Core', 'ESP32', 'Arduino', 'GPS sensors', 'MQTT', 'HTTP telemetry', 'Real-time tracking'],
  },
];

const awards = [
  { text: 'First Prize, Partnership for Climate Action Youth Event, NUST, February 2023' },
  { text: 'Finalist, FICS 2024, Finding Innovative and Creative Solutions', href: 'https://fics.nust.edu.pk/' },
  { text: 'IDEAS 2024 Showcase' },
  { text: 'NUST High Achiever Award' },
  { text: 'High Achiever Scholarship' },
  { text: 'NUST Lapel Pin Award, two-time recipient' },
];

const professionalDevelopment = [
  'Esri — Getting Started with Spatial Analysis (December 2022) and Basics of JavaScript Web Apps (February 2023)',
  'Johns Hopkins University via Coursera — HTML, CSS, and JavaScript for Web Developers (February 2023)',
  'DigiSkills — AutoCAD and WordPress training (June–September 2021)',
  'Cybervision International with UNDP, Digital Skills for KP — Web Development in Node.js (March–August 2021)',
  'Pakistan Engineering Council — Initial professional registration (April 2025)',
];

const activities = [
  {
    organization: 'NUST Adventure Club',
    location: 'Islamabad, Pakistan',
    roles: [
      { title: 'Office Bearer (Treasurer)', period: 'Sep 2023 – May 2024' },
      { title: 'Director, Finance', period: 'Sep 2022 – Aug 2023' },
      {
        title: 'Team Member, Finance',
        period: 'Sep 2021 – Aug 2022',
        certificate: { file: 'adventure-club-finance.jpeg', label: 'Executive Finance certificate (2021–22)' },
      },
    ],
  },
  {
    organization: 'NUST Book Club',
    location: 'Islamabad, Pakistan',
    roles: [
      {
        title: 'Office Bearer (Treasurer)',
        period: 'Sep 2022 – Aug 2023',
        certificate: { file: 'book-club-treasurer.pdf', label: 'Book Club Treasurer certificate' },
      },
      { title: 'Director, Admin Events', period: 'Sep 2021 – Aug 2022' },
      { title: 'Volunteer and Donor, Book Drive' },
    ],
  },
  {
    organization: 'Wall of Hope, NUST',
    location: 'Islamabad, Pakistan',
    roles: [{ title: 'Team Lead, Admin Coordination and Verification', period: 'Sep 2021 – May 2024' }],
  },
  {
    organization: 'SDG Student Hub, NUST',
    location: 'Islamabad, Pakistan',
    roles: [
      { title: 'Team Lead, Admin Coordination', period: 'Sep 2021 – Aug 2023' },
      { title: 'Participant, National Dialogues on the Sustainable Development Goals', period: 'Apr 2022' },
    ],
  },
  {
    organization: 'NUST Debating Society',
    location: 'Islamabad, Pakistan',
    roles: [
      {
        title: 'Team Member, Parliamentary Debates',
        period: 'Oct 2020 – Aug 2022',
        certificate: { file: 'parliamentary-debates.png', label: 'Parliamentary Debates certificate (2021–22)' },
      },
      { title: 'Participant, Intra-NUST Parliamentary Debates', period: '2021' },
    ],
  },
  {
    organization: 'NUST Cyber Security Club',
    location: 'Islamabad, Pakistan',
    roles: [
      {
        title: 'Team Member, Finance',
        period: 'Oct 2020 – Aug 2022',
        note: 'Maintained financial records and receipts for club activities and events.',
      },
    ],
  },
  {
    organization: 'Pakistan Ideological Civilization',
    location: 'Pakistan',
    roles: [{ title: 'Team Member, Capital Civilization', period: 'Aug 2021 – Present' }],
  },
  {
    organization: 'NUST Orientation',
    location: 'Islamabad, Pakistan',
    roles: [
      {
        title: 'Team Member, School Organizing Committee',
        period: 'Sep 2021 – Aug 2022',
        note: 'Received a Certificate of Merit for supporting the November 2021 orientation.',
      },
    ],
  },
  {
    organization: 'GIS Day, NUST',
    location: 'Pakistan',
    roles: [{ title: 'Director, Sponsorships', period: 'Aug 2021' }],
  },
  {
    organization: 'NUST Community Service Learning',
    location: 'Islamabad, Pakistan',
    roles: [{ title: 'Completed the Community Service Learning course', period: 'Jun 2024' }],
  },
];

const additionalActivities = [
  'Twin Cities Model United Nations — Outstanding Diplomacy recognition',
  'Lahore University of Management Sciences — Participant, 15th LUMUN conference',
  'NUST — Participant in rock climbing training',
  'Roots IVY International Schools — Basketball Player of the Year, 2017–18',
  'Inter Public School Sports Festival, Divisional Public School & College Faisalabad — Cricket participant',
  'Association for Academic Quality — AFAQ Encyclopedia Test Competition participant',
  'The Fazlehaq College, Mardan — Abdali House prefect, house inauguration participant (2014), and March Past distinctions (2012–13 and 2015)',
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function handleMenuKey(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation" onKeyDown={handleMenuKey}>
        <a className="nav-brand" href="#top" aria-label="Hayat Ullah Abid home" onClick={() => setMenuOpen(false)}>
          Hayat Ullah Abid
        </a>
        <button
          className="nav-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>
        <div id="primary-links" className="nav-links" data-open={menuOpen}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function ExternalLink({ href, children, variant = 'secondary', download }) {
  const isMail = href.startsWith('mailto:');
  const className = variant === 'primary' ? 'button button-primary' : 'button';

  return (
    <a
      className={className}
      href={href}
      target={isMail || download ? undefined : '_blank'}
      rel={isMail || download ? undefined : 'noreferrer'}
      download={download}
    >
      {children}
    </a>
  );
}

function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      <div className="section-content">{children}</div>
    </section>
  );
}

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="profile-panel">
        <img className="profile-photo" src={profileImage} alt="Hayat Ullah Abid in graduation attire" />
        <div>
          <h1 id="hero-title">Hayat Ullah Abid</h1>
          <p className="role">Geo-Informatics Engineer</p>
          <p className="location">Islamabad, Pakistan</p>
          <a className="email-link" href={links.email}>
            hayatgcmhs@gmail.com
          </a>
        </div>
        <div className="button-row" aria-label="Profile links">
          <ExternalLink href={links.cv} variant="primary">
            Academic CV
          </ExternalLink>
          <ExternalLink href={links.scholar}>Google Scholar</ExternalLink>
          <ExternalLink href={links.github}>GitHub</ExternalLink>
          <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
        </div>
      </div>

      <div className="bio-panel">
        <p>
          I use satellite imagery, machine learning, and spatial analysis to study agriculture, climate, and disaster risk.
          I also build Web GIS tools that make spatial data easier to explore and use.
        </p>
        <p>
          I am seeking funded MS or PhD opportunities in GeoAI, remote sensing, and spatial data science. I want to
          develop methods that help researchers monitor environmental change and use that evidence to guide decisions.
        </p>
        <div className="button-row">
          <a className="button button-primary" href="#projects">View projects</a>
          <a className="button" href="#publications">View publications</a>
        </div>
      </div>
    </section>
  );
}

function ResearchCard({ title, description }) {
  return (
    <article className="card research-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

function TimelineItem({ item }) {
  return (
    <article className="timeline-item">
      <div>
        <h3>{item.role}</h3>
        <p className="organization">
          {item.organizationUrl ? (
            <a href={item.organizationUrl} target="_blank" rel="noreferrer">
              {item.organization}
            </a>
          ) : (
            item.organization
          )}
        </p>
      </div>
      <p className="period">{item.period}</p>
      {item.links && (
        <div className="timeline-links" aria-label={`${item.role} links`}>
          {item.links.map((link) => (
            <a key={link.href + link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
      <ul>
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <h3>{project.title}</h3>
      {project.context && <p className="project-context">{project.context}</p>}
      <p>{project.description}</p>
      {project.outcome && <p>{project.outcome}</p>}
      {project.details && (
        <details className="project-details">
          <summary>Methods and results</summary>
          <ul>
            {project.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </details>
      )}
      <div className="tag-list" aria-label={`${project.title} tags`}>
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {project.links && (
        <div className="project-links" aria-label={`${project.title} links`}>
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Hayat Ullah Abid. Built with React and hosted on GitHub Pages.</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />
      <main className="page-shell" id="content" tabIndex={-1}>
        <Hero />

        <Section id="research" title="Research Interests">
          <div className="card-grid">
            {researchInterests.map((interest) => (
              <ResearchCard key={interest.title} {...interest} />
            ))}
          </div>
        </Section>

        <Section id="projects" title="Selected Projects" className="dense-section">
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Section>

        <Section id="publications" title="Publications and Presentations">
          <div className="publication-list">
            <article>
              <h3>Unlocking the Potential: Leveraging Blockchain for Land Parcel Tokenization in Pakistan’s Land Management</h3>
              <p>Abid, H. U., Zafar, S. M., Arslan, M., and Essa, M. (2026).</p>
              <p>Conference paper, SUPTM 2026 proceedings, Universidad Politécnica de Cartagena.</p>
              <div className="publication-links" aria-label="Blockchain publication links">
                <a href="https://doi.org/10.31428/10317/24202" target="_blank" rel="noreferrer">DOI</a>
                <a
                  href="https://repositorio.upct.es/entities/publication/aab6a932-ebc8-436d-8424-31ad693d3a15"
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository
                </a>
                <a
                  href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=_1o81_cAAAAJ&citation_for_view=_1o81_cAAAAJ:u-x6o8ySG0sC"
                  target="_blank"
                  rel="noreferrer"
                >
                  Scholar
                </a>
              </div>
            </article>
            <article>
              <h3>Promoting Sustainable Livelihoods in Shangla: A Geospatial Analysis for Organic Farming Suitability</h3>
              <p>Zafar, S. M., and Abid, H. U. (2026).</p>
              <p>Conference paper, SUPTM 2026 proceedings, Universidad Politécnica de Cartagena.</p>
              <div className="publication-links" aria-label="Shangla publication links">
                <a href="https://doi.org/10.31428/10317/24292" target="_blank" rel="noreferrer">DOI</a>
              </div>
            </article>
            <article>
              <h3>Machine Learning-Based Land Use and Land Cover Classification for Assessing Land Surface Temperature in Swat Valley, Pakistan</h3>
              <p>Abid, H. U., Zafar, M., Siddiqui, M. S., Arslan, M., and Shah, W. U.</p>
              <p>Research manuscript.</p>
            </article>
            <article>
              <h3>Oral Presentation at IC-WEES 2023</h3>
              <p>International Conference on Water, Energy, and Environment for Sustainability, August 16–18, 2023.</p>
              <p>Organized by the School of Natural Sciences, NUST.</p>
            </article>
          </div>
        </Section>

        <Section id="talks" title="Invited Lecture and Alumni Talks" eyebrow="IGIS, NUST" className="dense-section">
          <div className="publication-list">
            {talks.map((talk) => (
              <article key={talk.date}>
                <h3>{talk.title}</h3>
                <p>
                  {talk.type} · <time dateTime={talk.date}>{talk.dateLabel}</time>
                </p>
                <p>{talk.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item compact" key={item.degree}>
                <div>
                  <h3>{item.degree}</h3>
                  <p className="organization">{item.school}</p>
                </div>
                <p className="period">{item.period}</p>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Research and Professional Experience" className="dense-section">
          <div className="timeline">
            {experience.map((item) => (
              <TimelineItem key={`${item.role}-${item.period}`} item={item} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical Skills" className="dense-section">
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.skills.join(', ')}</p>
              </article>
            ))}
          </div>
          <details className="portfolio-details">
            <summary>Courses and professional development</summary>
            <ul>
              {professionalDevelopment.map((course) => <li key={course}>{course}</li>)}
            </ul>
          </details>
        </Section>

        <Section id="awards" title="Awards and Recognition" className="dense-section">
          <article className="award-panel">
            <ul className="award-list">
              {awards.map((award) => (
                <li key={award.text}>
                  {award.href ? (
                    <a href={award.href} target="_blank" rel="noreferrer">
                      {award.text}
                    </a>
                  ) : (
                    award.text
                  )}
                </li>
              ))}
            </ul>
          </article>
        </Section>

        <Section id="activities" title="Leadership & Service">
          <div className="card-grid activities-grid">
            {activities.map(({ organization, location, roles }) => (
              <article className="card activity-card" key={organization}>
                <h3>{organization}</h3>
                <p className="activity-meta">{location}</p>
                <ul className="activity-roles" role="list">
                  {roles.map(({ title, period, note, certificate }) => (
                    <li key={title}>
                      <strong>{title}</strong>
                      {period && <span className="activity-meta">{period}</span>}
                      {note && <p className="activity-meta">{note}</p>}
                      {certificate && (
                        <a
                          className="activity-certificate"
                          href={`${import.meta.env.BASE_URL}certificates/${certificate.file}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {certificate.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <details className="portfolio-details">
            <summary>Debate, school and sports activities</summary>
            <ul>
              {additionalActivities.map((activity) => <li key={activity}>{activity}</li>)}
            </ul>
          </details>
        </Section>

        <Section id="cv" title="CV" className="dense-section">
          <div className="cv-panel">
            <div>
              <h3>Academic CV</h3>
              <p>Full academic CV available as PDF.</p>
            </div>
            <ExternalLink href={links.cv} variant="primary" download="Hayat-Ullah-Abid-CV.pdf">
              Download CV
            </ExternalLink>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="contact-panel">
            <div>
              <h3>Hayat Ullah Abid</h3>
              <p>Islamabad, Pakistan</p>
              <p>
                Email: <a href={links.email}>hayatgcmhs@gmail.com</a>
              </p>
              <p>
                Open to funded MS/PhD opportunities in GIScience, GeoAI, remote sensing, spatial data science, and
                environmental geospatial systems.
              </p>
            </div>
            <div className="button-row contact-buttons">
              <ExternalLink href={links.email} variant="primary">
                Email
              </ExternalLink>
              <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={links.github}>GitHub</ExternalLink>
              <ExternalLink href={links.twitter}>X/Twitter</ExternalLink>
              <ExternalLink href={links.scholar}>Google Scholar</ExternalLink>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
