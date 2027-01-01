import { ValidationError, useForm } from "@formspree/react";
import { IoIosWarning } from "react-icons/io";
import { useAtom } from "jotai";
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GrLocation } from "react-icons/gr";
import { FaChevronDown } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GraduationCap } from 'lucide-react';
import {ProjectCard} from '../components/ProjectCard';
import { Send, Mail, ExternalLink } from 'lucide-react';
import { FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaItchIo } from "react-icons/fa";
import { SiFirebase, SiJavascript, SiOcaml, SiTypescript } from "react-icons/si";


const Section = (props) => {
  const { children, mobileTop } = props;

  return (
    <motion.section
      className={`
  h-screen w-screen p-8 2xl:p-24 mx-auto 
  flex flex-col items-start
  ${mobileTop ? "justify-start md:justify-center" : "justify-center"}
  `}
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 1,
          delay: 0.6,
        },
      }}
    >
      {children}
    </motion.section>
  );
};

export const Interface = (props) => {
  const { setSection } = props;
  return (
    <div className="flex flex-col items-center md:gap-[0rem] h-auto w-screen">
      <AboutSection setSection={setSection} />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

const AboutSection = (props) => {
  const { setSection } = props;
  return (
    <Section mobileTop >
      <div className="w-full md:h-auto h-screen">
      <div className="md:hidden sm:mt-4 mt-0 w-2/3 px-1 py-2 flex flex-row items-center justify-start text-xs font-semibold text-yellow-100/60 bg-yellow-600/60 rounded-lg"><span><IoIosWarning size={28} className="mr-2 ml-1"/></span> Desktop experience recommended, some content may be omitted </div>
        <motion.h1 className="text-3xl md:text-5xl md:h-auto text-gray-300 font-extrabold leading-snug mt-2 sm:mt-6 md:mt-0 ">
          Hi, I'm
          <br />
          <motion.div className="md:my-1 text-indigo-400 md:text-7xl text-4xl font-extrabold drop-shadow-[0px_0px_38px_rgba(115,91,236,1)] ">Ayaan Rege</motion.div>
        </motion.h1>
        <motion.div
          className="text-2xl md:text-4xl text-gray-200 leading-snug font-semibold text-opacity-90 mt-3 md:mt-4"
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 1.5,
          }}
        >
          Student and Developer
          <br/>
          <div className="font-normal md:text-2xl text-lg text-gray-300 md:my-2 my-1">
            Computer and Information Science
            <br/>
            at the University of Pennsylvania
          </div>
          <div className="flex flex-row justify-start items-center p-0">
            <GrLocation color="#c4b5fd" className="md:h-16 md:w-8 h-4 w-4  mr-1 md:mr-0"/> <span className=" font-light md:text-[32px] text-[18px] tracking-wide md:mx-1 text-violet-300 text-opacity-100">  Philadelphia, PA</span>
          </div>
        </motion.div>
        <motion.button
          onClick={() => setSection(1)}
          className={`bg-transparent border-indigo-400 border-2 drop-shadow-[0px_0px_38px_rgba(115,91,236,1)] text-indigo-400 py-2 px-4 md:py-4 md:px-8
        rounded-lg font-bold text-md mt-6 md:mt-4 `}
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 2,
          }}
        >
        
          <div className="flex flex-row justify-center items-center">
            <span className="mx-2 drop-shadow-[0px_0px_38px_rgba(115,91,236,1)] hover:scale-105 md:text-2xl text-md transition">Continue</span>
            <FaChevronDown size = {16} />
            </div>
        </motion.button>
        
        
      </div>
    </Section>
  );
};

