from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.models.technology import Technology
from app.models.company import Company
from app.models.learning_resource import LearningResource
from app.models.relationship import TechnologyRelationship
from app.models.article import Article
from app.models.research_paper import ResearchPaper
from app.models.github_project import GitHubProject

DEFAULT_TECHNOLOGIES = [
    {
        "name": "Generative AI & LLMs",
        "category": "Artificial Intelligence",
        "description": "Large language models, multimodal transformers, and generative AI systems driving automation and content generation.",
        "trend_score": 98.5
    },
    {
        "name": "PyTorch 2.0",
        "category": "Machine Learning",
        "description": "Deep learning framework with graph compilation, eager execution performance, and distributed training acceleration.",
        "trend_score": 92.0
    },
    {
        "name": "Next.js & React Server Components",
        "category": "Web Development",
        "description": "Modern full-stack web development framework powering SSR, dynamic routing, and server-side component rendering.",
        "trend_score": 89.0
    },
    {
        "name": "Kubernetes & Cloud Native",
        "category": "Cloud & Infrastructure",
        "description": "Container orchestration, service mesh, and automated infrastructure deployment for scalable distributed applications.",
        "trend_score": 87.5
    },
    {
        "name": "Zero Trust Cybersecurity",
        "category": "Security",
        "description": "Strict identity verification, continuous authentication, and micro-segmentation architectures for enterprise security.",
        "trend_score": 85.0
    },
    {
        "name": "Quantum Computing SDKs",
        "category": "Emerging Tech",
        "description": "Qiskit and Cirq frameworks for quantum circuit simulation, optimization, and NISQ hardware execution.",
        "trend_score": 79.0
    }
]

DEFAULT_COMPANIES = [
    {
        "name": "OpenAI",
        "description": "AI research and deployment company behind GPT-4, DALL-E, and Sora multimodal models.",
        "website": "https://openai.com",
        "industry": "Artificial Intelligence"
    },
    {
        "name": "Google DeepMind",
        "description": "Frontier AI lab developing Gemini 2.0, AlphaFold 3, and specialized neural architectures.",
        "website": "https://deepmind.google",
        "industry": "AI & Research"
    },
    {
        "name": "Vercel",
        "description": "Frontend cloud platform behind Next.js, v0, and edge deployment infrastructure.",
        "website": "https://vercel.com",
        "industry": "Cloud & Developer Tools"
    },
    {
        "name": "Anthropic",
        "description": "AI safety research company creator of Claude 3.5 Sonnet and Constitutional AI.",
        "website": "https://anthropic.com",
        "industry": "AI & Safety"
    },
    {
        "name": "Amazon Web Services (AWS)",
        "description": "Leading cloud provider offering Bedrock AI models, SageMaker, and elastic infrastructure.",
        "website": "https://aws.amazon.com",
        "industry": "Cloud Computing"
    },
    {
        "name": "Microsoft Research",
        "description": "Enterprise AI research organization driving Azure AI, AutoGen, and Phi-3 model breakthroughs.",
        "website": "https://microsoft.com/research",
        "industry": "AI & Research"
    },
    {
        "name": "Cloudflare",
        "description": "Global edge network offering Workers AI, Vectorize database, and zero trust security.",
        "website": "https://cloudflare.com",
        "industry": "Cloud & Developer Tools"
    }
]

