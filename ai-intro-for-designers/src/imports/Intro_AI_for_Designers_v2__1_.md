# AI Intro for Designers

A practical look at how AI works — and what it means for how we design.

---

## Why now?

AI is changing how products are built — faster than most people expected.

Some work gets faster: specs, mocks, UI generation, small fixes. Some work becomes more valuable: judgment, quality, research, systems thinking.

The role of design is not disappearing. It's evolving. The goal today is to understand the mechanics well enough to adapt intentionally.

This is a practical look at how AI works under the hood, because understanding the fundamentals lasts longer than memorizing tricks.

-----
/Content

-----

/I. Fundamentals (10px)
##Let's start with the basics (60px)
[Make a summary of the basics, LLM, tokens, context] (16px)

## What is an LLM? (32px)

A Large Language Model is a statistical prediction system. It has read an enormous amount of text and learned one thing: what word comes next. That's it. Everything else is a consequence of doing that one thing extremely well at scale. 

What it is
A prediction engine
* Trained on massive amounts of text. 
* Predicts the next token based on patterns learned during training. 
* Claude, GPT-4, and Gemini are all LLMs.

What it is NOT:

* Not a person
* Not a database
* Not a search engine. 
* It sounds confident because it predicts coherent language — not because it knows things.

-

## Tokens, not words

The model doesn't read words. It reads tokens — fragments roughly ¾ of a word on average in English. Memory, cost, and speed are all measured in tokens. The longer your input, the more context it consumes. Knowing this helps you write better, more focused prompts.

`"We design without smoke"` → `We` `·design·` `without` `·smoke` + next?

Spaces count. Punctuation counts. Emoji count.  

-

## Context is everything

AI only sees what's in its current context window — everything it's reading at once. When the window fills, the oldest content falls off. It doesn't "forget" what you said. It just isn't reading it anymore.

System rules: Tone, format, persona, limits — set before the conversation starts
Your message: The prompt you type right now
Conversation history: Everything said so far in this session
Attached files: PDFs, images, code, documents you've added

When the window fills, the oldest content falls off. 

**The key principle:** the quality of the output depends entirely on the quality of what you put in. Good context → useful output. Bad context → generic output.

-

## It has no way to say "this is true"

Only a way to say "this sounds coherent."

This is why it hallucinates confidently. It's not lying — it's predicting the most plausible continuation of your conversation. If the context doesn't contain the right information, it fills the gap with something that *sounds* right.

The fix is always the same: give it better context, and always verify the output.

-----
/II. The System (10px)
## Chat vs. Agent


**Chat** — You ask. It responds. One turn each. You drive. Like asking for a recipe.

**Agent** — You give a goal. It decides the steps. Reads files, searches the web, runs code, calls tools, re-thinks. Until it gets there. Like asking it to cook dinner for you.

Most tools today sit somewhere in between. Knowing which mode you're in helps you prompt better and set the right expectations.

-----
/III. Rules, Skills & Commands 
## Configurng the model

The LLM is a raw brain. The useful part starts when you configure it. Three layers, each with a different purpose. Together they turn a generic AI into a tool that works like a trained member of your team — one who already knows your conventions, your tone, and your recurring tasks.

-

## Rules
The house rules. Define personality, tone, format, and limits. /Set once. Always active./

Rules are instructions the model reads before every conversation. They define personality, tone, format, and limits. The most stable layer of the system. Set them in Claude Projects, custom GPTs, or any tool with a system prompt — and forget about them. They run in the background every time.

**Where to set them**
Claude Projects system prompt, custom GPTs, Cursor rules file

**What goes in**

* Tone and voice ("respond in plain language, no jargon")
* Format ("always return a structured list before any prose")
* Limits ("if you don't know, say so — don't invent")
* Role ("you are a product design assistant for a data platform")

**When to use** 
Any time you use the same tool repeatedly and want consistent behavior without re-explaining yourself every session.

**What stays out**
Task-specific instructions — those belong in Skills

**Example:**
> *You are a product design assistant for Tiger Data, working specific for Tiger Cloud. Respond in English. Never use bullet points in responses unless asked. When reviewing a component, always list edge cases before recommendations.*

-

## Skills
Your team's method, encoded. Playbooks for recurring work. / Write once · Reuse always /

Skills are Small markdown documents that tell the model how to do a specific task. You write them once — the model follows that method every time it's relevant, without you re-explaining it. The rule of thumb: if you've explained the same thing to AI three times, it should be a skill. Think of them as playbooks for recurring work.

