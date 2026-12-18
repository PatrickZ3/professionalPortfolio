export type CategoryId = "health" | "productivity" | "small" | "hackathons" | "school";

export type ProjectStatus = "In progress" | "Shipped" | "Hackathon" | "Coursework" | "Practice";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * How the screenshots sit in the 2:1 frame on a project page:
 * - cover: one wide image fills the frame, cropped from the top
 * - contain: one image shown whole on a tinted panel
 * - phones: up to three portrait phone shots side by side on a tinted panel
 */
export type ImageLayout = "cover" | "contain" | "phones";

export type Slide = { layout: ImageLayout; images: ProjectImage[] };

export type Project = {
  slug: string;
  name: string;
  letter: string;
  /** Accent for the letter square. White text on it must pass 4.5:1. */
  color: string;
  category: CategoryId;
  status: ProjectStatus;
  type: string;
  /** One line for the list row and sidebar. Plain text, no marks. */
  short: string;
  /**
   * Paragraph under the H1 on the project page. This, `does` and `story.body`
   * can use **bold** for tools and numbers and __underline__ for the key point
   * (see RichText).
   */
  tagline: string;
  stack: string[];
  does: string;
  story: { label: string; body: string };
  links: { website?: string; github?: string };
  /** Screenshot slides; more than one turns the frame into a carousel. */
  slides: Slide[];
  /** Shows the "built with Claude Code" note on the project page. */
  aiAssisted?: boolean;
};

export const categories: { id: CategoryId; name: string }[] = [
  { id: "health", name: "Health tech" },
  { id: "productivity", name: "Productivity" },
  { id: "small", name: "Small builds" },
  { id: "hackathons", name: "Hackathons" },
  { id: "school", name: "School & learning" },
];