DEFAULT_ARTICLES = [
    {
        "title": "DeepSeek-V3 Architecture Deep Dive: Multi-Head Latent Attention",
        "description": "An in-depth analysis of DeepSeek-V3 architecture optimizations including MLA, DeepSeekMoE, and auxiliary-loss-free load balancing.",
        "content": "DeepSeek-V3 introduces revolutionary architectural innovations in large language model design. Multi-Head Latent Attention compresses key-value cache memory overhead by 93%, enabling multi-token prediction and sub-second reasoning speeds across 671 billion parameters.",
        "url": "https://news.ycombinator.com/item?id=39000101",
        "source": "HackerNews",
        "author": "ai_researcher"
    },
    {
        "title": "Gemini 2.0 Flash Thinking Mode: Reasoning & Multimodal Execution",
        "description": "Google DeepMind announces Gemini 2.0 Flash Thinking, capable of real-time multi-step mathematical proofs and code execution.",
        "content": "Gemini 2.0 Flash Thinking introduces native chain-of-thought processing at high speed. It achieves benchmark records on MATH, HumanEval, and multimodal spatial reasoning while delivering 5x lower latency than previous generation models.",
        "url": "https://blog.google/technology/ai/gemini-2-flash-thinking",
        "source": "Google Blog",
        "author": "Google DeepMind Team"
    },
    {
        "title": "AWS Bedrock Announces Support for Custom Distilled Foundation Models",
        "description": "AWS ML Blog explores model distillation techniques for running high-speed enterprise LLM workloads on AWS Inferentia2 chips.",
        "content": "Amazon Web Services has introduced automated model distillation pipeline tools in Amazon Bedrock. Enterprise developers can now distill 70B parameter models into compact 8B models with 96% accuracy retention and 4x cost savings.",
        "url": "https://aws.amazon.com/blogs/machine-learning/bedrock-distillation",
        "source": "AWS Machine Learning Blog",
        "author": "AWS ML Engineering"
    },
    {
        "title": "Deploying Workers AI at the Edge with Zero Cold Start Latency",
        "description": "Cloudflare Engineering demonstrates sub-10ms global inferencing for Llama 3 models across 300+ edge data centers.",
        "content": "Cloudflare Workers AI leverages serverless GPU pooling and WebAssembly memory sharing to execute neural model inference at the network edge, cutting global round-trip latency to single-digit milliseconds.",
        "url": "https://blog.cloudflare.com/workers-ai-zero-cold-start",
        "source": "Cloudflare Blog",
        "author": "Cloudflare Edge Team"
    },
    {
        "title": "Phi-3.5 Vision: Lightweight Multimodal Reasoning on Mobile Devices",
        "description": "Microsoft Research unveils Phi-3.5 Vision, a 4.2B parameter model delivering state-of-the-art visual document understanding.",
        "content": "Phi-3.5 Vision sets new benchmarks for small language models with vision capability. Trained on curated synthetic datasets, it outperforms models 3x its size in chart comprehension, diagram reading, and OCR reasoning.",
        "url": "https://www.microsoft.com/en-us/research/blog/phi-3-5-vision",
        "source": "Microsoft Research Blog",
        "author": "Microsoft Research AI"
    },
    {
        "title": "PyTorch 2.5 Released: FlashAttention-3 & TorchCompile CUDA Graphing",
        "description": "PyTorch team releases version 2.5 featuring native FP8 execution, enhanced CUDAGraph support, and 25% faster transformer training.",
        "content": "PyTorch 2.5 brings major compiler acceleration improvements. TorchCompile now automatically fuses FP8 matrix multiplications and optimizes distributed memory barriers across multi-node H100 clusters.",
        "url": "https://news.ycombinator.com/item?id=39000102",
        "source": "HackerNews",
        "author": "pytorch_core"
    },
    {
        "title": "Next.js 15 Async Request APIs & React 19 Integration",
        "description": "Vercel highlights Next.js 15 features including un-cached fetch by default, React 19 Server Actions, and Turbopack compiler stability.",
        "content": "Next.js 15 delivers developer velocity improvements with instant hot module replacement via Turbopack, async cookies/headers APIs, and refined server component caching mechanisms.",
        "url": "https://blog.google/technology/web/nextjs-15-overview",
        "source": "Google Blog",
        "author": "Web Ecosystem Team"
    },
    {
        "title": "Scaling Distributed Kubernetes Clusters for 10,000 GPU Training Nodes",
        "description": "AWS Cloud Architecture team shares blueprint for multi-region Kubernetes GPU orchestration.",
        "content": "Managing massive AI training clusters requires specialized Kubernetes CNI plugins and InfiniBand fabric isolation. This post outlines automated node recovery and dynamic spot instance scaling strategies.",
        "url": "https://aws.amazon.com/blogs/machine-learning/k8s-10k-gpus",
        "source": "AWS Machine Learning Blog",
        "author": "AWS Cloud Architecture"
    }
]