**Where you create them:** 
A markdown file in a folder the model can access — a GitHub repo, a Claude Project, a folder in Cursor.

**What a skill contains:**

* What the task is
* The steps to follow
* What the output should look like
* Any constraints or examples

**When to create one:** 
When you've explained the same thing to AI three times. If you had to describe it once, it should be a skill.

**Examples of useful design skills:**

* *UX review* — given a screen, check for missing states, edge cases, and interaction gaps
* *UX writing* — given a feature, write the copy following Tiger Data's tone
* *Component documentation* — given a component name, document props, usage, do's and don'ts
* *Research synthesis* — given interview notes, extract themes and group findings by topic

**In practice for us:**
We are adding all skills to the shared GitHub AI repository, so everyone builds from the same base: https://github.com/timescale/td-aiguide

Anthropic also has a free course that goes deeper: *Introduction to agent skills* at anthropic.skilljar.com

-

## Commands
Shortcuts. You type / and a name. The model knows exactly what to do. /One keystroke · Full workflow/


Skills are what the model knows how to do. Commands are how you call it without explaining anything. One word, one keystroke, full workflow.  


**Where you set them:** 
Claude Projects, custom GPTs, or any tool that supports slash commands.

**When to create one:** 
When you invoke the same skill regularly and want to trigger it in one keystroke instead of describing it each time.

**Examples:**

* `/ux-review` → runs the full UX review skill on whatever screen you paste
* `/ux-writing` → writes copy for the feature you describe
* `/edge-cases` → generates a list of edge cases for the current component
* `/brief` → fills out a project brief template from a one-line description

**The compound effect:** Rules define how the model behaves. Skills define what it knows how to do. Commands make it instant. Together they turn a generic AI into a tool that works like a trained member of your team.

-----
/IV. Tools & MCP
## What the model can do beyond text.

By default, a language model only produces text. Tools extend it — they let the model take real actions in the world by calling external functions when it decides they're needed. MCP makes those connections reusable and standard.

Examples: `search_web()` · `read_file()` · `run_code()` · `query_database()`

The model decides when to use them. You decide which ones are available.

Example in practice:

> You: "What's the latest error in the console?"
> Model: calls `read_logs()` → reads the output → "There are 3 errors in the last hour, all related to a failed database connection."

-

**MCP — Model Context Protocol:**
MCP is an open standard, that makes tool connections reusable and consistent across any AI tool.

Before MCP, every integration between a model and an external tool was custom-built. Connecting Claude to Figma required different code than connecting it to Jira or Notion. N models × N tools = a different custom integration for every combination. Think of it as the USB port for AI — a universal connector that replaces a drawer full of proprietary cables.

With MCP: one standard protocol. Build a connection once, and any MCP-compatible AI tool can use it — Claude, Cursor, VS Code with Copilot, or any other agent.

**Example — Figma MCP:**
When you connect the Figma MCP to Claude Code, Claude can read your actual Figma file structure — layers, components, styles, tokens — without you copying anything manually. You share a Figma link, and the AI reads the real design data. Same protocol, works with Cursor, Claude Code, or any other MCP-compatible tool.

---

**Tiger Cloud also has an MCP server — and it's one of our own products.**

Tiger MCP is built into the Tiger CLI. When a developer connects it to their AI assistant — Claude, Cursor, VS Code — the AI gains direct access to their Tiger Cloud account and Tiger Data's documentation. Natural language, from inside their coding environment.

What that means in practice — a developer can ask their AI assistant:

* *"List my database services"* → the AI calls `tiger_service_list()` and returns the current state
* *"Create a new TimescaleDB service in eu-central-1"* → the AI calls `tiger_service_create()` and provisions it
* *"Run this query against my production database"* → the AI calls `db_execute_query()` and returns results
* *"What's the best way to design this schema for time-series data?"* → the AI calls `search_docs()`, pulls from the actual Tiger Cloud documentation, and answers with accurate, up-to-date guidance

Beyond service management, Tiger MCP also gives AI assistants access to Tiger Data's documentation and expert guides — so the AI doesn't just manage the product, it knows how to use it well. This is backed by Tiger Data's 10+ years of PostgreSQL experience, distilled into built-in prompts and skills covering schema design, query tuning, migrations, and more.

**Why this matters for design:** Tiger MCP is a live example of what we design. When we define tool names, descriptions, and command structures for our product's MCP server, we're making UX decisions — just not on a screen. A confusing tool description is a UX failure just as much as a confusing button label. This is part of what "UX is everywhere" means for us.

