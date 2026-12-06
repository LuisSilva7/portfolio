import React from "react";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { SiClaude } from "react-icons/si";
import ProjectInfo from "../components/projectPage/ProjectInfo";
import taskly1 from "../assets/images/projects/taskly/taskly.png";
import taskly2 from "../assets/images/projects/taskly/login.png";
import taskly3 from "../assets/images/projects/taskly/projects.png";
import movieVerse1 from "../assets/images/projects/movieVerse/movieverse.png";
import movieVerse2 from "../assets/images/projects/movieVerse/movies.png";
import movieVerse3 from "../assets/images/projects/movieVerse/cart.png";
import aiKb1 from "../assets/images/projects/aiKnowledgeBase/overview.svg";
import aiKb2 from "../assets/images/projects/aiKnowledgeBase/save-flow.svg";
import aiKb3 from "../assets/images/projects/aiKnowledgeBase/agents.svg";
import parkTub1 from "../assets/images/projects/parkTub/home.jpg";
import parkTub2 from "../assets/images/projects/parkTub/home2.jpg";
import parkTub3 from "../assets/images/projects/parkTub/payments.jpg";
import java from "../assets/images/skills/java.png";
import springboot from "../assets/images/skills/springboot.png";
import postgresql from "../assets/images/skills/postgresql.png";
import html from "../assets/images/skills/html.png";
import css from "../assets/images/skills/css.png";
import vue from "../assets/images/skills/vue.png";
import docker from "../assets/images/skills/docker.png";
import mysql from "../assets/images/skills/mysql.png";
import react from "../assets/images/skills/react.png";
import python from "../assets/images/skills/python.png";
import github from "../assets/images/skills/github.png";
import mapsapi from "../assets/images/skills/mapsapi.png";
import stripe from "../assets/images/skills/stripe.png";
import kafka from "../assets/images/skills/kafka.png";
import niop from "../assets/images/skills/niop.png";

const projectData = {
  1: {
    id: 1,
    title: "Taskly",
    images: [taskly1, taskly2, taskly3],
    technologies: [
      { name: "Java", image: java },
      { name: "Springboot", image: springboot },
      { name: "PostgreSQL", image: postgresql },
      { name: "Html", image: html },
      { name: "Css", image: css },
      { name: "Vue", image: vue },
      { name: "Docker", image: docker },
    ],
    points: [
      "Built using Java, Spring Boot, and PostgreSQL for an efficient backend, incorporating JWT for authentication and WebSockets for real-time communication.",
      "Developed a responsive frontend using Vue.js, HTML, and CSS to ensure a user-friendly experience.",
      "Utilized Docker to containerize the frontend and backend, streamlining deployment and incorporating CI/CD concepts.",
    ],
    github: "https://github.com/LuisSilva7/taskly-project",
  },
  2: {
    id: 2,
    title: "MovieVerse",
    images: [movieVerse1, movieVerse2, movieVerse3],
    technologies: [
      { name: "Java", image: java },
      { name: "Springboot", image: springboot },
      { name: "Stripe", image: stripe },
      { name: "MySQL", image: mysql },
      { name: "Html", image: html },
      { name: "Css", image: css },
      { name: "React", image: react },
      { name: "Docker", image: docker },
    ],
    points: [
      "Built using Java, Spring Boot, and MySQL for backend processes, integrating Stripe for payment processing and JWT for user authentication.",
      "Developed the frontend with React, HTML, and CSS, utilizing React's component-based architecture for efficient development.",
      "Used Docker to containerize the application, streamlining deployment, providing hands-on experience in building full-stack applications.",
    ],
    github: "https://github.com/LuisSilva7/movieVerse-project",
  },
  4: {
    id: 4,
    title: "ParkTub",
    images: [parkTub1, parkTub2, parkTub3],
    technologies: [
      { name: "Java", image: java },
      { name: "Springboot", image: springboot },
      { name: "Stripe", image: stripe },
      { name: "Kafka", image: kafka },
      { name: "Niop", image: niop },
      { name: "MySQL", image: mysql },
      { name: "Html", image: html },
      { name: "Css", image: css },
      { name: "React", image: react },
      { name: "MapsApi", image: mapsapi },
      { name: "Docker", image: docker },
    ],
    points: [
      "Developed using a microservices architecture with a backend built in Java, Spring Boot, and MySQL, incorporating Stripe for payment processing.",
      "Utilized the NIoP solution from Neadvance for automatic license plate recognition, with Kafka and SSE for real-time parking availability.",
      "Created a responsive frontend using React, HTML, and CSS, and integrated the Google Maps API for location visualization.",
    ],
    github: "https://github.com/LuisSilva7/parkTub-project",
  },
  5: {
    id: 5,
    title: "AI Knowledge Base",
    images: [aiKb1, aiKb2, aiKb3],
    technologies: [
      { name: "Python", image: python },
      { name: "Claude Code", icon: SiClaude, color: "#D97757" },
      { name: "GitHub", image: github },
    ],
    points: [
      "A personal AI assistant and knowledge base built with Claude Code, used every day to manage notes, plans, reminders and research on desktop and mobile.",
      "Specialised AI agents and reusable skills handle recurring tasks, such as summarising videos and researching topics on the web, with web-research agents kept isolated from personal data.",
      "A tested Python CLI and automation hooks validate every change, scan for secrets and keep everything in sync between devices through GitHub.",
    ],
  },
};

const ProjectPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { id } = useParams();
  const project = projectData[id];

  if (!project) {
    return <p>Project not found</p>;
  }

  return (
    <>
      <ProjectInfo project={project} />
    </>
  );
};

export default ProjectPage;