const skills = [
  {
    category: "Mobile Development",
    tech: "Flutter",
    icon: "../../assets/flutter1.png",
    description: "Cross-platform app development",
    color: "bg-blue-800/40",
    hoverColor: "group-hover:bg-blue-700/50",
    glow: "hover:shadow-blue-500/20"
  },
  {
    category: "Web and Mobile Development",
    tech: "React",
    icon: "../../assets/react.svg",
    description: "React and React Native apps",
    color: "bg-cyan-800/40",
    hoverColor: "group-hover:bg-cyan-700/50",
    glow: "hover:shadow-cyan-500/20"
  },
  {
    category: "Language",
    tech: "TypeScript",
    Icon: SiTypescript,
    iconColor: "#3178C6",
    description: "Typed web and mobile apps",
    color: "bg-blue-800/40",
    hoverColor: "group-hover:bg-blue-700/50",
    glow: "hover:shadow-blue-500/20"
  },
  {
    category: "Language",
    tech: "JavaScript",
    Icon: SiJavascript,
    iconColor: "#F7DF1E",
    description: "Web applications",
    color: "bg-yellow-800/40",
    hoverColor: "group-hover:bg-yellow-700/50",
    glow: "hover:shadow-yellow-500/20"
  },
  {
    category: "Language",
    tech: "Python",
    icon: "../../assets/python1.png",
    description: "Backend, data and machine learning",
    color: "bg-yellow-800/40",
    hoverColor: "group-hover:bg-yellow-700/50",
    glow: "hover:shadow-yellow-500/20"
  },
  {
    category: "Language",
    tech: "Java",
    icon: "../../assets/javalogo.png",
    description: "Object-oriented programming",
    color: "bg-teal-800/40",
    hoverColor: "group-hover:bg-teal-700/50",
    glow: "hover:shadow-teal-500/20"
  },
  {
    category: "Language",
    tech: "OCaml",
    Icon: SiOcaml,
    iconColor: "#EC6813",
    description: "Functional programming",
    color: "bg-orange-800/40",
    hoverColor: "group-hover:bg-orange-700/50",
    glow: "hover:shadow-orange-500/20"
  },
  {
    category: "Web Development",
    tech: "HTML/CSS",
    icon: "../../assets/htmllogo.png",
    description: "Page structure and styling",
    color: "bg-orange-800/40",
    hoverColor: "group-hover:bg-orange-700/50",
    glow: "hover:shadow-orange-500/20"
  },
  {
    category: "Backend Development",
    tech: "Node.js",
    icon: "../../assets/nodejslogo.png",
    description: "Server-side JavaScript",
    color: "bg-green-800/40",
    hoverColor: "group-hover:bg-green-700/50",
    glow: "hover:shadow-green-500/20"
  },
  {
    category: "Styling",
    tech: "Tailwind",
    icon: "../../assets/tailwind.png",
    description: "Utility-first CSS",
    color: "bg-emerald-800/40",
    hoverColor: "group-hover:bg-emerald-700/50",
    glow: "hover:shadow-emerald-500/20"
  },
  {
    category: "Backend Development",
    tech: "Firebase",
    Icon: SiFirebase,
    iconColor: "#FFCA28",
    description: "Cloud backend",
    color: "bg-yellow-800/40",
    hoverColor: "group-hover:bg-yellow-700/50",
    glow: "hover:shadow-yellow-500/20"
  },
  {
    category: "Game Development",
    tech: "Godot",
    icon: "../../assets/godot.png",
    description: "2D/3D game creation",
    color: "bg-purple-800/40",
    hoverColor: "group-hover:bg-purple-700/50",
    glow: "hover:shadow-purple-500/20"
  },
];

const education = [
  {
    name: "University of Pennsylvania",
    location: "Philadelphia, PA",
    dates: "Expected May 2030",
    degree: "B.S.E. in Computer and Information Science",
    details: [
      { label: "Coursework", text: "Programming Languages & Techniques (OCaml, Java)" },
    ],
  },
  {
    name: "The Hill School",
    location: "Pottstown, PA",
    dates: "2022-2026",
    logo: "../../assets/hilllogoportfolio2.png",
    details: [
      { label: "Leadership", text: "Student Government Co-President, Technology Student Association President" },
      { label: "Awards", text: "Hill School prizes for Excellence in Engineering and Excellence in Technology" },
    ],
  },
];