-----

/V. Glossaty
##Terms you'll encounter — explained plainly.

**LLM** — Large Language Model. The core AI system. Predicts the next token based on patterns learned during training. Claude, GPT-4, Gemini are all LLMs.

**Context window** — Everything the model is reading right now. Rules + conversation + files + history. When it fills up, the oldest content falls off.

**Token** — The unit the model reads and counts. Roughly ¾ of a word in English. Memory, cost, and speed are all measured in tokens.

**Hallucination** — When the model generates something plausible but incorrect. It's not lying — it's predicting, and the prediction was wrong. The fix is better context and always verifying outputs.

**Temperature** — A setting that controls how much randomness the model uses. Low = predictable and conservative. High = more varied and creative. Most tools set this for you automatically depending on the task.

**RAG (Retrieval-Augmented Generation)** — A technique for giving the model access to documents too large to fit in the context window. The system searches for the most relevant chunks and injects only those into the context. This is how Claude Skills work in practice — and how Tiger MCP's documentation search works.

**MCP (Model Context Protocol)** — The open standard for connecting AI models to external tools and services. Introduced by Anthropic in November 2024. Built around three primitives: **tools** (actions the model can call), **resources** (data or content it can read), and **prompts** (reusable templates). The USB port for AI.

**CLI (Command Line Interface)** — A text-based way to interact with a computer or product — no visual interface, just commands you type. `git commit`, `npm install`, `tiger services list` are CLI commands. Relevant for us because many Tiger Data users interact with our product this way, not just through the console.

**API (Application Programming Interface)** — The way software talks to other software. When Claude calls a tool, it uses an API. When our product exposes capabilities to other systems or agents, it does so through an API.

**Vibe-coding** — Informal term for using AI coding tools to write or modify code through natural language, without being a developer. "Fix the spacing on this button" or "make this banner dismissible" typed into Claude Code instead of written as code manually.

**PR (Pull Request)** — A way to propose a code change for review before it's merged into the main codebase. Relevant for designers because vibe-coding workflows end in a PR — engineering reviews and merges, but design can now initiate.

---
/VI. AI in design 
## Two ways AI enters design work
AI is entering design workflows in two fundamentally different ways. Knowing which mode you're in changes how you work — and what you should expect out of the tool.

**Via A**
**AI inside tools.** 
Small tasks within the usual flow. Generate realistic copy, create variations, translate screens, suggest layouts, rename layers. An extra button inside Figma. Same way of working.

**Via B**
**AI as the workspace.** 
A different mode entirely. Claude, Cursor, Figma Make, Claude Code. You describe what you want in a conversation. The tool produces the artifact. Not a button — a whole new way of working.


---

## The tools — what each one is and when to use it

These are the tools most relevant to design today. They're not interchangeable — each one has a different strength. The best habit is knowing which tool fits the job, not picking a favorite and forcing everything through it.

# How the process is changing

| Before | Now |
|---|---|
| Static specs in Figma | Interactive coded prototypes |
| Long handoffs | Continuous collaboration loops |
| Design ends at handoff | Design participates in shipping |
| Manual repetitive work | AI-assisted workflows |
| AI as occasional helper | AI as a thinking partner at every stage |

The prototype increasingly *is* the spec.


---
/VII Tool guide

### The right tool for the job
These tools are not interchangeable — each has a distinct strength. The best habit is knowing which fits the task, not forcing everything through one favorite.

Thinking and conversation

**Claude** *(claude.ai)*
Your main AI thinking partner. Reasons through problems, writes and refines copy, synthesizes research, and holds context across a long conversation. Load it with files, skills, and project context and it behaves like a teammate who already knows your work.
*Best for: UX writing, research synthesis, reviewing proposals, edge case brainstorming.*

**ChatGPT** *(chat.openai.com)*
OpenAI's general-purpose assistant. Similar to Claude in capability. Good for a second opinion, quick questions, or image generation via DALL·E.
*Best for: quick questions, image generation, experimenting with prompts.*

**Gemini** *(gemini.google.com)*
Google's AI assistant. Lives inside Google Workspace — Docs, Sheets, Slides, Gmail. Best if your workflow already runs on Google Drive.
*Best for: summarizing documents in Drive, Google Workspace tasks.*

---

### Coding and building

**Claude Code** *(terminal / IDE)*
An agentic coding tool that reads your codebase, runs commands, and makes changes directly. For designers, this is the main vibe-coding tool — fixing UI bugs, building prototypes, or pulling production flows into Figma via MCP. You don't need to write code, but you need to review what it produces.
*Best for: UI fixes, interactive prototypes, running Claude Skills, anything that touches the codebase.*

