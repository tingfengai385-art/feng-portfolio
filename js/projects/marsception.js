/* =========================================================
   MARSCEPTION — project story content.
   Each chapter is one block on the project page, in this order.
   Images live in images/marsception/, the 3D model in models/.
   Diagrams (site, environment, challenges, systems, initial
   proposal) are drawn by js/story.js from the data below.
   ========================================================= */
window.STORIES = window.STORIES || {};
window.STORIES.marsception = {
  code: "MARS245801985",
  theme: "mars",
  subtitle: "",
  intro:
    "A habitat for human life on Mars that brings work, living and leisure together in one fluid, adaptive structure, built to foster community, well-being and efficient use of resources in the Martian environment.",
  model: "models/marsception.glb",
  chapters: [
    {
      type: "board",
      id: "board",
      label: "Final board",
      title: "The final board",
      lead: "The complete presentation board. Click to view it full size, then scroll down for the story behind it.",
      img: "images/marsception/board-full.jpg",
      cap: "Marsception final presentation board",
    },
    {
      type: "text",
      id: "mission",
      label: "Mission brief",
      title: "Designing for a planet that wants you gone",
      body: [
        "AetherScape, The Fluid Hill, is a visionary architectural project designed to support human habitation on Mars. It integrates work, living and leisure zones within a fluid and adaptive structure.",
        "The architecture embodies sustainability, adaptability and community. It leverages advanced technologies and innovative materials to create a self-sustaining habitat that meets the diverse needs of its inhabitants.",
      ],
    },
    {
      type: "site",
      id: "site",
      label: "Site",
      title: "Reading the Martian ground",
      lead: "The habitat sits at the centre of four explorable locations, each reached along a surveyed line.",
      elevation: -1575,
      routes: [
        { to: "Location 1", km: 38.5, angle: 205 },
        { to: "Location 2", km: 16.5, angle: 335 },
        { to: "Location 3", km: 18.1, angle: 140 },
        { to: "Location 4", km: 38.8, angle: 30 },
      ],
      facts: [
        { k: "Coordinates", v: "1°40′56.85″N  0°6′38.29″E" },
        { k: "Elevation", v: "−1,575 m" },
        { k: "Survey altitude", v: "65.12 km" },
        { k: "Explorable locations", v: "4" },
      ],
    },
    {
      type: "environment",
      id: "environment",
      label: "Environment",
      title: "An atmosphere you cannot breathe",
      lead: "The environmental numbers that shaped every design decision, set against Earth.",
      stats: [
        { n: 0.36, dec: 2, unit: "× Earth", k: "Gravity" },
        { n: 3.94, dec: 2, unit: "g/cm³", k: "Planet density" },
        { n: 95.32, dec: 2, unit: "%", k: "CO₂ in the air" },
        { n: 0.13, dec: 2, unit: "%", k: "O₂ in the air" },
      ],
      versus: [
        { k: "Oxygen in the air", earth: 21, mars: 0.13, unit: "%" },
        { k: "Carbon dioxide in the air", earth: 0.04, mars: 95.32, unit: "%" },
        { k: "Gravity", earth: 1, mars: 0.36, unit: "g" },
      ],
      atmosphere: [
        { k: "CO₂", v: 95.32 },
        { k: "N₂", v: 2.7 },
        { k: "Ar", v: 1.6 },
        { k: "O₂", v: 0.13 },
        { k: "H₂O", v: 0.03 },
      ],
      temp: { min: -128, max: 27, minF: -199, maxF: 80 },
    },
    {
      type: "challenges",
      id: "challenges",
      label: "Challenges",
      title: "Eight problems, one habitat",
      lead: "Every challenge from the research is answered by a part of the design.",
      items: [
        { k: "Isolation & psychological factors", r: ["Zone C leisure", "Shared community spaces"] },
        { k: "Radiation exposure", r: ["Marscrete shell"] },
        { k: "Construction", r: ["3D-printed Marscrete"] },
        { k: "Environment", r: ["Marscrete thermal mass", "Glass + closed roofs"] },
        { k: "Dust storm", r: ["Kilopower main energy"] },
        { k: "Resources", r: ["MOXIE oxygen", "Water recycling", "Vertical farm"] },
        { k: "Economic", r: ["Local materials + energy"] },
        { k: "Gravity", r: [] },
      ],
    },
    {
      type: "systems",
      id: "systems",
      label: "Life support",
      title: "How the habitat survives",
      lead: "A closed loop of air, water, food and energy, inside a shell printed from Mars itself.",
      items: [
        { icon: "shell", k: "Marscrete", tag: "Material", d: "Concrete made from Martian soil. It forms the shell that shields the crew from radiation exposure and thermal undulation." },
        { icon: "printer", k: "3D-printed construction", tag: "Construction", d: "The shell is printed on site with Marscrete, so the main building material never has to be shipped from Earth." },
        { icon: "oxygen", k: "MOXIE", tag: "Oxygen", d: "NASA's Mars Oxygen In-Situ Resource Utilization Experiment turns the CO₂-rich atmosphere into breathable oxygen." },
        { icon: "water", k: "Water recycling", tag: "Resources", d: "Water is cleaned and reused inside the habitat to serve the crew and the vertical farm." },
        { icon: "reactor", k: "Kilopower", tag: "Main energy", d: "A compact nuclear fission reactor gives steady power that does not depend on sunlight." },
        { icon: "solar", k: "Solar energy", tag: "Supporting energy", d: "Solar panels support the main supply: renewable, low maintenance, cost effective and versatile." },
        { icon: "farm", k: "Vertical farm", tag: "Food", d: "Food is grown in stacked circular planters under a glass roof that lets sunlight in." },
      ],
    },
    {
      type: "concept",
      id: "concept",
      label: "Concept",
      title: "Three zones, one fluid hill",
      lead: "The first proposal organised life into ten spaces across three zones. The final form wraps them into one continuous curve.",
      spaces: [
        { n: "01", k: "Rocket landing area", z: "A" },
        { n: "02", k: "Research laboratory", z: "A" },
        { n: "03", k: "Public recreational space", z: "A" },
        { n: "04", k: "Living room", z: "B" },
        { n: "05", k: "Bedroom", z: "B" },
        { n: "06", k: "Washroom", z: "B" },
        { n: "07", k: "Kitchen + dining", z: "B" },
        { n: "08", k: "Vertical farming", z: "B" },
        { n: "09", k: "Individual recreational space", z: "B" },
        { n: "10", k: "Interactive space (playground)", z: "C" },
      ],
      after: { img: "images/marsception/iso.jpg", cap: "Final proposal · isometric view" },
    },
    {
      type: "zones",
      id: "zones",
      label: "Zones",
      title: "A day on Mars",
      items: [
        { k: "Zone A", name: "Work", d: "Entrance, research laboratory and resting area, with the control room above.", img: "images/marsception/zone-a.jpg", render: "images/marsception/r-lab.jpg", rcap: "Research laboratory" },
        { k: "Zone B", name: "Living", d: "Vertical farming, dining, kitchen and washroom. A glass roof lets sunlight reach the farm; a closed roof keeps heat out of the dining area.", img: "images/marsception/zone-b.jpg", render: "images/marsception/r-farm.jpg", rcap: "Vertical farming" },
        { k: "Zone C", name: "Leisure", d: "Playground, living area and bedrooms, linked to the other zones by gardening tubes.", img: "images/marsception/zone-c.jpg", render: "images/marsception/r-playground.jpg", rcap: "Playground" },
      ],
    },
    {
      type: "drawings",
      id: "drawings",
      label: "Drawings",
      title: "Technical drawings",
      items: [
        { img: "images/marsception/exploded.jpg", cap: "Exploded isometric view", wide: true },
        { img: "images/marsception/roof-plan.jpg", cap: "Roof plan" },
        { img: "images/marsception/level1-plan.jpg", cap: "Level 1 plan with human flow" },
        { img: "images/marsception/elevation.jpg", cap: "Elevation view", wide: true },
      ],
    },
    {
      type: "gallery",
      id: "interiors",
      label: "Interiors",
      title: "Inside the Fluid Hill",
      items: [
        { img: "images/marsception/r-lab.jpg", cap: "Research laboratory" },
        { img: "images/marsception/r-farm.jpg", cap: "Vertical farming" },
        { img: "images/marsception/r-playground.jpg", cap: "Playground" },
        { img: "images/marsception/r-bedroom.jpg", cap: "Bedroom" },
      ],
    },
  ],
};
