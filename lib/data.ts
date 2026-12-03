import { Briefcase, GraduationCap, Users } from "lucide-react";
import PSoftToolsFrontEnd from "@/public/PSoftToolsFrontend.png";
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
        year: "Expected May 2027",
        title: "B.S. in Computer Science",
        location: "Rensselaer Polytechnic Institute",
        description: "GPA: 3.36/4.0. Coursework: Data Structures, Algorithms, Computer Architecture & OS, Database Systems, Software Design & Documentation.",
        icon: GraduationCap
    },
    {
        year: "Mar 2026 – Aug 2026",
        title: "Factory Systems Setup Intern",
        location: "GlobalFoundries",
        description: "Engineered custom backend logic in a monolithic Django application to enforce business rules for factory verification. Designed complex Oracle SQL queries, translated technical requirements, and mentored team members.",
        icon: Briefcase
    },
    {
        year: "Sep 2023 – May 2025",
        title: "Vice President",
        location: "Coding&&Community",
        description: "Coordinated regional community events and hackathons introducing foundational computer science concepts to K-12 students. Managed student instructors and developed Python curricula to teach core programming and problem-solving fundamentals.",
        icon: Users
    }
]

export const projectsData = [
    {
        title: "Vessel",
        date: "Feb 2026 – Present",
        description: "Architected a 4-layer RESTful API in Java and Spring Boot for an iOS client. Enforced strict separation of concerns, modeled relational PostgreSQL schemas, engineered unit tests using JUnit 5, and containerized the API using Docker Compose.",
        tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Docker", "JUnit 5", "Mockito"],
        imageUrl: BarbellBenders,
        projectUrl: "https://github.com/NDViana/VesselBackend"
    },
    {
        title: "PSoft Tools",
        date: "Jan 2025 – May 2025",
        description: "Implemented Python validation logic for Hoare Triple counterexamples and built functionality to generate sample Hoare Triples for students to practice formal specification. Integrated backend features with a TypeScript frontend in an agile student team through Git workflows and peer code reviews.",
        tags: ["Python", "Git", "TypeScript"],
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
    "Linux",
    "English",
    "Spanish"
] as const;