**Cursor** *(cursor.com)*
VS Code with AI built in throughout. You describe what you want in natural language; it edits, refactors, and navigates. Connects to MCP servers (Figma, Tiger Cloud). More of an engineer's daily driver, but useful for designers working in code regularly.
*Best for: FE implementation, working alongside engineers, code-aware design review.*

**VS Code** *(code.visualstudio.com)*
The standard code editor. Not AI-native, but works with GitHub Copilot. The most familiar environment for engineers — useful when collaborating on the same files.
*Best for: occasional code work, code review alongside engineers.*

**Codex** *(platform.openai.com)*
OpenAI's agentic coding tool, similar to Claude Code. Less relevant for daily design work — good to know it exists.
*Best for: engineering tasks, not a primary design tool.*

---

### Design and prototyping

**Claude Design** *(claude.ai/design)*
A mode within Claude for generating UI. Produces HTML mockups and design specs through conversation. Good for exploring ideas quickly before opening Figma. Can be loaded with Tiger Data's design system context to produce more accurate output.
*Best for: early-stage UI exploration, generating coded mockups from a description.*

**Figma Make** *(figma.com/make)*
A native Figma tool powered by Claude. Select a frame, describe the interaction, and Make generates a working prototype with React code — without leaving Figma. Make Kits (early access) can import your Figma library and generate real components and CSS from your tokens.
*Best for: turning static designs into interactive prototypes, designer-driven prototyping.*

**Paper** *(paper.design)*
An AI-native canvas where what you draw is real HTML and CSS, not a picture of UI. Still in alpha but solves the design-to-code gap at the source. Has an MCP server so agents can read and write to the canvas.
*Best for: experimental prototyping. Worth watching, not yet production-ready.*

**Pencil** *(pencil.di)*
A design tool with Claude Code built directly into the canvas. Design and generate code in one place. In early access, free, and lower learning curve than a full code editor.
*Best for: lightweight prototyping where you want code output without switching tools.*

---

### Research and synthesis

**NotebookLM** *(notebooklm.google.com)*
Google's research synthesis tool. Upload interview notes, recordings, reports, or support tickets — then query them like a document. Can also generate audio summaries of long source material.
*Best for: synthesizing research after interviews, making sense of large volumes of qualitative data.*

---

### Quick reference — which tool for what

| Task | Tool |
|---|---|
| Thinking through a complex design problem | Claude |
| Reviewing a proposal or document | Claude |
| UX writing and copy | Claude (with UX writing skill) |
| Quick question or second opinion | ChatGPT or Gemini |
| Research synthesis after user interviews | NotebookLM |
| Fixing a small UI bug in code | Claude Code |
| Building an interactive prototype | Claude Code or Figma Make |
| Pulling production UI into Figma | Claude Code + Figma MCP |
| Exploring a UI concept quickly | Claude Design |
| Designing + generating code in one step | Paper or Pencil (experimental) |
| Working alongside engineers in the codebase | Cursor or VS Code |
| Daily design work | Figma (+ Figma Make for prototypes) |



---
/VIII. Whats stays human

## The things AI can't replicate

As implementation gets faster, the differentiators shift. These are the skills that grow in importance — not despite AI, but because of it.

* **Product judgment** — knowing what to build and what not to
* **Interaction quality** — how things feel in motion; the details that build trust
* **Clarity** — making complex systems feel simple
* **System coherence** — keeping the product feeling like one thing as it grows
* **Customer empathy** — deep understanding of who uses this and what success looks like
* **AI accelerates execution** - It does not decide what's worth building, what's worth shipping, or what actually serves the user. That's still yours.

-

## Three habits that make the difference

**1. Care for the context.** What goes into the window decides what comes out. Paste the document. Give the example. Define the format. The more specific the input, the more useful the output.

**2. Package what you repeat.** If you've explained the same thing to AI three times, make it a skill. If you invoke it often, give it a command. This is how individual knowledge becomes team knowledge.

**3. Always verify.** AI is fluent. Fluency is not the same as truth. Data, copy, dimensions, edge cases — if you're shipping it, you review it.

---

## The future of design is not less design.

More judgment. More systems thinking. More responsibility for quality. More proximity to the product itself. AI changes the tools. Our job is still to make complex things feel simple, trustworthy, and useful.


What to learn more? Anthropic has free courses that go further on the topics covered here at anthropic.skilljar.com
