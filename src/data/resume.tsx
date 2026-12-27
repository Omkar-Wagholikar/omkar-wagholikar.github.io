import { Icons } from "@/components/icons";
import {
    FlaskConicalIcon,
    HomeIcon,
    NotebookIcon,
    BookUserIcon,
} from "lucide-react";

export const DATA = {
    name: "Omkar Wagholikar",
    initials: "OW",
    url: "https://github.com/Omkar-Wagholikar",
    location: "Pune, Maharashtra",
    locationLink: "https://www.google.com/maps/place/pune",
    description:
        "22 year old Backend Software Engineer at Intangles. I enjoy backend, data engineering, and building things that touch real systems — from event-driven cloud pipelines to RAG packages.",
    summary:
        "I'm a **Software Engineer** at **Intangles**, working on backend systems. I took an event consumer to **4x** throughput with **Redis**-cached short-circuiting, led the org-wide **OpenTelemetry** rollout, and tune **TimescaleDB**. Before that, I built **C#** services and AWS ingestion pipelines at **NiCE**.\n\nI mostly write **Python, Java, TypeScript and C#** across **Django, React, Kafka** and **Airflow/BigQuery**, and explore lower-level work in **Rust** and **C**. I also built **BRAGS**, a published Python package for on-device RAG.\n\nOutside work: reading, astronomy and some graphic design. I contribute to open source, enter hackathons, and spoke at **FOSS United Pune** on Unix file descriptors and PTY internals.",
    avatarUrl: "/me.jpg",
    skills: [
        "Java",
        "Python",
        "JavaScript",
        "TypeScript",
        "C#",
        "Django",
        "DRF",
        "React",
        "Node.js",
        "Celery",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
        "Docker",
        "Kafka",
        "RabbitMQ",
        "Elastic Search",
        "Airflow",
        "DBT",
        "BigQuery",
        "GCS",
        "AWS Bedrock",
        "OpenTelemetry",
        "Distributed Tracing",
        "Claude Code",
        "GitHub Copilot",
    ],
    iconCloud: [
        "python",
        "javascript",
        "typescript",
        "django",
        "react",
        "nodedotjs",
        "celery",
        "postgresql",
        "mongodb",
        "mysql",
        "redis",
        "docker",
        "apachekafka",
        "rabbitmq",
        "elasticsearch",
        "apacheairflow",
        "dbt",
        "googlebigquery",
        "googlecloud",
        "opentelemetry",
        "git",
        "github",
        "linux",
    ],
    navbar: [
        { href: "/", icon: HomeIcon, label: "Home" },
        { href: "/labs/", icon: FlaskConicalIcon, label: "Labs" },
        {
            href: "https://medium.com/@Omkar-Wagholikar",
            icon: NotebookIcon,
            label: "Blog",
        },
        { href: "/resume.pdf", icon: BookUserIcon, label: "Resume" },
    ],
    contact: {
        email: "omkarrwagholikar@gmail.com",
        social: {
            GitHub: {
                name: "GitHub",
                url: "https://github.com/Omkar-Wagholikar",
                icon: Icons.github,
                navbar: true,
            },
            LinkedIn: {
                name: "LinkedIn",
                url: "https://linkedin.com/in/omkar-wagholikar",
                icon: Icons.linkedin,
                navbar: true,
            },
            X: {
                name: "X",
                url: "https://x.com/",
                icon: Icons.x,
                navbar: false,
            },
            Email: {
                name: "Send Email",
                url: "mailto:omkarrwagholikar@gmail.com",
                icon: Icons.email,
                navbar: true,
            },
        },
    },

    work: [
        {
            company: "Intangles: Fleet Management Software",
            href: "https://www.intangles.ai/",
            badges: [],
            location: "Pune",
            title: "Backend Software Development Engineer",
            logoUrl: "/Intangles.png",
            links: [],
            tags: ["Redis","OpenTelemetry","TimescaleDB"],
            bullets: [
                "**4x throughput** on the most-used event consumer",
                "Led the org-wide **OpenTelemetry** rollout",
                "Cut redundant reads, shipped **TimescaleDB** fixes",
            ],
            details: [
                "**Boosted throughput by 4x** for the org's most-used event consumer, using a **Redis-cached short-circuit** and a heuristics-based approach with **push invalidation** to minimize redundant compute.",
                "Owned the **end-to-end OpenTelemetry rollout**, establishing the entire org's **observability baseline**.",
                "Drove a **platform stability initiative on TimescaleDB**: profiled consumption patterns, cut redundant reads and double-count queries, and shipped several **database optimizations**.",
            ],
            start: "June 2026",
            end: "Present",
            description:
                "Boosted throughput by 4x for the org's most-used event consumer using a Redis-cached short-circuit and a heuristics-based approach with push invalidation to minimize redundant compute. Owned the end-to-end OpenTelemetry rollout, establishing the entire org's observability baseline. Drove a platform stability initiative on TimescaleDB: profiled consumption patterns, cut redundant reads and double-count queries, and shipped several database optimizations.",
        },
        {
            company: "NiCE Ltd",
            href: "https://www.nice.com",
            badges: [],
            location: "Pune",
            title: "Associate Software Development Engineer",
            logoUrl: "/nice.png",
            tags: ["C#", "SharePoint", "Knowledge Hub", "AWS", "Bedrock"],
            links: [
                {
                    label: "SharePoint v2 connector docs",
                    href: "https://help.nicecxone.com/content/knowledgehub/customknowledge/sharepointv2connector.htm",
                },
                {
                    label: "Knowledge Hub",
                    href: "https://www.nice.com/interactive-product-tours/knowledge-hub",
                },
            ],
            bullets: [
                "Owned the **SharePoint v2 connector** end to end",
                "Debugged the **Knowledge Hub** core code",
                "Sped up critical **C#** backend paths",
                "Fixed an infinite **DLQ** reprocessing loop",
                "Built checkpointed ingestion on **AWS**",
            ],
            details: [
                "**Owned the SharePoint v2 connector end to end**: development, architecture and release of the CXone Knowledge Hub connector that syncs SharePoint pages, lists and document libraries into knowledge bases.",
                "Did extensive **debugging of the underlying Knowledge Hub code**, tracing and fixing problems in the platform the connectors run on.",
                "**Optimized core backend application logic in C#**, improving performance and reliability of critical paths.",
                "**Fixed an infinite reprocessing issue in the DLQ** by debugging and correcting routing logic to prevent retries.",
                "Designed **document ingestion pipelines** with checkpointing, batch processing, and retry/failure handling, using **AWS Bedrock, Lambda, and Batch** for scalable, event-driven solutions.",
            ],
            start: "July 2025",
            end: "May 2026",
            description:
                "Owned the development, architecture and release of the SharePoint v2 connector for the CXone Knowledge Hub, and did extensive debugging of the underlying Knowledge Hub code. Optimized core backend application logic in C#, improving performance and reliability of critical paths. Fixed an infinite reprocessing issue in the DLQ by debugging and correcting routing logic to prevent unwanted retries. Designed document ingestion pipelines with checkpointing, batch processing, retry logic, and failure handling. Leveraged AWS services like Bedrock, Lambda, and Batch to build scalable, event-driven cloud solutions.",
        },
        {
            company: "Pune Knowledge Cluster",
            href: "https://pkc.org.in/",
            badges: [],
            location: "Pune",
            title: "Project Assistant",
            logoUrl: "/pkc.png",
            links: [],
            tags: ["Azure","React","Django"],
            bullets: [
                "Built a **national-level** data-challenge platform",
                "Large-upload pipeline on **Azure**",
            ],
            details: [
                "**Architected and deployed a full-stack platform** for a national-level data challenge competition.",
                "Designed a **scalable submission pipeline** handling large user file uploads via **Azure object storage**.",
                "Created **internal tools** for communication, contact registration, and workflow automation.",
            ],
            start: "October 2024",
            end: "February 2025",
            description:
                "Architected and deployed a full-stack platform for a national-level data challenge competition. Built the frontend in React and the backend in Django REST Framework with secure token-based auth. Designed a scalable submission pipeline handling large user file uploads via Azure object storage, and created internal tools for communication, contact registration, and workflow automation.",
        },
        {
            company: "General Mills India",
            href: "https://www.generalmills.com/",
            badges: [],
            location: "Mumbai",
            title: "Software Engineering Intern, Digital and Technology",
            logoUrl: "/generalmills.png",
            links: [],
            tags: ["BigQuery","DBT","Airflow","GCP"],
            bullets: [
                "File-ingestion project on **BigQuery**",
                "**DBT** quality checks in Airflow",
            ],
            details: [
                "Worked with the Data Engineering team on a commercial **File Data Ingestion** project utilizing **BigQuery**.",
                "Established **standardized procedures** for incoming file management via shared mailbox and GCP Buckets.",
                "Executed the FDI process with **data quality checks using DBT**, integrated into **Airflow DAGs**.",
            ],
            start: "June 2024",
            end: "August 2024",
            description:
                "Worked with the Data Engineering team on a commercial File Data Ingestion project utilizing BigQuery. Established standardized procedures for incoming file management via shared mailbox and GCP Buckets. Executed the FDI process with data quality checks using DBT, integrated into Airflow DAGs.",
        },
        {
            company: "Pune Knowledge Cluster",
            href: "https://pkc.org.in/",
            badges: [],
            location: "Pune",
            title: "Research Associate",
            logoUrl: "/pkc.png",
            links: [],
            tags: ["Docker","Elasticsearch","DRF","RAG"],
            bullets: [
                "Government project on Docker, Elasticsearch, DRF",
                "Built a **RAG** retrieval system",
            ],
            details: [
                "Developed solutions for a **Central Government problem statement** using Docker, Elastic Search, and DRF.",
                "Led the **full project lifecycle** from requirement analysis to system design, development, and deployment.",
                "Implemented a **custom Information Retrieval System using RAG** to assist social healthcare workers.",
            ],
            start: "November 2023",
            end: "February 2024",
            description:
                "Developed solutions for a Central Government problem statement using Docker, Elastic Search, and DRF. Led the full project lifecycle from requirement analysis to system design, development, and deployment. Implemented a custom Information Retrieval System using RAG to assist social healthcare workers.",
        },
    ],
    education: [
        {
            school: "BITS Pilani, Work Integrated Learning Programmes (WILP)",
            href: "https://www.bits-pilani-wilp.ac.in",
            degree: "Master's in Artificial Intelligence and Machine Learning",
            logoUrl: "/bits.svg",
            start: "October 2026",
            end: "October 2028",
        },
        {
            school: "Pune Institute of Computer Technology",
            href: "https://pict.edu",
            degree: "Bachelor of Engineering (B.E.) in Computer Engineering (Hons. Data Science and Visualization) — CGPA: 8.8",
            logoUrl: "/pict.jpg",
            start: "July 2021",
            end: "July 2025",
        },
    ],
    projects: [
        // NightJournal
        {
            title: "NightJournal",
            href: "https://github.com/Omkar-Wagholikar/NightJournal",
            dates: "2026",
            active: true,
            description:
                "Offline-first Android journaling app that runs on-device inference for voice transcription, mood detection, and calendar event extraction — no network, no cloud, no API keys.",
            technologies: ["Kotlin", "Room", "whisper.cpp", "llama.cpp", "LiteRT-LM"],
            links: [
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/NightJournal",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/nightjournal.svg",
            video: "",
        },
        // mavis
        {
            title: "Project MAVIS",
            href: "https://github.com/Project-MAVIS/MAVIS",
            dates: "BE Project, 2024 - 2025",
            active: true,
            description:
                "Media authenticity system that signs images at capture with RSA-signed, hardware-backed device hashes and verifies them through a dual-channel scheme (EXIF metadata + embedded QR watermark) that degrades gracefully when metadata is stripped.",
            technologies: ["Python", "FastAPI", "Gradio", "OpenCV", "PyWavelets"],
            links: [
                {
                    type: "Source",
                    href: "https://github.com/Project-MAVIS/MAVIS",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/mavis.png",
            video: "",
        },
        // brags
        {
            title: "BRAGS: Build your own RAGs",
            href: "https://pypi.org/project/brags/",
            dates: "2024 - Present",
            active: true,
            description:
                "CLI + Python package for spinning up custom RAG pipelines, with a live-syncing file watcher, hallucination checking, and an MCP server for Claude Code.",
            technologies: ["Python", "Go", "FAISS", "Chroma", "tree-sitter", "MCP", "RAG"],
            links: [
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/brags",
                    icon: <Icons.github className="size-3" />,
                },
                {
                    type: "Website",
                    href: "https://pypi.org/project/brags/",
                    icon: <Icons.globe className="size-3" />,
                },
            ],
            image: "/brags.png",
            video: "",
        },
        // cloud drive
        {
            title: "Cloudrive",
            href: "https://github.com/Omkar-Wagholikar/Cloudrive",
            dates: "2026",
            active: true,
            description:
                "Self-hosted, Google Drive-style storage system with a Go backend built for low-RAM ARM devices and a native Android client with offline music playback.",
            technologies: ["Go", "Kotlin", "Jetpack Compose", "SQLite", "SeaweedFS", "Kafka", "Media3"],
            links: [
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/Cloudrive",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/clouddrive.png",
            video: "",
        },
        // termion
        {
            title: "Termion: Terminal Emulator",
            href: "https://github.com/Omkar-Wagholikar/Termion",
            dates: "2025",
            active: true,
            description:
                "Terminal emulator built from scratch on PTY and egui, with ANSI escape parsing, non-blocking I/O, and command history.",
            technologies: ["Rust", "egui", "nix", "PTY"],
            links: [
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/Termion",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/termion.png",
            video: "",
        },
        // myDb
        {
            title: "myDb",
            href: "https://github.com/Omkar-Wagholikar/myDb",
            dates: "2026",
            active: true,
            description:
                "SQLite-inspired database engine built from scratch in Rust, with a REPL, disk-backed pager, and rows stored in a B-tree paged in fixed 4KB blocks.",
            technologies: ["Rust", "SQLite", "B-tree"],
            links: [
                {
                    type: "Try it",
                    href: "/labs/mydb/",
                    icon: <FlaskConicalIcon className="size-3" />,
                },
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/myDb",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/mydb.svg",
            video: "",
        },
        // orbital8
        {
            title: "Orbital8: SIMD Gravity Simulator",
            href: "https://github.com/Omkar-Wagholikar/Orbital8",
            dates: "2026",
            active: true,
            description:
                "AVX2 SIMD-accelerated N-body gravity simulator capped at exactly 8 bodies, one vectorized pass per frame, rendered live with raylib.",
            technologies: ["C", "AVX2", "SIMD", "raylib"],
            links: [
                {
                    type: "Try it",
                    href: "/labs/orbital8/",
                    icon: <FlaskConicalIcon className="size-3" />,
                },
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/Orbital8",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/orbital8.png",
            video: "",
        },
        // Edunexus
        {
            title: "EduNexus",
            href: "https://github.com/Omkar-Wagholikar/EduNexus.git",
            dates: "2024 - 2025",
            active: true,
            description:
                "Academic file-sharing platform with hybrid lexical + semantic search over PDFs, slides, and docs, plus OCR and LLM summaries.",
            technologies: [
                "Django",
                "React",
                "TypeScript",
                "Celery",
                "Firebase",
                "pgvector",
                "PostgreSQL",
                "Tailwind CSS",
            ],
            links: [
                {
                    type: "Source",
                    href: "https://github.com/Omkar-Wagholikar/EduNexus.git",
                    icon: <Icons.github className="size-3" />,
                },
            ],
            image: "/edunexus.png",
            video: "",
        }
    ],
    hackathons: [
        {
            title: "FOSS United Pune",
            type: "Speaker",
            dates: "April 2026",
            position: "Speaker",
            location: "Pune",
            description:
                "Spoke on Unix file descriptors and PTY internals at FOSS United Pune.",
            image: "/fossunited.png",
            links: [
                {
                    title: "Talk Page",
                    icon: <Icons.globe className="size-3" />,
                    href: "https://fossunited.org/c/pune/2026-march/cfp/38r9ib8ar8",
                },
            ],
        },
        {
            title: "Impetus and Concepts 2025",
            type: "Project Competition",
            dates: "2025",
            position: "1st Prize 🥇",
            location: "PICT, Pune",
            description:
                "Winner at PICT InC' 2025 with a project on media provenance and authenticity verification.",
            image: "/pict.jpg",
            links: [],
        },
        {
            title: "Nexus 2.0",
            type: "Project Competition",
            dates: "2025",
            position: "1st Prize 🥇",
            location: "Army Institute of Technology, Pune",
            description:
                "Winner at Nexus 2.0 (AIT) for an end-to-end system tackling deepfakes via hardware-backed image provenance and steganographic techniques resilient to compression.",
            image: "/ait.png",
            links: [],
        },
        {
            title: "Innovation '25",
            type: "Project Competition",
            dates: "2025",
            position: "Top 5",
            location: "Cummins College of Engineering, Pune",
            description:
                "Top 5 finalist at Innovation '25 (Cummins COE).",
            image: "/cummins.png",
            links: [],
        },
    ],
    certifications: [
        {
            name: "Deep Learning Specialization",
            href: "https://coursera.org/share/89ea828184f62fca51f5823288501cec",
        },
        {
            name: "Basic GANs",
            href: "https://coursera.org/share/3eaf11ccbac55376e58a4f1781216145",
        },
        {
            name: "GCP Core Infrastructure",
            href: "https://coursera.org/share/bb036975dcfbcf235e731257ccfb6291",
        },
        {
            name: "LFD103: Linux Kernel Development",
            href: "https://www.credly.com/badges/ac8a4440-822c-4c6d-90b6-063950d6cfbc/public_url",
        },
    ],
} as const;
