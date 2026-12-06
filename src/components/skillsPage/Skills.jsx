import React from "react";
import {
  SiAmazonwebservices,
  SiGithubactions,
  SiClaude,
  SiGithubcopilot,
  SiTypescript,
  SiNextdotjs,
  SiAngular,
} from "react-icons/si";
import styles from "./skills.module.css";
import javaImage from "../../assets/images/skills/java.png";
import quarkusImage from "../../assets/images/skills/quarkus.png";
import springbootImage from "../../assets/images/skills/springboot.png";
import kafkaImage from "../../assets/images/skills/kafka.png";
import dockerImage from "../../assets/images/skills/docker.png";
import githubImage from "../../assets/images/skills/github.png";
import postgresqlImage from "../../assets/images/skills/postgresql.png";
import mysqlImage from "../../assets/images/skills/mysql.png";
import pythonImage from "../../assets/images/skills/python.png";
import sqlImage from "../../assets/images/skills/sql.png";
import javascriptImage from "../../assets/images/skills/javascript.png";
import reactImage from "../../assets/images/skills/react.png";
import goImage from "../../assets/images/skills/go.png";

// A skill shows its PNG logo (image) or, when there is none, a brand icon (icon + color).
const skillCategories = [
  {
    category: "Backend",
    skills: [
      { image: javaImage, name: "Java", description: "Main Language" },
      { image: quarkusImage, name: "Quarkus", description: "Cloud-Native Java" },
      {
        image: springbootImage,
        name: "Spring Boot",
        description: "Java Framework",
      },
      { image: kafkaImage, name: "Kafka", description: "Event Streaming" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      {
        icon: SiAmazonwebservices,
        color: "#FF9900",
        name: "AWS",
        description: "Cloud Platform",
      },
      { image: dockerImage, name: "Docker", description: "Containerization" },
      {
        icon: SiGithubactions,
        color: "#2088FF",
        name: "GitHub Actions",
        description: "CI/CD Pipelines",
      },
      { image: githubImage, name: "GitHub", description: "Version Control" },
    ],
  },
  {
    category: "Databases",
    skills: [
      {
        image: postgresqlImage,
        name: "PostgreSQL",
        description: "Relational Database",
      },
      { image: mysqlImage, name: "MySQL", description: "Relational Database" },
    ],
  },
  {
    category: "AI",
    skills: [
      {
        icon: SiClaude,
        color: "#D97757",
        name: "Claude Code",
        description: "AI Coding Agent",
      },
      {
        icon: SiGithubcopilot,
        color: "#FFFFFF",
        name: "GitHub Copilot",
        description: "AI Pair Programmer",
      },
    ],
  },
  {
    category: "Other Languages & Frontend",
    skills: [
      {
        image: pythonImage,
        name: "Python",
        description: "Scripting & Automation",
      },
      { image: sqlImage, name: "SQL", description: "Database Queries" },
      {
        image: javascriptImage,
        name: "JavaScript",
        description: "Web Development",
      },
      {
        icon: SiTypescript,
        color: "#3178C6",
        name: "TypeScript",
        description: "Typed JavaScript",
      },
      { image: reactImage, name: "React", description: "Frontend Library" },
      {
        icon: SiNextdotjs,
        color: "#FFFFFF",
        name: "Next.js",
        description: "React Framework",
      },
      {
        icon: SiAngular,
        color: "#DD0031",
        name: "Angular",
        description: "Frontend Framework",
      },
      { image: goImage, name: "Go", description: "Systems Language" },
    ],
  },
];

const SkillSet = () => {
  return (
    <section className={styles.skillSetSection}>
      <div className={styles.skillSetContent}>
        <h2 className={styles.title}>Skill Set</h2>
        <p className={styles.introduction}>
          These are the technologies I use at work and in my own projects, with
          a focus on backend development and AI-assisted engineering.
        </p>
        {skillCategories.map((category, index) => (
          <div key={index}>
            <h3 className={styles.categoryTitle}>{category.category}</h3>
            <div className={styles.skillsGrid}>
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className={styles.skillCard}>
                  {skill.image ? (
                    <img
                      src={skill.image}
                      alt={skill.name}
                      className={styles.skillImage}
                    />
                  ) : (
                    <skill.icon
                      className={styles.skillIcon}
                      style={{ color: skill.color }}
                      role="img"
                      aria-label={skill.name}
                    />
                  )}
                  <div className={styles.skillInfo}>
                    <h3 className={styles.skillName}>{skill.name}</h3>
                    <p className={styles.skillDescription}>
                      {skill.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillSet;
