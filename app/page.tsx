import HeadphoneScroll from "@/components/headphone-scroll"
import {
  Binary,
  Calculator,
  Delete,
  Divide,
  Equal,
  MousePointerClick,
  Percent,
  Plus,
  RotateCcw,
  SquareRadical,
} from "lucide-react"

const FRONT_PANEL = "/labview/front-panel.png"

const interfacePoints = [
  "显示屏",
  "数字键 0-9",
  "小数点",
  "四则运算符",
  "CE",
  "C",
  "退格",
  "正负号切换",
  "百分比",
  "平方",
  "平方根",
  "倒数",
  "等号",
]

const features = [
  {
    icon: Calculator,
    english: "Basic Arithmetic",
    title: "基础四则运算",
    body: "支持加、减、乘、除等基础计算操作。",
  },
  {
    icon: Binary,
    english: "Decimal Input",
    title: "小数输入",
    body: "支持小数点输入，满足常见数值计算需求。",
  },
  {
    icon: Plus,
    english: "Sign Toggle",
    title: "正负号切换",
    body: "支持对当前输入数字进行正负号切换。",
  },
  {
    icon: SquareRadical,
    english: "Square & Square Root",
    title: "平方与平方根",
    body: "支持 x² 和 √x 等扩展运算。",
  },
  {
    icon: Percent,
    english: "Reciprocal & Percentage",
    title: "倒数与百分比",
    body: "支持 1/x 和百分比运算。",
  },
  {
    icon: RotateCcw,
    english: "Clear / Reset / Backspace",
    title: "清除、重置与退格",
    body: "支持 CE、C 和退格操作，方便修正输入。",
  },
]

const logicPoints = [
  "使用事件结构监听按钮鼠标释放事件。",
  "数字按钮用于更新输入结果，小数点作为输入分支的一部分处理。",
  "运算符按钮用于保存寄存区和计算操作，为后续计算建立状态。",
  "等号按钮根据寄存区、输入结果和计算操作执行最终计算。",
  "CE 清除当前输入，C 重置寄存区、输入结果、计算操作和状态标志。",
  "退格用于删除当前输入最后一位，便于修正输入。",
  "1/x、x2、√x、%、+/- 属于单目运算，直接作用于当前输入。",
  "使用报错标志位处理 Inf、NaN 等异常结果。",
  "使用连续计算标志位处理连续运算逻辑。",
]

