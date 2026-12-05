/* =========================================================
   SPY1 · FRAME ADVENTURE — project story content.
   Text is taken from the Frame Adventure portfolio pages.
   No 3D model yet: the hero shows the exterior render.
   To add the model later, set model: "models/frame-adventure.glb"
   (and add its .glb.js copy to project.html like Marsception).
   ========================================================= */
window.STORIES = window.STORIES || {};
window.STORIES["frame-adventure"] = {
  code: "SPY1",
  theme: "frame",
  subtitle: "",
  intro:
    "A house for a product photographer and online influencer whose work focuses on footwear. As a sneaker collector, the house supports both professional production and personal curation.",
  hero: "images/frame-adventure/ext-hill.jpg",
  model: "",
  chapters: [
    {
      type: "user",
      id: "user",
      label: "User",
      title: "Designed for Ruben",
      photo: "images/frame-adventure/ruben.jpg",
      name: "Ruben, 35",
      role: "Product photographer / online influencer",
      facts: [{ k: "Race", v: "Chinese" }, { k: "MBTI", v: "INFJ" }],
      body: [
        "Ruben values a healthy daily routine that balances community engagement and solitude. At times, the home opens up for potluck dinners, gathering neighbours and friends through shared cooking and dining.",
        "At other moments, it retreats to support solitary pursuits, such as drone flying and exploration, allowing space for focus and personal experimentation.",
      ],
      hobbies: ["Drone", "Experimental cooking", "Sneaker collectibles", "Gardening", "Movie night", "Potluck dinner", "Meditation", "Photo / video shooting"],
    },
    {
      type: "analysis",
      id: "analysis",
      label: "Design analysis",
      title: "From a hectic schedule to a home that plays",
      items: [
        { k: "Design issue", d: "A hectic work schedule has impacted Ruben, leaving him with little time to pursue his hobbies." },
        { k: "Design intent", d: "Create an escape from the demands of daily life by fostering play and interaction with nature." },
        { k: "Design strategies", list: ["A centralised and surrounded nature space", "A connection between play and nature", "Play zone is the biggest zone"] },
      ],
      zones: [{ k: "Play", c: "#d9434b" }, { k: "Work", c: "#3e4fb8" }, { k: "Rest", c: "#7cc7df" }, { k: "Nature", c: "#2f8a45" }],
    },
    {
      type: "swot",
      id: "site",
      label: "Site",
      title: "Reading the site",
      img: "images/frame-adventure/site-plan.jpg",
      cap: "Site plan, 1:1000",
      side: "images/frame-adventure/swot.jpg",
      items: [
        { k: "Strength", d: "Nature surrounding" },
        { k: "Weakness", d: "West sun heat" },
        { k: "Opportunity", d: "UAFA at south, views at southeast" },
        { k: "Threat", d: "Privacy at north" },
      ],
    },
    {
      type: "steps",
      id: "massing",
      label: "Massing",
      title: "Massing and form in eight moves",
      img: "images/frame-adventure/massing.jpg",
      cap: "Zoning → rotate → move → roof → nature → facade → frame → final",
      items: ["Zoning", "Rotate", "Move", "Roof", "Nature", "Facade", "Frame", "Final"],
    },
    {
      type: "strategies",
      id: "spatial",
      label: "Spatial design",
      title: "Play, work, rest and nature",
      lead: "Five spatial strategies organise the four zones around a central nature space.",
      items: [
        { img: "images/frame-adventure/sp-grid.jpg", k: "Grid organisation", d: "Ensures clarity, flexibility, efficient space use, aesthetic harmony, ease of construction and seamless indoor-outdoor integration." },
        { img: "images/frame-adventure/sp-linked.jpg", k: "Spaces linked by a common space", d: "The nature space acts as the central hub, seamlessly linking and transitioning between all zones." },
        { img: "images/frame-adventure/sp-hierarchy.jpg", k: "Hierarchy relationship", d: "The play zone is the key social space: open, the largest, unique with special materials and framing, and the only space overlapping with the central nature space." },
        { img: "images/frame-adventure/sp-adjacent.jpg", k: "Adjacent spaces", d: "The play zone's adjacent spaces: dining and kitchen connected by a bar, and living and dining linked by a flippable television." },
        { img: "images/frame-adventure/sp-within.jpg", k: "Space within a space", d: "The rest zone sits within the play and nature zones, reflecting the intent of promoting play and connection with nature." },
      ],
    },
    {
      type: "drawings",
      id: "plans",
      label: "Plans & section",
      title: "Plans and section",
      items: [
        { img: "images/frame-adventure/plan-1.jpg", cap: "1st storey plan" },
        { img: "images/frame-adventure/plan-2.jpg", cap: "2nd storey plan" },
        { img: "images/frame-adventure/section.jpg", cap: "Section A-A2", wide: true },
      ],
    },
    {
      type: "feature",
      id: "bioclimatic",
      label: "Bioclimatic",
      title: "Shaped by sun and wind",
      img: "images/frame-adventure/bio-form.jpg",
      cap: "Form design",
      body: [
        "The longer faces are oriented north and south, maximising natural ventilation, while the shorter faces facing east and west minimise heat gain from direct sunlight.",
        "The first storey is an open space with minimal barriers, such as windows and doors, to allow unobstructed airflow and expansive views of the surrounding nature.",
        "The east and west elevations hold heat buffer zones: the kitchen, storage rooms, bathrooms and staircases insulate the primary living areas that need a higher level of comfort.",
      ],
      subs: [
        { img: "images/frame-adventure/bio-visual.jpg", cap: "Visual comfort: the central nature space gives every zone optimal sunlight" },
        { img: "images/frame-adventure/bio-thermal.jpg", cap: "Thermal comfort: planter boxes cool the wind; water features regulate temperature" },
      ],
    },
    {
      type: "feature",
      id: "biophilic",
      label: "Biophilic",
      title: "Nature in the space",
      img: "images/frame-adventure/biophilic.jpg",
      cap: "Workspace, filtering space and play zone",
      body: [
        "Two filtering spaces sit at the centre of the house, one on each storey. The first-storey central garden has a sitting area with the best thermal and visual comfort, and clear views to the workspace and play zone.",
        "The second-storey sky garden is a dynamic area with a drone test flight zone, connecting the rest, work and play spaces and strengthening the bond with nature.",
      ],
      list: ["5 senses", "Thermal & air flow variability", "Presence of water", "Dynamic & diffuse light", "Connection with natural systems"],
      subs: [
        { img: "images/frame-adventure/analogues.jpg", cap: "Natural analogues: framing designed to capture and highlight nature" },
        { img: "images/frame-adventure/out-plot.jpg", cap: "Nature out of plot: the play area looks out to the southeast" },
      ],
    },
    {
      type: "feature",
      id: "vertical",
      label: "Vertical treatments",
      title: "A facade that breathes",
      img: "images/frame-adventure/vertical.jpg",
      cap: "Green facade, green wall and vertical fins",
      body: [
        "The green facade on the north elevation cools the wind before it enters and filters noise and air pollution from the nearby road.",
        "The green wall on the unshaded west elevation absorbs heat from the intense afternoon sun before it reaches the house.",
        "Vertical fins on the east and west of the play zone reduce heat gain and shelter it from rain, keeping the interior cool and dry.",
      ],
      subs: [
        { img: "images/frame-adventure/panels.jpg", cap: "Two panel types: one lets wind through, one uses planters to cool it" },
        { img: "images/frame-adventure/versiwall.jpg", cap: "VersiWall FR green wall build-up" },
      ],
    },
    {
      type: "feature",
      id: "sky",
      label: "Sky plane",
      title: "A saltbox roof for the tropics",
      img: "images/frame-adventure/sky-axo.jpg",
      cap: "Ventilation from south to north",
      body: [
        "The saltbox roof and its extended overhang drive natural ventilation from south to north. Large openings on the south let wind flow through the play zone, mezzanine and first-storey workspace.",
        "Its steep slope channels heavy rain away, and the overhang shields walls and openings from direct exposure. The central sky garden cools the wind and gives a comfortable social space below.",
      ],
      subs: [{ img: "images/frame-adventure/sky-section.jpg", cap: "Section showing airflow through the house" }],
    },
    {
      type: "drawings",
      id: "materials",
      label: "Materials",
      title: "Material palette",
      items: [
        { img: "images/frame-adventure/materials.jpg", cap: "Polished concrete, marble and timber deck floors; timber walls; white brick and stone" },
        { img: "images/frame-adventure/textures.jpg", cap: "Stones and timbers" },
      ],
    },
    {
      type: "gallery",
      id: "renders",
      label: "Renders",
      title: "Inside and out",
      items: [
        { img: "images/frame-adventure/ext-front.jpg", cap: "Street view" },
        { img: "images/frame-adventure/int-kitchen.jpg", cap: "Kitchen and bar" },
        { img: "images/frame-adventure/int-dining.jpg", cap: "Dining area" },
        { img: "images/frame-adventure/int-living.jpg", cap: "Living area" },
        { img: "images/frame-adventure/ext-hill.jpg", cap: "From the hill" },
      ],
    },
  ],
};
