/*
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to update your website.
 *  Wrap text in **double asterisks** to make it bold.
 *  Bullets starting with "TODO" are hidden on the site.
 * ============================================================
 */
window.PORTFOLIO = {
  name: "Pranav Joshi",
  title: "Backend Software Engineer · Consultant at Avaali Solutions",
  tagline: "I build scalable Java and Spring Boot services for enterprise platforms. Currently working on Velocious, a Source-to-Pay procurement automation platform.",
  location: "Bengaluru, India",
  status: "", // short badge above your name, e.g. "Open to opportunities" — leave "" to hide it

  links: {
    email: "pranavajoshim@gmail.com",
    phone: "+91 78926 34195", // shown publicly on the site — set to "" to hide it
    linkedin: "https://www.linkedin.com/in/pranav-joshi-2621b4228",
    github: "https://github.com/Malachirag",
    resume: "assets/Pranav_Joshi_Resume.pdf" // replace the PDF in site/assets/ to update — set "" to hide the button
  },

  statsTitle: "Career highlights",
  stats: [
    { value: "2+", label: "Years in backend engineering" },
    { value: "100K+", label: "Daily transactions handled by APIs I built" },
    { value: "4", label: "Production go-lives delivered" },
    { value: "200+", label: "Change requests shipped to live systems" }
  ],

  hobbies: [
    { icon: "bus", name: "Bus & Truck Enthusiast", description: "I follow commercial vehicles closely, from bus and truck models to their engineering and the routes they run." },
    { icon: "leaf", name: "Gardening", description: "I enjoy growing plants at home. It is a calm, patient counterbalance to debugging production systems." }
  ],

  about: [
    "I am a Backend Software Engineer, currently working as a Consultant at **Avaali Solutions** in Bengaluru. I build backend services for **Velocious**, a multi-tenant, enterprise Source-to-Pay (S2P) procurement automation platform, using Java, Spring Boot, JPA and MySQL.",
    "Before this, I spent over two years at **LCode Technologies** developing a **Digital Banking Solution** that processed **100,000+ transactions per day**. I implemented it for **4 banking clients**, including onsite delivery in Zambia, and shipped **200+ change requests** on live systems.",
    "I enjoy designing reliable, well-structured services and I am continuously expanding my skills in cloud, event-driven architecture and AWS."
  ],

  skills: [
    { group: "Languages", items: ["Java 8+", "SQL", "PL/SQL", "Python"] },
    { group: "Frameworks", items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Spring Kafka", "Hibernate"] },
    { group: "Architecture", items: ["Microservices", "Event-Driven Architecture", "RESTful APIs", "Distributed Systems", "Design Patterns"] },
    { group: "Messaging & Security", items: ["Apache Kafka", "Keycloak", "Swagger / OpenAPI"] },
    { group: "Databases", items: ["Oracle", "PostgreSQL", "MySQL", "Query Optimization"] },
    { group: "Cloud & DevOps", items: ["AWS", "Docker", "GitHub Actions", "Maven", "Apache Tomcat", "Linux"] },
    { group: "Tools & Practices", items: ["Git", "Postman", "JIRA", "Agile / Scrum", "Root Cause Analysis"] }
  ],

  experience: [
    {
      role: "Consultant – Backend Developer",
      company: "Avaali Solutions Pvt. Ltd.",
      period: "Nov 2026 – Present",
      location: "Bengaluru",
      points: [
        "Develop backend services for **Velocious**, an enterprise Source-to-Pay (S2P) procurement automation platform.",
        "Build and enhance scalable, multi-tenant enterprise applications using Java, Spring Boot, JPA and MySQL.",
        "TODO: add 1–2 concrete achievements here as you ship them."
      ],
      tech: ["Java", "Spring Boot", "JPA", "MySQL", "AWS"]
    },
    {
      role: "Software Engineer",
      company: "LCode Technologies Pvt. Ltd.",
      period: "Jul 2024 – Sep 2026",
      location: "Mangaluru, with onsite delivery in Zambia and Bengaluru",
      points: [
        "Implemented the **Digital Banking Solution** for **4 banking clients**, owning the full lifecycle from requirements to go-live.",
        "Implemented and deployed **200+ change requests** on live banking systems.",
        "Built secure REST APIs with Spring Boot and Spring MVC connecting core banking to digital channels handling **100,000+ transactions per day**.",
        "Engineered the **Bulk File Upload** feature, a modular batch-processing engine for bulk fund transfers, designed for fault isolation and scale.",
        "Developed transaction-monitoring workflows for **FRM (Fraud Risk Management)**, integrating a rules-based risk engine.",
        "Optimized Oracle PL/SQL queries through execution-plan analysis and indexing, reducing database load.",
        "Resolved a critical production outage and delivered **zero-downtime releases** using GitHub Actions and Maven."
      ],
      tech: ["Java", "Spring Boot", "Oracle", "REST", "Tomcat", "GitHub Actions"]
    }
  ],

  projects: [
    {
      featured: true,
      name: "Digital Banking Solution",
      type: "Professional · LCode Technologies",
      description: "A digital banking platform that connects core banking systems to internet and mobile banking channels. I implemented it end to end for **4 banking clients** in India and Zambia, from requirement analysis to go-live, and it processes **100,000+ transactions per day** in production.",
      features: [
        {
          name: "Bulk File Upload",
          tag: "Major feature",
          description: "Customers upload a single file to transfer funds to many accounts at once. Built as a modular batch-processing engine with file validation, fault isolation and scalable processing."
        },
        {
          name: "FRM – Fraud Risk Management",
          tag: "Security",
          description: "Transaction-monitoring workflows integrated with a rules-based risk engine to detect and stop suspicious transactions before they are processed."
        },
        {
          name: "Channel APIs",
          tag: "Integration",
          description: "Secure REST APIs between core banking and digital channels, with JSON and XML validation, mapping and Swagger (OpenAPI) documentation."
        }
      ],
      tech: ["Java", "Spring Boot", "Spring MVC", "Oracle PL/SQL", "REST", "Swagger", "Apache Tomcat", "GitHub Actions"],
      link: ""
    },
    {
      name: "Kafka Event-Driven Application",
      type: "Personal Project",
      description: "A Spring Boot application that publishes create, update and delete events to Apache Kafka, processed asynchronously by consumer groups. Kafka runs in Docker for a reproducible local setup.",
      tech: ["Spring Boot", "Spring Kafka", "PostgreSQL", "Docker"],
      link: "https://github.com/Malachirag"
    },
    {
      name: "Portfolio on AWS",
      type: "Personal Project",
      description: "This website, hosted on Amazon S3 behind CloudFront, with a serverless visitor counter built on API Gateway, Lambda and DynamoDB, and deployed through GitHub Actions.",
      tech: ["S3", "CloudFront", "Lambda", "DynamoDB"],
      link: "https://github.com/Malachirag"
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      school: "Mangalore Institute of Technology and Engineering (MITE), Moodbidri, Karnataka",
      period: "2020 – 2024",
      detail: "CGPA: 8.74 / 10"
    }
  ],

  certifications: [
    { name: "AWS Cloud Quest Badge", issuer: "Amazon Web Services" }
  ],

  // Visitor counter API (filled in after the AWS Lambda step). Leave "" for now.
  visitorApi: ""
};
