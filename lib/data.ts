import { Briefcase } from "lucide-react";
import PSoftToolsFrontEnd from "@/public/PSoftToolsFrontend.png";
import racetrack_padded_gif from "@/public/racetrack_padded_final.gif";
import racetrack_padded_static from "@/public/racetrack_padded_static.png";
import BarbellBenders from "@/public/BarbellBenders.png";

export const links = [
    {
        name: "Home",
        hash: "#home",
    },
    {
        name: "About",
        hash: "#about",
    },
    {
        name: "Projects",
        hash: "#projects",
    },
    {
        name: "Skills",
        hash: "#skills",
    },
    {
        name: "Experience",
        hash: "#experience",
    },
    {
        name: "Contact",
        hash: "#contact",
    },
]

export const experience = [
    {
        year: "2026",
        title: "Factory Systems Setup Intern",
        location: "GlobalFoundries",
        description: "Engineered custom backend logic in a monolithic Django application to enforce business rules for factory verification. Designed complex Oracle SQL queries, translated technical requirements, and mentored team members.",
        icon: Briefcase
    }
]

export const projectsData = [
    {
        title: "Vessel",
        description: "Architected a 4-layer RESTful API in Java and Spring Boot for an iOS client. Enforced strict separation of concerns, modeled relational PostgreSQL schemas, engineered unit tests using JUnit 5, and containerized the API using Docker Compose.",
        tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Docker", "JUnit 5", "Mockito"],
        imageUrl: BarbellBenders,
        projectUrl: "https://github.com/NDViana/Barbell-Benders-Backend"
    },
    {
        title: "PSoft Tools",
        description: "Collaborated in an agile student team to maintain an educational software platform teaching formal specification in Java. Implemented validation logic for Hoare Triple counterexamples and participated in peer code reviews.",
        tags: ["Java", "Git", "React", "TypeScript", "Python"],
        imageUrl: PSoftToolsFrontEnd,
        projectUrl: "https://github.com/tolmiery/PSoft-Tools"
    }
]

export const skillsData = [
    "Java",
    "Python",
    "SQL (Oracle, PostgreSQL)",
    "Spring Boot",
    "Spring Data JPA",
    "Django",
    "JUnit 5",
    "Mockito",
    "REST",
    "Docker",
    "Git",
    "Linux"
] as const;