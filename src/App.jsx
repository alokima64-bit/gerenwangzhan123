import { useEffect, useRef } from "react";
import {
  ArrowDownRight,
  BadgeCheck,
  Bot,
  Clapperboard,
  Mail,
  MapPin,
  Phone,
  Play,
  Sparkles,
  Workflow,
} from "lucide-react";
import portrait from "./assets/resume/image1.jpeg";
import methodShot from "./assets/resume/image4.png";
import codeShot from "./assets/resume/image3.png";
import posterOne from "./assets/resume/image5.png";
import posterTwo from "./assets/resume/image6.png";
import posterThree from "./assets/resume/image7.png";
import posterFour from "./assets/resume/image8.png";
import training from "./assets/resume/image12.jpeg";

const stats = [
  { value: "5", label: "从0搭建精品漫剧小组" },
  { value: "20+", label: "AIGC工具与模型深度使用" },
  { value: "6+", label: "参与漫剧/真人/CG项目" },
  { value: "4", label: "高校及行业培训交流经历" },
];

const projects = [
  {
    title: "我有一个修仙世界",
    tag: "CG剧集资产",
    image: posterOne,
    desc: "围绕剧本、角色、场景和世界观完成AIGC资产生成与视觉统一。",
  },
  {
    title: "全面氪金 我与天同寿",
    tag: "真人短剧资产",
    image: posterFour,
    desc: "参与真人项目视觉资产与内容生成流程，兼顾效率和成片一致性。",
  },
  {
    title: "海外剧集视觉探索",
    tag: "海报与角色方向",
    image: posterTwo,
    desc: "通过角色设定、氛围参考和图像反推建立可复用风格模板。",
  },
  {
    title: "AIGC方法论沉淀",
    tag: "流程与教程",
    image: methodShot,
    desc: "沉淀提示词、JSON方法论、情绪表达和图片反推等教程体系。",
  },
  {
    title: "Trae / Codex工作流",
    tag: "内网智能体原型",
    image: codeShot,
    desc: "探索一站式AIGC生成内网，对接API并服务内部剧集快速制作。",
  },
  {
    title: "精品漫剧方向",
    tag: "CG写实与长篇内容",
    image: posterThree,
    desc: "覆盖广告、2D、3D、CG写实、真人和海外剧集等多类型产出。",
  },
];

const strengths = [
  {
    icon: Sparkles,
    title: "AIGC视觉生成",
    text: "熟练使用MJ、即梦、Z-image、Grok、Qwen、SD等工具，能独立训练Lora并控制角色、场景、道具的一致性。",
  },
  {
    icon: Clapperboard,
    title: "剧集资产制作",
    text: "能把剧本拆解为分镜、角色、场景、视频和剪辑交付，覆盖CG、真人、海外剧集与中长篇内容。",
  },
  {
    icon: Workflow,
    title: "流程搭建与管理",
    text: "统筹AIGC团队日常产出，制定节点、提示词规范和风格统一标准，把控交付质量。",
  },
  {
    icon: Bot,
    title: "AI智能体与工具链",
    text: "善用Gemini、豆包、扣子、Trae、Codex等工具搭建生成式智能体和内部工作流。",
  },
];

