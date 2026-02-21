# BMAD-Lite

**Business-driven Modular AI Development - Lite Edition**

A streamlined AI-driven development workflow for building applications systematically with Claude Code.

[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://github.com/yourusername/bmad-lite)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude-Code-purple.svg)](https://claude.ai/code)

---

## 🎯 What is BMAD-Lite?

BMAD-Lite is a **lightweight project management framework** designed to help developers build applications systematically using AI assistance (specifically Claude Code). Instead of ad-hoc conversations with AI, BMAD-Lite provides structure, consistency, and quality through a proven 3-phase workflow.

### The Problem

Building applications with AI assistance often leads to:

- ❌ Inconsistent code structure
- ❌ No clear requirements or architecture
- ❌ Difficulty tracking progress
- ❌ Code that doesn't follow best practices
- ❌ Lost context between sessions

### The Solution

BMAD-Lite provides:

- ✅ **Structured Planning**: Clear PRD and Architecture documents
- ✅ **Story-Based Development**: Build incrementally with tracked progress
- ✅ **Consistent Quality**: Architecture-driven code with skills integration
- ✅ **AI-Powered Workflow**: 3 specialized agents guide the process
- ✅ **Best Practices**: Integrated skills for superior code quality

---

## 🚀 Quick Start

### Prerequisites

- [Claude Code CLI](https://claude.ai/code) installed
- A project folder initialized
- Basic understanding of software development

### 5-Minute Setup

1. **Initialize BMAD-Lite in your project:**

```bash
# Copy .bmad-lite/ folder to your project root
cp -r path/to/bmad-lite/.bmad-lite ./
cp -r path/to/bmad-lite/.claude ./
```

2. **Create your project plan:**

```bash
# Create Product Requirements Document
/bmad-plan prd

# Create Technical Architecture
/bmad-plan arch
```

3. **Start building features:**

```bash
# Draft first story
/bmad-execute draft

# Implement the story
/bmad-execute develop
```

**That's it!** You're now building with BMAD-Lite. 🎉

📖 **Full guide:** See [`.bmad-lite/guide.md`](.bmad-lite/guide.md) for complete documentation.

---

## 📋 Core Concepts

### The 3-Phase Workflow

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  1️⃣  PLAN → Define requirements & architecture (once)      │
│      ↓                                                      │
│      └─ PRD (What to build) + Architecture (How to build)  │
│                                                             │
│  2️⃣  EXECUTE → Build features story by story (repeat)      │
│      ↓                                                      │
│      └─ Draft story → Implement → Validate → Next story    │
│                                                             │
│  3️⃣  REVIEW → Quality check (optional)                     │
│      ↓                                                      │
│      └─ Validate AC → Check quality → Approve or Fix       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### The 3 Agents

| Agent           | Role                              | When to Use                             |
| --------------- | --------------------------------- | --------------------------------------- |
| 🎯 **Planner**  | Strategic planning & architecture | Creating/updating PRD and Architecture  |
| ⚡ **Executor** | Implementation & development      | Building features, writing code         |
| 🔍 **Reviewer** | Quality assurance                 | Validating completed stories (optional) |

### Key Documents

```
docs/
├── prd.md              ⭐ What to build - requirements & user stories
├── architecture.md     ⭐ How to build - tech stack, structure, standards
├── progress.md         📊 Progress tracking dashboard
└── stories/
    ├── 1.1.md         📝 Individual story with tasks
    ├── 1.2.md
    └── ...
```

---

## 📊 Workflow Flowcharts

### Main Flow: BMAD-Lite Development Cycle

```mermaid
graph TB
    Start["🚀 START"] --> Plan["<b>1. PLAN</b><br/>🎯 @planner"]

    Plan --> CreatePRD["/bmad-plan prd<br/>Create PRD"]
    CreatePRD --> CreateArch["/bmad-plan arch<br/>Create Architecture"]
    CreateArch --> ShardDocs["/bmad-shard<br/>Shard Documents<br/>(Optional)"]
    ShardDocs --> PlanDone["📄 Planning Complete<br/>✓ PRD<br/>✓ Architecture"]

    PlanDone --> Execute["<b>2. EXECUTE</b><br/>⚡ @executor<br/>(Per Story)"]

    Execute --> Draft["/bmad-execute draft<br/>Draft Story"]
    Draft --> Validate["User Validates<br/>Story Draft"]
    Validate --> Implement["/bmad-execute develop<br/>• Load Skills<br/>• Write Tests<br/>• Implement Code"]
    Implement --> DoneCheck["/bmad-execute done<br/>Done Checklist<br/>✓ AC met<br/>✓ Tests pass"]

    DoneCheck --> Review["<b>3. REVIEW</b><br/>🔍 @reviewer<br/>(Optional)"]

    Review --> ReviewStory["/bmad-review story X.X<br/>• Check AC<br/>• Code Quality<br/>• Standards"]
    ReviewStory --> Decision{Decision}
    Decision -->|✅ PASS| UpdateProgress["Update Progress<br/>Mark Done"]
    Decision -->|⚠️ CONCERNS| UpdateProgress
    Decision -->|❌ FAIL| Implement

    UpdateProgress --> MoreStories{More<br/>Stories?}
    MoreStories -->|Yes| Draft
    MoreStories -->|No| Complete["🎉 COMPLETE!"]

    style Plan fill:#e3f2fd,stroke:#1976d2,stroke-width:2px,color:#000
    style Execute fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#000
    style Review fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px,color:#000
    style PlanDone fill:#c8e6c9,stroke:#388e3c,stroke-width:2px,color:#000
    style Complete fill:#c8e6c9,stroke:#388e3c,stroke-width:3px,color:#000
```

---

### Sub-Flow: Add/Update Features (Post-MVP)

```mermaid
graph TB
    Start["Need New Feature"] --> Type{Type}

    Type -->|Minor| AddStory["/bmad-plan add-story<br/>Add Story to Epic"]
    Type -->|Major| AddEpic["/bmad-plan add-epic<br/>Add New Epic"]

    AddStory --> UpdateDocs1["Update PRD"]
    AddEpic --> UpdateDocs2["Update PRD + Arch<br/>(if needed)"]

    UpdateDocs1 --> Sync
    UpdateDocs2 --> Sync

    Sync["/bmad-sync<br/>Sync Documents"] --> CheckSize{Docs<br/>Large?}

    CheckSize -->|Yes| Refactor["/bmad-refactor<br/>• Shard docs<br/>• Archive old<br/>• Keep lean"]
    CheckSize -->|No| Ready
    Refactor --> Ready

    Ready["✅ Ready to Execute<br/>Go to Main Flow"]

    style AddStory fill:#e3f2fd,stroke:#1976d2,stroke-width:2px,color:#000
    style AddEpic fill:#e3f2fd,stroke:#1976d2,stroke-width:2px,color:#000
    style Sync fill:#fff9c4,stroke:#f57f17,stroke-width:2px,color:#000
    style Refactor fill:#ffccbc,stroke:#e64a19,stroke-width:2px,color:#000
    style Ready fill:#c8e6c9,stroke:#388e3c,stroke-width:2px,color:#000
```

---

### Sub-Flow: Utilities

```mermaid
graph TB
    Utils["<b>UTILITY COMMANDS</b>"]

    Utils --> Status["/bmad-status<br/>Check Project Progress<br/>• Overall status<br/>• Story status<br/>• Epic progress"]

    Utils --> Refactor["/bmad-refactor<br/>Restructure Documents<br/>• Keep docs lean<br/>• Shard large files<br/>• Archive completed"]

    Utils --> Sync["/bmad-sync<br/>Synchronize Documents<br/>• Sync epic changes<br/>• Sync story changes<br/>• Full sync check"]

    Utils --> Shard["/bmad-shard<br/>Split Documents<br/>• Split PRD sections<br/>• Split Architecture<br/>• Easier navigation"]

    style Utils fill:#e0e0e0,stroke:#757575,stroke-width:2px,color:#000
    style Status fill:#e1f5fe,stroke:#0277bd,stroke-width:1px,color:#000
    style Refactor fill:#fff3e0,stroke:#ef6c00,stroke-width:1px,color:#000
    style Sync fill:#f3e5f5,stroke:#6a1b9a,stroke-width:1px,color:#000
    style Shard fill:#e8f5e9,stroke:#2e7d32,stroke-width:1px,color:#000
```

---

### Quick Command Reference

```mermaid
graph LR
    subgraph Planning["🎯 PLANNING"]
        P1["/bmad-plan prd"]
        P2["/bmad-plan arch"]
        P3["/bmad-plan add-epic"]
        P4["/bmad-plan add-story"]
    end

    subgraph Execution["⚡ EXECUTION"]
        E1["/bmad-execute draft"]
        E2["/bmad-execute develop"]
        E3["/bmad-execute done"]
    end

    subgraph Review["🔍 REVIEW"]
        R1["/bmad-review story X.X"]
        R2["/bmad-review quick X.X"]
    end

    subgraph Utils["🔧 UTILITIES"]
        U1["/bmad-status"]
        U2["/bmad-sync"]
        U3["/bmad-refactor"]
        U4["/bmad-shard"]
    end

    style Planning fill:#e3f2fd,stroke:#1976d2,stroke-width:2px,color:#000
    style Execution fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#000
    style Review fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px,color:#000
    style Utils fill:#e0f7fa,stroke:#00838f,stroke-width:2px,color:#000
```

---

## 🎨 Features

### ✨ Structured Development

- **PRD (Product Requirements Document)**: Define goals, features, user stories
- **Architecture Document**: Tech stack, folder structure, coding standards
- **Story-Based Development**: Build incrementally with clear acceptance criteria

### 🤖 AI-Powered Workflow

- **3 Specialized Agents**: Planner, Executor, Reviewer
- **Context-Aware**: Agents understand project structure and requirements
- **Skills Integration**: Use specialized AI skills for better code quality

### 📈 Progress Tracking

- **Story Status Lifecycle**: Draft → Approved → InProgress → Review → Done
- **Task Checkboxes**: Track completion of individual tasks
- **Progress Dashboard**: See overall project status at a glance

### 🛠️ Quality & Consistency

- **Architecture Compliance**: Code follows defined structure and standards
- **Source Tree Enforcement**: Files created in correct locations
- **Tech Stack Adherence**: Only approved technologies used
- **Skills Integration**: Best practices automatically applied

### 🔌 Skills Library

Integrated specialized AI prompts for:

- `@test-driven-development` - TDD approach with tests first
- `@systematic-debugging` - Methodical bug fixing
- `@react-best-practices` - React performance optimization
- `@api-design-principles` - RESTful API design
- `@senior-fullstack` - Full-stack best practices
- And many more...

---

## 📂 Project Structure

```
bmad-lite/
│
├── .bmad-lite/                    # Core framework
│   ├── config.yaml                # Configuration settings
│   ├── workflow.yaml              # Workflow definition
│   ├── guide.md                   # Complete user guide
│   │
│   ├── agents/                    # Agent definitions
│   │   ├── planner.md            # Planning agent
│   │   ├── executor.md           # Execution agent
│   │   └── reviewer.md           # Review agent
│   │
│   ├── templates/                 # Document templates
│   │   ├── prd.yaml              # PRD structure
│   │   ├── architecture.yaml     # Architecture structure
│   │   ├── epic.yaml             # Epic template
│   │   └── story.yaml            # Story template
│   │
│   ├── tasks/                     # Detailed workflows
│   │   ├── create-epic.md
│   │   ├── create-story.md
│   │   └── shard-doc.md
│   │
│   ├── checklists/               # Validation checklists
│   │   ├── planning-checklist.md
│   │   └── done-checklist.md
│   │
│   └── data/                     # Reference data
│       └── tech-preferences.md
│
├── .claude/                      # Claude Code integration
│   ├── commands/BMad-Lite/       # Slash commands
│   │   ├── bmad-plan.md
│   │   ├── bmad-execute.md
│   │   ├── bmad-review.md
│   │   ├── bmad-status.md
│   │   ├── bmad-sync.md
│   │   └── bmad-refactor.md
│   │
│   └── skills/                   # Skills library
│       ├── test-driven-development/
│       ├── systematic-debugging/
│       ├── react-best-practices/
│       ├── api-design-principles/
│       └── ...
│
├── docs/                         # Generated documentation
│   ├── prd.md                   # Your project's PRD
│   ├── architecture.md          # Your project's architecture
│   ├── progress.md              # Progress tracking
│   └── stories/                 # Story files
│       ├── 1.1.md
│       └── ...
│
└── src/                         # Your application code
    └── ... (structure defined in architecture.md)
```

---

## 🎓 Usage Guide

### Planning Phase (Do Once)

```bash
# 1. Create Product Requirements Document
/bmad-plan prd
# → Defines what to build: goals, features, user stories

# 2. Create Architecture Document
/bmad-plan arch
# → Defines how to build: tech stack, folder structure, standards

# 3. Shard Documents (Optional - for large projects)
/bmad-shard
# → Splits PRD and Architecture into manageable sections
# → Easier navigation, faster loading, better organization

# Optional: Create separate epic files
/bmad-plan epic
```

**Output:**

- ✅ `docs/prd.md` - Your requirements
- ✅ `docs/architecture.md` - Your technical design
- ✅ `docs/prd/` and `docs/architecture/` - Sharded sections (if using shard)

### Execution Phase (Repeat Per Story)

```bash
# 1. Draft next story from PRD
/bmad-execute draft
# → Creates story file with tasks, AC, dev notes

# 2. Review and approve the story
# (Check the generated docs/stories/X.X.md file)

# 3. Implement the story
/bmad-execute develop
# → Writes code following architecture, uses skills, runs tests

# 4. Validate completion
/bmad-execute done
# → Checks all AC met, tests pass, quality standards met
```

**Output:**

- ✅ Working code in `src/`
- ✅ Tests passing
- ✅ Story marked as complete

### Review Phase (Optional)

```bash
# Full quality review
/bmad-review story 1.1

# Quick review for simple changes
/bmad-review quick 1.2
```

### Adding Features Post-MVP

```bash
# Add a new epic (major feature)
/bmad-plan add-epic

# Add a story to existing epic
/bmad-plan add-story

# Then execute as normal
/bmad-execute draft
/bmad-execute develop
```

### Tracking Progress

```bash
# View overall project status
/bmad-status

# View specific story status
/bmad-status story 1.1
```

---

## 🎯 Commands Reference

### Planning Commands

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `/bmad-plan prd`       | Create Product Requirements Document |
| `/bmad-plan arch`      | Create Architecture document         |
| `/bmad-plan epic`      | Create epic files (optional)         |
| `/bmad-plan add-epic`  | Add new epic to existing PRD         |
| `/bmad-plan add-story` | Add story to existing epic           |
| `/bmad-plan validate`  | Run planning validation checklist    |

### Execution Commands

| Command                          | Description               |
| -------------------------------- | ------------------------- |
| `/bmad-execute draft`            | Draft next story from PRD |
| `/bmad-execute develop`          | Implement current story   |
| `/bmad-execute done`             | Validate story completion |
| `/bmad-execute use-skill [name]` | Use specific skill        |

### Review Commands

| Command                   | Description                     |
| ------------------------- | ------------------------------- |
| `/bmad-review story [id]` | Full story review               |
| `/bmad-review quick [id]` | Quick review for simple changes |

### Utility Commands

| Command                   | Description                         |
| ------------------------- | ----------------------------------- |
| `/bmad-status`            | Show overall project progress       |
| `/bmad-status story [id]` | Show specific story status          |
| `/bmad-sync epic`         | Sync new epic after changes         |
| `/bmad-sync story`        | Sync new story after changes        |
| `/bmad-refactor docs`     | Restructure docs to keep lean       |
| `/bmad-shard`             | Split large documents into sections |

---

## 💡 Example Workflow

### Building a Task Management App

```bash
# === PHASE 1: PLANNING ===

# Create PRD
/bmad-plan prd
> Define: Task management for teams
> Epics: User Management, Task Management, Team Collaboration
> Output: docs/prd.md ✅

# Create Architecture
/bmad-plan arch
> Tech: React, Node.js, PostgreSQL, Redux
> Structure: components/, features/, services/
> Output: docs/architecture.md ✅

# Shard Documents (Optional - for large projects)
/bmad-shard
> Splits: PRD into sections (goals, requirements, epics)
> Splits: Architecture into sections (tech-stack, data-models, etc.)
> Output: docs/prd/ and docs/architecture/ folders ✅
> Benefit: Easier navigation and faster loading


# === PHASE 2: EXECUTION (Story 1.1) ===

# Draft story
/bmad-execute draft
> Story 1.1: User Registration
> Tasks: Create User model, API endpoint, form, tests
> Output: docs/stories/1.1.md ✅

# Implement story
/bmad-execute develop
> Loading: Architecture context, skills
> Implementing: With TDD, following standards
> Creating: src/models/User.ts, src/controllers/auth.ts, etc.
> Testing: All tests pass ✅
> Output: Working registration feature ✅


# === PHASE 3: REVIEW (Optional) ===

# Review story
/bmad-review story 1.1
> Checking: AC met, code quality, standards
> Decision: PASS ✅
> Output: Story marked as Done ✅


# === REPEAT FOR NEXT STORIES ===

/bmad-execute draft    # Story 1.2: Login
/bmad-execute develop
/bmad-review story 1.2

/bmad-execute draft    # Story 1.3: Password Reset
/bmad-execute develop
# ... and so on
```

---

## 🆚 BMAD-Lite vs BMAD Full

| Feature            | BMAD Full                                         | BMAD-Lite                               |
| ------------------ | ------------------------------------------------- | --------------------------------------- |
| **Agents**         | 10 specialized (PM, PO, Architect, Dev, QA, etc.) | 3 unified (Planner, Executor, Reviewer) |
| **Templates**      | 12+ comprehensive templates                       | 4 core templates                        |
| **Documentation**  | Very detailed, section-by-section                 | Streamlined, essential only             |
| **Approach**       | Ask for every detail                              | Pre-populate and validate               |
| **Skills**         | Not integrated                                    | Built-in integration                    |
| **Learning Curve** | Steep (2-3 hours)                                 | Gentle (30 minutes)                     |
| **Best For**       | Large teams (5+), Enterprise                      | Solo/Small teams (1-3), MVPs            |
| **Time to Start**  | 2-3 hours                                         | 30 minutes                              |
| **Strictness**     | Very strict processes                             | Flexible, adaptable                     |

### When to Use BMAD-Lite

✅ **Use BMAD-Lite if:**

- Solo developer or small team (1-3 people)
- Building MVP, prototype, or small-to-medium projects
- Want to start coding quickly
- Need flexibility and speed
- Working on web/mobile apps

✅ **Use BMAD Full if:**

- Large team with specialized roles (5+ people)
- Enterprise project with strict compliance
- Need extensive documentation for stakeholders
- Building complex distributed systems
- Have regulatory/audit requirements

---

## 🛠️ Best Practices

### Planning

- ✅ Start with clear project goals
- ✅ Keep stories small (2-4 hours each)
- ✅ Define tech stack explicitly
- ✅ Include coding standards
- ❌ Don't skip architecture document
- ❌ Don't make stories too large

### Execution

- ✅ Always load architecture context
- ✅ Use suggested skills
- ✅ Follow Source Tree for file locations
- ✅ Write tests alongside code
- ✅ Update checkboxes as you complete tasks
- ❌ Don't create files outside Source Tree
- ❌ Don't skip tests
- ❌ Don't modify AC during development

### Quality

- ✅ Run linting and formatting
- ✅ Ensure all tests pass
- ✅ Validate AC before marking done
- ✅ Review security-related stories
- ❌ Don't skip validation checklists
- ❌ Don't rush quality checks

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Report Issues**: Found a bug? [Open an issue](https://github.com/yourusername/bmad-lite/issues)
2. **Suggest Features**: Have ideas? [Start a discussion](https://github.com/yourusername/bmad-lite/discussions)
3. **Improve Documentation**: Help make guides clearer
4. **Create Skills**: Add new specialized skills to the library
5. **Share Templates**: Contribute useful templates

### Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/bmad-lite.git

# Navigate to project
cd bmad-lite

# Copy to your project for testing
cp -r .bmad-lite /path/to/your/test/project/
```

---

## 📚 Documentation

- **[Complete User Guide](.bmad-lite/guide.md)** - Comprehensive documentation
- **[Configuration Reference](.bmad-lite/config.yaml)** - Config options
- **[Workflow Definition](.bmad-lite/workflow.yaml)** - Workflow details
- **[Templates](.bmad-lite/templates/)** - Document templates

### Skills Documentation

- **[Test-Driven Development](.claude/skills/test-driven-development/SKILL.md)**
- **[Systematic Debugging](.claude/skills/systematic-debugging/SKILL.md)**
- **[React Best Practices](.claude/skills/react-best-practices/SKILL.md)**
- **[API Design Principles](.claude/skills/api-design-principles/SKILL.md)**
- **[Senior Fullstack](.claude/skills/senior-fullstack/SKILL.md)**

---

## 🐛 Troubleshooting

### Common Issues

**"Story file not found"**

```bash
# Create stories folder
mkdir -p docs/stories
```

**"PRD not found"**

```bash
# Create PRD first
/bmad-plan prd
```

**"Skills not loading"**

```bash
# Check skills folder exists
ls .claude/skills/
```

**Story stuck in wrong status**

- Open the story file: `docs/stories/1.1.md`
- Manually change the `**Status:**` line
- Save and continue

📖 **Full troubleshooting guide:** See [`.bmad-lite/guide.md#troubleshooting`](.bmad-lite/guide.md#10-troubleshooting)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Claude Code Team** - For providing the AI platform
- **BMAD Framework** - Original comprehensive methodology
- **Contributors** - Everyone who helped improve BMAD-Lite

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/bmad-lite/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/bmad-lite/discussions)
- **Documentation**: [Complete Guide](.bmad-lite/guide.md)

---

## 🎉 Get Started Now!

```bash
# Copy BMAD-Lite to your project
cp -r bmad-lite/.bmad-lite ./
cp -r bmad-lite/.claude ./

# Start planning
/bmad-plan prd

# Start building
/bmad-execute draft
/bmad-execute develop
```

**Build better applications with AI assistance. Start with BMAD-Lite today!**

---

**Made with ❤️ for developers building with AI**

**Version:** 2.0.0 | **Last Updated:** 2026-02-05
