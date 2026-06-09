import { useEffect, useRef, useState } from "react";

const linkedinUrl = "https://www.linkedin.com/in/kanika-nandi-433031237/";
const email = "nandi.kanika111@gmail.com";

const roles = ["Backend Developer", "Node.js Developer", "API Engineer", "AI Integration Specialist"];

const stats = [
  { value: "3.6+", label: "Years Experience", tone: "text-[#cfbcff]", border: "border-[#cfbcff]/35" },
  { value: "9+", label: "Backend Projects", tone: "text-[#cdc0e9]", border: "border-[#cdc0e9]/35" },
  { value: "3K+", label: "LinkedIn Followers", tone: "text-[#e7c365]", border: "border-[#e7c365]/35" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const stackGroups = [
  {
    icon: "dns",
    title: "Backend",
    color: "text-[#cfbcff]",
    bg: "bg-[#cfbcff]/10",
    border: "border-[#cfbcff]/20",
    items: ["Node.js", "Express", "REST APIs", "Socket.IO", "JWT"],
  },
  {
    icon: "database",
    title: "Database",
    color: "text-[#cdc0e9]",
    bg: "bg-[#cdc0e9]/10",
    border: "border-[#cdc0e9]/20",
    items: ["MongoDB", "Redis", "Mongoose", "Schemas", "Reporting"],
  },
  {
    icon: "psychology",
    title: "AI Systems",
    color: "text-[#e7c365]",
    bg: "bg-[#e7c365]/10",
    border: "border-[#e7c365]/20",
    items: ["OpenAI API", "Gen AI", "Prompts", "SEO Content", "Automation"],
  },
  {
    icon: "cloud",
    title: "Infra",
    color: "text-[#bfb2da]",
    bg: "bg-white/5",
    border: "border-white/10",
    items: ["RabbitMQ", "PM2", "AWS S3", "AWS SMTP", "Postman"],
  },
];

const serviceHighlights = [
  {
    icon: "schema",
    title: "Scalable Systems",
    text: "Modular backend services across ecommerce, education, subscriptions, and internal tools.",
  },
  {
    icon: "security",
    title: "Secure APIs",
    text: "Authentication, authorization, RBAC, JWT, OAuth, and role-specific access control.",
  },
  {
    icon: "sync_alt",
    title: "Async Workflows",
    text: "RabbitMQ-backed processing for large uploads, reporting, and responsive product flows.",
  },
  {
    icon: "auto_awesome",
    title: "AI Integrations",
    text: "OpenAI GPT workflows for review generation, prompt handling, multilingual SEO content, and automation.",
  },
];

const projects = [
  {
    title: "Reviwee",
    icon: "auto_awesome",
    span: "md:col-span-7",
    tags: ["OPENAI", "PROMPTS", "SEO"],
    description:
      "AI-powered review generation system with OpenAI GPT APIs, dynamic prompts, workflow automation, and multilingual SEO-optimized content.",
  },
  {
    title: "DigifyClinic",
    icon: "clinical_notes",
    span: "md:col-span-5",
    tags: ["HEALTHCARE", "APIS"],
    description:
      "Clinic management backend for appointments, patient records, billing, prescriptions, reports, and staff coordination.",
  },
  {
    title: "HeyTiffin",
    icon: "restaurant",
    span: "md:col-span-5",
    tags: ["NODE.JS", "SUBSCRIPTIONS"],
    description:
      "Meal subscription backend with plan selection, delivery scheduling, order processing, user profiles, and unique delivery token generation.",
  },
  {
    title: "Codiotic Connect",
    icon: "hub",
    span: "md:col-span-7",
    tags: ["REAL-TIME", "REPORTING", "TEAMS"],
    description:
      "Internal project and team management tool with ticket tracking, project status updates, team reports, and collaboration workflows.",
  },
  {
    title: "Smart Learning Destination",
    icon: "menu_book",
    span: "md:col-span-4",
    tags: ["EDUCATION", "MEMBERSHIP"],
    description:
      "Scalable APIs for task management, student performance tracking, course purchases, and membership handling.",
  },
  {
    title: "Shree Jain Bandhu Trust",
    icon: "account_balance",
    span: "md:col-span-4",
    tags: ["OPERATIONS", "WORKFLOWS"],
    description:
      "Service platform backend for PAN, ITR, MSME, DSC, and Gumasta applications with client data management, approvals, and processing-stage tracking.",
  },
  {
    title: "Brownvalley",
    icon: "inventory_2",
    span: "md:col-span-4",
    tags: ["INVENTORY", "OPERATIONS"],
    description:
      "Inventory management system for baking supplies, product operations, stock tracking, and raw material workflows.",
  },
];

const experience = [
  {
    date: "Nov 2022 - Present",
    role: "Backend Developer",
    company: "Codiotic Technologies Private Limited",
    points: [
      "Developed scalable backend services using Node.js and Express.js across ecommerce, education, subscriptions, and internal management systems.",
      "Integrated OpenAI GPT APIs for AI-powered review generation, dynamic prompt handling, and multilingual SEO content generation.",
      "Designed MongoDB schemas for CRUD operations, reporting, inventory management, and performance-focused workflows.",
      "Used RabbitMQ for asynchronous processing of large uploads and long-running backend jobs.",
    ],
  },
  {
    date: "Sep 2022 - Oct 2022",
    role: "PHP Web Developer Intern",
    company: "Saptarishi Herbals LLP",
    points: ["Developed web application features using PHP and HTML with a focus on smooth digital experiences."],
  },
];

function ShaderBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return undefined;

    const syncSize = () => {
      const width = canvas.clientWidth || 1280;
      const height = canvas.clientHeight || 720;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const vertexShaderSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentShaderSource = `
      precision highp float;
      uniform float u_time;
      varying vec2 v_texCoord;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec2 uv = v_texCoord;
        vec2 grid = floor(uv * vec2(18.0, 30.0));
        float h = hash(grid);
        float speed = 0.25 + h * 0.85;
        float y = fract(uv.y + u_time * 0.07 * speed);
        float column = abs(uv.x - (grid.x + 0.5) / 18.0);
        float glow = smoothstep(0.06, 0.0, column) * step(h, 0.20);
        vec3 blue = vec3(0.20, 0.40, 0.82);
        vec3 purple = vec3(0.45, 0.33, 0.82);
        vec3 bg = vec3(0.07, 0.08, 0.16);
        vec3 finalColor = mix(blue, purple, uv.y) * glow * (1.0 - y) * 0.62;
        gl_FragColor = vec4(bg + finalColor, 1.0);
      }
    `;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, createShader(gl.VERTEX_SHADER, vertexShaderSource));
    gl.attachShader(program, createShader(gl.FRAGMENT_SHADER, fragmentShaderSource));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const time = gl.getUniformLocation(program, "u_time");
    let animationFrame = 0;

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(canvas);
    syncSize();

    const render = (timestamp) => {
      syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(time, timestamp * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-35" aria-hidden="true" />;
}

function MaterialIcon({ name, className = "" }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#141218]/80 shadow-[0_-1px_0_rgba(255,255,255,0.1)_inset] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 md:px-16">
        <a href="#home" className="flex items-center gap-2">
          <MaterialIcon name="terminal" className="text-[#cfbcff]" />
          <span className="font-sora text-xl font-extrabold tracking-tighter text-[#cfbcff]">KANIKA.DEV</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#cbc4d2] transition hover:text-[#cfbcff]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-bold uppercase tracking-wider text-[#e7c365] transition hover:text-[#ffdf93]"
          >
            LinkedIn
          </a>
        </div>

        <button
          type="button"
          className="text-[#cfbcff] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <MaterialIcon name="menu" />
        </button>
      </nav>

      {isOpen && (
        <div className="mx-5 grid gap-2 rounded-2xl border border-white/10 bg-[#211f24] p-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-xl px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#cbc4d2]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function HeroTyping() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const delay = isDeleting ? 50 : 100;
    const pause = !isDeleting && charIndex === currentRole.length ? 1700 : delay;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((current) => (current + 1) % roles.length);
        return;
      }

      setCharIndex((current) => current + (isDeleting ? -1 : 1));
    }, pause);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <div className="flex h-12 items-center">
      <span className="font-mono text-2xl font-semibold text-[#cdc0e9] md:text-3xl">
        {roles[roleIndex].slice(0, charIndex)}
      </span>
      <span className="ml-1 inline-block h-8 w-0.5 animate-pulse bg-[#cfbcff]" />
    </div>
  );
}

function GlassPanel({ children, className = "" }) {
  return <div className={`glass-card rounded-2xl ${className}`}>{children}</div>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-black font-inter text-[#e6e0e9] selection:bg-[#cfbcff]/30 selection:text-[#cfbcff]">
      <Header />

      <main>
        <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_10%,rgba(207,188,255,0.18),transparent_28rem),linear-gradient(135deg,#15182a_0%,#0f1324_48%,#101827_100%)] pt-24">
          <ShaderBackground />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,19,36,0.88)_0%,rgba(15,19,36,0.68)_45%,rgba(15,19,36,0.78)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black to-transparent" />
          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 md:px-16 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-sm uppercase tracking-[0.22em] text-[#cfbcff]">System Architect</span>
                <h1 className="font-sora text-[clamp(3rem,8vw,6.4rem)] font-extrabold leading-[0.95] tracking-[-0.06em] text-white neon-text-glow">
                  Kanika Nandi
                </h1>
                <HeroTyping />
              </div>

              <p className="max-w-xl text-lg leading-relaxed text-[#e5deef]">
                Backend Developer with 3.6 years of experience building scalable backend systems, secure APIs,
                AI-powered workflows, MongoDB architectures, async queues, and production-ready Node.js applications.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-xl bg-gradient-to-r from-[#cfbcff] to-[#6750a4] px-8 py-4 font-semibold text-[#381e72] shadow-lg shadow-[#cfbcff]/20 transition active:scale-95"
                >
                  View Projects
                </a>
                <a
                  href="/Kanika_Nandi_Resume.pdf"
                  className="rounded-xl border border-[#494551] bg-[#141218]/40 px-8 py-4 font-semibold text-[#e6e0e9] backdrop-blur-md transition hover:bg-[#36343a] active:scale-95"
                >
                  Download Resume
                </a>
              </div>

              <div className="flex gap-4 pt-2">
                <a href={`mailto:${email}`} className="grid h-12 w-12 place-items-center rounded-full glass-card text-[#e6e0e9] transition hover:text-[#cfbcff]">
                  <MaterialIcon name="mail" />
                </a>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="grid h-12 w-12 place-items-center rounded-full glass-card text-[#e6e0e9] transition hover:text-[#cfbcff]">
                  <MaterialIcon name="link" />
                </a>
              </div>
            </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {stats.map((stat) => (
                <GlassPanel key={stat.label} className={`border-t-2 ${stat.border} p-7`}>
                  <div className={`mb-2 font-sora text-3xl font-semibold ${stat.tone}`}>{stat.value}</div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#cbc4d2]">{stat.label}</div>
                </GlassPanel>
              ))}
              <GlassPanel className="border-t-2 border-[#e7c365]/35 p-7 md:col-span-2">
                <div className="mb-2 font-sora text-3xl font-semibold text-[#e7c365]">PRODUCTION READY</div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#cbc4d2]">Scaling systems for real users</div>
              </GlassPanel>
            </div>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-[1280px] px-5 py-24 md:px-16 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="group relative">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#cfbcff] to-[#cdc0e9] opacity-25 blur transition duration-700 group-hover:opacity-50" />
                <div className="relative min-h-[460px] rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(207,188,255,0.22),transparent_28%),linear-gradient(135deg,#141218,#0f0d13)] p-8">
                  <div className="mb-12 flex items-center justify-between">
                    <MaterialIcon name="terminal" className="text-4xl text-[#cfbcff]" />
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-[#cbc4d2]">backend.log</span>
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-[#cbc4d2]">
{`const stack = {
  runtime: "Node.js",
  api: "Express.js",
  database: "MongoDB",
  cache: "Redis",
  queue: "RabbitMQ",
  ai: "OpenAI API"
};`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-4">
                <span className="font-mono text-sm uppercase tracking-[0.22em] text-[#cfbcff]">About Me</span>
                <h2 className="font-sora text-3xl font-semibold text-[#e6e0e9] md:text-4xl">Architecting the invisible layer.</h2>
                <div className="h-1 w-20 rounded-full bg-[#cfbcff]" />
              </div>
              <p className="text-lg leading-relaxed text-[#cbc4d2]">
                I design and maintain modular backend systems for ecommerce, education, subscription-based platforms,
                internal management systems, and AI-powered applications. My work focuses on clean API contracts,
                optimized data flows, secure authentication, async processing, and practical product delivery.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {serviceHighlights.map((item) => (
                  <GlassPanel key={item.title} className="flex items-start gap-4 p-4">
                    <MaterialIcon name={item.icon} className="text-[#cfbcff]" />
                    <div>
                      <h3 className="font-mono font-bold text-[#e6e0e9]">{item.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-[#cbc4d2]">{item.text}</p>
                    </div>
                  </GlassPanel>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="relative overflow-hidden bg-[#0f0d13] py-24 md:py-32">
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-16">
            <div className="mx-auto mb-16 max-w-3xl space-y-4 text-center">
              <h2 className="font-sora text-3xl font-semibold text-[#e6e0e9] md:text-4xl">Technical Arsenal</h2>
              <p className="text-[#cbc4d2]">A specialized toolset for scalable APIs, AI workflows, data-heavy systems, and production reliability.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stackGroups.map((group) => (
                <GlassPanel key={group.title} className="space-y-6 p-6 transition hover:-translate-y-2">
                  <div className="flex items-center gap-3">
                    <div className={`grid h-10 w-10 place-items-center rounded-lg ${group.bg}`}>
                      <MaterialIcon name={group.icon} className={group.color} />
                    </div>
                    <h3 className="font-mono font-bold uppercase text-[#e6e0e9]">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className={`rounded border px-3 py-1 font-mono text-[10px] uppercase ${group.bg} ${group.border} ${group.color}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-[1280px] px-5 py-24 md:px-16 md:py-32">
          <header className="mb-16">
            <p className="mb-4 font-mono text-sm uppercase tracking-[0.22em] text-[#cfbcff]">Chronicles of Engineering</p>
            <h2 className="font-sora text-4xl font-extrabold leading-none text-[#e6e0e9] md:text-6xl">Experience</h2>
            <div className="mt-6 h-1 w-24 rounded-full bg-[#cfbcff]" />
          </header>

          <div className="relative space-y-12 pl-8 md:pl-12">
            <div className="absolute bottom-0 left-0 top-2 w-px bg-gradient-to-b from-[#cfbcff] to-transparent opacity-40" />
            {experience.map((item) => (
              <div key={item.role} className="relative">
                <div className="absolute -left-10 top-2 h-4 w-4 rounded-full bg-[#cfbcff] ring-4 ring-[#cfbcff]/20 md:-left-14" />
                <GlassPanel className="max-w-5xl p-6 md:p-8">
                  <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-sora text-2xl font-semibold text-[#cfbcff]">{item.role}</h3>
                      <p className="font-mono text-sm text-[#e7c365]">{item.company}</p>
                    </div>
                    <span className="w-fit rounded-full border border-[#494551]/70 bg-[#2b292f] px-4 py-1 font-mono text-xs text-[#cbc4d2]">
                      {item.date}
                    </span>
                  </div>
                  <ul className="space-y-4 text-[#cbc4d2]">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-4">
                        <MaterialIcon name="code" className="mt-1 text-base text-[#cfbcff]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </GlassPanel>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="bg-[#0f0d13] py-24 md:py-32">
          <div className="mx-auto max-w-[1280px] px-5 md:px-16">
            <h2 className="mb-12 flex items-center gap-4 font-sora text-3xl font-semibold text-[#e6e0e9] md:text-4xl">
              <MaterialIcon name="rocket_launch" className="text-[#e7c365]" />
              Technical Portfolio
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {projects.map((project) => (
                <GlassPanel key={project.title} className={`${project.span} group relative flex min-h-[280px] flex-col overflow-hidden p-8`}>
                  <div className="absolute right-0 top-0 p-8 opacity-10 transition group-hover:opacity-20">
                    <MaterialIcon name={project.icon} className="text-[110px]" />
                  </div>
                  <div className="relative z-10 mb-6 flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#cfbcff]/10 text-[#cfbcff]">
                      <MaterialIcon name={project.icon} className="text-3xl" />
                    </div>
                    <div className="flex flex-wrap justify-end gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded bg-[#36343a]/60 px-3 py-1 font-mono text-xs text-[#cbc4d2]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="relative z-10 mb-4 font-sora text-2xl font-semibold text-[#e6e0e9]">{project.title}</h3>
                  <p className="relative z-10 flex-grow text-[#cbc4d2]">{project.description}</p>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1280px] px-5 py-24 md:px-16 md:py-32">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <span className="mb-4 block font-mono text-sm uppercase tracking-[0.22em] text-[#e7c365]">Connection</span>
              <h2 className="mb-6 font-sora text-3xl font-semibold text-[#e6e0e9] md:text-4xl">Let's talk system design.</h2>
              <p className="mb-12 text-lg leading-relaxed text-[#cbc4d2]">
                Open to backend developer opportunities, API development work, AI integrations, and scalable web application projects.
              </p>
              <div className="space-y-8">
                <a href={`mailto:${email}`} className="group flex items-center gap-6">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-[#494551]/40 bg-[#211f24] transition group-hover:border-[#cfbcff]">
                    <MaterialIcon name="mail" className="text-[#cfbcff]" />
                  </span>
                  <span>
                    <span className="block font-mono text-xs uppercase text-[#cbc4d2]">Email</span>
                    <span className="text-lg font-semibold text-[#e6e0e9]">{email}</span>
                  </span>
                </a>
                <div className="flex items-center gap-6">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-[#494551]/40 bg-[#211f24]">
                    <MaterialIcon name="location_on" className="text-[#cfbcff]" />
                  </span>
                  <span>
                    <span className="block font-mono text-xs uppercase text-[#cbc4d2]">Location</span>
                    <span className="text-lg font-semibold text-[#e6e0e9]">Indore, Madhya Pradesh</span>
                  </span>
                </div>
              </div>
            </div>

            <GlassPanel className="p-8 md:p-10">
              <div className="space-y-6">
                <h3 className="font-sora text-2xl font-semibold text-[#e6e0e9]">Quick Links</h3>
                <a href={`mailto:${email}`} className="flex items-center justify-between rounded-xl bg-[#36343a]/50 p-4 transition hover:bg-[#494551]/50">
                  <span>Email Me</span>
                  <MaterialIcon name="arrow_forward" className="text-[#cfbcff]" />
                </a>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-[#36343a]/50 p-4 transition hover:bg-[#494551]/50">
                  <span>Connect on LinkedIn</span>
                  <MaterialIcon name="arrow_forward" className="text-[#cfbcff]" />
                </a>
                <a href="/Kanika_Nandi_Resume.pdf" className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#6750a4] to-[#cfbcff] p-4 font-semibold text-[#22005d] transition active:scale-[0.98]">
                  <span>Download Resume</span>
                  <MaterialIcon name="download" />
                </a>
              </div>
            </GlassPanel>
          </div>
        </section>
      </main>

      <footer className="rounded-t-xl border-t border-white/5 bg-[#0f0d13] px-5 py-16 md:px-16">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <span className="font-mono text-xl font-bold text-[#e6e0e9]">KANIKA.DEV</span>
            <p className="mt-2 text-[#cbc4d2]/70">Built with precision for backend excellence.</p>
          </div>
          <p className="font-mono text-xs uppercase text-[#e7c365]">© {new Date().getFullYear()} Kanika Nandi</p>
        </div>
      </footer>

      <nav className="fixed bottom-0 z-50 flex h-16 w-full items-center justify-around border-t border-[#494551]/30 bg-[#211f24]/90 px-4 backdrop-blur-lg md:hidden">
        {[
          ["home", "Home", "#home"],
          ["code", "Work", "#work"],
          ["database", "Stack", "#stack"],
          ["mail", "Mail", "#contact"],
        ].map(([icon, label, href]) => (
          <a key={label} href={href} className="flex flex-col items-center justify-center text-[#cbc4d2] active:scale-90">
            <MaterialIcon name={icon} className="text-xl" />
            <span className="font-mono text-[10px] uppercase">{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