const SkillsSection = () => {


  
  return (
    <Section className="">
      <div className="w-full md:mt-0 relative flex-col justify-center md:px-8 px-1 md:h-min h-screen" >
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }

        .skill-card {
          animation: fadeUp 0.5s ease-out forwards;
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .skill-card:hover {
          transform: translateY(-8px) scale(1.05);
        }

        .skill-card::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 0.75rem;
          background: inherit;
          opacity: 0;
          z-index: 0;
          transition: all 0.4s ease;
        }

        .skill-card:hover::after {
          opacity: 1;
          animation: glow 2s ease-in-out infinite;
        }

        .skill-card .content {
          position: relative;
          z-index: 1;
        }

        .icon-bg {
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .skill-card:hover .icon-bg {
          transform: rotate(12deg) scale(1.2);
        }

        .icon-bg {
          transition: all 0.4s ease;
        }

        .external-link-icon {
          transition: transform 0.3s ease;
        }

        .skill-card:hover .external-link-icon {
          transform: rotate(15deg) scale(1.1);
        }


      `}</style>
      <div className="w-full relative flex flex-col md:flex-row md:gap-24 gap-8 md:mt-0 mt-6 ">
        <div className="md:w-2/3 w-full md:h-full h-min">
        
            <motion.h2 className="text-3xl md:text-5xl font-bold text-gray-200/80"
        
            initial={{
                          opacity: 0,
                          y: 25,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 1,
                          delay: 0.75,
                        }}
                        >
                          Skills
        
                        </motion.h2>
            <div className="mt-4 md:mt-8 gap-2 w-full md:w-[25rem] grid grid-cols-3 place-items-center">
              {skills.map((skill, index) => (
                <div className="w-full md:w-[8rem]" key={index}>
                <motion.div
                        initial={{
                          opacity: 0,
                          y: 25,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 1,
                          delay: 1+ (index * .100),
                        }}
                  key={index}
                  className={`skill-card group relative p-4 rounded-xl bg-indigo-900/50
                            border-[1.5px] border-indigo-600/70 cursor-pointer shadow-lg
                            hover:shadow-xl hover:border-transparent hover:text-gray-300 overflow-hidden`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className={`absolute inset-0 transition-colors duration-300 ${skill.hoverColor}`} />
                  <div className="content">
                    <div className="flex flex-col items-center gap-2">
                      <div className="icon-bg w-[74px] h-[74px] rounded-lg justify-center items-center flex flex-col">
                          {skill.Icon ? (
                            <skill.Icon size={60} color={skill.iconColor} />
                          ) : (
                            <img src={skill.icon} alt="" className="bg-transparent object-contain w-[74px] h-[74px]"/>
                          )}
                      </div>
                      <div>
                        <h3 className="font-semibold  tracking-wider md:text-md text-sm group-hover:text-gray-300 text-gray-400">
                          {skill.tech.toUpperCase()}
                        </h3>
                      </div>
                    </div>
                  </div>
                </motion.div>
                </div>
              ))}
            </div>
        </div>
        <div className="md:w-1/3 md:h-full hidden md:block">
        
            <h2 className="text-3xl md:text-5xl font-bold text-gray-200/80"
        
            // initial={{
            //               opacity: 0,
            //               y: 100,
            //             }}
            //             whileInView={{
            //               opacity: 1,
            //               y: -10,
            //             }}
            //             transition={{
            //               duration: 1,
            //               delay: 0.75,
            //             }}
                        >
                          Education
        
                        </h2>
            <div className="mt-4 md:mt-8 space-y-4">
              {education.map((school) => (
                <div
                  key={school.name}
                  className="space-y-1 2xl:space-y-2 text-gray-200/80 bg-indigo-900/50 border-2 border-indigo-600/70 p-4 2xl:p-6 rounded-2xl tracking-wide"
                >
                  <div className="flex flex-row items-center justify-between gap-4">
                    <div className="text-2xl 2xl:text-3xl font-bold">{school.name}</div>
                    {school.logo ? (
                      <img src={school.logo} alt="" className="w-14 h-14 object-contain shrink-0" />
                    ) : (
                      <GraduationCap size={48} className="text-indigo-300 shrink-0" />
                    )}
                  </div>
                  <div className="text-base 2xl:text-lg">
                    {school.location}
                    <span className="ml-3 text-sm 2xl:text-base font-light whitespace-nowrap">{school.dates}</span>
                  </div>
                  {school.degree && <div className="text-base 2xl:text-lg italic text-gray-200/70">{school.degree}</div>}
                  {school.details.map(({ label, text }) => (
                    <div key={label} className="text-sm 2xl:text-base text-gray-200/60">
                      <span className="text-gray-100/70 font-semibold">{label}: </span>
                      {text}
                    </div>
                  ))}
                </div>
              ))}
            </div>
        </div>

      </div>

      </div>
    </Section>
  );
};

const experience = [
  {
    role: "Software Developer",
    org: "Hack4Impact at Penn",
    dates: "Oct 2026 - Present",
    tags: ["React", "TypeScript"],
    summary: "Building the admin side of an app that tracks student volunteers' documents for Penn's Netter Center.",
    bullets: [
      "Built the admin side of an app tracking student volunteers' background-check documents for Penn's Netter Center, in a 3-person group on a 12-person team",
      "Created a review queue with keyboard shortcuts where staff approve documents or reject them with a reason",
      "Added a progress dashboard, student filters, a roster upload preview and admin settings",
    ],
  },
  {
    role: "Contract Mobile Developer",
    org: "Glimpse",
    dates: "Dec 2025 - Mar 2026",
    tags: ["React Native", "Expo", "TypeScript"],
    summary: "Built front-end features for a social activity-planning app under contract with the startup's founders.",
    bullets: [
      "Built front-end features for a social activity-planning app under a paid contract with the startup's founders",
      "Created a social page of animated activity bubbles, a list of curated activities and custom map icons",
      "Developed journal screens, a multi-step onboarding flow and swipe navigation for the calendar",
    ],
  },
];

const researchAndLeadership = [
  {
    role: "Research Co-author",
    org: "Texas A&M University and The Hill School",
    dates: "2025",
    summary: "Presented a work-in-progress paper on students' use of generative AI in engineering design at ASEE 2025.",
  },
  {
    role: "MIT Beaver Works Summer Institute",
    org: "Serious Games with AI",
    dates: "Summer 2025",
    summary: "Designed and built a game that measures how time pressure affects moral decision-making.",
  },
  {
    role: "Penn South Asia Society",
    org: "Fundraising Chair (2027), Freshman Board Liaison (2026)",
    dates: "2026 - Present",
  },
  {
    role: "Technology Student Association",
    org: "President, The Hill School",
    dates: "2025 - 2026",
    summary: "Grew the chapter by more than 250% over 4 years and led it to its first national conference.",
  },
];

const ExperienceCard = ({ item, index }) => (
  <motion.div
    className="text-gray-200/80 md:bg-indigo-900/50 bg-indigo-900/80 border border-indigo-600/70 md:p-3 2xl:p-4 px-3 py-2 rounded-xl"
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.75 + index * 0.1 }}
  >
    <div className="flex flex-row items-baseline justify-between gap-3">
      <h3 className="md:text-lg text-sm font-bold leading-tight">{item.role}</h3>
      <span className="md:text-sm text-xs font-light whitespace-nowrap">{item.dates}</span>
    </div>
    <div className="md:text-base text-xs text-indigo-300">{item.org}</div>
    {item.summary && (
      <p className={`mt-1 md:text-sm text-xs text-gray-200/70 ${item.bullets ? "md:hidden" : "hidden md:block"}`}>
        {item.summary}
      </p>
    )}
    {item.bullets && (
      <ul className="hidden md:block mt-2 pl-4 list-disc space-y-1 text-sm text-gray-200/70">
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    )}
    {item.tags && (
      <div className="hidden md:flex flex-wrap gap-2 mt-3">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs text-white font-semibold uppercase tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>
    )}
  </motion.div>
);

const ExperienceSection = () => (
  <Section mobileTop>
    <div className="w-full flex flex-col md:flex-row md:justify-between md:gap-0 gap-4 md:px-8 px-1">
      <div className="md:w-[40%] w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-200/80">Experience</h2>
        <div className="md:mt-6 mt-3 md:space-y-4 space-y-2">
          {experience.map((item, index) => (
            <ExperienceCard key={item.org} item={item} index={index} />
          ))}
        </div>
      </div>
      <div className="md:w-[32%] w-full">
        <h2 className="text-xl md:text-2xl 2xl:text-4xl font-bold text-gray-200/80">Research & Leadership</h2>
        <div className="md:mt-6 mt-2 space-y-2">
          {researchAndLeadership.map((item, index) => (
            <ExperienceCard key={item.role} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  </Section>
);

export const projects = [
  {
    title: "House of the Baron",
    url: "https://ay28.itch.io/house-of-the-baron",
    description: "House of the Baron is a single-player adventure game that I developed with a team for the Technology Student Association. It follows a lone adventurer as he travels through an old haunted mansion. As he progresses through the house, he faces different enemies and fights the ghosts of the previous inhabitants. This game qualified us for the National TSA Conference.",
    shortDesc: "A single-player adventure game set in a haunted mansion, developed for the Technology Student Association.",
    type: "Web Game",
    image: "../../assets/projects/hotb.png",
    color: "bg-purple-800/50",
    hoverColor: "group-hover:bg-purple-80/50",
    glow: "hover:shadow-purple-600/20",
    border: "border-purple-800",
    githubbg: "bg-purple-950",
    skillsUsed: ["Godot/GDScript", "HTML"],
    isNew: false,
  },
  {
    title: "PeakClips",
    url: "https://peakclips.netlify.app",
    description: "PeakClips is a fullstack social media app designed for sharing and viewing video clips and images, particularly of video games. The site functions as a secure React-based web app with a cloud backend and is constantly content-moderated by an advanced AI system. I built this app with Ambrose Cole while we were students at The Hill School, and it reached hundreds of users.",
    shortDesc: "AI-moderated social media platform for sharing gaming clips and images, built with React.",
    type: "webapp",
    image: "../../assets/projects/peakclips.png",
    color: "bg-blue-700/50",
    hoverColor: "group-hover:bg-blue-700/50",
    glow: "hover:shadow-blue-500/20",
    border: "border-blue-500",
    githubbg: "bg-blue-950",
    skillsUsed: ["React", "Tailwind", "Firebase"],
    isNew: false,
  },
  {
    title: "Clarity",
    url: "https://www.youtube.com/watch?v=EkYmS-FcjoI",
    description: "Clarity is an iOS app that gives users powerful vision-accessibility tools with the help of AI, including magnification, colorblind filters, text-to-speech and photo question answering. Built in a team of three, it won first place in the 2024 Congressional App Challenge (PA-04) and has passed 1,000 downloads.",
    shortDesc: "AI-powered iOS app for vision accessibility with 1,000+ downloads. 1st place, 2024 Congressional App Challenge (PA-04).",
    type: "app",
    image: "../../assets/projects/clarity3.jpeg",
    image2: "../../assets/projects/clarity.jpeg",
    image3: "../../assets/projects/clarity4.jpeg",
    color: "bg-sky-500/50",
    hoverColor: "group-hover:bg-sky-700/50",
    glow: "hover:shadow-sky-500/20",
    border: "border-sky-500",
    githubbg: "bg-sky-950",
    skillsUsed: ["Flutter/Dart", "Python"],
    isNew: false,
  },
  {
    title: "WriteRight",
    url: "https://apps.apple.com/us/app/writeright/id6461645586",
    description: "WriteRight is an iOS app that I developed individually between December 2022 and August 2023. It lets users scan handwritten text and corrects its spelling and grammar. It has passed 5,000 downloads and won second place in the 2023 Congressional App Challenge.",
    shortDesc: "iOS app that scans handwriting and corrects spelling and grammar, with 5,000+ downloads.",
    type: "app",
    image: "../../assets/projects/writeright3.jpeg",
    image2: "../../assets/projects/writeright2.jpg",
    image3: "../../assets/projects/writeright4.jpg",
    color: "bg-red-500/50",
    hoverColor: "group-hover:bg-red-700/50",
    glow: "hover:shadow-red-500/20",
    border: "border-red-400/70",
    githubbg: "bg-red-950",
    skillsUsed: ["Flutter/Dart", "Google ML Kit", "LanguageTool"],
    isNew: false,
  },
];
// Mockup components with added interactivity
const IPhoneMockup = ({ child1, child2, child3, className = '' }) => (
<div className="flex flex-row hover:cursor-pointer hover:scale-105 hoverable transition-all hover:rotate-1 duration-300">
  
{/* first phone */}
<div className={`relative opacity-70 w-32 h-[240px] md:w-64 md:h-[480px] bg-black md:rounded-[40px] rounded-[20px] scale-90 -rotate-6 p-1 md:p-2 shadow-2xl border-[4px] md:border-[8px] border-gray-800 transition-all duration-300 ${className}`}>
    {/* Top notch */}
    <div className="absolute top-1 md:top-2 left-1/2 transform -translate-x-1/2 md:w-24 w-12 md:h-3 h-1 bg-black rounded-b-[20px] md:rounded-b-xl z-10">
      <div className="w-12 h-2 bg-gray-900 mx-auto rounded-b-md"></div>
    </div>
    
    {/* Side volume buttons */}
    <div className="absolute left-[-8px] top-12 md:top-36 w-[0.5px] md:w-1 h-6 md:h-12 bg-gray-600 rounded-l"></div>
    <div className="absolute left-[-8px] top-12 md:top-48 w-[0.5px] md:w-1 h-6 md:h-8 bg-gray-600  rounded-l"></div>
    
    {/* Power button */}
    <div className="absolute right-[-8px] top-12 md:top-36 w-[0.5px] md:w-1 h-6 md:h-12 bg-gray-600  rounded-r"></div>
    
    <div className="w-full h-full bg-white rounded-[18px] md:rounded-[36px] overflow-hidden relative">
      {child1}

    </div>
</div>
{/* middle phone */}
    <div className={`relative w-32 h-[240px] md:w-64 md:h-[480px] bg-black md:rounded-[40px] rounded-[20px] p-1 md:p-2 shadow-2xl border-[4px] md:border-[8px] z-40 -mx-12 border-gray-800 transition-all duration-300 ${className}`}>
      {/* Top notch */}
      <div className="absolute top-1 md:top-2 left-1/2 transform -translate-x-1/2 md:w-24 w-12 md:h-3 h-1 bg-black rounded-b-[20px] md:rounded-b-xl z-10">
        <div className="w-12 h-2 bg-gray-900 mx-auto rounded-b-md"></div>
      </div>
  
      {/* Side volume buttons */}
      <div className="absolute left-[-8px] top-12 md:top-36 w-[0.5px] md:w-1 h-6 md:h-12 bg-gray-600  rounded-l"></div>
      <div className="absolute left-[-8px] top-12 md:top-48 w-[0.5px] md:w-1 h-6 md:h-8 bg-gray-600  rounded-l"></div>
  
      {/* Power button */}
      <div className="absolute right-[-8px] top-12 md:top-36 w-[0.5px] md:w-1 h-6 md:h-12 bg-gray-600  rounded-r"></div>
  
      <div className="w-full h-full bg-white rounded-[18px] md:rounded-[36px] overflow-hidden relative">
        {child2}
  
      </div>
  
    </div>
    {/* last phone */}
    <div className={`relative opacity-70 w-32 h-[240px] md:w-64 md:h-[480px] bg-black md:rounded-[40px] rounded-[20px] scale-90 rotate-6 p-1 md:p-2 shadow-2xl border-[4px] md:border-[8px] border-gray-800 transition-all duration-300 ${className}`}>
    {/* Top notch */}
    <div className="absolute top-1 md:top-2 left-1/2 transform -translate-x-1/2 md:w-24 w-12 md:h-3 h-1 bg-black rounded-b-[20px] md:rounded-b-xl z-10">
      <div className="w-12 h-2 bg-gray-900 mx-auto rounded-b-md"></div>
    </div>
    
    {/* Side volume buttons */}
    <div className="absolute left-[-8px] top-12 md:top-36 w-[0.5px] md:w-1 h-6 md:h-12 bg-gray-600  rounded-l"></div>
    <div className="absolute left-[-8px] top-12 md:top-48 w-[0.5px] md:w-1 h-6 md:h-8 bg-gray-600  rounded-l"></div>
    
    {/* Power button */}
    <div className="absolute right-[-8px] top-12 md:top-36 w-[0.5px] md:w-1 h-6 md:h-12 bg-gray-600  rounded-r"></div>
    
    <div className="w-full h-full bg-white rounded-[18px] md:rounded-[36px] overflow-hidden relative">
      {child3}

    </div>
</div>
</div>
);

const ComputerMockup = ({ child1, child2, child3, className = '' }) => (
  <div className={`relative w-[315px] h-[160px] md:w-[720px] md:h-[480px] bg-gray-800 rounded-lg shadow-2xl hover:rotate-1 transition-all duration-300 hover:scale-105 hoverable hover:cursor-pointer${className}`}>
    {/* Monitor stand */}
    <div className="absolute bottom-[-10px] md:bottom-[-20px] left-1/2 transform -translate-x-1/2 md:w-48 md:h-4 w-24 h-2 bg-gray-800 rounded-b-lg">
      <div className="absolute bottom-[-4px] md:bottom-[-8px] left-1/2 transform -translate-x-1/2 md:w-24 md:h-2 w-12 h-1  bg-gray-700/80 rounded-b"></div>
    </div>
    
    {/* Bezel */}
    <div className="w-full h-full bg-gray-900/70  p-[0.25rem] rounded-lg">
      <div className="w-full h-full bg-gray-900/80 rounded overflow-hidden relative">
        
        <div className="">{child1}</div>
        


      </div>
    </div>
  </div>
);

const ProjectsSection = () => {
  const [currentProject, setCurrentProject] = React.useState(
    Math.floor(projects.length / 2)
  );

  const nextProject = () => {
    setCurrentProject((currentProject + 1) % projects.length);
  };

  const previousProject = () => {
    setCurrentProject((currentProject - 1 + projects.length) % projects.length);
  };

  const handleProjectClick = (url) => {
    window.open(url, "_blank");
  };


  const Mockup = projects[currentProject].type === "app" ? IPhoneMockup : ComputerMockup;

  return (
    <div className="w-full h-screen flex flex-col items-center justify-start relative mt-0 md:mt-2 md:p-16 p-3">
      <section className="w-full h-max flex flex-col md:flex-row items-center md:justify-center sm:justify-center justify-center relative align-center md:gap-8">
        {/* Animated Mockup at the top */}
        <motion.div
          className="mb-0 md:mb-8 w-full flex justify-center md:justify-end items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          onClick={() => handleProjectClick(projects[currentProject].url)}
        >
          <Mockup

          child1={<img src = {projects[currentProject].image}></img>}
          child2={<img src = {projects[currentProject].image2}></img>}
          child3={<img src = {projects[currentProject].image3}></img>}
          onClick={() => handleProjectClick(projects[currentProject].url)}>


          </Mockup>
        </motion.div>
        <div className="relative flex justify-center md:justify-start items-center w-full px-8 gap-8 sm:mt-32 md:mt-30 mt-32 mb-24">
        <AnimatePresence>
  {projects.map((project, index) => (
    <ProjectCard 
            isNew={project.isNew}
            key={project.title}
            project={project}
            isCenter={index === currentProject}
            onClick={() => setCurrentProject(index)}
          />
        ))}
    </AnimatePresence>
        </div>
      </section>
      
      <div className="flex h-min  w-full items-center justify-center relative">
      <motion.div 
        className="flex items-center space-x-16 bg-indigo-950/60 backdrop-blur-sm rounded-full p-8 shadow-2xl border-2 border-indigo-900/50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
      >
        <motion.button
          className="text-white hover:text-indigo-400 bg-indigo-900/70 rounded-full p-2 transition-all"
          onClick={previousProject}
          whileHover={{ 
            scale: 1.1,
            backgroundColor: 'rgba(55, 48, 163, 0.5)' // indigo-900 with opacity
          }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous Project"
        >
          <ChevronLeft size={24} />
        </motion.button>
        
        <motion.h2 
          className="text-3xl font-extrabold tracking-tight 
                     text-gray-200/80
                     
                     drop-shadow-[0px_0px_12px_rgba(255,255,255,0.2)]
                     md:text-4xl"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 120, 
            damping: 10,
            delay: 0.2 
          }}
        >
          Projects
        </motion.h2>
        
        <motion.button
          className="text-white hover:text-indigo-400 bg-indigo-900/70 rounded-full p-2 transition-all"
          onClick={nextProject}
          whileHover={{ 
            scale: 1.1,
            backgroundColor: 'rgba(55, 48, 163, 0.5)' // indigo-900 with opacity
          }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next Project"
        >
          <ChevronRight size={24} />
        </motion.button>
      </motion.div>
    </div>
    </div>
  );
};

export default ProjectsSection;

const ContactSection = () => {
  const [state, handleSubmit] = useForm("movqoano");

  const socials = [
    {
      category: "LinkedIn",
      username: "Ayaan Rege",
      icon: <FaLinkedin size={24}/>,
      description: "LinkedIn",
      color: "bg-blue-800/40",
      hoverColor: "group-hover:bg-blue-800/50",
      glow: "hover:shadow-blue-500/20",
      link: "https://www.linkedin.com/in/ayaan-rege/"
    },
    {
      category: "Github",
      username: "A28R",
      icon: <FaGithub size={24}/>,
      description: "LinkedIn",
      color: "bg-blue-800/40",
      hoverColor: "group-hover:bg-blue-800/50",
      glow: "hover:shadow-blue-500/20",
      link: "https://github.com/A28R"
    },
    {
      category: "Itch.io",
      username: "ay28",
      icon: <FaItchIo size={24}/>,ption: "Telegram",
      color: "bg-purple-800/40",
      hoverColor: "group-hover:bg-purple-700/50",
      glow: "hover:shadow-purple-500/20",
      link: "https://ay28.itch.io/"
    },
    {
      category: "Email",
      username: "ayrege08@gmail.com",
      icon: <SiGmail size={24}/>,
      description: "Web application development",
      color: "bg-cyan-800/40",
      hoverColor: "group-hover:bg-cyan-700/50",
      glow: "hover:shadow-cyan-500/20",
      link: "mailto:ayrege08@gmail.com"
    },
    {
      category: "Instagram",
      username: "ayaanrege",
      icon: <FaInstagram size={24}/>,
      description: "Modern CSS framework",
      color: "bg-emerald-800/40",
      hoverColor: "group-hover:bg-emerald-700/50",
      glow: "hover:shadow-emerald-500/20",
      link: "https://www.instagram.com/ayaanrege/"
    },

  ];


  return (
    <Section>
      <div className="w-full flex md:mt-18 mt-12 h-screen md:flex-row flex-col">

        <div className="md:mr-6 md:block hidden">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-200/80">Contact me</h2>
            {state.succeeded ? (
              <div className="mt-8 py-5 px-8 rounded-md bg-green-400 bg-opacity-50 w-auto">
              <p className="text-xl font-bold text-green-300 text-center">Thanks for your message!</p>
                </div>
            ) : (
              <motion.div className="mt-8 p-8 rounded-xl md:bg-indigo-900/50 bg-indigo-900 border border-indigo-600/70 bg-opacity-50 w-96 max-w-full">
              <form onSubmit={handleSubmit}>
                <label for="name" className="font-bold text-gray-300 text-xl block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="block bg-indigo-300 focus:bg-indigo-200 w-full rounded-md border-0 text-indigo-900 shadow-sm ring-1 ring-inset ring-indigo-800 placeholder:text-gray-900 focus:ring-2 focus:ring-inset focus:ring-indigo-600 p-3"
                />
                <label
                  for="email"
                  className="font-bold text-gray-300 text-xl block mb-2 mt-8"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="block bg-indigo-300 focus:bg-indigo-200 w-full rounded-md border-0 text-indigo-900 shadow-sm ring-1 ring-inset ring-indigo-800 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 p-3"
                />
                <ValidationError
                  className="mt-1 text-red-500"
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
                <label
                  for="email"
                  className="font-bold text-gray-300 text-xl block mb-2 mt-8"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  className="h-32 block bg-indigo-300 focus:bg-indigo-200 w-full rounded-md border-0 text-indigo-900 shadow-sm ring-1 ring-inset ring-indigo-800 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 p-3"
                />
                <ValidationError
                  className="mt-1 text-red-500"
                  errors={state.errors}
                />
                <button
                  disabled={state.submitting}
                  className="bg-indigo-800/90 border border-indigo-500 text-white py-4 px-8 rounded-lg font-bold text-lg mt-16 "
                >
                  Submit
                </button>
              </form>
              </motion.div>
            )}
          
          
        </div>

        <div className="h-screen">
        
          <motion.h2 className="text-3xl md:text-5xl font-bold text-gray-200/80"
          initial={{
                        opacity: 0,
                        y: 25,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 1,
                        delay: 0.75,
                      }}
                      >
                        Socials
                      </motion.h2>
          <div className="mt-8 space-y-2 md:space-y-4">
            {socials.map((skill, index) => (
                          <a
                          href={skill.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          key={index}
                          className={`w-full md:w-[20rem]`}
                          style={{ animationDelay: `${index * 150}ms` }}
                        >
              <div className="w-full md:w-[20rem] my-3" key={index}>
              <motion.div
                      initial={{
                        opacity: 0,
                        y: 25,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 1,
                        delay: 1+ (index * .100),
                      }}
                key={index}
                className={`skill-card group relative p-6 rounded-xl md:bg-indigo-950/70 bg-indigo-950
                          border-1 border border-indigo-600/50 cursor-pointer shadow-lg
                          hover:shadow-xl hover:border-transparent hover:text-gray-300 overflow-hidden`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`absolute inset-0 transition-colors duration-300 ${skill.hoverColor}`} />
                <div className="content">
                  <div className="content flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="icon-bg w-9 h-9 rounded-lg justify-center items-center flex flex-col">
                      <div className="icon w-6 h-6 text-gray-400">
                        {skill.icon}
                      </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">
                          {skill.username}
                        </p>
                        <h3 className="font-semibold text-lg text-gray-300/80">
                          {skill.category}
                        </h3>
                    
                      </div>
                    </div>
                    <div className="external-link-icon   text-gray-400 group-hover:text-white">
                    <ExternalLink className="w-5 h-5" />
                                    </div>
                  </div>
                  
                </div>
                
              </motion.div>
              </div>
              </a>
            ))}
          </div>
        </div>


      </div>

    </Section>
  );
};