/* =========================================================
   SPY2 · FORGE WITHIN ORDINARY — project story content.
   Text is taken from the JC Creative board (Joo Chiat).
   3D hero: models/forge.glb (building only, surrounding massing removed).
   ========================================================= */
window.STORIES = window.STORIES || {};
window.STORIES.forge = {
  code: "SPY2 · JOO CHIAT",
  theme: "forge",
  subtitle: "",
  intro:
    "A creative live-work development in Joo Chiat: studio homes, larger family units and a green communal core where young creatives can work, live, showcase and connect.",
  hero: "images/forge/hero.jpg",
  model: "models/forge.glb",
  chapters: [
    {
      type: "text",
      id: "context",
      label: "Context",
      title: "A neighbourhood turning creative",
      body: [
        "As quality of life improves, people are exploring intangible interests such as art and culture, giving rise to more artists, designers and social media influencers.",
        "Remote work has increased the demand for homes that support working and living in the same space. Studio-type homes are increasingly popular among freelancers and creatives who need flexible, multifunctional environments.",
        "Joo Chiat has evolved into a vibrant neighbourhood known for its heritage charm and growing creative scene (SG101). Its shift towards a hub for artists and designers is an opportunity for live-work spaces, studio units and community art zones that reflect its cultural identity.",
      ],
    },
    {
      type: "analysis",
      id: "statement",
      label: "Design statement",
      title: "A creative green pod",
      items: [
        { k: "Design issue / opportunity", d: "Art and creative activity is growing in Joo Chiat. The place needs to support creative expression, so young creatives can showcase their work and connect." },
        { k: "Design intent", d: "To bring people together and encourage creative collaboration." },
        { k: "Design concept", d: "A creative green pod where the community can share ideas, express themselves and connect with nature." },
      ],
      after: {
        k: "Design strategies",
        list: [
          "A multi-purpose hall on the 1st storey for interaction between residents and the public",
          "Meeting pods on every floor to share ideas and build a sense of community",
          "Adaptable studio spaces that buyers personalise for their lifestyle or work",
        ],
      },
    },
    {
      type: "drawings",
      id: "site",
      label: "Site & massing",
      title: "Site and massing",
      lead: "Plot area 3,457.42 sqm between Joo Chiat Place, Tembeling Road and Joo Chiat Road.",
      cols: 3,
      items: [
        { img: "images/forge/site-climatic.jpg", cap: "Climatic consideration" },
        { img: "images/forge/site-sensory.jpg", cap: "Sensories: noise and smell" },
        { img: "images/forge/site-circulation.jpg", cap: "Circulation and entry points" },
        { img: "images/forge/site-plan.jpg", cap: "Site plan, 1:500", wide: true },
        { img: "images/forge/massing.jpg", cap: "Massing development", wide: true },
      ],
    },
    {
      type: "feature",
      id: "precedent",
      label: "Precedent",
      title: "Flipping the precedent",
      img: "images/forge/precedent.jpg",
      cap: "Precedent: studio units at the back, larger units at the road",
      body: [
        "In the precedent, studio units sit in a private area while the 2 and 3-bedroom units face the road. Balconies with plants buffer the interiors.",
        "Instead, the studio units are placed at the front, facing the public zone, for people who want to use them as an office or artist studio. Only a few studios and the larger units sit at the back, where it is more private and comfortable for living.",
      ],
    },
    {
      type: "stats",
      id: "numbers",
      label: "Key numbers",
      title: "The development in numbers",
      items: [
        { v: "78", k: "Units" },
        { v: "8,331", k: "GFA (sqm)" },
        { v: "1,712", k: "Site coverage (sqm)" },
        { v: "2.41", k: "Plot ratio" },
      ],
    },
    {
      type: "feature",
      id: "programme",
      label: "Programme",
      title: "Stacking the programme",
      img: "images/forge/program.jpg",
      cap: "Commercial and MPH at the 1st storey; studios, 2/3BR+1S units and meeting pods above; gym on the roof",
      body: [
        "Most commercial units line the road frontage, forming an active edge that mirrors the traditional shophouse organisation of Joo Chiat.",
        "This creates a lively pedestrian experience and buffers the residents-only lift lobby behind. A single service-oriented commercial unit, such as a printing shop, is placed internally.",
      ],
      list: ["1st: commercial + multi-purpose hall", "2nd–5th: studios, 2/3BR+1S units, meeting pods", "Roof: meeting pods + gym"],
    },
    {
      type: "feature",
      id: "communal",
      label: "Communal core",
      title: "Meeting pods like leaves on a tree",
      img: "images/forge/cluster-axo.jpg",
      cap: "Meeting pods offset floor by floor",
      body: [
        "The central communal space is designed as tree-like meeting pods above the multi-purpose hall, where creative users can gather, interact and hold meetings in a nature-inspired setting.",
        "Seen from above, the pods on each floor are arranged like tree leaves. Offsetting them instead of stacking them creates double-volume spaces that open up connections between floors.",
      ],
      subs: [
        { img: "images/forge/communal.jpg", cap: "Concept: meeting pods growing from the multi-purpose hall" },
        { img: "images/forge/clustering.jpg", cap: "Clustering: top view of the pods on each floor" },
      ],
    },
    {
      type: "drawings",
      id: "plans",
      label: "Plans",
      title: "Floor plans",
      items: [
        { img: "images/forge/plan-1.jpg", cap: "1st storey plan" },
        { img: "images/forge/plan-2.jpg", cap: "2nd storey plan" },
      ],
    },
    {
      type: "strategies",
      id: "units",
      label: "Unit types",
      title: "Units for every way of living",
      lead: "Compact studios line the road as a buffer; 12 larger units sit behind for privacy and quiet: 4 of 2BR + studio and 8 of 3BR + studio.",
      items: [
        { img: "images/forge/u-office.jpg", k: "Studio · office use", d: "The studio set up as a small office facing the street." },
        { img: "images/forge/u-art.jpg", k: "Studio · art studio", d: "The same unit as a working art studio." },
        { img: "images/forge/u-living.jpg", k: "Studio · normal living", d: "The same unit as a compact home." },
        { img: "images/forge/u-2br.jpg", k: "2BR + 1 studio", d: "4 units at the back of the site, with a studio for work." },
        { img: "images/forge/u-3br.jpg", k: "3BR + 1 studio", d: "8 units, the largest type, placed in the quieter rear." },
      ],
    },
    {
      type: "drawings",
      id: "sections",
      label: "Sections",
      title: "Sections and the multi-purpose hall",
      items: [
        { img: "images/forge/persp-section.jpg", cap: "Perspective section" },
        { img: "images/forge/mph.jpg", cap: "Multi-purpose hall" },
        { img: "images/forge/section.jpg", cap: "Section through lift lobby and MPH", wide: true },
      ],
    },
    {
      type: "feature",
      id: "facade",
      label: "Facade",
      title: "A kinetic majolica facade",
      img: "images/forge/facade-axo.jpg",
      cap: "Kinetic facade on the road-facing studio units",
      body: [
        "Kinetic facades on the road-facing studios let occupants control how open they are: closed during peak hours, around 6 pm when the road is busy, to cut noise and keep privacy, or open in quieter periods for light and ventilation.",
      ],
      subs: [
        { img: "images/forge/p-rhythm.jpg", cap: "Rhythm: fully open, half open or closed panels form changing patterns" },
        { img: "images/forge/p-proportion.jpg", cap: "Proportion: each module is 4000 mm × 3200 mm, matching the studio unit" },
        { img: "images/forge/p-majolica.jpg", cap: "Majolica tiles: the pattern draws on Joo Chiat's heritage tiles" },
      ],
    },
    {
      type: "drawings",
      id: "elevation",
      label: "Elevation",
      title: "Street elevation",
      items: [{ img: "images/forge/elevation.jpg", cap: "Elevation along the road", wide: true }],
    },
  ],
};