const timeline = [
  {
    step: "01",
    english: "Requirement Analysis",
    title: "需求分析",
    body: "确定计算器需要支持的基础运算、扩展运算、清除功能和错误处理逻辑。",
  },
  {
    step: "02",
    english: "Front Panel Design",
    title: "前面板设计",
    body: "使用 LabVIEW 前面板设计计算器界面，包括显示区、数字键、运算符键和功能键。",
  },
  {
    step: "03",
    english: "Event Handling",
    title: "事件处理",
    body: "使用事件结构监听不同按钮的鼠标释放事件，并根据按钮类型进入不同处理分支。",
  },
  {
    step: "04",
    english: "Calculation Logic",
    title: "运算逻辑",
    body: "通过寄存区、输入结果和计算操作变量完成加、减、乘、除和扩展运算。",
  },
  {
    step: "05",
    english: "Error Handling",
    title: "错误处理",
    body: "通过报错标志位处理除零、Inf、NaN 等异常情况，保证界面显示稳定。",
  },
  {
    step: "06",
    english: "Testing & Optimization",
    title: "测试与优化",
    body: "测试连续计算、小数输入、退格、清除、重置和单目运算等功能。",
  },
]

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[oklch(0.025_0.004_35)] text-white">
      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-white/8 bg-[oklch(0.03_0.004_35)]/72 px-5 py-4 backdrop-blur-xl md:px-10">
        <a href="#project" className="text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-70">
          LabVIEW Calculator
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {[
            ["PROJECT", "#project"],
            ["FEATURES", "#features"],
            ["LOGIC", "#logic"],
            ["ABOUT", "#about"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-xs uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#interface"
          className="rounded-full border border-[#ff8a2b]/35 bg-[#ff7a1a] px-5 py-2 text-xs font-semibold text-black shadow-[0_0_28px_rgba(255,122,26,0.25)] transition-all hover:bg-[#ff9a3d]"
        >
          View Demo
        </a>
      </nav>

      <HeadphoneScroll />

      <section id="interface" className="relative z-10 scroll-mt-24 bg-[oklch(0.025_0.004_35)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[0.85fr_1.15fr] md:px-12 md:py-32">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#ff9a3d]">
              Interface Section
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
              Designed for Calculation.
            </h2>
            <p className="mt-5 text-xl font-medium text-white/82">为精准计算而设计</p>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/56">
              基于 LabVIEW 前面板控件构建的简洁桌面计算器界面，包含显示区、数字按键、运算符按键和常用清除功能。
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {interfacePoints.map((point) => (
                <span
                  key={point}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-white/62"
                >
                  {point}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle_at_50%_45%,rgba(255,122,26,0.2),transparent_62%)] blur-3xl" />
            <div className="relative overflow-hidden rounded-[1.45rem] border border-white/12 bg-[oklch(0.095_0.008_35)] shadow-[0_28px_100px_rgba(0,0,0,0.62)]">
              <div className="flex h-10 items-center justify-between border-b border-white/10 bg-white/[0.035] px-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a1a]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                </div>
                <span className="text-[10px] font-medium tracking-[0.24em] text-white/38">FRONT PANEL</span>
                <span className="h-2.5 w-14" />
              </div>
              <div className="relative p-3 md:p-5">
                <img
                  src={FRONT_PANEL}
                  alt="LabVIEW Calculator 前面板界面截图"
                  className="aspect-[1176/666] w-full rounded-xl object-cover shadow-[0_18px_54px_rgba(0,0,0,0.56)]"
                />
                <div className="pointer-events-none absolute inset-3 rounded-xl ring-1 ring-white/10 md:inset-5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="relative z-10 scroll-mt-24 border-t border-white/8 bg-[oklch(0.035_0.005_35)]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
          <div className="mb-14 max-w-3xl md:mb-20">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#ff9a3d]">
              Features Section
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
              Essential Operations.
            </h2>
            <p className="mt-5 text-xl font-medium text-white/82">核心运算功能</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <article
                  key={feature.title}
                  className="group relative min-h-64 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-7 shadow-[0_22px_70px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8a2b]/35 hover:bg-white/[0.055]"
                >
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#ff7a1a]/8 blur-2xl transition-opacity group-hover:opacity-100" />
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[oklch(0.11_0.01_35)]">
                    <Icon className="h-5 w-5 text-[#ff9a3d]" strokeWidth={1.7} />
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/36">
                    {feature.english}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/52">{feature.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="logic"
        className="relative z-10 scroll-mt-24 overflow-hidden border-t border-white/8 bg-[oklch(0.025_0.004_35)]"
      >
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_50%_0%,rgba(255,122,26,0.16),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:px-12 md:py-32">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#ff9a3d]">Logic Section</p>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
              Built with LabVIEW Logic.
            </h2>
            <p className="mt-5 text-xl font-medium text-white/82">基于 LabVIEW 逻辑实现</p>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/56">
              本项目使用 LabVIEW 的事件结构和条件结构处理用户按钮输入，通过寄存区、输入结果、计算操作、结果标志位、连续计算标志位和报错标志位实现计算流程控制。
            </p>
            <div className="mt-8 grid gap-3">
              {logicPoints.map((point) => (
                <div key={point} className="flex gap-3 text-sm leading-7 text-white/58">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff9a3d]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[2rem] bg-[#ff7a1a]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-[oklch(0.075_0.008_35)] shadow-[0_30px_120px_rgba(0,0,0,0.65)]">
              <div className="flex h-11 items-center justify-between border-b border-white/10 bg-white/[0.035] px-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff7a1a]" />
                  <span className="h-3 w-3 rounded-full bg-white/20" />
                  <span className="h-3 w-3 rounded-full bg-white/12" />
                </div>
                <span className="text-[10px] font-semibold tracking-[0.24em] text-white/42">
                  LABVIEW BLOCK DIAGRAM LOGIC
                </span>
                <span className="h-3 w-16" />
              </div>

              <div className="p-5 md:p-7">
                <p className="mb-5 rounded-full border border-[#ff8a2b]/25 bg-[#ff7a1a]/10 px-4 py-2 text-xs leading-5 text-[#ffbd7a]">
                  逻辑可视化：当前环境无法直接解码 PDF 内嵌程序框图，因此此区域基于 PDF 文字层提取内容绘制，不作为真实框图截图。
                </p>
                <div className="grid gap-4">
                  <LogicRow icon={MousePointerClick} title="事件结构" body="监听按钮鼠标释放事件，按按钮文本进入不同处理分支。" />
                  <LogicRow icon={Calculator} title="输入与寄存" body="数字按钮更新输入结果，运算符按钮保存寄存区和计算操作。" />
                  <LogicRow icon={Equal} title="结果计算" body="等号按钮执行最终计算，并通过结果标志位更新显示状态。" />
                  <LogicRow icon={Delete} title="清除与退格" body="CE 清除当前输入，C 重置状态，退格删除当前输入最后一位。" />
                  <LogicRow icon={Divide} title="异常处理" body="报错标志位处理 Inf、NaN 等异常结果，连续计算标志位处理连续运算流程。" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/8 bg-[oklch(0.035_0.005_35)]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#ff9a3d]">
              Development Process
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
              From Interface to Logic.
            </h2>
            <p className="mt-5 text-xl font-medium text-white/82">从界面到逻辑实现</p>
          </div>

          <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {timeline.map((item) => (
              <article key={item.step} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-4xl font-semibold tracking-[-0.05em] text-[#ff9a3d]">{item.step}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/34">
                    {item.english}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/54">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative z-10 scroll-mt-24 overflow-hidden border-t border-white/8 bg-[oklch(0.025_0.004_35)]"
      >
        <div className="absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(circle_at_50%_100%,rgba(255,122,26,0.18),transparent_64%)]" />
        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center md:px-12 md:py-36">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#ff9a3d]">Summary Section</p>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            A Practical LabVIEW Mini Project.
          </h2>
          <p className="mt-6 text-xl font-medium text-white/82">一个实用的 LabVIEW 小型项目</p>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-white/58">
            本项目展示了使用 LabVIEW 构建桌面计算器的完整过程，包括前面板界面设计、事件驱动编程、基础运算逻辑、扩展运算功能、错误处理和连续计算控制。通过该项目，可以体现 LabVIEW 图形化编程在小型桌面工具开发中的应用。
          </p>
          <a
            href="/labview/summary.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-[#ff9a3d]"
          >
            View Project
          </a>
        </div>
      </section>
    </main>
  )
}

function LogicRow({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof MousePointerClick
  title: string
  body: string
}) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff7a1a]/12">
        <Icon className="h-5 w-5 text-[#ff9a3d]" strokeWidth={1.7} />
      </div>
      <div>
        <h3 className="font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-white/52">{body}</p>
      </div>
    </div>
  )
}
