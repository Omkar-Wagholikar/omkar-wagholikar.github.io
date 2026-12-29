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
    locationLink: "https://www.google.com/maps/place/India",
    description:
        "22 year old backend software engineer at Intangles. I like backend work and data engineering, from event-driven cloud pipelines to RAG packages.",
    summary:
        "I'm a backend engineer at **Intangles** in Pune. So far I've raised the throughput of our most-used event consumer 2x, led the OpenTelemetry rollout across the org, and spent a good while tuning TimescaleDB. Before that I was at **NiCE**, writing C# services and AWS ingestion pipelines.\n\nMost of my code is in Python, Java, TypeScript or C#. When I want to work on something lower-level I use Rust or C. I also wrote **BRAGS**, a Python package for running RAG on your own device.\n\nI contribute to open source and enter the odd hackathon, and I've given a talk at FOSS United Pune on Unix file descriptors and PTY internals. Away from the keyboard I read, follow astronomy and do some graphic design.",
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
            tags: ["Redis", "OpenTelemetry", "Amazon S3", "TimescaleDB"],
            bullets: [
                "**2x throughput** on the most-used event consumer",
                "Led the org-wide **OpenTelemetry** rollout",
                "Deployed a **read-through edge cache** and downsized a reserved node",
                "Reduced latency with a **two-tier model cache**",
                "Cut redundant reads, shipped **TimescaleDB** fixes",
            ],
            details: [
                "Raised throughput 2x on the org's most-used event consumer. A Redis cache, some heuristics and push invalidation let it skip work it doesn't need to do.",
                "Owned the OpenTelemetry rollout from start to finish. It is now the observability baseline for the whole org.",
                "Prototyped and deployed a read-through edge cache that let us downsize a reserved node and cut costs.",
                "Built a two-tier model cache that uses a version token to detect changes. Reusing unchanged models reduced S3 and deserialization costs and lowered latency.",
                "Profiled how TimescaleDB was being used, removed redundant reads and queries that counted twice, and shipped several other database optimizations.",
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
                "Owned the SharePoint v2 connector for CXone Knowledge Hub, from architecture to release. It syncs SharePoint pages, lists and document libraries into knowledge bases.",
                "Did a lot of debugging in Knowledge Hub itself, the platform the connectors run on.",
                "Made critical C# backend paths faster and more reliable.",
                "Fixed a routing bug that kept reprocessing messages in the dead-letter queue forever.",
                "Designed document ingestion pipelines on AWS Bedrock, Lambda and Batch, with checkpointing, batching and retries.",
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
            links: [],
            tags: ["BigQuery","DBT","Airflow","GCP"],
            bullets: [
                "File-ingestion project on **BigQuery**",
                "**DBT** quality checks in Airflow",
            ],
            details: [
                "Worked with the Data Engineering team on a commercial file ingestion project in BigQuery.",
                "Set up a standard way to handle files arriving through a shared mailbox and GCP buckets.",
                "Ran data quality checks in DBT as part of the Airflow DAGs.",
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
            links: [],
            tags: ["Azure","React","Django"],
            bullets: [
                "Built a **national-level** data-challenge platform",
                "Large-upload pipeline on **Azure**",
            ],
            details: [
                "Built and deployed the full-stack platform for a national-level data challenge.",
                "Designed its submission pipeline, which takes large file uploads through Azure object storage.",
                "Made internal tools for communication, contact registration and workflow automation.",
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
            links: [],
            tags: ["Docker","Elasticsearch","DRF","RAG"],
            bullets: [
                "Government project on Docker, Elasticsearch, DRF",
                "Built a **RAG** retrieval system",
            ],
            details: [
                "Worked on a Central Government problem statement using Docker, Elasticsearch and DRF.",
                "Led the project from requirements through design, development and deployment.",
                "Built a custom retrieval system with RAG to assist social healthcare workers.",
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
                "An Android journal that works offline. Voice transcription, mood detection and calendar event extraction all run on the phone, so it needs no network and no API keys.",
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
                "Proves where a photo came from. It signs each image at capture with a hardware-backed RSA key and stores the proof twice, in the EXIF metadata and in an embedded QR watermark, so it can still be checked after the metadata is stripped.",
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
                "A Python package and CLI for setting up your own RAG pipeline. It watches your files and re-syncs when they change, checks answers for hallucinations, and has an MCP server for Claude Code.",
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
                "A self-hosted take on Google Drive. The Go backend is built for ARM devices with little RAM, and the Android app can play your music offline.",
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
                "A terminal emulator written from scratch on top of PTYs and egui. It parses ANSI escapes, does non-blocking I/O and keeps command history.",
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
                "A small database engine in Rust, modelled on SQLite. It has a REPL and a pager that writes to disk, and keeps its rows in a B-tree of 4 KB pages.",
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
                "A gravity simulator that handles exactly 8 bodies, because 8 floats fill one AVX register. Each frame is a single vectorized pass, drawn with raylib.",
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
                "Academic file sharing. It searches PDFs, slides and docs by keyword and by meaning, and adds OCR and LLM summaries.",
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
            title: "Impetus and Concepts 2025",
            type: "Project Competition",
            dates: "2025",
            position: "1st prize",
            location: "PICT, Pune",
            description:
                "Won with our project on media provenance and checking whether images are authentic.",
            image: "/pict.png",
            links: [],
        },
        {
            title: "Nexus 2.0",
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
            title: "Innovation '25",
            type: "Project Competition",
            dates: "2025",
            position: "top 5",
            location: "Cummins College of Engineering, Pune",
            description:
                "Finished in the top 5 at Cummins College.",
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
