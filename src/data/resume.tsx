import { Icons } from "@/components/icons";
import { FlaskConicalIcon } from "lucide-react";

export const DATA = {
    name: "Omkar Wagholikar",
    initials: "OW",
    url: "https://github.com/Omkar-Wagholikar",
    location: "Pune, Maharashtra",
    locationLink: "https://www.google.com/maps/place/India",
    description:
        "I build backend systems at Intangles in Pune and write open source software.",
    summary:
        "I build backend systems at Intangles in Pune. I work on event processing, caching and database performance.\n\nI contribute to open source and wrote BRAGS, a Python package for running RAG locally. At FOSS United Pune, I spoke about Unix file descriptors and pseudoterminals.\n\nOutside work, I read, follow astronomy and design graphics.",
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
    contact: {
        email: "omkarrwagholikar@gmail.com",
        social: {
            GitHub: {
                name: "GitHub",
                url: "https://github.com/Omkar-Wagholikar",
                icon: Icons.github,
            },
            LinkedIn: {
                name: "LinkedIn",
                url: "https://linkedin.com/in/omkar-wagholikar",
                icon: Icons.linkedin,
            },
            X: {
                name: "X",
                url: "https://x.com/",
                icon: Icons.x,
            },
            Email: {
                name: "Send Email",
                url: "mailto:omkarrwagholikar@gmail.com",
                icon: Icons.email,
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
            logoSize: { width: 1747, height: 566 },
            links: [],
            tags: ["Redis", "OpenTelemetry", "Amazon S3", "TimescaleDB"],
            bullets: [
                "**2x throughput** on the most-used event consumer",
                "Led the org-wide **OpenTelemetry** rollout",
                "Deployed a **read-through edge cache** and downsized a reserved node",
                "Reduced latency with a **two-tier model cache**",
                "Cut redundant reads, shipped **TimescaleDB** fixes",
            ],
            details: [
                "Doubled throughput on our busiest event consumer with Redis caching and push invalidation.",
                "Led the companywide rollout of OpenTelemetry.",
                "Added a read-through edge cache so we could switch to a smaller reserved node.",
                "Cut latency and S3 costs with a two-tier cache that reloads models only when their version changes.",
                "Removed redundant reads and fixed double counting in TimescaleDB queries.",
            ],
            start: "June 2026",
            end: "Present",
            description:
                "Boosted throughput by 2x for the org's most-used event consumer using a Redis-cached short-circuit and a heuristics-based approach with push invalidation to minimize redundant compute. Owned the end-to-end OpenTelemetry rollout, establishing the entire org's observability baseline. Deployed a read-through edge cache to downsize a reserved node and built a two-tier model cache with a version token to cut S3 and deserialization costs and reduce latency. Drove a platform stability initiative on TimescaleDB: profiled consumption patterns, cut redundant reads and double-count queries, and shipped several database optimizations.",
        },
        {
            company: "NiCE Ltd",
            href: "https://www.nice.com",
            badges: [],
            location: "Pune",
            title: "Associate Software Development Engineer",
            logoUrl: "/nice.png",
            logoSize: { width: 464, height: 215 },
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
                "Built the SharePoint v2 connector to sync pages, lists and document libraries with CXone Knowledge Hub.",
                "Fixed a routing bug that trapped failed messages in an endless retry loop.",
                "Built AWS pipelines that process documents in batches and resume at the last checkpoint after a failure.",
                "Debugged Knowledge Hub and sped up its C# backend.",
            ],
            start: "July 2025",
            end: "May 2026",
            description:
                "Owned the development, architecture and release of the SharePoint v2 connector for the CXone Knowledge Hub, and did extensive debugging of the underlying Knowledge Hub code. Optimized core backend application logic in C#, improving performance and reliability of critical paths. Fixed an infinite reprocessing issue in the DLQ by debugging and correcting routing logic to prevent unwanted retries. Designed document ingestion pipelines with checkpointing, batch processing, retry logic, and failure handling. Leveraged AWS services like Bedrock, Lambda, and Batch to build scalable, event-driven cloud solutions.",
        },
        {
            company: "General Mills India",
            href: "https://www.generalmills.com/",
            badges: [],
            location: "Mumbai",
            title: "Software Engineering Intern, Digital and Technology",
            logoUrl: "/generalmills-transparent.png",
            logoSize: { width: 312, height: 417 },
            links: [],
            tags: ["BigQuery","DBT","Airflow","GCP"],
            bullets: [
                "File-ingestion project on **BigQuery**",
                "**DBT** quality checks in Airflow",
            ],
            details: [
                "Standardized how we loaded files into BigQuery from a shared inbox and Google Cloud Storage.",
                "Added dbt data quality checks to Airflow workflows.",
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
            title: "Project Assistant",
            logoUrl: "/pkc.png",
            logoSize: { width: 118, height: 118 },
            links: [],
            tags: ["Azure","React","Django"],
            bullets: [
                "Built a **national-level** data-challenge platform",
                "Large-upload pipeline on **Azure**",
            ],
            details: [
                "Built a national data competition platform that accepted large submissions through Azure storage.",
                "Built tools to register contacts, send messages and automate internal workflows.",
            ],
            start: "October 2024",
            end: "February 2025",
            description:
                "Architected and deployed a full-stack platform for a national-level data challenge competition. Built the frontend in React and the backend in Django REST Framework with secure token-based auth. Designed a scalable submission pipeline handling large user file uploads via Azure object storage, and created internal tools for communication, contact registration, and workflow automation.",
        },
        {
            company: "Pune Knowledge Cluster",
            href: "https://pkc.org.in/",
            badges: [],
            location: "Pune",
            title: "Research Associate",
            logoUrl: "/pkc.png",
            logoSize: { width: 118, height: 118 },
            links: [],
            tags: ["Docker","Elasticsearch","DRF","RAG"],
            bullets: [
                "Government project on Docker, Elasticsearch, DRF",
                "Built a **RAG** retrieval system",
            ],
            details: [
                "Led a project for the Indian government to build a search tool for community health workers.",
                "Built the retrieval system with RAG, Elasticsearch and Django REST Framework.",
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
            degree: "Bachelor of Engineering (B.E.) in Computer Engineering (Hons. Data Science and Visualization), CGPA 8.8",
            logoUrl: "/pict.png",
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
                "This Android journal transcribes speech, detects mood and finds calendar events on your phone. It works offline without API keys.",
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
                "MAVIS signs photos at capture with a hardware-backed RSA key. A QR watermark keeps the signature verifiable even if someone removes the EXIF data.",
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
                "BRAGS syncs local files into a RAG pipeline and checks answers for hallucinations. It includes a Python package, a CLI and an MCP server for Claude Code.",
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
                "Cloudrive lets you host files on an ARM device with little memory. Its Android app plays music offline.",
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
                "I built this terminal emulator with PTYs and egui. It handles ANSI escapes, nonblocking I/O and command history.",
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
                "I built a small SQLite-style database in Rust. It has an interactive shell and stores rows on disk in a B-tree with 4 KB pages.",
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
                "Eight floats fit in one AVX register, so Orbital8 simulates eight bodies in a single vectorized pass per frame.",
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
                "Students can share notes and search PDFs, slides and documents by keyword or meaning. EduNexus also reads scanned text and generates summaries.",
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
            title: "IndiaFOSS",
            photoFolder: "indiafoss-2026",
            type: "Conference",
            dates: "September 2026",
            position: "participant",
            location: "NIMHANS Convention Centre, Bengaluru",
            description: "",
            image: "/fossunited.png",
            links: [],
        },
        {
            title: "FOSS United Pune",
            photoFolder: "foss-2026",
            type: "Speaker",
            dates: "April 2026",
            position: "speaker",
            location: "Pune",
            description:
                "A talk on Unix file descriptors and PTY internals.",
            image: "/fossunited.png",
            links: [
                {
                    title: "Talk page",
                    icon: <Icons.globe className="size-3" />,
                    href: "https://fossunited.org/c/pune/2026-march/cfp/38r9ib8ar8",
                },
            ],
        },
        {
            title: "IndiaFOSS",
            photoFolder: "indiafoss-2025",
            type: "Conference",
            dates: "September 2025",
            position: "participant",
            location: "NIMHANS Convention Centre, Bengaluru",
            description: "",
            image: "/fossunited.png",
            links: [],
        },
        {
            title: "Nexus 2.0",
            photoFolder: "nexus-2025",
            type: "Project Competition",
            dates: "2025",
            position: "1st prize",
            location: "Army Institute of Technology, Pune",
            description:
                "Won with a system against deepfakes. It ties each image to the hardware that took it and hides a watermark that survives compression.",
            image: "/ait.png",
            links: [],
        },
        {
            title: "Impetus and Concepts 2025",
            photoFolder: "impetus-2025",
            type: "Project Competition",
            dates: "2025",
            position: "1st prize",
            location: "PICT, Pune",
            description:
                "Won with our project on media provenance and checking whether images are authentic.",
            image: "/inc.png",
            links: [],
        },
        {
            title: "Innovation '25",
            photoFolder: "innovation-2025",
            type: "Project Competition",
            dates: "2025",
            position: "top 5",
            location: "Cummins College of Engineering, Pune",
            description:
                "Finished in the top 5 at Cummins College.",
            image: null,
            links: [],
        },
        {
            title: "Smart India Hackathon (SIH)",
            photoFolder: "sih-2023",
            type: "Hackathon",
            dates: "2023",
            position: "participant",
            location: "",
            description: "Worked on Hive, a social networking platform.",
            image: "/sih.png",
            links: [],
        },
        {
            title: "CodeBreak 4.0",
            photoFolder: "codebreak-4",
            type: "Hackathon",
            dates: "2023",
            position: "participant",
            location: "MIT-ADT University, Pune",
            description: "",
            image: null,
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
