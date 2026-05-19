import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useState } from "react";
import TigerDataLogo from "../imports/TigerDataTigerData/TigerDataTigerData";

export default function App() {
  const { scrollYProgress } = useScroll();
  const [navOpen, setNavOpen] = useState(false);

  // Smooth gradient blob scaling and opacity based on scroll - bigger at the end
  const blobScale = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1.5, 4]);
  const blobOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.13, 0.18, 0.3]);

  return (
    <div className="min-h-screen bg-white text-[#080807] overflow-x-hidden relative font-['Geist',sans-serif]">
      {/* Dot grid background */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(8,8,7,0.15) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Floating gradient blobs - smoother animations */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '700px',
            height: '600px',
            background: '#F4FF7D',
            top: '-15%',
            left: '-10%',
            filter: 'blur(120px)',
            scale: blobScale,
            opacity: blobOpacity,
            willChange: 'transform'
          }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -30, 40, 0],
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.33, 0.66, 1]
          }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '600px',
            height: '700px',
            background: '#4B7BFF',
            top: '30%',
            right: '-15%',
            filter: 'blur(120px)',
            scale: blobScale,
            opacity: blobOpacity,
            willChange: 'transform'
          }}
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 30, -40, 0],
          }}
          transition={{
            duration: 38,
            repeat: Infinity,
            ease: "easeInOut",
            delay: -10,
            times: [0, 0.33, 0.66, 1]
          }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            background: '#FF5843',
            bottom: '-10%',
            left: '30%',
            filter: 'blur(120px)',
            scale: blobScale,
            opacity: blobOpacity,
            willChange: 'transform'
          }}
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 44,
            repeat: Infinity,
            ease: "easeInOut",
            delay: -20,
            times: [0, 0.33, 0.66, 1]
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Floating sidebar navigation - rotated on the left edge */}
        <div className="fixed left-[108px] bottom-12 z-40 hidden xl:block">
          <div style={{ transform: 'rotate(-90deg)', transformOrigin: 'bottom left' }}>
            <div className="flex items-center gap-3">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#B4B4AC] whitespace-nowrap">
                / Content
              </div>
              <div className="flex flex-col gap-1.5">
                {/* Row 1 */}
                <div className="flex gap-1.5">
                  {[
                    { href: '#fundamentals', text: '1. Fundamentals' },
                    { href: '#system', text: '2. The system' },
                    { href: '#rules', text: '3. Rules, Skills & Commands' }
                  ].map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.1em] uppercase text-[#8C8C84] border border-[#D4D4CC] px-3 py-1.5 rounded transition-all hover:border-[#080807] hover:text-[#080807] hover:bg-white whitespace-nowrap"
                    >
                      {item.text}
                    </a>
                  ))}
                </div>
                {/* Row 2 */}
                <div className="flex gap-1.5">
                  {[
                    { href: '#tools-mcp', text: '4. Tools & MCP' },
                    { href: '#glossary', text: '5. Glossary' },
                    { href: '#design-work', text: '6. AI in design work' },
                    { href: '#tool-guide', text: '7. Tool guide' },
                    { href: '#habits', text: '8. What stays human' }
                  ].map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.1em] uppercase text-[#8C8C84] border border-[#D4D4CC] px-3 py-1.5 rounded transition-all hover:border-[#080807] hover:text-[#080807] hover:bg-white whitespace-nowrap"
                    >
                      {item.text}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile nav toggle */}
        <div className="fixed left-4 bottom-5 z-40 xl:hidden flex flex-col items-start gap-2">
          <AnimatePresence>
            {navOpen && (
              <motion.div
                className="glass-card rounded p-3 flex flex-col gap-1.5"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#B4B4AC] mb-1 px-1">
                  / Content
                </div>
                {[
                  { href: '#fundamentals', text: '1. Fundamentals' },
                  { href: '#system', text: '2. The system' },
                  { href: '#rules', text: '3. Rules, Skills & Commands' },
                  { href: '#tools-mcp', text: '4. Tools & MCP' },
                  { href: '#glossary', text: '5. Glossary' },
                  { href: '#design-work', text: '6. AI in design work' },
                  { href: '#tool-guide', text: '7. Tool guide' },
                  { href: '#habits', text: '8. What stays human' },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    onClick={() => setNavOpen(false)}
                    className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.1em] uppercase text-[#8C8C84] border border-[#D4D4CC] px-3 py-1.5 rounded transition-all hover:border-[#080807] hover:text-[#080807] hover:bg-white whitespace-nowrap"
                  >
                    {item.text}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button
            className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase border px-3 py-1.5 rounded transition-all whitespace-nowrap"
            style={{
              color: navOpen ? '#080807' : '#8C8C84',
              borderColor: navOpen ? '#080807' : '#D4D4CC',
              backgroundColor: 'white',
            }}
            onClick={() => setNavOpen(v => !v)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {navOpen ? '× close' : '/ nav'}
          </motion.button>
        </div>

        {/* Scroll to top button */}
        <motion.button
          className="fixed right-12 bottom-12 z-50 w-12 h-12 rounded-full bg-[#080807] text-white flex items-center justify-center hover:bg-[#2E2E2C] transition-colors max-md:right-5 max-md:bottom-5"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 12V4M8 4L4 8M8 4L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>

        {/* Nav */}
        <motion.nav
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-6 max-md:px-5"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="h-[32px] w-[150px]"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <TigerDataLogo />
            </motion.div>
          </div>
          <div className="font-['Space_Mono'] text-[12px] tracking-[0.1em] uppercase text-[#8C8C84]">
            AI Intro for Designers
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="max-w-[800px] mx-auto px-10 max-md:px-5 pt-[80px]">
          <motion.div
            className="py-[120px] max-md:py-[72px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold leading-[0.92] tracking-[-0.045em] mb-12 text-[#080807] text-[120px] max-md:text-[72px]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              AI Intro for Designers
            </motion.h1>

            <motion.p
              className="text-[18px] text-[#6A6A64] leading-[1.65] font-light mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              A practical look at how AI works — and what it means for how we design.
            </motion.p>

            <motion.h2
              className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-6 text-[#080807]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Why now?
            </motion.h2>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <p className="text-[16px] text-[#484844] leading-[1.9]">
                AI is changing how products are built — faster than most people expected.
              </p>
              <p className="text-[16px] text-[#484844] leading-[1.9]">
                Some work gets faster: specs, mocks, UI generation, small fixes. Some work becomes more valuable: judgment, quality, research, systems thinking.
              </p>
              <p className="text-[16px] text-[#484844] leading-[1.9]">
                The role of design is not disappearing. It's evolving. The goal today is to understand the mechanics well enough to adapt intentionally.
              </p>
              <p className="text-[16px] text-[#484844] leading-[1.9]">
                This is a practical look at how AI works under the hood, because understanding the fundamentals lasts longer than memorizing tricks.
              </p>
            </motion.div>
          </motion.div>


          {/* i. Fundamentals Section */}
          <Section id="fundamentals">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 1. Fundamentals
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                Let's start with the basics
              </h2>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-16">
                Understanding AI starts with three fundamentals: what an LLM actually is, how it reads and counts (tokens), and what it can see at any given moment (context). These three concepts underpin everything else — from how to write better prompts to why the model sometimes hallucinates. Get these right, and the rest makes sense.
              </p>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-4 mt-24 text-[#080807]">What is an LLM?</h3>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-8">
                A Large Language Model is a statistical prediction system. It has read an enormous amount of text and learned one thing: <em>what word comes next.</em> That's it. Everything else is a consequence of doing that one thing extremely well at scale.
              </p>

              <div className="grid grid-cols-2 gap-0 glass-card rounded overflow-hidden mb-12 max-md:grid-cols-1">
                {[
                  { label: 'What it is', title: 'A prediction engine', desc: ['Trained on massive amounts of text', 'Predicts the next token based on patterns learned during training', 'Claude, GPT-4, and Gemini are all LLMs'] },
                  { label: 'What it is NOT', title: 'Not a source of truth', desc: ['Not a person', 'Not a database', 'Not a search engine', 'It sounds confident because it predicts coherent language — not because it knows things'] }
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    className={`bg-transparent p-9 transition-colors hover:bg-white/10 ${i === 0 ? 'border-r border-[#D4D4CC]' : ''}`}
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-3.5">
                      {card.label}
                    </div>
                    <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[19px] font-bold leading-[1.2] tracking-[-0.01em] mb-2.5 text-[#080807]">
                      {card.title}
                    </h3>
                    <div className="text-[16px] text-[#484844] leading-[1.75] space-y-1">
                      {card.desc.map((item, idx) => (
                        <div key={idx} className="flex gap-2">
                          <span>—</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-4 mt-24 text-[#080807]">Tokens, not words</h3>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-8">
                The model doesn't read words. It reads tokens — fragments roughly ¾ of a word on average in English. Memory, cost, and speed are all measured in tokens. The longer your input, the more context it consumes. Knowing this helps you write better, more focused prompts.
              </p>

              <div className="bg-[#1C1C1A] font-['Space_Mono'] text-[14px] leading-[2] p-7 overflow-x-auto rounded mb-8">
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#8C8C84] mb-3.5 block">Input → tokenized</span>
                <span className="inline-block bg-[rgba(255,255,255,0.09)] border border-[rgba(255,255,255,0.13)] px-2 py-0.5 mx-0.5 text-[#FEFEFC] rounded">We</span>
                <span className="inline-block bg-[rgba(255,255,255,0.09)] border border-[rgba(255,255,255,0.13)] px-2 py-0.5 mx-0.5 text-[#FEFEFC] rounded">·design·</span>
                <span className="inline-block bg-[rgba(255,255,255,0.09)] border border-[rgba(255,255,255,0.13)] px-2 py-0.5 mx-0.5 text-[#FEFEFC] rounded">without</span>
                <span className="inline-block bg-[rgba(255,255,255,0.09)] border border-[rgba(255,255,255,0.13)] px-2 py-0.5 mx-0.5 text-[#FEFEFC] rounded">·smoke</span>
                <span className="text-[#8C8C84] mx-1.5">→</span>
                <span className="text-[#8C8C84] italic">next?</span>
                <br/><br/>
                <span className="text-[12px] text-[#BDBDBD]">Spaces count. Punctuation counts. Emoji count.</span>
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-4 mt-24 text-[#080807]">Context is everything</h3>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-7">
                AI only sees what's in its current context window — everything it's reading at once. When the window fills, the oldest content falls off. It doesn't "forget" what you said. It just isn't reading it anymore.
              </p>

              <div className="flex flex-col gap-px mb-0 glass-card rounded overflow-hidden">
                {[
                  { label: 'System rules', val: 'Tone, format, persona, limits — set before the conversation starts' },
                  { label: 'Your message', val: 'The prompt you type right now' },
                  { label: 'Conversation history', val: 'Everything said so far in this session' },
                  { label: 'Attached files', val: 'PDFs, images, code, documents you\'ve added' }
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-[200px_1fr] max-md:grid-cols-1 border-b border-[#080807]/20 last:border-b-0">
                    <div className="font-['Space_Mono'] text-[12px] font-bold tracking-[0.12em] uppercase text-[#666666] p-4 flex items-center border-r border-[#080807]/20 max-md:border-r-0 max-md:border-b">
                      {row.label}
                    </div>
                    <div className="text-[16px] text-[#484844] p-4 flex items-center leading-[1.5]">
                      {row.val}
                    </div>
                  </div>
                ))}
                <div className="bg-[#080807] px-4 py-3 font-['Space_Mono'] text-[12px] font-bold text-[#FEFEFC] tracking-[0.12em] uppercase flex items-center gap-2.5">
                  → Window limit — oldest content falls off when full
                </div>
              </div>

              <div className="glass-accent border-l-[3px] border-[#080807] p-5 mt-8 mb-7 text-[16px] text-[#080807] leading-[1.75] rounded-r">
                <strong className="font-medium">The key principle:</strong> the quality of the output depends entirely on the quality of what you put in. Good context → useful output. Bad context → generic output.
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-4 mt-24 text-[#080807]">It has no way to say "this is true"</h3>
              <p className="text-[16px] text-[#484844] leading-[1.9] mb-4">
                Only a way to say "this sounds coherent."
              </p>
              <p className="text-[16px] text-[#484844] leading-[1.9] mb-6">
                This is why it hallucinates confidently. It's not lying — it's predicting the most plausible continuation of your conversation. If the context doesn't contain the right information, it fills the gap with something that <em>sounds</em> right.
              </p>
              <div className="glass-accent border-l-[3px] border-[#080807] p-5 text-[16px] text-[#080807] leading-[1.75] rounded-r">
                The fix is always the same: give it better context, and always verify the output.
              </div>
            </div>
          </Section>

          {/* ii. The System */}
          <Section id="system">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 2. The system
              </div>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-8">
                The LLM is a raw brain. The useful part starts when you configure it — and when you understand which mode you're actually working in. They look similar. They're not.
              </p>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                Chat vs. Agent
              </h2>

              <div className="grid grid-cols-2 gap-0 glass-card my-8 rounded overflow-hidden max-md:grid-cols-1">
                <motion.div className="bg-transparent p-8 border-r border-[#D4D4CC]" whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] mb-3">Mode A</div>
                  <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[24px] font-bold tracking-[-0.02em] mb-3 text-[#080807]">Chat</h3>
                  <p className="text-[16px] text-[#484844] leading-[1.75]">You ask. It responds. One turn each. You drive. Like asking for a recipe.</p>
                </motion.div>
                <motion.div className="bg-[#080807] p-8" whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] mb-3">Mode B</div>
                  <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[24px] font-bold tracking-[-0.02em] mb-3 text-[#FEFEFC]">Agent</h3>
                  <p className="text-[16px] text-[#BDBDBD] leading-[1.75]">You give a goal. It decides the steps. Reads files, searches the web, runs code, calls tools, re-thinks. Until it gets there. Like asking it to cook dinner for you.</p>
                </motion.div>
              </div>

              <p className="text-[16px] text-[#484844] leading-[1.8] mt-2">
                Most tools today sit somewhere in between. Knowing which mode you're in helps you prompt better and set the right expectations.
              </p>
            </div>
          </Section>

          {/* iii. Rules, Skills & Commands */}
          <Section id="rules">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 3. Rules, Skills & Commands
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                Configuring the model
              </h2>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-13">
                The LLM is a raw brain. The useful part starts when you configure it. Three layers, each with a different purpose. Together they turn a generic AI into a tool that works like a trained member of your team — one who already knows your conventions, your tone, and your recurring tasks.
              </p>

              {/* Layer 1: Rules */}
              <div className="py-16">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                    <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold leading-[1.1] tracking-[-0.02em] text-[#080807] text-[32px]">
                      Rules
                    </h3>
                    <div className="flex-shrink-0 font-['Space_Mono'] text-[10px] font-bold tracking-[0.1em] uppercase border-[1.5px] border-[#B4B4AC] text-[#6A6A64] px-2.5 py-1 whitespace-nowrap mt-1.5 rounded">
                      Set once · Always active
                    </div>
                  </div>
                  <div className="text-[16px] text-[#6A6A64] italic mb-5">The house rules. Define personality, tone, format, and limits.</div>
                  <p className="text-[16px] text-[#484844] leading-[1.9] mb-6">
                    Rules are instructions the model reads before every conversation. They define personality, tone, format, and limits. The most stable layer of the system. Set them in Claude Projects, custom GPTs, or any tool with a system prompt — and forget about them. They run in the background every time.
                  </p>
                  <div className="grid grid-cols-[1fr_1fr] gap-0 glass-card mb-6 rounded overflow-hidden max-md:grid-cols-1">
                    <div className="flex flex-col gap-0 border-r border-[#D4D4CC]">
                      {[
                        { label: 'Where to set them', text: 'Claude Projects system prompt, custom GPTs, Cursor rules file' },
                        { label: 'When to use', text: 'Any time you use the same tool repeatedly and want consistent behavior without re-explaining yourself every session.' },
                        { label: 'What stays out', text: 'Task-specific instructions — those belong in Skills' }
                      ].map((cell, i) => (
                        <div key={i} className="bg-transparent p-4 border-b border-[#D4D4CC] last:border-b-0">
                          <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">{cell.label}</strong>
                          <p className="text-[16px] text-[#484844] leading-[1.6]">{cell.text}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-transparent p-4">
                      <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">What goes in</strong>
                      <div className="text-[16px] text-[#484844] leading-[1.6] space-y-1">
                        {[
                          'Tone and voice ("respond in plain language, no jargon")',
                          'Format ("always return a structured list before any prose")',
                          'Limits ("if you don\'t know, say so — don\'t invent")',
                          'Role ("you are a product design assistant for a data platform")'
                        ].map((item, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span>—</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#1C1C1A] p-6 font-['Space_Mono'] text-[14px] leading-[1.9] mb-6 rounded">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#8C8C84] mb-3 block">Example</span>
                    <span className="text-[#BDBDBD]">
                      You are a product design assistant for Tiger Data, working specific for Tiger Cloud. Respond in English. Never use bullet points in responses unless asked. When reviewing a component, always list edge cases before recommendations.
                    </span>
                  </div>
                </div>
              </div>

              {/* Layer 2: Skills */}
              <div className="py-16">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                    <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold leading-[1.1] tracking-[-0.02em] text-[#080807] text-[32px]">
                      Skills
                    </h3>
                    <div className="flex-shrink-0 font-['Space_Mono'] text-[10px] font-bold tracking-[0.1em] uppercase border-[1.5px] border-[#B4B4AC] text-[#6A6A64] px-2.5 py-1 whitespace-nowrap mt-1.5 rounded">
                      Write once · Reuse always
                    </div>
                  </div>
                  <div className="text-[16px] text-[#6A6A64] italic mb-5">Your team's method, encoded. Playbooks for recurring work.</div>
                  <p className="text-[16px] text-[#484844] leading-[1.9] mb-6">
                    Skills are Small markdown documents that tell the model how to do a specific task. You write them once — the model follows that method every time it's relevant, without you re-explaining it. The rule of thumb: if you've explained the same thing to AI three times, it should be a skill. Think of them as playbooks for recurring work.
                  </p>
                  <div className="grid grid-cols-3 gap-0 glass-card mb-6 rounded overflow-hidden max-md:grid-cols-1">
                    <div className="bg-transparent p-4 border-r border-[#D4D4CC]">
                      <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">Where you create them</strong>
                      <p className="text-[16px] text-[#484844] leading-[1.6]">A markdown file in a folder the model can access — a GitHub repo, a Claude Project, a folder in Cursor.</p>
                    </div>
                    <div className="bg-transparent p-4 border-r border-[#D4D4CC]">
                      <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">What a skill contains</strong>
                      <p className="text-[16px] text-[#484844] leading-[1.6]">What the task is · The steps to follow · What the output should look like · Any constraints or examples</p>
                    </div>
                    <div className="bg-transparent p-4">
                      <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">When to create one</strong>
                      <p className="text-[16px] text-[#484844] leading-[1.6]">When you've explained the same thing to AI three times. If you had to describe it once, it should be a skill.</p>
                    </div>
                  </div>
                  <div className="bg-[#1C1C1A] p-6 font-['Space_Mono'] text-[14px] leading-[1.9] mb-6 rounded">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#8C8C84] mb-3 block">Examples of useful design skills</span>
                    <div className="text-[#BDBDBD] space-y-1">
                      {[
                        { title: 'UX review', desc: 'given a screen, check for missing states, edge cases, and interaction gaps' },
                        { title: 'UX writing', desc: 'given a feature, write the copy following Tiger Data\'s tone' },
                        { title: 'Component documentation', desc: 'given a component name, document props, usage, do\'s and don\'ts' },
                        { title: 'Research synthesis', desc: 'given interview notes, extract themes and group findings by topic' }
                      ].map((item, i) => (
                        <div key={i} className="flex gap-2">
                          <span>—</span>
                          <span><em>{item.title}</em> — {item.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="glass-accent border-l-[3px] border-[#B4B4AC] p-5 text-[16px] text-[#484844] leading-[1.75] rounded-r mb-3">
                    <strong className="font-medium">In practice for us:</strong> We are adding all skills to the shared GitHub AI repository, so everyone builds from the same base: <a href="https://github.com/timescale/td-aiguide" className="underline">https://github.com/timescale/td-aiguide</a>
                  </div>
                  <p className="text-[16px] text-[#484844] leading-[1.75]">
                    Anthropic also has a free course that goes deeper: <em>Introduction to agent skills</em> at <a href="https://anthropic.skilljar.com" className="underline">anthropic.skilljar.com</a>
                  </p>
                </div>
              </div>

              {/* Layer 3: Commands */}
              <div className="py-16">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                    <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold leading-[1.1] tracking-[-0.02em] text-[#080807] text-[32px]">
                      Commands
                    </h3>
                    <div className="flex-shrink-0 font-['Space_Mono'] text-[10px] font-bold tracking-[0.1em] uppercase border-[1.5px] border-[#B4B4AC] text-[#6A6A64] px-2.5 py-1 whitespace-nowrap mt-1.5 rounded">
                      One keystroke · Full workflow
                    </div>
                  </div>
                  <div className="text-[16px] text-[#6A6A64] italic mb-5">Shortcuts. You type / and a name. The model knows exactly what to do.</div>
                  <p className="text-[16px] text-[#484844] leading-[1.9] mb-6">
                    Skills are <em>what</em> the model knows how to do. Commands are <em>how</em> you call it without explaining anything. One word, one keystroke, full workflow.
                  </p>
                  <div className="grid grid-cols-2 gap-0 glass-card mb-6 rounded overflow-hidden max-md:grid-cols-1">
                    <div className="bg-transparent p-4 border-r border-[#D4D4CC]">
                      <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">Where you set them</strong>
                      <p className="text-[16px] text-[#484844] leading-[1.6]">Claude Projects, custom GPTs, or any tool that supports slash commands.</p>
                    </div>
                    <div className="bg-transparent p-4">
                      <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-2">When to create one</strong>
                      <p className="text-[16px] text-[#484844] leading-[1.6]">When you invoke the same skill regularly and want to trigger it in one keystroke instead of describing it each time.</p>
                    </div>
                  </div>
                  <div className="mb-6">
                    <strong className="block font-['Space_Mono'] text-[10px] font-bold tracking-[0.14em] uppercase text-[#8C8C84] mb-3">Examples</strong>
                    <div className="flex flex-wrap gap-1.5">
                      {['/ux-review', '/ux-writing', '/edge-cases', '/brief'].map((cmd, i) => (
                        <span key={i} className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 border border-[#D4D4CC] bg-[#080807] text-[#FEFEFC] border-[#080807] rounded">
                          {cmd}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-accent border-l-[3px] border-[#080807] p-5 text-[16px] text-[#080807] leading-[1.75] rounded-r">
                    <strong className="font-medium">The compound effect:</strong> Rules define how the model behaves. Skills define what it knows how to do. Commands make it instant. Together they turn a generic AI into a tool that works like a trained member of your team.
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* iv. Tools & MCP */}
          <Section id="tools-mcp">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 4. Tools & MCP
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                What the model can do beyond text
              </h2>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-8">
                By default, a language model only produces text. Tools extend it — they let the model take real actions in the world by calling external functions when it decides they're needed. MCP makes those connections reusable and standard.
              </p>

              <p className="text-[18px] text-[#484844] leading-[1.85] mb-10">
                Examples: <span className="font-['Space_Mono']">search_web()</span> · <span className="font-['Space_Mono']">read_file()</span> · <span className="font-['Space_Mono']">run_code()</span> · <span className="font-['Space_Mono']">query_database()</span> · The model decides when to use them. You decide which ones are available.
              </p>

              <div className="bg-[#1C1C1A] p-6 font-['Space_Mono'] text-[14px] leading-[1.9] mb-10 rounded">
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#8C8C84] mb-3 block">Example in practice</span>
                <span className="text-[#BDBDBD]">
                  You: "What's the latest error in the console?"<br/>
                  Model: calls </span><span className="text-[#FEFEFC]">read_logs()</span><span className="text-[#BDBDBD]"> → reads the output → "There are 3 errors in the last hour, all related to a failed database connection."
                </span>
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-4 text-[#080807]">MCP — Model Context Protocol</h3>
              <p className="text-[16px] text-[#484844] leading-[1.9] mb-7">
                MCP is an open standard, that makes tool connections reusable and consistent across any AI tool.
              </p>
              <p className="text-[16px] text-[#484844] leading-[1.9] mb-7">
                Before MCP, every integration between a model and an external tool was custom-built. Connecting Claude to Figma required different code than connecting it to Jira or Notion. N models × N tools = a different custom integration for every combination. Think of it as the USB port for AI — a universal connector that replaces a drawer full of proprietary cables.
              </p>

              <div className="grid grid-cols-2 gap-0 glass-card my-8 rounded overflow-hidden max-md:grid-cols-1">
                <motion.div className="bg-transparent p-6 border-r border-[#D4D4CC]" whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] mb-3">Before MCP</div>
                  <p className="text-[16px] text-[#484844] leading-[1.75]">
                    Before MCP every integration between a model and an external tool was custom-built. Connecting Claude to Figma required different code than connecting it to Jira or Notion. N models × N tools = a different custom integration for every combination.
                  </p>
                </motion.div>
                <motion.div className="bg-transparent p-6" whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] mb-3">With MCP</div>
                  <p className="text-[16px] text-[#484844] leading-[1.75]">
                    One standard protocol. Build a connection once, and any MCP-compatible AI tool can use it — Claude, Cursor, VS Code with Copilot, or any other agent.
                  </p>
                </motion.div>
              </div>

              <div className="glass-accent border-l-[3px] border-[#080807] p-5 mb-12 text-[16px] text-[#080807] leading-[1.75] rounded-r">
                <strong className="font-medium">Example — Figma MCP:</strong> When you connect the Figma MCP to Claude Code, Claude can read your actual Figma file structure — layers, components, styles, tokens — without you copying anything manually. You share a Figma link, and the AI reads the real design data. Same protocol, works with Cursor, Claude Code, or any other MCP-compatible tool.
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-4 text-[#080807]">Tiger Cloud also has an MCP server — and it's one of our own products</h3>
              <p className="text-[16px] text-[#484844] leading-[1.9] mb-6">
                Tiger MCP is built into the Tiger CLI. When a developer connects it to their AI assistant — Claude, Cursor, VS Code — the AI gains direct access to their Tiger Cloud account and Tiger Data's documentation. Natural language, from inside their coding environment.
              </p>

              <p className="text-[16px] text-[#484844] leading-[1.9] mb-4">
                What that means in practice — a developer can ask their AI assistant:
              </p>

              <div className="flex flex-col gap-px glass-card rounded overflow-hidden mb-8">
                {[
                  { title: '"List my database services"', desc: 'the AI calls tiger_service_list() and returns the current state' },
                  { title: '"Create a new TimescaleDB service in eu-central-1"', desc: 'the AI calls tiger_service_create() and provisions it' },
                  { title: '"Run this query against my production database"', desc: 'the AI calls db_execute_query() and returns results' },
                  { title: '"What\'s the best way to design this schema for time-series data?"', desc: 'the AI calls search_docs(), pulls from the actual Tiger Cloud documentation, and answers with accurate, up-to-date guidance' }
                ].map((item, i) => (
                  <div key={i} className="grid grid-cols-[280px_1fr] max-md:grid-cols-1 border-b border-[#080807]/20 last:border-b-0">
                    <div className="font-['Space_Mono'] text-[12px] font-bold text-[#080807] uppercase p-4 border-r border-[#080807]/20 flex items-start tracking-[0.04em] max-md:border-r-0 max-md:border-b">
                      {item.title}
                    </div>
                    <div className="text-[16px] text-[#484844] p-4 leading-[1.7]">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[16px] text-[#484844] leading-[1.9] mb-6">
                Beyond service management, Tiger MCP also gives AI assistants access to Tiger Data's documentation and expert guides — so the AI doesn't just manage the product, it knows how to use it well. This is backed by Tiger Data's 10+ years of PostgreSQL experience, distilled into built-in prompts and skills covering schema design, query tuning, migrations, and more.
              </p>

              <div className="glass-accent border-l-[3px] border-[#B4B4AC] p-5 text-[16px] text-[#484844] leading-[1.75] rounded-r">
                <strong className="font-medium">Why this matters for design:</strong> Tiger MCP is a live example of what we design. When we define tool names, descriptions, and command structures for our product's MCP server, we're making UX decisions — just not on a screen. A confusing tool description is a UX failure just as much as a confusing button label. This is part of what "UX is everywhere" means for us.
              </div>
            </div>
          </Section>

          {/* v. Glossary */}
          <Section id="glossary">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 5. Glossary
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                Terms you'll encounter — explained plainly
              </h2>

              <div className="flex flex-col gap-px glass-card rounded overflow-hidden">
                {[
                  { term: 'LLM', def: 'Large Language Model. The core AI system. Predicts the next token based on patterns learned during training. Claude, GPT-4, Gemini are all LLMs.' },
                  { term: 'Context window', def: 'Everything the model is reading right now. Rules + conversation + files + history. When it fills up, the oldest content falls off.' },
                  { term: 'Token', def: 'The unit the model reads and counts. Roughly ¾ of a word in English. Memory, cost, and speed are all measured in tokens.' },
                  { term: 'Hallucination', def: 'When the model generates something plausible but incorrect. It\'s not lying — it\'s predicting, and the prediction was wrong. The fix is better context and always verifying outputs.' },
                  { term: 'Temperature', def: 'A setting that controls how much randomness the model uses. Low = predictable and conservative. High = more varied and creative. Most tools set this for you automatically depending on the task.' },
                  { term: 'RAG (Retrieval-Augmented Generation)', def: 'A technique for giving the model access to documents too large to fit in the context window. The system searches for the most relevant chunks and injects only those into the context. This is how Claude Skills work in practice — and how Tiger MCP\'s documentation search works.' },
                  { term: 'MCP (Model Context Protocol)', def: 'The open standard for connecting AI models to external tools and services. Introduced by Anthropic in November 2024. Built around three primitives: tools (actions the model can call), resources (data or content it can read), and prompts (reusable templates). The USB port for AI.' },
                  { term: 'CLI (Command Line Interface)', def: 'A text-based way to interact with a computer or product — no visual interface, just commands you type. git commit, npm install, tiger services list are CLI commands. Relevant for us because many Tiger Data users interact with our product this way, not just through the console.' },
                  { term: 'API (Application Programming Interface)', def: 'The way software talks to other software. When Claude calls a tool, it uses an API. When our product exposes capabilities to other systems or agents, it does so through an API.' },
                  { term: 'Vibe-coding', def: 'Informal term for using AI coding tools to write or modify code through natural language, without being a developer. "Fix the spacing on this button" or "make this banner dismissible" typed into Claude Code instead of written as code manually.' },
                  { term: 'PR (Pull Request)', def: 'A way to propose a code change for review before it\'s merged into the main codebase. Relevant for designers because vibe-coding workflows end in a PR — engineering reviews and merges, but design can now initiate.' }
                ].map((item, i) => (
                  <div key={i} className="grid grid-cols-[200px_1fr] max-md:grid-cols-1 border-b border-[#080807]/20 last:border-b-0">
                    <div className="font-['Space_Mono'] text-[12px] font-bold text-[#080807] uppercase p-4 border-r border-[#080807]/20 flex items-start tracking-[0.04em] max-md:border-r-0 max-md:border-b">
                      {item.term}
                    </div>
                    <div className="text-[16px] text-[#484844] p-4 leading-[1.7]">
                      {item.def}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* vi. AI in Design Work */}
          <Section id="design-work">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 6. AI in design work
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                Two ways AI enters design work
              </h2>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-13">
                AI is entering design workflows in two fundamentally different ways. Knowing which mode you're in changes how you work — and what you should expect out of the tool.
              </p>

              <div className="grid grid-cols-2 gap-0 glass-card rounded overflow-hidden mb-14 max-md:grid-cols-1">
                {[
                  { label: 'Via A', title: 'AI inside tools', desc: 'Small tasks within the usual flow. Generate realistic copy, create variations, translate screens, suggest layouts, rename layers. An extra button inside Figma. Same way of working.' },
                  { label: 'Via B', title: 'AI as the workspace', desc: 'A different mode entirely. Claude, Cursor, Figma Make, Claude Code. You describe what you want in a conversation. The tool produces the artifact. Not a button — a whole new way of working.' }
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    className={`bg-transparent p-9 transition-colors hover:bg-white/10 ${i === 0 ? 'border-r border-[#D4D4CC]' : ''}`}
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-3.5">
                      {card.label}
                    </div>
                    <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[19px] font-bold leading-[1.2] tracking-[-0.01em] mb-2.5 text-[#080807]">
                      {card.title}
                    </h3>
                    <p className="text-[16px] text-[#484844] leading-[1.75]">
                      {card.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] mb-6 text-[#080807]">How the process is changing</h3>
              <div className="glass-card rounded overflow-hidden mb-2">
                <table className="w-full border-collapse text-[16px]">
                  <thead>
                    <tr>
                      <th className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] text-left py-2.5 pr-5 pl-4 border-b-2 border-[#080807]/20">Before</th>
                      <th className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] text-left py-2.5 pr-5 border-b-2 border-[#080807]/20">Now</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Static specs in Figma', 'Interactive coded prototypes'],
                      ['Long handoffs', 'Continuous collaboration loops'],
                      ['Design ends at handoff', 'Design participates in shipping'],
                      ['Manual repetitive work', 'AI-assisted workflows'],
                      ['AI as occasional helper', 'AI as a thinking partner at every stage']
                    ].map((row, i) => (
                      <tr key={i}>
                        <td className="py-4 pl-4 pr-5 border-b border-[#080807]/20 align-top leading-[1.75] text-[#8C8C84] text-[16px] line-through decoration-[#B4B4AC] w-[45%]">{row[0]}</td>
                        <td className="py-4 pr-5 border-b border-[#080807]/20 align-top leading-[1.75] text-[#080807] font-medium">{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="glass-accent border-l-[3px] border-[#080807] p-5 mt-8 text-[16px] text-[#080807] leading-[1.75] rounded-r">
                The prototype increasingly <strong className="font-medium">is</strong> the spec.
              </div>
            </div>
          </Section>

          {/* vii. Tool Guide */}
          <Section id="tool-guide">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 7. Tool guide
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                The right tool for the job
              </h2>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-13">
                These tools are not interchangeable — each has a distinct strength. The best habit is knowing which fits the task, not forcing everything through one favorite.
              </p>

              {/* Thinking & conversation */}
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] py-2.5 border-b-2 border-[#080807] mb-px">
                Thinking & conversation
              </div>
              <ToolsList tools={[
                { name: 'Claude', url: 'claude.ai', logo: 'C', logoColor: '#D97757', desc: 'Your main AI thinking partner. Reasons through problems, writes and refines copy, synthesizes research. Load it with files, skills, and project context and it behaves like a teammate who already knows your work.', best: 'UX writing, research synthesis, reviewing proposals, edge case brainstorming' },
                { name: 'ChatGPT', url: 'chat.openai.com', logo: 'GPT', logoColor: '#10A37F', desc: 'OpenAI\'s general-purpose assistant. Similar to Claude in capability. Good for a second opinion, quick questions, or image generation via DALL·E.', best: 'Quick questions, image generation, experimenting with prompts' },
                { name: 'Gemini', url: 'gemini.google.com', logo: 'G', logoColor: '#4285F4', desc: 'Google\'s AI assistant. Lives inside Google Workspace — Docs, Sheets, Slides, Gmail. Best if your workflow already runs on Google Drive.', best: 'Summarizing docs in Drive, Google Workspace tasks' }
              ]} />

              {/* Coding & building */}
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] py-2.5 border-b-2 border-[#080807] mb-px mt-13">
                Coding & building
              </div>
              <ToolsList tools={[
                { name: 'Claude Code', url: 'terminal / IDE', logo: 'CC', logoColor: '#D97757', logoBg: '#1a1a18', desc: 'Agentic coding tool that reads your codebase, runs commands, and makes changes directly. The main vibe-coding tool for designers — UI fixes, prototypes, pulling production flows into Figma via MCP.', best: 'UI fixes, interactive prototypes, running Skills, anything touching the codebase' },
                { name: 'Cursor', url: 'cursor.com', logo: 'CUR', logoColor: '#FE6034', desc: 'VS Code with AI built throughout. Describe what you want in natural language — it edits, refactors, navigates. Connects to Figma MCP and Tiger MCP. More of an engineer\'s daily driver, but useful for designers working in code regularly.', best: 'FE implementation, working alongside engineers, code-aware review' },
                { name: 'VS Code', url: 'code.visualstudio.com', logo: 'VS', logoColor: '#007ACC', desc: 'The standard code editor. Not AI-native, but works with GitHub Copilot. The most familiar environment for engineers — useful when collaborating on the same files.', best: 'Occasional code work, code review alongside engineers' },
                { name: 'Codex', url: 'platform.openai.com', logo: 'CDX', logoColor: '#10A37F', desc: 'OpenAI\'s agentic coding tool, similar to Claude Code. Less relevant for daily design work — good to know it exists as a comparison point.', best: 'Engineering tasks — not a primary design tool' }
              ]} />

              {/* Design & prototyping */}
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] py-2.5 border-b-2 border-[#080807] mb-px mt-13">
                Design & prototyping
              </div>
              <ToolsList tools={[
                { name: 'Claude Design', url: 'claude.ai/design', logo: 'C·D', logoColor: '#D97757', desc: 'A mode within Claude for generating UI. Produces HTML mockups and design specs through conversation. Load it with Tiger Data\'s design system context to produce more accurate output.', best: 'Early-stage UI exploration, generating coded mockups from a description' },
                { name: 'Figma Make', url: 'figma.com/make', logo: 'F', logoColor: '#F24E1E', desc: 'A native Figma tool powered by Claude. Select a frame, describe the interaction, Make generates a working prototype with React code. Make Kits (early access) can import your Figma library and generate real components from your tokens.', best: 'Turning static designs into interactive prototypes, designer-driven prototyping' },
                { name: 'Paper', url: 'paper.design', logo: 'P', logoColor: '#F4FF7D', logoBg: '#1a1a18', desc: 'AI-native canvas where what you draw is real HTML and CSS — not a picture of UI. Still in alpha but solves the design-to-code gap at the source. Has an MCP server so agents can read and write to the canvas.', best: 'Experimental prototyping — worth watching, not yet production-ready' },
                { name: 'Pencil', url: 'pencil.di', logo: '✏', logoColor: '#4B7BFF', desc: 'Design tool with Claude Code built directly into the canvas. Design and generate code in one place. In early access, free, and lower learning curve than a full code editor.', best: 'Lightweight prototyping with code output, no tool-switching' }
              ]} />

              {/* Research & synthesis */}
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.18em] uppercase text-[#8C8C84] py-2.5 border-b-2 border-[#080807] mb-px mt-13">
                Research & synthesis
              </div>
              <ToolsList tools={[
                { name: 'NotebookLM', url: 'notebooklm.google.com', logo: 'NLM', logoColor: '#4285F4', desc: 'Google\'s research synthesis tool. Upload interview notes, recordings, reports, support tickets — then query them. Can also generate audio summaries of long source material.', best: 'Synthesizing research after interviews, making sense of large qualitative datasets' }
              ]} />

              {/* Quick reference */}
              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[32px] font-bold tracking-[-0.02em] my-14 text-[#080807]">Quick reference — which tool for what</h3>
              <div className="glass-card rounded overflow-hidden mb-2">
                <table className="w-full border-collapse text-[16px]">
                  <thead>
                    <tr>
                      <th className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] text-left py-2.5 pl-4 pr-5 border-b-2 border-[#080807]/20">Task</th>
                      <th className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] text-left py-2.5 pr-5 border-b-2 border-[#080807]/20">Tool</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Thinking through a complex design problem', 'Claude'],
                      ['Reviewing a proposal or document', 'Claude'],
                      ['UX writing and copy', 'Claude (with UX writing skill)'],
                      ['Quick question or second opinion', 'ChatGPT or Gemini'],
                      ['Research synthesis after user interviews', 'NotebookLM'],
                      ['Fixing a small UI bug in code', 'Claude Code'],
                      ['Building an interactive prototype', 'Claude Code or Figma Make'],
                      ['Pulling production UI into Figma', 'Claude Code + Figma MCP'],
                      ['Exploring a UI concept quickly', 'Claude Design'],
                      ['Designing + generating code in one step', 'Paper or Pencil (experimental)'],
                      ['Working alongside engineers in the codebase', 'Cursor or VS Code'],
                      ['Daily design work', 'Figma (+ Figma Make for prototypes)']
                    ].map((row, i) => (
                      <tr key={i}>
                        <td className="py-4 pl-4 pr-5 border-b border-[#080807]/20 align-top leading-[1.75] text-[#484844]">{row[0]}</td>
                        <td className="py-4 pr-5 border-b border-[#080807]/20 align-top leading-[1.75] text-[#080807] font-medium">{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          {/* viii. What Stays Human */}
          <Section id="habits">
            <div className="py-[120px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C8C84] mb-4 flex items-center gap-1.5">
                <span className="font-bold">/</span> 8. What stays human
              </div>
              <h2 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[1.0] mb-8 text-[#080807] text-[60px] max-md:text-[36px]">
                The things AI can't replicate
              </h2>
              <p className="text-[18px] text-[#484844] leading-[1.85] mb-13">
                As implementation gets faster, the differentiators shift. These are the skills that grow in importance — not despite AI, but because of it.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-16 max-md:grid-cols-1">
                {[
                  { num: '01', title: 'Product judgment', desc: 'knowing what to build and what not to' },
                  { num: '02', title: 'Interaction quality', desc: 'how things feel in motion; the details that build trust' },
                  { num: '03', title: 'Clarity', desc: 'making complex systems feel simple' },
                  { num: '04', title: 'System coherence', desc: 'keeping the product feeling like one thing as it grows' },
                  { num: '05', title: 'Customer empathy', desc: 'deep understanding of who uses this and what success looks like' },
                  { num: '06', title: 'AI accelerates execution', desc: 'It does not decide what\'s worth building, what\'s worth shipping, or what actually serves the user. That\'s still yours.' }
                ].map((cell, i) => (
                  <motion.div
                    key={i}
                    className="p-7 glass-card rounded"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[17px] font-bold tracking-[-0.01em] text-[#080807]">
                        {cell.title}
                      </h3>
                      <div className="font-['Space_Mono'] text-[10px] font-bold text-[#8C8C84] tracking-[0.1em] flex-shrink-0">{cell.num}</div>
                    </div>
                    <p className="text-[16px] text-[#484844] leading-[1.7]">{cell.desc}</p>
                  </motion.div>
                ))}
              </div>

              <h3 className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] mb-8 text-[#080807] text-[32px]">
                Three habits that make the difference
              </h3>

              <div className="flex flex-col gap-px glass-card rounded overflow-hidden">
                {[
                  { num: '1', title: 'Care for the context', desc: 'What goes into the window decides what comes out. Paste the document. Give the example. Define the format. The more specific the input, the more useful the output.' },
                  { num: '2', title: 'Package what you repeat', desc: 'If you\'ve explained the same thing to AI three times, make it a skill. If you invoke it often, give it a command. This is how individual knowledge becomes team knowledge.' },
                  { num: '3', title: 'Always verify', desc: 'AI is fluent. Fluency is not the same as truth. Data, copy, dimensions, edge cases — if you\'re shipping it, you review it.' }
                ].map((habit, i) => (
                  <div key={i} className="grid grid-cols-[52px_1fr] border-b border-[#080807]/20 last:border-b-0">
                    <div className="bg-[#080807] flex items-center justify-center font-['Space_Mono'] text-[13px] font-bold text-[#FEFEFC]">
                      {habit.num}
                    </div>
                    <div className="p-6">
                      <strong className="block text-[16px] font-medium text-[#080807] mb-1.5">{habit.title}</strong>
                      <p className="text-[16px] text-[#484844] leading-[1.65]">{habit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Closer Section */}
          <Section>
            <div className="py-[100px] max-md:py-[72px]">
              <div className="font-['Space_Mono'] text-[11px] font-bold tracking-[0.2em] uppercase text-[#B4B4AC] mb-9">
                · · ·
              </div>
              <motion.h2
                className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold tracking-[-0.03em] leading-[0.92] text-[#080807] mb-6 text-[120px] max-md:text-[72px]"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                The future of design is not less design.
              </motion.h2>
              <p className="text-[20px] text-[#484844] leading-[1.8] mb-8">
                More judgment. More systems thinking. More responsibility for quality. More proximity to the product itself. AI changes the tools. Our job is still to make complex things feel simple, trustworthy, and useful.
              </p>
              <p className="text-[20px] text-[#484844] leading-[1.8]">
                What to learn more? Anthropic has free courses that go further on the topics covered here at anthropic.skilljar.com
              </p>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

// Helper component for tools list
interface Tool {
  name: string;
  url: string;
  logo: string;
  logoColor: string;
  logoBg?: string;
  desc: string;
  best: string;
}

function ToolsList({ tools }: { tools: Tool[] }) {
  return (
    <div className="flex flex-col gap-px mb-12 glass-card rounded overflow-hidden">
      {tools.map((tool, i) => (
        <motion.div
          key={i}
          className="grid grid-cols-[200px_1fr_180px] transition-colors max-md:grid-cols-1 border-b border-[#080807]/20 last:border-b-0"
          whileHover={{ scale: 1.005 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div className="font-['Space_Mono'] text-[12px] font-bold text-[#080807] p-5 border-r border-[#080807]/20 flex flex-col gap-2.5 max-md:border-r-0 max-md:border-b">
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] flex-shrink-0 rounded flex items-center justify-center text-[7px] font-bold text-white" style={{ background: tool.logoBg || tool.logoColor }}>
                <span style={{ color: tool.logoBg ? tool.logoColor : 'white' }}>{tool.logo}</span>
              </div>
              {tool.name}
            </div>
            <span className="text-[10px] font-normal text-[#8C8C84] tracking-normal normal-case font-['Geist']">
              {tool.url}
            </span>
          </div>
          <div className="text-[16px] text-[#484844] p-5 leading-[1.7] border-r border-[#080807]/20 max-md:border-r-0 max-md:border-b">
            {tool.desc}
          </div>
          <div className="text-[16px] text-[#6A6A64] p-5 leading-[1.6] italic">
            {tool.best}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Lightweight wrapper that provides anchor id for navigation — no animation hiding
function Section({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div id={id}>
      {children}
    </div>
  );
}
