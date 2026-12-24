/*
 * OVIE'S PORTFOLIO CONTENT
 * ========================
 * This is the only file you need to edit for routine content updates.
 *
 * Quick rules:
 * 1. Keep text inside quotation marks.
 * 2. Separate list items with commas.
 * 3. Leave a link as "" when it is not available yet.
 * 4. An empty list, such as writing: [], is hidden automatically.
 */

window.PORTFOLIO_CONTENT = {
  site: {
    pageTitle: "Ovie Ohwoka — Physicist & AI/ML Practitioner",
    description:
      "The portfolio of Ovie Ohwoka, a physicist and research laboratory assistant exploring AI for scientific computing and fluid dynamics.",
  },

  profile: {
    name: "Ovie Ohwoka",
    credentials: "MNIP",
    email: "ovieohwoka@gmail.com",
    emailDisplay: "ovieohwoka at gmail dot com",
    role: "Physicist · Research Laboratory Assistant · AI/ML Practitioner",
    location: "Ibadan, Oyo State, Nigeria",
    photo: "assets/images/profile/ovie-ohwoka.jpg",
    biography: [
      "I am a physicist and Research Laboratory Assistant at the Centre for Energy Research and Development (CERD), Obafemi Awolowo University, where I work in the accelerator laboratory.",
      "My interests sit at the intersection of physics and computation. I am developing my expertise in artificial intelligence research and exploring its applications in fluid dynamics and computational fluid dynamics (CFD).",
      "I also care deeply about science education, with experience teaching Physics and Mathematics at high-school level and tutoring Quantum Mechanics and Statistics as an undergraduate.",
    ],
    socialLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ovie-ohwoka-mnip-951429371/",
      },
      {
        label: "GitHub",
        url: "https://github.com/bugindacodeQ",
      },
    ],
  },

  updates: [
    {
      date: "Present",
      description:
        "Working as a Research Laboratory Assistant in the accelerator laboratory at CERD, Obafemi Awolowo University.",
      links: [],
    },
    {
      date: "06 / 2026",
      description:
        "Built and released DeepSentinel, an AI-powered deepfake image detection system with a live browser demo.",
      links: [
        {
          label: "Try DeepSentinel",
          url: "https://huggingface.co/spaces/Oveea/DeepSentinel",
        },
      ],
    },
    {
      date: "07 / 2026",
      description:
        "Developed TibaEdge, a safety-first offline AI concept for trained frontline health workers, for the Africa Deep Tech Challenge 2026.",
      links: [
        {
          label: "View Project",
          url: "https://github.com/bugindacodeQ/tibaedge-adtc-2026",
        },
      ],
    },
    {
      date: "Current",
      description:
        "Pursuing self-directed AI research with a growing focus on scientific machine learning and applications in computational fluid dynamics.",
      links: [],
    },
  ],

  projects: [
    {
      title: "CardFrame — Video Card Tracking and Perspective Overlay",
      image: "assets/images/research/cardframe.svg",
      imageAlt: "Illustration of a tracked card with perspective corners and text overlay",
      authors: ["Ovie Ohwoka"],
      type: "Computer Vision Project",
      year: "2026",
      technologies: ["OpenCV", "FastAPI", "Next.js", "Perspective transforms"],
      summary:
        "CardFrame tracks a blank card through video and places browser-rendered text onto it using a perspective transform for each frame. The project includes local video processing, a browser timeline, and a sample-specific occlusion mask that hides text under a hand.",
      links: [
        {
          label: "Code and Details",
          url: "https://github.com/bugindacodeQ/CardFrame",
        },
      ],
    },
    {
      title: "Germany Electricity Load Forecasting",
      image: "assets/images/research/germany-load-forecast.png",
      imageAlt: "Chart of actual and forecast German electricity load from the study",
      authors: ["Ovie Ohwoka"],
      type: "Applied Data Science Study",
      year: "2026",
      technologies: ["Python", "Gradient boosting", "Time-series validation", "Power BI"],
      summary:
        "A reproducible study of next-day hourly electricity demand in Germany using Open Power System Data. It compares statistical and machine-learning models with seasonal baselines; gradient boosting reached 1,468.7 MW pooled MAE across the reviewed 2017–2019 validation folds. The study does not claim a final untouched holdout.",
      links: [
        {
          label: "Study and Results",
          url: "https://github.com/bugindacodeQ/Germany-electricity-load-forecasting-study",
        },
        {
          label: "Power BI Guide",
          url: "https://github.com/bugindacodeQ/Germany-electricity-load-forecasting-study/blob/main/POWER_BI_GUIDE.md",
        },
      ],
    },
    {
      title: "DeepSentinel — AI-Powered Deepfake Image Detection",
      image: "assets/images/research/deepsentinel.png",
      imageAlt: "The DeepSentinel deepfake detection web interface",
      authors: ["Ovie Ohwoka"],
      type: "Independent AI/ML Project",
      year: "2026",
      technologies: ["EfficientNet-B4", "Gradio", "FastAPI", "Docker"],
      summary:
        "DeepSentinel is a binary image classifier that determines whether a face photograph is real or a deepfake. It combines automatic face preprocessing with an EfficientNet-B4 model trained on Celeb-DF V2, and provides both a browser interface and a REST API.",
      links: [
        {
          label: "Live Demo",
          url: "https://huggingface.co/spaces/Oveea/DeepSentinel",
        },
        {
          label: "Code",
          url: "https://github.com/bugindacodeQ/DeepSentinel",
        },
      ],
    },
    {
      title: "TibaEdge — Offline AI for Frontline Care",
      image: "assets/images/research/tibaedge.png",
      imageAlt: "TibaEdge project logo showing Africa and a medical cross on a laptop",
      authors: ["Ovie Ohwoka"],
      type: "Africa Deep Tech Challenge — Healthcare Submission",
      year: "2026",
      highlight: "Early Research Prototype",
      technologies: ["Qwen2.5-1.5B", "llama.cpp", "GGUF", "Offline AI"],
      summary:
        "TibaEdge is a safety-first, offline language-model concept for trained frontline health workers in African settings where connectivity and computing resources are constrained. Its reproducible baseline runs a quantized 1.5B-parameter model locally and is designed to preserve human judgement, communicate uncertainty, and support appropriate escalation.",
      links: [
        {
          label: "Code",
          url: "https://github.com/bugindacodeQ/tibaedge-adtc-2026",
        },
        {
          label: "Technical Report",
          url: "https://github.com/bugindacodeQ/tibaedge-adtc-2026/blob/main/REPORT.md",
        },
      ],
    },
  ],

  /*
   * Add future projects by copying the object above, adding a comma after it,
   * and changing its fields. Every new item becomes a new project row.
   */

  writing: [],

  /*
   * When your first article is ready, replace writing: [] with:
   * writing: [
   *   {
   *     date: "Month YYYY",
   *     title: "Your article title",
   *     summary: "A one-sentence description.",
   *     url: "https://link-to-the-article.com"
   *   },
   * ],
   */

  experience: [
    {
      period: "2026",
      title: "Machine Learning Intern",
      organisation: "FlyRank AI",
      description:
        "Building practical machine-learning skills through the FlyRank AI internship track, including work on applied search intelligence and model evaluation.",
      type: "Internship",
      url: "https://github.com/bugindacodeQ/flyrank-ml-internship",
    },
    {
      period: "2022–2026",
      title: "B.Sc. in Physics",
      organisation: "Obafemi Awolowo University",
      description:
        "Completed undergraduate studies in Physics, strengthening the foundations for work across research, scientific computing, and machine learning.",
      type: "Education",
      url: "https://www.linkedin.com/in/ovie-ohwoka-mnip-951429371/",
    },
    {
      period: "Present",
      title: "Research Laboratory Assistant",
      organisation:
        "Centre for Energy Research and Development (CERD), Obafemi Awolowo University",
      description:
        "Working in the accelerator laboratory while developing research interests across physics, AI, and scientific computing.",
      type: "Research",
      url: "https://cerd1.oauife.edu.ng/",
    },
    {
      period: "Undergraduate",
      title: "Quantum Mechanics & Statistics Tutor",
      organisation: "Undergraduate tutorial programme",
      description:
        "Helped fellow students build intuition and confidence in quantum mechanics and statistics through guided problem-solving sessions.",
      type: "Teaching",
      url: "",
    },
    {
      period: "Earlier",
      title: "Physics & Mathematics Teacher",
      organisation: "High-school level",
      description:
        "Taught foundational Physics and Mathematics, translating abstract concepts into clear explanations and practical examples.",
      type: "Teaching",
      url: "",
    },
  ],

  certifications: [
    {
      title: "Qiskit Global Summer School 2026 — Quantum Fundamentals",
      issuer: "IBM",
      date: "Aug 2026",
    },
    {
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      date: "Jul 2026",
    },
    {
      title: "Claude Code 101",
      issuer: "Anthropic",
      date: "Jul 2026",
    },
    {
      title: "Certificate of Attendance",
      issuer: "UNESCO",
      date: "",
    },
    {
      title: "Certificate of Participation",
      issuer: "Nigerian Institute of Physics",
      date: "",
    },
    {
      title: "Certificate of Participation",
      issuer: "IBM",
      date: "",
    },
    {
      title: "Certificate of Presentation",
      issuer: "Nigerian Institute of Physics",
      date: "",
    },
    {
      title: "Ordinary Member of the Institute of Physics",
      issuer: "Nigerian Institute of Physics",
      date: "",
    },
  ],

  footer: {
    note: "Built for clarity, curiosity, and open research.",
  },
};
