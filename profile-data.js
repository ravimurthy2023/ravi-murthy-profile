/**
 * Ravi N. Murthy — Executive Technical Profile, Day-to-Day Operating System & Resume Data.
 *
 * External-safe dataset following strict anonymization rules (no internal colleague names,
 * customer site names, release versions, or facility addresses).
 * Private job search tracking is isolated in the local-only, gitignored `private-jobsearch.js`.
 */

window.PROFILE_DATA = {
  personal: {
    name: "Ravi N. Murthy",
    initials: "RNM",
    headline:
      "Engineering Director | AI Platforms, Embedded Linux, Perception & ML, and Distributed Networking",
    shortRole: "Associate Director of Software Infrastructure (Director-Scope)",
    currentOrg: "Boston Dynamics · Stretch",
    location: "Hudson, NH (Greater Boston)",
    relocation: "Open to relocation",
    address: "Hudson, NH (Greater Boston)",
    phone: "(603) 320-4796",
    email: "ravinmurthy@gmail.com",
    linkedin: "https://linkedin.com/in/ravimurthy",
    linkedinDisplay: "linkedin.com/in/ravimurthy",
    originalPdfFile: "Resume-Ravi-N-Murthy.pdf",
    credentialBadge: "Wharton CTO Executive Program '25",
    experienceTenure: "25+ yrs engineering · 12+ yrs management · 11 yrs managing managers",
    summary:
      "Engineering executive with 25+ years in embedded, networking, and distributed systems—and 12+ years managing engineering organizations (11 years leading through managers). At Boston Dynamics, scaled a 7-person group to a ~35-engineer organization through 3 managers during the proof-of-concept-to-commercial-deployment transition, and currently leads a 28-person full-time, three-team organization (Platform Software, Truck Unload Application, Perception & ML) with full org budget, compensation, and vendor ownership. Owns the software closest to hardware: embedded Linux, Secure Boot, drivers, GPU perception/ML (ONNX, TensorRT, Triton), trunk-based CI/CD (master green 60% → >90%), product security, and AI-first developer workflows. Previously delivered 99.999% carrier-grade Session Border Controllers at Oracle and cloud-native SD-WAN transformation at Juniper Networks. Wharton CTO Executive Program graduate (Dec 2025).",
    summaryShort:
      "Engineering executive with 25+ years in embedded, networking, and distributed systems (12+ years managing teams, 11 through managers). Leads a 28-person, 3-team organization at Boston Dynamics (scaled from 7 to ~35 peak), delivering embedded Linux, GPU Perception & ML, 99.999% carrier systems at Oracle, and Wharton CTO governance."
  },

  kpis: [
    {
      id: "experience",
      value: "25+",
      numericTarget: 25,
      suffix: "+",
      label: "Years Engineering",
      detail: "12+ yrs leadership · 11 yrs managing managers",
      accent: "cyan"
    },
    {
      id: "orgScale",
      value: "28 / ~35",
      staticDisplay: true,
      label: "Current / Peak Org",
      detail: "Scaled 7 → ~35 peak; 28 FT across 3 teams today",
      accent: "indigo"
    },
    {
      id: "availability",
      value: "99.999%",
      numericTarget: 99.999,
      decimals: 3,
      suffix: "%",
      label: "Carrier Availability",
      detail: "Tier-1 Session Border Controller at Oracle",
      accent: "emerald"
    },
    {
      id: "ciGreen",
      value: ">90%",
      numericTarget: 90,
      prefix: ">",
      suffix: "%",
      label: "Master CI Green Rate",
      detail: "Recovered from 60%; -20% pre-merge AI target",
      accent: "amber"
    },
    {
      id: "throughput",
      value: "~650",
      numericTarget: 650,
      prefix: "~",
      label: "Cases / Hour (CPH)",
      detail: "Daily master testing avg · 5ms safety-stop fixed",
      accent: "sky"
    },
    {
      id: "platformGains",
      value: "13× / 3.5×",
      staticDisplay: true,
      label: "Telemetry & Sim Scale",
      detail: "13× log throughput (<5m obs) · 3.5× MuJoCo sim",
      accent: "cyan"
    }
  ],

  domains: [
    { id: "all", label: "All Domains" },
    { id: "genai", label: "AI & GenAI" },
    { id: "mlops", label: "Perception & MLOps" },
    { id: "embedded", label: "Embedded & Platform" },
    { id: "security", label: "Security & Gov" },
    { id: "distributed", label: "Cloud & Networking" },
    { id: "leadership", label: "Exec Leadership" }
  ],

  competencies: [
    {
      id: "embedded",
      title: "Hardware-Software & Embedded Platforms",
      shortLabel: "Embedded & OS",
      score: 98,
      accent: "sky",
      description:
        "Embedded Linux distribution, Secure Boot, drivers, real-time 5ms compute scheduling, firmware/OTA, and unified diagnostics.",
      skills: [
        "Embedded Linux & OS Build",
        "Secure Boot & Bootloader",
        "Real-Time CPU/GPU Scheduling",
        "Drivers (GPU, Camera, Lidar, Net)",
        "Firmware & Staged OTA",
        "Diagnostics & Unified Faults"
      ]
    },
    {
      id: "mlops",
      title: "Perception, MLOps & Edge GPU",
      shortLabel: "Perception & ML",
      score: 98,
      accent: "cyan",
      description:
        "Multi-sensor perception, 2D/3D detection & stereo depth, ONNX/TensorRT content-hash pinning, Triton serving, and daily K8s GPU retraining.",
      skills: [
        "Triton Inference Serving",
        "ONNX & TensorRT (Multi-Gen HW)",
        "MLflow & Kubeflow",
        "2D/3D Box & Stereo Depth",
        "Multi-GPU K8s Training",
        "Annotation Ops & Calibration"
      ]
    },
    {
      id: "genai",
      title: "Generative AI & Developer Velocity",
      shortLabel: "GenAI & Agents",
      score: 95,
      accent: "indigo",
      description:
        "AI coding agents inside CI quality gates (-20% pre-merge time), LLM failure triage with Snowflake/git history, and open-source agentic tooling.",
      skills: [
        "Claude Code Quality Gates",
        "Automated Failure Analysis (RCA)",
        "Anthropic API / ReAct Agents",
        "345 OSS Claude Skills / 93 Agents",
        "AI-First Engineering Culture",
        "GenAI Governance"
      ]
    },
    {
      id: "security",
      title: "Product Security & Release Governance",
      shortLabel: "Security & CI/CD",
      score: 96,
      accent: "amber",
      description:
        "Device cryptography, TPM/HSM, CVE SLAs, pen testing, trunk-based no-bypass smoke gates, and SHA-256 artifact verification.",
      skills: [
        "TPM / HSM & Device Crypto",
        "SHA-256 Artifact Verification",
        "Trunk-Based CI/CD (60%→>90%)",
        "Network Segmentation & Firewalls",
        "CVE Remediation SLAs & Audits",
        "Model Risk & AI Governance"
      ]
    },
    {
      id: "distributed",
      title: "Cloud, Telemetry & Carrier Networking",
      shortLabel: "Cloud & Net",
      score: 99,
      accent: "emerald",
      description:
        "99.999% carrier SBCs, DPDK kernel-bypass, AWS/GCP Kubernetes, OpenTelemetry→Snowflake pipelines (13×), and multi-tenant SaaS.",
      skills: [
        "99.999% Carrier HA & OpenStack",
        "DPDK Kernel-Bypass",
        "Kubernetes (K3s/GCP) & GitOps",
        "OTel → Pub/Sub → Snowflake",
        "Juniper Mist Cloud (AWS SaaS)",
        "NoSQL 1:1 & N:1 Failover"
      ]
    },
    {
      id: "leadership",
      title: "Director-Level Operating Leadership",
      shortLabel: "Exec Leadership",
      score: 98,
      accent: "cyan",
      description:
        "Org scaling (7 → ~35), managing managers (11 yrs), budget/comp/vendor ownership, cross-functional roadmaps, and live field escalation.",
      skills: [
        "Org Scaling (7 → ~35 Peak)",
        "Managing Managers (11 Yrs)",
        "Org Budget, Comp & Vendors",
        "Monthly Cross-Org Roadmaps",
        "Live Enterprise Field Escalation",
        "Wharton CTO Program '25"
      ]
    }
  ],

  /* Two-period Boston Dynamics organization structure */
  orgPeriods: {
    current: {
      id: "current",
      label: "Current Org (Jul 2026 – Present)",
      badge: "28 Full-Time · 3 Teams · Hybrid Structure",
      summary:
        "Director-scope organization owning Stretch's embedded platform, end-to-end Trailer Unload application, and full perception-to-manipulation ML stack—with org budget, comp, vendor, release, and live-site escalation ownership.",
      rootTitle: "Associate Director of Software Infrastructure (Stretch)",
      rootSub:
        "Direct Manager of Platform SW · Leads TU App & Perception ML via 2 Managers (+ 2nd-line Annotation Mgr) · Personal Owner of Release, CI/CD, Security & Field Escalations",
      teams: [
        {
          id: "platform-sw",
          name: "Platform Software",
          leadType: "Direct Reports",
          domain: "embedded",
          focus: "OS, Linux distro, Secure Boot, drivers, crypto, networking, diagnostics & stack security",
          highlights: [
            "Two-mission charter: (1) owns the hardware-software layer (OS build, Linux distro, bootloader/Secure Boot, network/GPU/camera drivers, manufacturing imaging, firmware updates, device crypto/auth, firewall/networking, diagnostics, unified faults, messaging, perf tooling).",
            "(2) Secures the full robot software stack with Central Product Security: architecture/code reviews, audits, customer security questionnaires, external pen testing, and critical 3rd-party CVE patching.",
            "Runs a strict daily standup incident-triage discipline: every new incident gets exactly one outcome—re-routed, resolved immediately, linked as duplicate, assigned for root cause, or consciously deferred."
          ]
        },
        {
          id: "truck-unload",
          name: "Truck Unload (TU App)",
          leadType: "Manager Reporting",
          domain: "leadership",
          focus: "End-to-end Trailer Unload app stability, KPIs (~650 CPH), customer integrations & fleet connectivity",
          highlights: [
            "Owns end-to-end Trailer Unload application stability, performance, technical strategy, and cross-org coordination of major programs (MTBF improvements, workcell/safety integration).",
            "Partners with Systems Engineering on app KPIs (cases per hour, intervention rate)—throughput currently averages ~650 CPH in daily master testing; targets >90% master checkout success and <10% smoketrain mis-attribution.",
            "Absorbed customer integrations, fleet connectivity, and external interfaces post-reorg while maintaining lean staffing and API architecture health."
          ]
        },
        {
          id: "perception-ml",
          name: "Perception & ML",
          leadType: "Mgr + 2nd-Line Annotation Mgr",
          domain: "mlops",
          focus: "Environment perception, 2D/3D detection, grasp intelligence, Triton/TensorRT ML platform & FT annotation",
          highlights: [
            "Unified perception-to-manipulation stack: 2D & stereo 3D box detection, barcode detection, pick-space segmentation, trailer-type classification, stereo depth, grasp intelligence, localization, and sensor calibration.",
            "Absorbed environment perception & world modeling (fusing RGB/depth cameras, 2D lidar, and 1D ToF gripper sensors via classical + ML methods) while converting the contract annotation team to full-time employees.",
            "Deployed models pinned by content hash (ONNX weights + prebuilt TensorRT engines per hardware generation) and served via Triton; box detectors retrain daily on a Kubernetes GPU cluster."
          ]
        }
      ]
    },
    preReorg: {
      id: "preReorg",
      label: "Peak Growth (Oct 2022 – Jul 2026)",
      badge: "~35 Engineers · 3 Managers · 7 Domains",
      summary:
        "Scaled a 7-person, 1-manager team to ~35 engineers through 3 managers (2 promoted internally, 1 external hire) across 7 domains during the proof-of-concept-to-commercial-fleet transition. Built Simulation and Dev Test Automation from zero before a July 2026 company reorg moved 4 teams to another org.",
      rootTitle: "Associate Director — Proof-of-Concept to Commercial Fleet Scale",
      rootSub:
        "Process-First Scaling (Backlogs, Capacity Sprints, Quarterly Planning) → Dependency-Ordered Hiring across 7 Technical Domains",
      teams: [
        {
          id: "sim-zero",
          name: "Simulation (Built from 0)",
          leadType: "Moved in Jul '26 Reorg",
          domain: "mlops",
          focus: "MuJoCo two-tier simulation (CPU on every PR ~11s, GPU full-stack pre-merge), 3.5× speedup",
          highlights: [
            "Chose MuJoCo over custom physics ('buy over build' when failure modes are known) and brought in an internal simulation SME to set the hiring bar.",
            "Delivered CPU simulation on every PR (~11 s per test) plus GPU full-stack pre-merge simulation, achieving a 3.5× simulation speedup."
          ]
        },
        {
          id: "dev-test",
          name: "Dev Test Automation (Built from 0)",
          leadType: "Moved in Jul '26 Reorg",
          domain: "security",
          focus: "Deterministic regression suites (~6 months green), HIL bench & test stand",
          highlights: [
            "Established the five-tier validation path: CPU simulation → GPU simulation → Hardware-in-the-Loop (HIL) bench → Test Stand → Customer Field.",
            "Built deterministic regression suites that ran green for ~6 months, finding defects at the desk rather than the warehouse floor."
          ]
        },
        {
          id: "cloud-int",
          name: "Cloud Integration",
          leadType: "Moved in Jul '26 Reorg",
          domain: "distributed",
          focus: "GCP Kubernetes cloud config service, staged OTA rollouts, feature flags & fleet management",
          highlights: [
            "Built cloud-native fleet services on Google Cloud Kubernetes powering staged OTA rollouts, cloud configuration management, and feature flags.",
            "Partnered across security and field ops to ensure safe fleet-wide software delivery."
          ]
        },
        {
          id: "data-telem",
          name: "Data & Telemetry Platform",
          leadType: "Moved in Jul '26 Reorg",
          domain: "distributed",
          focus: "OTel → Pub/Sub → GCS Parquet → Airflow → Snowflake/BigQuery → Looker (<5m obs, 13× throughput)",
          highlights: [
            "Led device-to-cloud observability architecture (OpenTelemetry over gRPC → Pub/Sub → Parquet on GCS → Airflow on K8s → Snowflake/BigQuery → Looker) delivering sub-5-minute fleet observability.",
            "Directed a re-architecture delivering 13× log-publisher throughput and eliminating ~41M log lines/week of telemetry noise."
          ]
        }
      ]
    }
  },

  flagshipSystems: [
    {
      id: "bd-core-platform",
      title: "Stretch Core Platform, Security & Trunk-Based CI/CD",
      org: "Boston Dynamics",
      period: "2022 – Present",
      domains: ["embedded", "security", "leadership"],
      badge: "Embedded & Release",
      accent: "cyan",
      summary:
        "Real-time embedded Linux platform, product security, and trunk-based release engine powering a commercially deployed safety-critical robot fleet.",
      metrics: [
        { label: "Master CI Green", value: "60% → >90%" },
        { label: "Safety Deadline", value: "5 ms Fixed" },
        { label: "CPU Pressure", value: "-5% to -10%" }
      ],
      stack: [
        "Embedded Linux",
        "Secure Boot",
        "TPM / HSM",
        "Buildkite CI/CD",
        "SHA-256 Artifacts",
        "Staged OTA",
        "Intel Xeon D / RTX"
      ],
      details: [
        "Directed a cross-team scheduling fix on a shared CPU/GPU host (controls, autonomy, ML inference, safety comms) that eliminated safety-stop timeouts against a 5 ms deadline and cut CPU pressure 5–10% with zero control-latency regression.",
        "Personally designed and owns the trunk-based CI/CD and release platform: no-bypass pre-merge gates, containerized Kubernetes execution, SHA-256 artifact verification, and monthly staged OTA release trains—recovering master CI green rate from 60% to sustained >90%.",
        "Owns product security end-to-end: Secure Boot, TPM/HSM-backed credentials, network segmentation, firewall policy, CVE remediation SLAs, external pen testing, and enterprise customer security reviews.",
        "Leads live-site field escalations across global retail & logistics fleets: firewall/Wi-Fi bridge issues, OTA failures, and 500+ GB per-robot telemetry offload bursts."
      ],
      topology: ["Trunk PR", "No-Bypass Gates", "SHA-256 Release", "Staged OTA", "Safety-Critical Fleet"]
    },
    {
      id: "bd-perception-ml",
      title: "Multi-Gen Perception & ML Model Delivery Stack",
      org: "Boston Dynamics",
      period: "2022 – Present",
      domains: ["mlops", "embedded", "leadership"],
      badge: "Perception & Edge GPU",
      accent: "sky",
      summary:
        "Unified perception-to-manipulation ML stack serving 8 production models across two hardware generations with content-hash pinned ONNX/TensorRT engines.",
      metrics: [
        { label: "Model Portfolio", value: "8 Prod Models" },
        { label: "Daily Throughput", value: "~650 CPH Avg" },
        { label: "Retraining", value: "Daily K8s GPU" }
      ],
      stack: [
        "Triton Inference",
        "ONNX + TensorRT",
        "Kubernetes GPU CronJobs",
        "RGB/Depth + 2D Lidar",
        "1D ToF Sensors",
        "NVIDIA RTX → Thor",
        "Full-Time Annotation"
      ],
      details: [
        "Maintains production models across multiple hardware generations: 2D box detection, stereo 3D box detection, barcode detection, pick-space segmentation, trailer-type classification, stereo depth, box-placement policy, and trajectory warm-start.",
        "Pins deployed models by cryptographic content hash (single shared ONNX weight set with hardware-specific prebuilt TensorRT engines) and retrains box detectors daily on a Kubernetes GPU cluster.",
        "Fuses RGB/depth cameras, 2D lidars, and 1D ToF gripper sensors using classical + ML methods for environment perception, localization, and grasp intelligence.",
        "Converted the contract annotation workforce into full-time employees under a dedicated second-line annotation manager; restructuring GPU/CPU scheduling to pipeline next-task perception with current execution."
      ],
      topology: ["Multi-Sensor Suite", "Daily K8s GPU Train", "Content-Hash ONNX", "TensorRT + Triton", "~650 CPH Unload"]
    },
    {
      id: "bd-sim-telemetry",
      title: "Simulation-First Validation & OTel Telemetry Platform",
      org: "Boston Dynamics (Pre-Reorg Build)",
      period: "2022 – Jul 2026",
      domains: ["distributed", "mlops", "security"],
      badge: "Scale & Observability",
      accent: "emerald",
      summary:
        "Built Simulation and Dev Test Automation from zero and re-architected device-to-cloud fleet telemetry for sub-5-minute observability.",
      metrics: [
        { label: "Log Throughput", value: "13× Faster" },
        { label: "Sim Speedup", value: "3.5× (~11s PR)" },
        { label: "Noise Cut", value: "-41M lines/wk" }
      ],
      stack: [
        "MuJoCo Simulation",
        "OpenTelemetry (gRPC)",
        "GCP Pub/Sub & GCS",
        "Apache Airflow (K8s)",
        "Snowflake & BigQuery",
        "Looker",
        "HIL Bench"
      ],
      details: [
        "Selected MuJoCo over custom physics ('buy over build') and built a two-tier CI simulation pipeline: CPU simulation on every pull request (~11 s per test) and GPU full-stack pre-merge simulation—delivering a 3.5× speedup.",
        "Built deterministic regression suites running green for ~6 months alongside a 5-tier validation path (CPU Sim → GPU Sim → HIL Bench → Test Stand → Field).",
        "Led the device-to-cloud observability pipeline (OpenTelemetry over gRPC → Pub/Sub → Parquet on GCS → Airflow on Kubernetes → Snowflake/BigQuery → Looker) achieving sub-5-minute fleet observability.",
        "Directed a log-publisher re-architecture delivering 13× throughput while removing ~41M lines/week of low-value noise."
      ],
      topology: ["Robot OTel gRPC", "Pub/Sub → Parquet", "Airflow on K8s", "Snowflake / BQ", "<5m Fleet Looker"]
    },
    {
      id: "genai-velocity-oss",
      title: "AI-First Engineering & Open-Source Agentic Tooling",
      org: "Boston Dynamics + Open Source",
      period: "2024 – Present",
      domains: ["genai", "leadership", "security"],
      badge: "Generative AI",
      accent: "indigo",
      summary:
        "Enterprise rollout of AI coding agents inside strict quality gates, LLM failure triage, plus an open-source Claude Code skills library and ReAct agent.",
      metrics: [
        { label: "Pre-Merge Cut", value: "-20% Target" },
        { label: "OSS Library", value: "345 Skills" },
        { label: "Agents / Plugins", value: "93 / 78" }
      ],
      stack: [
        "Claude Code Agents",
        "Anthropic API",
        "ReAct Coding Agent",
        "Snowflake Telemetry",
        "LLM Failure Triage",
        "GenAI Governance"
      ],
      details: [
        "Leading strategic adoption of Claude Code AI coding agents and AI-assisted code reviews inside existing quality gates ('AI inside the gates, not around them') toward a committed 20% reduction in pre-merge execution time.",
        "Built LLM-assisted triage pipelines correlating Snowflake CI/field failure telemetry and git history to propose root-cause hypotheses automatically.",
        "Independently curated and extended an open-source Claude Code ecosystem spanning 345 skills, 93 agents, and 78 plugins.",
        "Designed and built a custom ReAct coding agent directly on the Anthropic API while applying Wharton CTO Generative AI governance frameworks."
      ],
      topology: ["PR + CI Failure", "Claude Code Gate", "Snowflake + Git", "LLM RCA Hypothesis", "345 OSS Skills"]
    },
    {
      id: "home-cloud-jetbot",
      title: "Private Cloud Infrastructure & JetBot TeleOp-to-ML Stack",
      org: "Personal Engineering Lab",
      period: "Continuous · Aug 2026–Present",
      domains: ["mlops", "embedded", "distributed", "security"],
      badge: "Hands-On Full Stack",
      accent: "cyan",
      summary:
        "Home-scale mirror of the Stretch robotics & cloud stack: enterprise Proxmox/K3s private cloud + RTX 3090 GPU node paired with a C++17 Jetson Nano robot data platform.",
      metrics: [
        { label: "Server Backbone", value: "160 GB ECC / 10GbE" },
        { label: "Edge Pipeline", value: "C++17 · 1080p30" },
        { label: "Safety Switch", value: "500 ms Dead-Man" }
      ],
      stack: [
        "Proxmox VE 9.1",
        "Kubernetes (K3s) + MetalLB",
        "Longhorn + MinIO S3",
        "Gitea / Jenkins / Buildkite",
        "Harbor + Artifactory",
        "MLflow + Kubeflow",
        "C++17 + GStreamer + PyTorch",
        "FastAPI + React/Vite"
      ],
      details: [
        "Enterprise hardware backbone: HP ProLiant DL360p Gen8 (2× Xeon E5-2680, 160 GB ECC RAM, bonded 10 GbE, 8× 900 GB SAS, Proxmox VE 9.1) hosting 5 K3s VMs (embedded etcd, MetalLB, ingress-nginx) + dedicated RTX 3090 (24 GB) GPU training worker + Ryzen 9 9950X workstation + Jetson Orin Nano Super & Nano B01 edge targets.",
        "Dual-network isolation: internet-facing home network (192.168.1.0/24) separated from an air-gapped lab network (172.16.50.0/24) with per-host NAT control via the GPU node and Kubernetes Secrets credential management.",
        "Full self-hosted MLOps platform: Longhorn & MinIO S3 storage, Gitea, Jenkins ephemeral K8s build pods + Buildkite (AMD64 + ARM64 QEMU cross-compile), Harbor multi-arch registry, Artifactory, MLflow, Kubeflow, and Prometheus/Alertmanager/Grafana + NVIDIA DCGM.",
        "JetBot TeleOp-to-ML Platform (28 commits, full ADR/spec docs): C++17 edge daemon on 4 GB Jetson Nano with a 3-way GStreamer pipeline (1080p30 H.264 recording, 480p WebRTC preview, JPEG stills), local-only gamepad drive with a hard 500 ms dead-man's switch, register-level PCA9685 motor driver rewrite, FastAPI + React/Vite control UI, 50 Hz telemetry synced to MinIO, PyTorch behavior-cloning (ImitationNet) trained on RTX 3090 → MLflow → ONNX, and a Raspberry Pi Pico W MPU-6050 MicroPython IMU bridge (6/6 unit tests passing)."
      ],
      topology: ["JetBot C++17 (50Hz)", "MinIO S3 (Lab LAN)", "RTX 3090 PyTorch", "MLflow → ONNX", "Harbor Multi-Arch Deploy"]
    },
    {
      id: "carrier-sbc-cloud",
      title: "99.999% Cloud-Native Carrier SBC & Mist Cloud SaaS",
      org: "Oracle & Juniper Networks",
      period: "2014 – 2022",
      domains: ["distributed", "security", "leadership"],
      badge: "Carrier Networking",
      accent: "amber",
      summary:
        "Mission-critical telecom networking platforms: five-nines Session Border Controller cloud transformation at Oracle and AWS Mist Cloud SD-WAN migration at Juniper.",
      metrics: [
        { label: "Availability", value: "99.999%" },
        { label: "Data Plane", value: "DPDK Bypass" },
        { label: "Global Org", value: "18 Eng (US/IN)" }
      ],
      stack: [
        "DPDK Core Pinning",
        "OpenStack Cloud-Native",
        "NoSQL 1:1 / N:1 Failover",
        "Juniper Mist Cloud (AWS)",
        "Shared-Mem Logging",
        "C/C++ & Linux Kernel"
      ],
      details: [
        "Managed an 18-engineer US & India organization (through 1 manager) at Oracle delivering tier-1 carrier Session Border Controller releases at 99.999% availability.",
        "Co-architected the move from carrier appliance to cloud-native OpenStack services, separating control-plane signaling and media data-plane into independently scalable DPDK services.",
        "Designed NoSQL session stores with 1:1 and N:1 redundancy and automated failover; championed DPDK kernel-bypass packet processing over a custom stack and product-wide shared-memory logging.",
        "At Juniper Networks (re-hired after 2012–2014 tenure), led an 8-engineer team migrating the Session Smart Router (SD-WAN / 128 Technology) into multi-tenant, multi-region AWS Juniper Mist Cloud with zero disruption to customer commitments."
      ],
      topology: ["Control Signaling", "Distributed DPDK", "NoSQL N:1 Failover", "AWS Mist Cloud SaaS"]
    }
  ],

  /* ==================== DAY-TO-DAY & LEADERSHIP OPERATING SYSTEM ==================== */
  typicalDay: [
    {
      step: "01",
      title: "Fleet & Overnight CI Health",
      cadence: "Morning Triage",
      detail:
        "Review overnight customer-site field issues, nightly build results, Buildkite preflight failures, master green rate (>90% target), and LLM-proposed root-cause hypotheses."
    },
    {
      step: "02",
      title: "Cross-Org Standups & Incident Decisions",
      cadence: "Daily Sync",
      detail:
        "Run standups across Platform Software, Perception & ML, Product Security, and Test Operations. Every new Platform incident gets exactly one outcome: re-route, resolve, duplicate-link, assign RCA, or consciously defer."
    },
    {
      step: "03",
      title: "Live Field Escalations",
      cadence: "Customer Floor",
      detail:
        "Debug production fleet issues alongside Cloud Services and Product Security: enterprise firewalls, Wi-Fi bridge configs, OTA update failures, and 500+ GB per-robot log/metric offload bursts."
    },
    {
      step: "04",
      title: "Release & Branch Governance",
      cadence: "Release Train",
      detail:
        "Drive release cycles end to end: feature-readiness tracking, translation freeze deadlines, branch reset vs. cherry-pick calls for hardening rounds, and RC handoff to SQA."
    },
    {
      step: "05",
      title: "1:1s, Coaching & Staffing",
      cadence: "People Leadership",
      detail:
        "1:1s with managers, direct Platform SW engineers, and peer leads; partner with People Ops on org alignment, internal promotions, and workload-driven hiring."
    },
    {
      step: "06",
      title: "Architecture, Code & Security Reviews",
      cadence: "Technical Depth",
      detail:
        "Participate in deep design/architecture reviews (e.g., telemetry-to-Snowflake pipelines, CPU/GPU scheduling), code reviews, and Product Security audits."
    },
    {
      step: "07",
      title: "Hardware Liaison & Roadmap Prep",
      cadence: "Cross-Functional",
      detail:
        "Serve as primary software liaison to Hardware on compute/sensor interfaces and timelines; align Product, Architecture, and Field Engineering with FAE-readable Jira updates."
    },
    {
      step: "08",
      title: "Budget, Vendors & Customer Security",
      cadence: "Director Ownership",
      detail:
        "Manage org dollar budget, annual project expenses, vendor contracts, compensation planning, and enterprise customer security questionnaires."
    }
  ],

  handsOnVsDelegated: {
    handsOn: [
      {
        area: "Platform Software Team (Direct Reports)",
        detail: "Direct engineering manager for OS build, Linux distro, drivers, Secure Boot, firmware/OTA, crypto & networking."
      },
      {
        area: "Release & Branching Strategy",
        detail: "End-to-end release coordination, master vs. hardening branches, reset vs. cherry-pick calls, RC handoff to SQA."
      },
      {
        area: "CI/CD Governance & Preflight",
        detail: "No-bypass pre-merge gates, Buildkite preflight, nightly pipeline health, and Claude Code quality gate rollout."
      },
      {
        area: "Live-Site Field Escalations",
        detail: "Production debugging of firewall blocks, Wi-Fi bridges, OTA failures, and 500+ GB per-robot offload bursts."
      },
      {
        area: "Product Security Ownership",
        detail: "Secure Boot, TPM/HSM, CVE remediation SLAs, network segmentation, external pen testing & security audits."
      },
      {
        area: "Compute Allocation & Incident Command",
        detail: "Shared CPU/GPU host scheduling policy, major architecture reviews, and incident command / root cause."
      },
      {
        area: "Director Operating Ownership",
        detail: "Org design, People Ops alignment, org dollar budget, compensation planning, vendor selection & monthly roadmap."
      }
    ],
    delegated: [
      {
        area: "Trailer Unload App Stability & KPIs",
        detail: "Led via TU App manager: cross-org program coordination (MTBF), app tests, ~650 CPH throughput & intervention rate."
      },
      {
        area: "Customer Integrations & Fleet Connectivity",
        detail: "Led via TU App manager: external interfaces, workcell integration, and fleet-facing API health."
      },
      {
        area: "Perception, Localization & Calibration",
        detail: "Led via Perception & ML manager: environment world modeling, RGB/depth/lidar/ToF fusion, and sensor health checks."
      },
      {
        area: "ML Training & Triton Deployment Pipelines",
        detail: "Led via Perception & ML manager: 8-model portfolio, content-hash ONNX/TensorRT pinning, daily K8s GPU retraining."
      },
      {
        area: "Full-Time Annotation Operations",
        detail: "Led via second-line Annotation Manager reporting to Perception & ML manager (converted from contractors to FTE)."
      },
      {
        area: "Day-to-Day Sprint Execution",
        detail: "Capacity-planned sprint backlogs and task execution inside the TU App and Perception & ML teams."
      }
    ]
  },

  operatingRhythm: [
    {
      cadence: "Continuous",
      accent: "cyan",
      items: "No-bypass pre-merge gates · Buildkite preflight · Master-readiness dashboards · LLM-assisted CI/field triage · Live fleet monitoring"
    },
    {
      cadence: "Daily",
      accent: "indigo",
      items: "Standups across Platform SW, Perception & ML, Product Security & Test Ops · 1-outcome incident triage · Sprint unblocking"
    },
    {
      cadence: "Nightly",
      accent: "sky",
      items: "Nightly build pipelines · Automated daily master TU App testing (~650 CPH tracking) · Daily K8s GPU box-detector retraining"
    },
    {
      cadence: "Weekly & Sprint",
      accent: "emerald",
      items: "1:1s with managers, direct reports & peer leads · Capacity-planned sprints & backlog grooming"
    },
    {
      cadence: "Per Release",
      accent: "amber",
      items: "Feature-readiness tracking · Localization/translation freeze · RC build handoff to SQA · Hardening branch reset vs. cherry-pick"
    },
    {
      cadence: "Monthly / Quarterly / Annual",
      accent: "cyan",
      items: "Monthly rolling 6–9 mo roadmap review (Product, Hardware, Arch) & staged OTA train · Quarterly Product planning · Annual budget, comp, reviews, vendors & external pen testing"
    }
  ],

  leadershipPrinciples: [
    {
      title: "Fix process before adding headcount",
      detail: "Establish backlogs, capacity-planned sprints, and quarterly planning first so hiring is driven by demand-vs-capacity data, in dependency order."
    },
    {
      title: "Every incident gets a decision, every day",
      detail: "At Platform standup, every new incident gets exactly one outcome: re-route, resolve now, link duplicate, assign RCA, or consciously defer. Nothing sits untriaged."
    },
    {
      title: "Make the no-bypass path the fastest one",
      detail: "Treat internal platforms as products with clear golden paths—engineers adopt quality gates willingly when they are the fastest route to production."
    },
    {
      title: "Find defects at the desk, not the warehouse floor",
      detail: "Invest in a five-tier validation funnel: CPU simulation (~11 s) → GPU simulation → HIL bench → test stand → customer fleet."
    },
    {
      title: "AI inside the gates, not around them",
      detail: "Deploy Claude Code coding agents and LLM root-cause analysis under existing quality gates so velocity gains never compromise safety or reliability."
    },
    {
      title: "Buy over build when failure modes are known",
      detail: "Adopt proven foundations like MuJoCo over custom physics and DPDK over custom packet stacks so teams focus energy on differentiating value."
    },
    {
      title: "Run lean; promote from within",
      detail: "Promoted 2 of 3 pre-reorg managers internally, borrowed SMEs to set hiring bars in new domains, and add headcount against demonstrated workload."
    },
    {
      title: "Scheduling is a governance decision",
      detail: "On a shared CPU/GPU host running controls, safety comms, and ML inference, resource allocation is an architectural and leadership policy."
    },
    {
      title: "Stay close to the customer floor",
      detail: "Keep live-site debugging part of the daily job and enforce Jira communication standards that Field Application Engineers can act on immediately."
    }
  ],

  validationFunnel: [
    { tier: "Tier 1", name: "CPU Simulation", detail: "MuJoCo on every PR (~11 s/test)" },
    { tier: "Tier 2", name: "GPU Full-Stack Sim", detail: "Pre-merge perception + autonomy (3.5× faster)" },
    { tier: "Tier 3", name: "HIL Bench", detail: "Hardware-in-the-loop deterministic validation" },
    { tier: "Tier 4", name: "Test Stand", detail: "Hardening & swap-body release candidates" },
    { tier: "Tier 5", name: "Customer Fleet", detail: "Staged OTA & <5m telemetry observability" }
  ],

  modelPortfolio: [
    { model: "2D Box Detection", hwGen: "Gen 1 & Gen 2", delivery: "Content-hash ONNX + TensorRT · Daily K8s GPU retrain" },
    { model: "Stereo 3D Box Detection", hwGen: "Gen 2", delivery: "Content-hash ONNX + TensorRT · Triton served" },
    { model: "Barcode Detection", hwGen: "Gen 2", delivery: "Content-hash ONNX + TensorRT · Triton served" },
    { model: "Pick-Space Segmentation", hwGen: "Gen 2", delivery: "Content-hash ONNX + TensorRT · Triton served" },
    { model: "Trailer-Type Classification", hwGen: "Gen 2", delivery: "Content-hash ONNX + TensorRT · Triton served" },
    { model: "Fast Foundation Stereo Depth", hwGen: "Gen 2", delivery: "Stereo depth perception · Triton served" },
    { model: "Box-Placement Option Policy", hwGen: "Gen 2", delivery: "Manipulation planning · Triton served" },
    { model: "Trajectory Warm-Start", hwGen: "Gen 1 & Gen 2", delivery: "Shared ONNX model across both hardware gens" }
  ],

  homeLabTopology: {
    networks: [
      {
        name: "Home Network",
        cidr: "192.168.1.0/24",
        role: "Internet-facing UniFi router with restricted DHCP & MAC reservations",
        accent: "sky"
      },
      {
        name: "NAT Control Plane",
        cidr: "DeepLab RTX 3090",
        role: "Tainted Kubernetes GPU worker + controlled per-host NAT gateway",
        accent: "indigo"
      },
      {
        name: "Isolated Lab Network",
        cidr: "172.16.50.0/24",
        role: "Air-gapped cluster services, storage, GPU worker & robot edge fleet",
        accent: "emerald"
      }
    ],
    hardware: [
      {
        tier: "Cloud Backbone",
        spec: "HP ProLiant DL360p Gen8 · 2× Xeon E5-2680 (16C/32T) · 160 GB ECC · Bonded 10 GbE · 8× 900 GB SAS · Proxmox VE 9.1",
        role: "5 Ubuntu 22.04 K3s VMs (embedded etcd, MetalLB, ingress-nginx, Longhorn/ZFS, MinIO)"
      },
      {
        tier: "GPU Training Node",
        spec: "DeepLab Ubuntu Desktop · NVIDIA RTX 3090 (24 GB VRAM)",
        role: "Tainted K3s GPU worker for PyTorch ImitationNet training + Buildkite AMD64 + DCGM telemetry"
      },
      {
        tier: "Control Workstation",
        spec: "AMD Ryzen 9 9950X · 64 GB DDR5 · RTX 4070 12 GB · 4 TB NVMe Gen4",
        role: "kubectl/Helm control station & FastAPI/React TeleOp operator UI"
      },
      {
        tier: "Edge Fleet Targets",
        spec: "Jetson Orin Nano Super (JetPack 6) · Jetson Nano B01 (JetPack 4.6) · Raspberry Pi Pico W (MPU-6050 IMU)",
        role: "C++17 3-way GStreamer edge daemon, 500 ms dead-man's switch, ARM64 QEMU CI/CD target"
      }
    ],
    honestStatus: [
      "1080p30 H.264 recording, 50 Hz telemetry sync to MinIO, Prometheus/Grafana scraping, and synthetic PyTorch ImitationNet → MLflow → ONNX training are verified end to end.",
      "Pico W MPU-6050 MicroPython IMU bridge is unit-tested (6/6 passing) with a simulator pending physical wiring; robot-side WebRTC signaling & LAN REST API auth are tracked next milestones."
    ]
  },

  /* ==================== CAREER EXPERIENCE ==================== */
  experience: [
    {
      id: "boston-dynamics",
      company: "Boston Dynamics",
      location: "Waltham, MA",
      role: "Associate Director of Software Infrastructure (Stretch Robotics)",
      period: "Oct 2022 – Present",
      current: true,
      domains: ["embedded", "mlops", "genai", "security", "leadership", "distributed"],
      bullets: [
        {
          lead: "Current Org & Hybrid Leadership (Jul 2026 – Present)",
          domain: "leadership",
          text: "Lead a 28-person, all-full-time, three-team organization (Platform Software, Trailer Unload Application, Perception & ML) with full org budget, compensation, and vendor ownership. Directly manage Platform Software engineers and lead Truck Unload and Perception & ML through two managers plus a second-line annotation manager."
        },
        {
          lead: "Platform Software & Stack Security (Direct Management)",
          domain: "embedded",
          text: "Own the hardware-software layer (OS build, Linux distribution, bootloader/Secure Boot, network/GPU/camera drivers, manufacturing imaging, firmware/OTA, device crypto, firewall/networking, diagnostics, unified faults, and perf tooling) alongside Central Product Security (audits, pen testing, CVE SLAs, customer security questionnaires) with a strict daily 1-outcome incident-triage discipline."
        },
        {
          lead: "Real-Time Compute & Multi-Year Hardware Roadmap",
          domain: "embedded",
          text: "Directed a cross-team fix on a shared CPU/GPU host (Intel Xeon D + discrete NVIDIA RTX) eliminating safety-stop timeouts against a 5 ms deadline and cutting CPU pressure 5–10% with zero control-latency regression. Restructuring GPU/CPU scheduling to pipeline next-task perception and leading platform strategy toward NVIDIA Thor."
        },
        {
          lead: "Perception, ML Platform & Full-Time Annotation Conversion",
          domain: "mlops",
          text: "Lead the full perception-to-manipulation stack: environment world modeling (RGB/depth cameras, 2D lidar, 1D ToF sensors), 2D & stereo 3D box detection, barcode detection, pick-space segmentation, trailer classification, stereo depth, grasp intelligence, sensor calibration, Triton serving, content-hash pinned ONNX/TensorRT models across multiple hardware generations, and daily K8s GPU retraining. Converted contract annotators to full-time staff under a dedicated manager."
        },
        {
          lead: "Trailer Unload Application & Fleet Connectivity",
          domain: "leadership",
          text: "Own stability, architecture, cross-org coordination (MTBF), and KPIs of the end-to-end Trailer Unload app—averaging ~650 cases per hour (CPH) in daily master testing—plus customer integrations and fleet connectivity absorbed post-reorg."
        },
        {
          lead: "Generative AI Workflows & Automated RCA",
          domain: "genai",
          text: "Leading adoption of Claude Code AI coding agents and AI-assisted code review inside existing quality gates toward a 20% reduction in pre-merge execution time. Built LLM-assisted triage pipelines correlating Snowflake CI/field telemetry and git history to generate root-cause hypotheses."
        },
        {
          lead: "Release Platform, CI/CD & Live Field Escalations",
          domain: "security",
          text: "Designed and own the trunk-based CI/CD and release engine (no-bypass pre-merge gates, SHA-256 verification, monthly staged OTA trains), recovering master CI green rate from 60% to sustained >90%. Own release cycles, hardening branches, and live-site field escalations across global retail/logistics fleets (firewalls, Wi-Fi bridges, OTA, 500+ GB offload bursts)."
        },
        {
          lead: "Pre-Reorg Scale, Simulation & Telemetry (Oct 2022 – Jul 2026)",
          domain: "distributed",
          text: "Grew a 7-person, 1-manager team to ~35 engineers through 3 managers (2 internal promotions, 1 external hire). Built Simulation (MuJoCo on every PR ~11 s, 3.5× speedup) and Dev Test Automation (deterministic suites ~6 months green, HIL bench) from zero, and led Cloud Integration (GCP/K8s) and Data/Telemetry (OTel → Pub/Sub → GCS Parquet → Airflow → Snowflake/BigQuery → Looker: <5 min fleet observability, 13× log throughput, ~41M noise lines/week removed) prior to a July 2026 company reorg."
        }
      ]
    },
    {
      id: "private-ai-infra",
      company: "Personal Engineering Lab (Private Cloud, JetBot & OSS AI)",
      location: "Independent Architecture",
      role: "Principal Architect — Self-Hosted Cloud, Edge Robotics & Agentic AI",
      period: "Continuous Development",
      current: true,
      isIndependent: true,
      domains: ["mlops", "embedded", "distributed", "genai", "security"],
      bullets: [
        {
          lead: "Home Private Cloud (Enterprise Server + K3s)",
          domain: "distributed",
          text: "Built and operate a Proxmox VE 9.1 / K3s Kubernetes private cloud on an HP ProLiant DL360p Gen8 (160 GB ECC, bonded 10 GbE) plus an RTX 3090 GPU worker and Jetson Orin Nano Super / Nano B01 edge targets across an isolated lab network (172.16.50.0/24). Deployed MetalLB, ingress-nginx, Longhorn, MinIO S3, Gitea, Jenkins, Buildkite (AMD64 + ARM64 QEMU), Harbor, Artifactory, MLflow, Kubeflow, and Prometheus/Grafana/DCGM."
        },
        {
          lead: "JetBot TeleOp-to-ML Data Platform (Aug 2026 – Present)",
          domain: "embedded",
          text: "Architected a C++17 edge daemon on a 4 GB Jetson Nano (3-way GStreamer: 1080p30 H.264, 480p WebRTC, JPEG stills; local gamepad + 500 ms dead-man's switch; register-level PCA9685 motor driver), FastAPI + React/Vite UI, 50 Hz telemetry → MinIO → PyTorch ImitationNet → MLflow → ONNX pipeline, and a Raspberry Pi Pico W MPU-6050 IMU bridge."
        },
        {
          lead: "Open-Source Agentic AI Tooling",
          domain: "genai",
          text: "Curated and extended an open-source Claude Code library of 345 skills, 93 agents, and 78 plugins, and built a custom ReAct coding agent directly on the Anthropic API."
        }
      ]
    },
    {
      id: "juniper",
      company: "Juniper Networks",
      location: "Burlington, MA",
      role: "Engineering Lead, SaaS & Cloud Transformation",
      period: "Jun 2021 – Oct 2022",
      current: false,
      domains: ["distributed", "leadership"],
      bullets: [
        {
          lead: "SD-WAN to AWS Mist Cloud Migration",
          domain: "distributed",
          text: "Led an 8-engineer team bringing the Session Smart Router (SD-WAN, acquired with 128 Technology) under centralized management in Juniper Mist Cloud, a multi-tenant, multi-region SaaS platform on AWS, with zero risk to active customer commitments."
        },
        {
          lead: "Reusable Cloud-Native Architecture Patterns",
          domain: "leadership",
          text: "Designed scalable cloud-integration patterns adopted across additional Juniper enterprise product lines. Re-hired into this leadership role following an earlier Senior Staff Engineer tenure at Juniper (2012–2014)."
        }
      ]
    },
    {
      id: "oracle",
      company: "Oracle Corporation",
      location: "Burlington, MA",
      role: "Senior Engineering Manager, Communications Business Unit",
      period: "May 2014 – Jun 2021",
      current: false,
      domains: ["distributed", "leadership", "security"],
      bullets: [
        {
          lead: "Global Organization & 99.999% Carrier Platforms",
          domain: "leadership",
          text: "Managed an 18-engineer organization across US and India sites through one manager, delivering mission-critical Session Border Controller (SBC) security and policy-enforcement releases to tier-1 carriers at 99.999% availability."
        },
        {
          lead: "Cloud-Native OpenStack & DPDK Kernel-Bypass",
          domain: "distributed",
          text: "Co-architected the move from carrier-grade appliance to cloud-native OpenStack services separating control-plane signaling from distributed DPDK media forwarding. Championed DPDK core pinning over a custom stack, drastically increasing API throughput and concurrency resilience."
        },
        {
          lead: "High-Availability Session Stores & Observability",
          domain: "security",
          text: "Designed NoSQL session stores with 1:1 and N:1 redundancy and automated failover, and established shared-memory logging and structured error-handling standards adopted product-wide."
        }
      ]
    },
    {
      id: "earlier",
      company: "Juniper, Sycamore, GenBand, Sonus, Cedar Point & Siemens",
      location: "Massachusetts",
      role: "Senior Staff / Principal Engineer & Integration Lead",
      period: "Pre-2014 Foundation",
      current: false,
      isSummaryRole: true,
      domains: ["embedded", "distributed", "leadership"],
      bullets: [
        {
          lead: "Juniper Networks (2012–2014, Senior Staff Engineer)",
          domain: "distributed",
          text: "Session-database design, concurrent-modification algorithms, and kernel error handling."
        },
        {
          lead: "Sycamore Networks (Principal Engineer & Integration Lead)",
          domain: "embedded",
          text: "Built the system integration lab from scratch and architected controller-card redundancy with fault-tolerant data mirroring."
        },
        {
          lead: "GenBand, Sonus Networks, Cedar Point & Siemens",
          domain: "embedded",
          text: "Principal/Senior embedded and networking software engineering: SIP call control in C++ on Linux, VxWorks real-time networking software, object-oriented systems architecture, and automated validation frameworks."
        }
      ]
    }
  ],

  techEcosystem: [
    {
      category: "Embedded, Linux & Edge",
      domain: "embedded",
      items: ["Embedded Linux", "Secure Boot", "TPM / HSM", "C/C++17", "GStreamer", "VxWorks", "Jetson Orin / Nano", "Intel Xeon D"]
    },
    {
      category: "Perception, ML & MLOps",
      domain: "mlops",
      items: ["Triton Inference", "ONNX", "TensorRT", "PyTorch", "MLflow", "Kubeflow", "MuJoCo", "NVIDIA RTX & Thor", "Bazel Pinning"]
    },
    {
      category: "Generative AI & Agents",
      domain: "genai",
      items: ["Claude Code", "Anthropic API", "ReAct Agents", "Snowflake RCA", "345 OSS Skills", "GenAI Governance"]
    },
    {
      category: "Cloud, K8s & Telemetry",
      domain: "distributed",
      items: ["Kubernetes (K3s/GCP)", "Proxmox VE", "OpenTelemetry", "Snowflake / BigQuery", "Airflow / Looker", "Argo CD", "Harbor / Trivy", "MinIO / Longhorn", "Buildkite / Jenkins"]
    },
    {
      category: "Carrier Networking & Security",
      domain: "security",
      items: ["DPDK Core Pinning", "99.999% HA", "OpenStack", "AWS Mist Cloud", "SHA-256 Verification", "CVE SLAs", "Network Segmentation"]
    }
  ],

  education: [
    {
      institution: "The Wharton School, University of Pennsylvania",
      location: "Philadelphia, PA",
      degree: "Chief Technology Officer (CTO) Executive Program",
      date: "Dec 2025",
      highlight: true,
      focus: "One-year executive program focused on AI/ML integration, Generative AI governance, platform scalability, and innovation leadership."
    },
    {
      institution: "S.I.T. College of Engineering, Bangalore University",
      location: "Bangalore, India",
      degree: "Bachelor of Engineering (B.E.) — Computer Science",
      date: "B.E. CS",
      highlight: false,
      focus: "Computer Science, Object-Oriented Design, Distributed & Embedded Systems Engineering."
    }
  ]
};