function VideoBackdrop() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let raf = 0;
    let time = 0;
    const particles = Array.from({ length: 58 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.18 + (index % 7) * 0.025,
      size: 1.8 + (index % 5) * 0.45,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      time += 0.006;
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#030609");
      gradient.addColorStop(0.42, "#0a1115");
      gradient.addColorStop(1, "#15110c");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < 8; i += 1) {
        const x = width * (0.18 + i * 0.1 + Math.sin(time + i) * 0.025);
        const y = height * (0.18 + Math.cos(time * 0.8 + i) * 0.18);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, width * 0.22);
        glow.addColorStop(0, i % 2 ? "rgba(41, 180, 168, 0.18)" : "rgba(225, 166, 74, 0.13)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.strokeStyle = "rgba(118, 218, 210, 0.18)";
      ctx.lineWidth = 1;
      for (let y = -120; y < height + 120; y += 58) {
        ctx.beginPath();
        for (let x = -40; x < width + 40; x += 24) {
          const wave = Math.sin(x * 0.008 + time * 2.6 + y * 0.01) * 18;
          if (x === -40) ctx.moveTo(x, y + wave);
          else ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
      }

      particles.forEach((dot, index) => {
        const x = ((dot.x + time * dot.speed) % 1) * width;
        const y = (dot.y + Math.sin(time * 2 + index) * 0.035) * height;
        ctx.beginPath();
        ctx.arc(x, y, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = index % 3 ? "rgba(162, 244, 229, 0.42)" : "rgba(246, 178, 86, 0.34)";
        ctx.fill();
      });

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
      ctx.fillRect(0, 0, width, height);
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    if (canvas.captureStream && video) {
      video.srcObject = canvas.captureStream(30);
      video.play().catch(() => {});
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="video-canvas" aria-hidden="true" />
      <video ref={videoRef} className="hero-video" autoPlay muted playsInline aria-hidden="true" />
    </>
  );
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span>DAFEI</span>
          <small>AI DESIGN</small>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#experience">经历</a>
          <a href="#projects">项目</a>
          <a href="#strengths">优势</a>
          <a href="#contact">联系</a>
        </nav>
        <a className="nav-contact" href="tel:15923180402">
          联系我
          <ArrowDownRight size={16} />
        </a>
      </header>

      <main id="top">
        <section className="hero-section">
          <VideoBackdrop />
          <div className="hero-noise" />
          <div className="container hero-content">
            <p className="kicker">Visual Designer / AI Designer / Brand Designer</p>
            <h1>用AI重构视觉叙事，把创意快速做成可交付的作品。</h1>
            <div className="hero-bottom">
              <p>
                我是周家鹏（大飞），专注AIGC创意制作、剧集视觉资产、品牌风格统一与团队工作流搭建。
                从提示词、分镜、角色场景到视频生成和剪辑，把复杂生产流程整理成稳定、高效、可复用的方法。
              </p>
              <a className="primary-button" href="#projects">
                <Play size={18} fill="currentColor" />
                查看精选项目
              </a>
            </div>
          </div>
        </section>

        <section className="marquee" aria-label="能力关键词">
          <div>
            <span>AIGC Workflow</span>
            <span>Prompt System</span>
            <span>CG Visual</span>
            <span>Brand Consistency</span>
            <span>AI Agent</span>
            <span>Video Generation</span>
            <span>AIGC Workflow</span>
            <span>Prompt System</span>
          </div>
        </section>

        <section className="container profile-section" id="experience">
          <div className="section-title">
            <span>01 / Profile</span>
            <h2>经历不是流水账，是一套持续进化的创作系统。</h2>
          </div>
          <div className="profile-grid">
            <figure className="portrait-card">
              <img src={portrait} alt="周家鹏（大飞）头像" />
              <figcaption>
                <strong>周家鹏（大飞）</strong>
                <span>重庆 / 本科 / AIGC创意制作负责人</span>
              </figcaption>
            </figure>

            <div className="bio-panel">
              <p>
                2025年进入AIGC创意制作领域，参与图文、短视频、角色与剧集资产生成，并在同年10月晋升组长。
                2026年起担任AIGC创意制作负责人，统筹漫剧项目全流程推进，搭建团队、标准和交付体系。
              </p>
              <div className="experience-list">
                <article>
                  <span>2026.01 - 至今</span>
                  <h3>重庆铭寰影视有限公司</h3>
                  <p>AIGC创意制作负责人，负责团队搭建、流程标准化、项目节点与内容质量把控。</p>
                </article>
                <article>
                  <span>2025.03 - 2026.01</span>
                  <h3>重庆乐乐玩有限公司</h3>
                  <p>AIGC创意制作员，后晋升组长，负责提示词、资产生成、素材库和团队培训。</p>
                </article>
              </div>
              <div className="contact-strip">
                <a href="tel:15923180402">
                  <Phone size={16} />
                  15923180402
                </a>
                <span>
                  <MapPin size={16} />
                  重庆
                </span>
                <span>
                  <Mail size={16} />
                  可补充邮箱
                </span>
              </div>
            </div>

            <div className="stat-grid">
              {stats.map((item) => (
                <article key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="project-section" id="projects">
          <div className="container section-title project-title">
            <span>02 / Selected Projects</span>
            <h2>精选项目与作品痕迹</h2>
          </div>
          <div className="container project-grid">
            {projects.map((project, index) => (
              <article className={`project-card ${index === 0 ? "project-card-large" : ""}`} key={project.title}>
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span>{project.tag}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container strengths-section" id="strengths">
          <div className="section-title">
            <span>03 / Strengths</span>
            <h2>把审美、工具和组织效率放在同一个工作台上。</h2>
          </div>
          <div className="strength-grid">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <article className="strength-card" key={item.title}>
                  <Icon size={28} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <BadgeCheck className="check-icon" size={18} />
                </article>
              );
            })}
          </div>
          <figure className="training-band">
            <img src={training} alt="AIGC外部培训交流现场" />
            <figcaption>
              参与外部培训交流，曾到西南大学、重庆师范大学、重庆人文科技学院、重庆工程学院等场景进行分享和讨论。
            </figcaption>
          </figure>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-content">
            <p className="kicker">04 / Contact</p>
            <h2>如果你需要一个既懂视觉又懂AI生产流程的人，我们可以聊聊。</h2>
            <div className="contact-actions">
              <a className="primary-button" href="tel:15923180402">
                <Phone size={18} />
                15923180402
              </a>
              <a className="ghost-button" href="mailto:hello@example.com">
                <Mail size={18} />
                hello@example.com
              </a>
            </div>
            <div className="footer-meta">
              <span>周家鹏（大飞）</span>
              <span>Visual / AI / Brand Design</span>
              <span>© 2026</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