export const projects: Project[] = [
  {
    slug: "udah",
    name: "Udah?",
    letter: "U",
    color: "#2F7D58",
    category: "health",
    status: "Shipped",
    type: "Personal project",
    short: "Medication tracker for people who forget",
    tagline:
      'A __medication tracker for people who want to take their meds on time but forget__. "Udah?" is Indonesian for "done yet?", and Cek the gecko does the asking.',
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle"],
    does:
      "Schedule your medications, get a **push reminder** at dose time, and __log each dose with one tap__. Udah? tracks side effects, warns you before you run out, shows how many of your recorded doses you took over time, and makes a **PDF report for your doctor**. Drug details come straight from **Health Canada's Drug Product Database**, and you can **scan the DIN** on the box: the photo is read on your phone and never uploaded.",
    story: {
      label: "Why I built it",
      body: 'The name comes from a family question: "udah minum obat?", or "have you taken your medicine?" Udah? is __for anyone who means to take their meds and forgets__. I **cut a caregiver feature** to keep it personal-only, so the scope stays on what one person needs every day.',
    },
    links: {
      website: "https://udah-plum.vercel.app",
      github: "https://github.com/PatrickZ3/udah",
    },
    slides: [
      {
        layout: "cover",
        images: [
          {
            src: "/projects/udah/today-desktop.png",
            alt: "Udah? Today screen on desktop: missed doses from yesterday with Mark taken buttons, a progress ring showing 1 of 4 doses recorded, and a refill warning.",
            width: 2880,
            height: 1800,
          },
        ],
      },
      {
        layout: "phones",
        images: [
          {
            src: "/projects/udah/today.png",
            alt: "Today screen on a phone: a missed dose from yesterday and this morning's doses, one taken with a mild dizziness note.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/log-dose.png",
            alt: "Log dose sheet: Lisinopril 10 mg marked taken at 10:11 PM, with optional side effects such as dizziness.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/history.png",
            alt: "History calendar for December 2026 with a taken or missed mark on each day: 47 of 51 doses recorded so far this month.",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        layout: "phones",
        images: [
          {
            src: "/projects/udah/insights.png",
            alt: "Insights: 83% of recorded doses taken over 30 days, with a daily bar chart and a breakdown by medication.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/doctor-report.png",
            alt: "Doctor report: a one-page summary for Nov 14 to Dec 13 showing 83% of recorded doses taken and each medication's schedule.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/medication-detail.png",
            alt: "Lisinopril detail: two days of supply left with a refill warning, the last 14 days of doses and a recent log.",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        layout: "phones",
        images: [
          {
            src: "/projects/udah/drug-details.png",
            alt: "Drug details for APO-Atorvastatin from Health Canada's Drug Product Database: DIN, active ingredient, form, drug class and manufacturer.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/pharmacies.png",
            alt: "Pharmacies near you: a map and list of nearby pharmacies with opening hours, directions and call buttons.",
            width: 780,
            height: 1688,
          },
        ],
      },
    ],
    aiAssisted: true,
  },
  {
    slug: "napas",
    name: "Napas",
    letter: "N",
    color: "#2A6A9E",
    category: "health",
    status: "Shipped",
    type: "Personal project",
    short: "Air quality and mask advice",
    tagline:
      'A free web app that shows the air quality where you are and __tells you whether you need a mask, and which one__. "Napas" is Indonesian for "breath".',
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    does:
      "Napas uses your location, or any city you search, to show the air quality as a big number, a colour and a level in plain words, with __one sentence of mask advice__ based on **CDC**, **U.S. EPA** and **Health Canada** guidance. In Canada it uses the official **Air Quality Health Index** from the nearest **Environment Canada** station. It also has a forecast, a mask guide and the closest pharmacies, and it runs entirely on your phone: **no accounts, no server, nothing to pay**.",
    story: {
      label: "Why I built it",
      body: "During the **wildfire smoke in Canada** I didn't know whether to wear a mask, or which one, and I saw people wearing nothing or a full respirator for a short walk. The advice existed, but it was spread across several government websites and written for experts. Napas turns it into __one clear answer on your phone__.",
    },
    links: {
      website: "https://napas-chi.vercel.app",
      github: "https://github.com/PatrickZ3/Napas",
    },
    slides: [
      {
        layout: "phones",
        images: [
          {
            src: "/projects/napas/start.png",
            alt: "Napas start screen: Use my location button and city search.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/napas/result-bad-air.png",
            alt: "Napas result for Beijing: U.S. AQI 289, Very Unhealthy, with advice to wear an N95, KN95 or P100 outdoors.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/napas/result-canada-aqhi.png",
            alt: "Napas result for Toronto: Air Quality Health Index 3, Low risk, no mask needed, measured at the Toronto Downtown station.",
            width: 780,
            height: 1688,
          },
        ],
      },
    ],
    aiAssisted: true,
  },
  {
    slug: "kompak",
    name: "Kompak",
    letter: "K",
    color: "#3B6FD8",
    category: "productivity",
    status: "Shipped",
    type: "Personal project",
    short: "Jira-inspired project boards",
    tagline: "A **Jira-inspired** project management app with boards and __drag-and-drop tasks__.",
    stack: ["Next.js", "Supabase", "Radix UI"],
    does:
      "Create a **board for each project**, manage tasks with **drag-and-drop cards**, and __track progress across the whole board__ in a clean, dark-themed interface.",
    story: {
      label: "What I learned",
      body: "Kompak taught me the basics of **Next.js**. The hardest part was making task cards __draggable between progress columns__. If the whole modal was draggable, clicking **Edit task** didn't work, so I made only its top-left corner the drag handle, and Edit task worked again.",
    },
    links: {
      github: "https://github.com/PatrickZ3/Kompak",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/kompak.png",
            alt: "Kompak project board with task cards in columns.",
            width: 1920,
            height: 1440,
          },
        ],
      },
    ],
  },
  {
    slug: "jajan",
    name: "Jajan",
    letter: "J",
    color: "#C2416A",
    category: "productivity",
    status: "Shipped",
    type: "Personal project",
    short: "Curbs impulse spending",
    tagline:
      'An **expense tracker** that helps __curb impulse spending__. "Jajan" is Indonesian for buying treats.',
    stack: ["React Native", "TypeScript"],
    does:
      "Jajan is built around a **calendar view**. Add today's expenses, pick a **category** and an **emoji** for each one, and the calendar __shows how much you spent on each day__.",
    story: {
      label: "Why I built it",
      body: "I'm pretty bad at making good financial decisions because I'm impulsive, so I built this app to __hold myself accountable for my spending__. It started as an earlier prototype called Boke.",
    },
    links: {
      github: "https://github.com/PatrickZ3/Jajan",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/jajan.png",
            alt: "Three Jajan phone screens: a monthly calendar with daily totals, the add expense form, and the category picker.",
            width: 1920,
            height: 1440,
          },
        ],
      },
    ],
  },
  {
    slug: "stocktrack",
    name: "StockTrack",
    letter: "S",
    color: "#0F6E7A",
    category: "productivity",
    status: "Shipped",
    type: "Practice project",
    short: "Inventory tracker for small companies",
    tagline:
      "An **inventory tracker** where each company __keeps its products and stock in one place__ and logs what gets checked out.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL"],
    does:
      "Each company signs in and gets its own product list with **quantity, price, category and status**. Checking items out records a **transaction** that deducts the stock, so there's __a log of what was used and why__. The **React** front end talks to a **TypeScript Express API** with **JWT** sign-in and **bcrypt**-hashed passwords, on a **PostgreSQL** schema.",
    story: {
      label: "Why I built it",
      body: "I built StockTrack as practice while applying to a company, to __learn the tech stack they use__. It's made for a **small company** that needs to keep track of its stock.",
    },
    links: {
      github: "https://github.com/PatrickZ3/StockTrack",
    },
    slides: [],
  },
  {
    slug: "coaca",
    name: "Coaca",
    letter: "C",
    color: "#4B3FA0",
    category: "small",
    status: "Shipped",
    type: "Personal project",
    short: "Real-time weather for any city",
    tagline:
      "A weather app that gives you __real-time weather for any city__ in a clean, simple screen.",
    stack: ["Next.js", "TypeScript", "OpenWeather API"],
    does:
      "Search for a city and Coaca shows the **temperature**, **real feel**, **wind speed**, **sky condition** and __the chance of rain__, with an icon for the sky. It pulls current conditions and the forecast from the **OpenWeather** API, and opens on **Toronto**.",
    story: {
      label: "What I learned",
      body: "Coaca taught me the basics of __calling an API and showing its data on the front end__.",
    },
    links: {
      website: "https://coaca2.vercel.app",
      github: "https://github.com/PatrickZ3/Coaca2",
    },
    slides: [
      {
        layout: "cover",
        images: [
          {
            src: "/projects/coaca/desktop.png",
            alt: "Coaca showing Toronto: 1°, real feel -4°, wind 5.14 km/h, 0% chance of rain and broken clouds, under a city search bar.",
            width: 2880,
            height: 1800,
          },
        ],
      },
    ],
  },
  {
    slug: "christmas-game-night",
    name: "Christmas Game Night",
    letter: "G",
    color: "#1F6B47",
    category: "small",
    status: "Shipped",
    type: "Community event",
    short: "Jeopardy, Pictionary and Charades for a party",
    tagline:
      "A Christmas party game for **COOL Toronto** that one MC runs from a laptop on a projector: __three games, up to six teams, one champion__.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    does:
      "The MC picks **2 to 6 teams**, which games to play and the points, then runs **Jeopardy**, **Pictionary** and **Charades**, with tabs to switch between them. Every prompt has its own **countdown timer**. Scores carry across every game to a final results screen, and each game night is __saved automatically in the browser__, so a refresh never loses the scores. It's **one HTML file**: no server, no build step, and it works offline.",
    story: {
      label: "Why I built it",
      body: "I built it for a **40-minute** Christmas team-bonding night at a church community event, with __about 20 people in three teams__. People enjoyed it: the games were fun to play, and they liked the festive, Christmassy design.",
    },
    links: {
      website: "https://patrickz3.github.io/gbi-christmas-2026/",
      github: "https://github.com/PatrickZ3/gbi-christmas-2026",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/christmas-game/jeopardy.png",
            alt: "COOL Toronto Christmas Game Night's Jeopardy board: scores for Teams A, B and C, a prompt to pick the starting team, and 100 to 300 point tiles under Bible, Christmas, Movies, Weight Guess, Logic and Memory.",
            width: 2286,
            height: 1634,
          },
        ],
      },
    ],
  },
  {
    slug: "eventure",
    name: "Eventure",
    letter: "E",
    color: "#B4561A",
    category: "hackathons",
    status: "Hackathon",
    type: "Toronto Tech Week 2025",
    short: "AI event picks with a voice assistant",
    tagline:
      "Suggests events that fit __your interests and your free time__. Built in **eight hours** at the **Toronto Tech Week Hackathon 2025**.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI"],
    does:
      "Eventure __matches events to your preferences and availability__ with **AI suggestions**, and has an **ElevenLabs voice assistant** you can talk to.",
    story: {
      label: "My role",
      body: "I was the **front-end developer** on a four-person team and built the complete front-end with **Next.js**, **TypeScript** and **Tailwind CSS**. I worked with the back-end developer to bring **OpenAI** and **Perplexity** results and **ElevenLabs Voice AI** into the experience. We __delivered a working product in the eight-hour build window__ at Toronto Tech Week in June 2025.",
    },
    links: {
      github: "https://github.com/Sawyerh1229/TheCallBacks",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/eventure.png",
            alt: "Eventure screen showing suggested events.",
            width: 1920,
            height: 1440,
          },
        ],
      },
    ],
  },
  {
    slug: "census-income",
    name: "Census Income Prediction",
    letter: "I",
    color: "#8A4B12",
    category: "school",
    status: "Coursework",
    type: "Data Mining · TMU",
    short: "Predicts income from census data",
    tagline:
      "A **machine learning** pipeline that predicts __whether a person earns more than $50K a year__ from the **UCI Census Income** dataset.",
    stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
    does:
      "We cleaned the data, grouped categories such as occupation and country, one-hot encoded them, and compared **five models**: Logistic Regression, Decision Tree, Random Forest, k-NN and SVM. They averaged __about 80% accuracy__, and the best reached **about 85%**.",
    story: {
      label: "My role",
      body: "A course project for **Data Mining** at Toronto Metropolitan University, done with a teammate. I built __the first half of the models__ we compared.",
    },
    links: {
      github: "https://github.com/PatrickZ3/Data-Mining-Adult-s-Income",
    },
    slides: [],
  },
  {
    slug: "war-card-game",
    name: "War Card Game",
    letter: "W",
    color: "#A3342B",
    category: "school",
    status: "Coursework",
    type: "TMU coursework",
    short: "The card game War in Haskell and Elixir",
    tagline:
      "The two-player card game **War**, written twice: __once in Haskell and once in Elixir__.",
    stack: ["Haskell", "Elixir"],
    does:
      "Given a shuffled deck, the program __deals the cards to two players and plays the game out__ to find the winner. Both versions are written in a **functional** style and come with **unit tests**. This page links the Haskell version; the Elixir one is in the War-Card-Game-in-Elixir repo on my GitHub.",
    story: {
      label: "What I learned",
      body: "Writing the same game twice showed me that __Haskell and Elixir behave differently__, even when they give the same output.",
    },
    links: {
      github: "https://github.com/PatrickZ3/War-Card-Game-in-Haskell",
    },
    slides: [],
  },
  {
    slug: "ai-prolog",
    name: "AI in Prolog",
    letter: "P",
    color: "#5B5F1E",
    category: "school",
    status: "Coursework",
    type: "Artificial Intelligence · TMU",
    short: "Logic, search and puzzles in Prolog",
    tagline:
      "Five **Prolog** assignments from my **Artificial Intelligence** courses: __knowledge bases, search and puzzle solving__.",
    stack: ["Prolog"],
    does:
      "Includes **knowledge bases** for books and a grocery bill, list manipulation, **merge sort**, a **highest-cost path** search, __constraint solvers__ for cryptarithms, **KenKen** and a class **timetable**, and **planning** problems such as changing a tire.",
    story: {
      label: "What I learned",
      body: "I learned to __break an action into small logical steps__. To change a car tire, we had to think through every step, and each step needs certain conditions to be true first: before you can **jack up the car**, some criteria have to be met. It was a lot of fun, and I loved this course.",
    },
    links: {
      github: "https://github.com/PatrickZ3/Artificial-Intelligence-Projects",
    },
    slides: [],
  },
  {
    slug: "data-science-labs",
    name: "Data Science Labs",
    letter: "D",
    color: "#2E5E8C",
    category: "school",
    status: "Coursework",
    type: "Intro to Data Science · TMU",
    short: "Jupyter labs from my A+ data science course",
    tagline:
      "Weekly **Jupyter** labs from **Introduction to Data Science** at Toronto Metropolitan University, where I __earned an A+__.",
    stack: ["Python", "Jupyter", "SQL"],
    does:
      "The labs cover **SQL** data management, **statistics and probability distributions**, **regression analysis**, a **heart disease** dataset, and __natural language processing__ for text classification.",
    story: {
      label: "What I learned",
      body: "I learned __different ways to visualize data__ and different ways to **clean** it.",
    },
    links: {
      github: "https://github.com/PatrickZ3/DataScience-Labs",
    },
    slides: [],
  },
  {
    slug: "react-practice",
    name: "React + .NET Practice",
    letter: "R",
    color: "#6A4C9C",
    category: "school",
    status: "Practice",
    type: "Self-study",
    short: "React apps with .NET and Express back ends",
    tagline:
      "Practice projects from __learning full-stack React__ with two different back ends: **ASP.NET Core** and **Express**.",
    stack: ["React", "ASP.NET Core", "Entity Framework", "TypeScript"],
    does:
      "**study-react-github** pairs a React app with an **ASP.NET Core** API on **.NET 9** that __stores products in PostgreSQL__ through **Entity Framework Core**. **react-dotnet** is a filterable product table built from small React components, and **react---express-TS** is a **TypeScript** React front end with sign-in and product pages.",
    story: {
      label: "What I learned",
      body: "These taught me __the fundamentals of React and .NET__.",
    },
    links: {
      github: "https://github.com/PatrickZ3/study-react-github",
    },
    slides: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}

export function projectsIn(id: CategoryId): Project[] {
  return projects.filter((p) => p.category === id);
}