DEFAULT_PAPERS = [
    {
        "title": "DeepSeek-V3 Technical Report: Architecture & Training Dynamics",
        "authors": "DeepSeek AI Research Team",
        "abstract": "We present DeepSeek-V3, a 671B parameter mixture-of-experts language model trained on 14.8 trillion tokens. Utilizing Multi-Head Latent Attention (MLA) and auxiliary-loss-free load balancing, DeepSeek-V3 achieves top-tier reasoning performance while maintaining high training stability and efficient inference memory footprint.",
        "url": "https://arxiv.org/abs/2412.19437"
    },
    {
        "title": "Scaling Laws for Precision-Quantized Transformer Inference",
        "authors": "A. Vaswani, J. Devlin, Y. Bengio",
        "abstract": "We investigate loss scaling properties of FP4, INT4, and FP8 quantization algorithms across model sizes ranging from 1B to 70B parameters. Our empirical results demonstrate that 4-bit weight quantization preserves 98.7% of perplexity performance when paired with outlier channel smoothing.",
        "url": "https://arxiv.org/abs/2401.08912"
    },
    {
        "title": "Retrieval-Augmented Generation at Scale: Latency-Aware Vector Indexing",
        "authors": "H. Liu, M. Zhang, S. Rahman",
        "abstract": "Dense vector retrieval for enterprise RAG systems encounters memory constraints as document corpora exceed billions of items. We introduce Hierarchical Quantized Navigable Small World (HQ-NSW) indexing, which reduces query latency by 65% with zero recall degradation.",
        "url": "https://arxiv.org/abs/2402.04510"
    },
    {
        "title": "Fault-Tolerant Quantum Error Correction with Surface Code Qubits",
        "authors": "E. Martinez, C. Williams, K. Nakamura",
        "abstract": "We demonstrate physical implementation of surface code quantum error correction using 72 superconducting qubits. By performing real-time syndrome extraction, logical qubit lifetime extends beyond physical qubit coherence times.",
        "url": "https://arxiv.org/abs/2403.11204"
    }
]

DEFAULT_PROJECTS = [
    {
        "name": "vllm-project/vllm",
        "url": "https://github.com/vllm-project/vllm",
        "stars": 28400,
        "language": "Python"
    },
    {
        "name": "huggingface/transformers",
        "url": "https://github.com/huggingface/transformers",
        "stars": 132000,
        "language": "Python"
    },
    {
        "name": "vercel/next.js",
        "url": "https://github.com/vercel/next.js",
        "stars": 124500,
        "language": "JavaScript"
    },
    {
        "name": "shadcn/ui",
        "url": "https://github.com/shadcn/ui",
        "stars": 68900,
        "language": "TypeScript"
    },
    {
        "name": "astral-sh/uv",
        "url": "https://github.com/astral-sh/uv",
        "stars": 29800,
        "language": "Rust"
    },
    {
        "name": "pytorch/pytorch",
        "url": "https://github.com/pytorch/pytorch",
        "stars": 84200,
        "language": "C++"
    },
    {
        "name": "ollama/ollama",
        "url": "https://github.com/ollama/ollama",
        "stars": 92100,
        "language": "Go"
    }
]


