import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "RadiantX Technologies Pvt. Ltd.",
    period: "Oct 2025 – Present",
    description:
      "Working as a full stack developer, building and maintaining web applications with a focus on clean UI, efficient backend logic, and scalable architecture.",
    highlights: [
      "Developing full-stack features using Angular and Node.js",
      "Building and integrating RESTful APIs",
      "Working with MySQL for data management",
      "Collaborating closely with frontend and backend teams",
    ],
  },
  {
    title: "Backend Engineer Intern",
    company: "RadiantX Technologies Pvt. Ltd.",
    period: "Feb 2025 – Sep 2025",
    description:
      "Contributed to backend development by building and optimizing RESTful services while learning industry best practices.",
    highlights: [
      "Developed RESTful APIs using Node.js and MySQL",
      "Assisted in debugging and performance optimization",
      "Participated in code reviews to maintain code quality",
      "Worked closely with frontend teams for API integration",
    ],
  },
  {
    title: "Android App Development Intern",
    company: "Mindscript",
    period: "2024",
    description:
      "Gained hands-on experience in Android application development with a focus on UI implementation and app workflows.",
    highlights: [
      "Worked on Android UI components and layouts",
      "Learned mobile app architecture and development lifecycle",
    ],
  },
  {
    title: "Cybersecurity Virtual Intern",
    company: "Virtual Internship Program",
    period: "2024",
    description:
      "Learned cybersecurity fundamentals, common vulnerabilities, and secure system practices through guided training.",
    highlights: [
      "Understood basic cybersecurity concepts and threats",
      "Learned best practices for secure applications",
    ],
  },
  {
    title: "Bachelor of Engineering – Computer Science",
    company: "University of Mumbai",
    period: "2021 – 2025",
    description:
      "Built strong foundations in computer science, software development, and problem-solving through coursework and projects.",
    highlights: [
      "Studied programming, databases, and software engineering",
      "Worked on academic and personal projects",
    ],
  },
];



export const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            Work Experience
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
            My <span className="gradient-text">journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary/20" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className={`relative grid md:grid-cols-2 gap-8 ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 z-10" />

                {/* Content */}
                <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}>
                  <div className="glass-card-hover p-6">
                    <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <div className="p-2 rounded-lg bg-primary/10 text-primary md:order-last">
                        <Briefcase size={20} />
                      </div>
                      <span className="text-sm text-primary font-medium">{exp.period}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{exp.company}</p>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      {exp.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2 py-1 text-xs rounded bg-muted text-muted-foreground"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className={`hidden md:block ${index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
