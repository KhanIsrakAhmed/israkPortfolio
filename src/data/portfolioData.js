// All of the site's text content lives here, in the shape the themed
// components read it. Edit this file to change what the portfolio says.

const portfolioData = {
  siteProfile: {
    greeting: "Hi there! I'm ",
    name: "Khan Israk Ahmed",
    kicker: "AI & Robotics Research",
    location: "Dhaka, Bangladesh",
    subtitle: "AI Researcher & Robotics Enthusiast",
    subtitle_suffix: "dedicated to Intelligent Systems.",
    description:
      "From building RC cars in high school to advancing my expertise in Deep Learning and Robotics, I'm driven by a passion for solving real-world problems through Deep Learning and Robotics.",
    resume_url: "/assets/resume.pdf",
    cv_url: "/assets/Israk's CV.pdf",
    show_robot: true,
  },

  about: {
    title: "About Me",
    profile_image: "/assets/Khan Israk Ahmed.jpg",
    paragraphs: [
      `Hi, my name is Israk and I enjoy solving puzzles, building things, and exploring technology. My journey began in 2015 when I became fascinated by <span class="highlight">Soccer Bot and remote-controlled cars</span> and microcontrollers like <span class="highlight">Arduino and ESP32</span>. That childhood curiosity sparked a lifelong passion for electronics and robotics.`,
      `From 2015 to 2019, I explored the vast fields of computer science, graphics design, and software engineering. During the pandemic, I deep-dived into <span class="highlight">Web Development and Figma Design</span>. My academic journey eventually led me to United International University.`,
      `In 2024, I pivoted my focus toward <span class="highlight">Deep Learning and Artificial Intelligence</span>.`,
      `Outside of work, I love playing video games. I'm also into perfumes and I love hoarding cool tech products.`,
    ],
    timeline_link_text:
      "View my timeline to learn more about my unique journey",
    contact_button_text: "Get in Touch",
  },

  // type: idea | career | education | research | startup | statistics
  timeline: [
    {
      title: "Early Curiosity",
      description:
        "Fascinated by computers and RC cars in Class 8, discovering microcontrollers like Arduino and ESP.",
      year: "2015",
      type: "idea",
    },
    {
      title: "Tech Exploration",
      description:
        "Explored programming, software engineering, and graphics design during high school.",
      year: "2015 - 2019",
      type: "career",
    },
    {
      title: "COVID & Web Dev",
      description:
        "Deep dived into Web Development and UI/UX design via Figma during the pandemic.",
      year: "2020 - 2021",
      type: "startup",
    },
    {
      title: "Undergrad Life at UIU",
      description:
        "Enrolled in the BSc in Computer Science & Engineering (CSE) program at United International University in Spring 2022.",
      year: "2022 - 2026",
      type: "education",
    },
    {
      title: "Present & Future Horizons",
      description:
        "Pursuing higher research in AI, intelligent robotics, and scalable systems.",
      year: "2025 - Present",
      type: "statistics",
    },
  ],

  experiences: [
    {
      company: "Progeny Technologies Ltd",
      job_title: "Software Engineer Intern",
      duration: "Dec 2026 - Present",
      descriptions: [
        "Working as a Software Engineer Intern at Progeny Technologies Ltd, gaining practical experience in software development and ERP systems.",
        "Participating in hands-on ERP training and learning enterprise business processes, system workflows, and software implementation.",
      ],
    },
  ],

  // icon_name is the react-icons/si export name
  techStack: [
    { name: "ERP", icon_name: "SiOdoo", color: "#2563EB" },
    { name: "MySQL", icon_name: "SiMysql", color: "#00758F" },
    { name: "Java", icon_name: "SiOpenjdk", color: "#007396" },
    { name: "Python", icon_name: "SiPython", color: "#FFD43B" },
    { name: "Pandas", icon_name: "SiPandas", color: "#150458" },
    { name: "NumPy", icon_name: "SiNumpy", color: "#013243" },
    { name: "Git", icon_name: "SiGit", color: "#F1502F" },
    { name: "Jupyter", icon_name: "SiJupyter", color: "#F37626" },
    { name: "Figma", icon_name: "SiFigma", color: "#F24E1E" },
    { name: "Illustrator", icon_name: "SiAdobeillustrator", color: "#FF9A00" },
    { name: "Photoshop", icon_name: "SiAdobephotoshop", color: "#31A8FF" },
    { name: "Github", icon_name: "SiGithub", color: "#696868ff" },
    { name: "Html5", icon_name: "SiHtml5", color: "#E34F26" },
    { name: "Css3", icon_name: "SiCss3", color: "#1572B6" },
    { name: "Tailwindcss", icon_name: "SiTailwindcss", color: "#06B6D4" },
    { name: "Javascript", icon_name: "SiJavascript", color: "#F7DF1E" },
    { name: "Jira", icon_name: "SiJira", color: "#2684FF" },
    { name: "Tinkercad", icon_name: "SiTinkercad", color: "#0066B6" },
    { name: "C++", icon_name: "SiCplusplus", color: "#00599C" },
    { name: "C", icon_name: "SiC", color: "#A8B9CC" },
    { name: "React", icon_name: "SiReact", color: "#61DAFB" },
    { name: "Next.js", icon_name: "SiNextdotjs", color: "#686767ff" },
    { name: "Flutter", icon_name: "SiFlutter", color: "#02569B" },
  ],

  // null -> Projects falls back to ./components/ProjectList.js
  projects: null,

  settings: {
    socials: {
      github: "https://github.com/KhanIsrakAhmed",
      linkedin: "https://www.linkedin.com/in/khan-israk-ahmed-521a64393",
      orcid: "https://orcid.org/0009-0002-2029-8580",
      email: "israk.ahmed275@gmail.com",
    },
    footer: {
      copyrightText: "© {year} Khan Israk Ahmed. All rights reserved.",
    },
  },
};

export default portfolioData;