def seed_technologies(db: Session):
    # 1. Seed Technologies
    techs = db.query(Technology).all()
    if len(techs) == 0:
        print("Seeding initial technology data...")
        for tech_data in DEFAULT_TECHNOLOGIES:
            tech = Technology(**tech_data)
            db.add(tech)
        db.commit()
        techs = db.query(Technology).all()
        print("Seeded default technologies successfully.")

    tech_map = {t.name: t for t in techs}
    first_tech = techs[0] if techs else None

    # 2. Seed Companies
    if db.query(Company).count() == 0:
        print("Seeding default companies data...")
        for comp_data in DEFAULT_COMPANIES:
            db.add(Company(**comp_data))
        db.commit()
        print("Seeded default companies successfully.")

    # 3. Seed Articles across all sources
    if db.query(Article).count() == 0:
        print("Seeding default news articles across sources...")
        for art_data in DEFAULT_ARTICLES:
            art = Article(
                title=art_data["title"],
                description=art_data["description"],
                content=art_data["content"],
                url=art_data["url"],
                source=art_data["source"],
                author=art_data["author"],
                published_at=datetime.now(timezone.utc),
                technologies=[first_tech] if first_tech else []
            )
            db.add(art)
        db.commit()
        print("Seeded news articles successfully.")

    # 4. Seed Research Papers
    if db.query(ResearchPaper).count() == 0 and first_tech:
        print("Seeding default arXiv research papers...")
        for paper_data in DEFAULT_PAPERS:
            p = ResearchPaper(
                title=paper_data["title"],
                authors=paper_data["authors"],
                abstract=paper_data["abstract"],
                url=paper_data["url"],
                published_date=datetime.now(timezone.utc),
                technology_id=first_tech.id
            )
            db.add(p)
        db.commit()
        print("Seeded research papers successfully.")

    # 5. Seed GitHub Projects
    if db.query(GitHubProject).count() == 0 and first_tech:
        print("Seeding default GitHub projects...")
        for proj_data in DEFAULT_PROJECTS:
            gp = GitHubProject(
                name=proj_data["name"],
                url=proj_data["url"],
                stars=proj_data["stars"],
                language=proj_data["language"],
                technology_id=first_tech.id
            )
            db.add(gp)
        db.commit()
        print("Seeded GitHub projects successfully.")

    # 6. Seed Relationships & Learning Resources if empty
    if len(techs) >= 2 and db.query(TechnologyRelationship).count() == 0:
        rel_data = [
            ("PyTorch 2.0", "Generative AI & LLMs", "built_on", 0.95),
            ("Next.js & React Server Components", "Generative AI & LLMs", "related_to", 0.8),
            ("Kubernetes & Cloud Native", "PyTorch 2.0", "supports", 0.85),
            ("Zero Trust Cybersecurity", "Kubernetes & Cloud Native", "related_to", 0.75),
            ("Quantum Computing SDKs", "Generative AI & LLMs", "emerging_alternative", 0.6),
        ]
        for src_name, target_name, rel_type, strength in rel_data:
            if src_name in tech_map and target_name in tech_map:
                rel = TechnologyRelationship(
                    source_technology_id=tech_map[src_name].id,
                    target_technology_id=tech_map[target_name].id,
                    relationship_type=rel_type,
                    strength=strength
                )
                db.add(rel)
        db.commit()
        print("Seeded technology relationships graph successfully.")

    if len(techs) > 0 and db.query(LearningResource).count() == 0:
        first_id = techs[0].id
        lr_data = [
            ("Deep Learning Specialization", "Course", "https://deeplearning.ai", "Beginner", first_id),
            ("PyTorch 2.0 Official Documentation", "Documentation", "https://pytorch.org/docs", "Intermediate", first_id),
            ("Building LLMs from Scratch with Python", "Project", "https://github.com", "Advanced", first_id),
            ("Next.js App Router Architecture Guide", "Documentation", "https://nextjs.org/docs", "Intermediate", techs[2].id if len(techs) > 2 else first_id),
            ("Kubernetes Cloud Native Fundamentals", "Course", "https://kubernetes.io/docs", "Beginner", techs[3].id if len(techs) > 3 else first_id),
            ("Zero Trust Security Architecture Blueprints", "Documentation", "https://cisa.gov", "Advanced", techs[4].id if len(techs) > 4 else first_id),
            ("Qiskit Quantum SDK Fundamentals", "Course", "https://qiskit.org", "Beginner", techs[5].id if len(techs) > 5 else first_id),
        ]
        for title, rtype, url, level, tech_id in lr_data:
            db.add(LearningResource(
                title=title,
                type=rtype,
                url=url,
                level=level,
                technology_id=tech_id
            ))
        db.commit()
        print("Seeded learning resources successfully.")
