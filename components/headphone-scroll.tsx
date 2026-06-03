"use client"

import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { useRef } from "react"

const FRONT_PANEL = "/labview/front-panel.png"

export default function HeadphoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 28,
    restDelta: 0.001,
  })

  const introOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0])
  const interfaceOpacity = useTransform(smoothProgress, [0.18, 0.29, 0.42, 0.5], [0, 1, 1, 0])
  const logicOpacity = useTransform(smoothProgress, [0.5, 0.62, 0.76, 0.84], [0, 1, 1, 0])
  const finalOpacity = useTransform(smoothProgress, [0.84, 0.94], [0, 1])

  const windowScale = useTransform(smoothProgress, [0, 0.42, 0.84, 1], [0.9, 1.05, 0.96, 0.9])
  const windowY = useTransform(smoothProgress, [0, 0.5, 1], [20, -20, -4])
  const glowOpacity = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [0.28, 0.56, 0.34, 0.46])
  const logicPanelOpacity = useTransform(smoothProgress, [0.48, 0.62, 0.82], [0, 1, 0.08])

  return (
    <section id="project" ref={containerRef} className="relative h-[460vh] bg-[oklch(0.055_0.006_35)]">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-5 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,128,37,0.18),transparent_30%),linear-gradient(180deg,oklch(0.085_0.008_35)_0%,oklch(0.025_0.004_35)_68%)]" />
        <div className="absolute inset-x-8 top-24 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
        <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-[oklch(0.025_0.004_35)] to-transparent" />

        <motion.div
          className="relative z-10 w-full max-w-5xl"
          style={{ scale: windowScale, y: windowY }}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_50%_50%,rgba(255,125,37,0.32),transparent_62%)] blur-3xl"
            style={{ opacity: glowOpacity }}
          />

          <div className="relative overflow-hidden rounded-[1.45rem] border border-white/12 bg-[oklch(0.105_0.008_35)] shadow-[0_34px_120px_rgba(0,0,0,0.65)]">
            <div className="flex h-11 items-center justify-between border-b border-white/10 bg-white/[0.035] px-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff7a1a]" />
                <span className="h-3 w-3 rounded-full bg-white/22" />
                <span className="h-3 w-3 rounded-full bg-white/12" />
              </div>
              <p className="text-[11px] font-medium tracking-[0.24em] text-white/45">LABVIEW FRONT PANEL</p>
              <div className="h-3 w-16" />
            </div>

            <div className="relative bg-[oklch(0.075_0.006_35)] p-3 md:p-6">
              <div className="relative z-10 overflow-hidden rounded-[1rem] shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
                <img
                  src={FRONT_PANEL}
                  alt="LabVIEW Calculator 前面板界面截图"
                  className="aspect-[1176/666] w-full scale-[1.18] object-cover object-center"
                />
              </div>
              <div className="pointer-events-none absolute inset-3 z-20 rounded-[1rem] ring-1 ring-white/10 md:inset-6" />
              <div className="pointer-events-none absolute inset-3 z-20 rounded-[1rem] bg-[radial-gradient(circle_at_50%_44%,transparent_0%,transparent_32%,rgba(4,4,4,0.28)_72%)] md:inset-6" />
            </div>
          </div>

          <motion.div
            className="absolute left-1/2 top-1/2 z-20 hidden w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#ff7a1a]/30 bg-[oklch(0.07_0.012_40)]/92 p-5 shadow-[0_28px_90px_rgba(0,0,0,0.74)] backdrop-blur md:block"
            style={{ opacity: logicPanelOpacity }}
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-semibold tracking-[0.24em] text-[#ff9a3d]">
                LOGIC VISUALIZATION
              </span>
              <span className="text-xs text-white/40">LabVIEW Block Diagram Logic</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-4 text-sm text-white/70">
              <LogicNode label="事件结构" detail="按钮鼠标释放" />
              <FlowArrow />
              <LogicNode label="输入处理" detail="数字 / 小数点 / 退格" />
              <FlowArrow />
              <LogicNode label="运算控制" detail="寄存区 / 操作符 / 标志位" />
            </div>
            <div className="mt-4 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-4 text-sm text-white/70">
              <LogicNode label="单目运算" detail="1/x / x2 / √x / % / +/-" />
              <FlowArrow />
              <LogicNode label="等号计算" detail="结果标志位" />
              <FlowArrow />
              <LogicNode label="异常显示" detail="Inf / NaN / 报错标志位" />
            </div>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-20">
          <motion.div className="absolute inset-x-0 bottom-0" style={{ opacity: introOpacity }}>
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.025_0.004_35)] via-[oklch(0.025_0.004_35)]/82 to-transparent" />
            <div className="relative px-6 pb-14 md:px-12 md:pb-20 lg:px-20">
              <motion.p
                className="mb-4 text-[10px] font-semibold uppercase tracking-[0.5em] text-[#ff9a3d]"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.6 }}
              >
                INTRODUCING
              </motion.p>
              <motion.h1
                className="max-w-2xl text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl lg:text-8xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.42, duration: 0.8 }}
              >
                LabVIEW
                <br />
                Calculator
              </motion.h1>
              <motion.p
                className="mt-5 max-w-xl text-base leading-8 text-white/68 md:text-xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.62, duration: 0.8 }}
              >
                基于图形化编程的桌面计算器应用
              </motion.p>
              <motion.div
                className="mt-9 flex items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05, duration: 0.6 }}
              >
                <div className="h-px w-8 bg-white/28" />
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">
                  SCROLL TO EXPLORE
                </span>
                <motion.span
                  className="text-white/50"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
                >
                  ↓
                </motion.span>
              </motion.div>
            </div>
          </motion.div>

          <OverlayCopy
            align="left"
            index="01"
            title="Front Panel."
            body="真实 LabVIEW 前面板界面，包含显示区、数字按键、运算符和清除控制。"
            opacity={interfaceOpacity}
          />

          <OverlayCopy
            align="right"
            index="02"
            title="Event Driven."
            body="事件结构监听按钮鼠标释放事件，通过寄存区、计算操作和状态标志位控制流程。"
            opacity={logicOpacity}
          />

          <OverlayCopy
            align="left"
            index="03"
            title="Ready to Present."
            body="从界面设计到运算逻辑，完整呈现一个 LabVIEW 桌面小工具项目。"
            opacity={finalOpacity}
          />
        </div>
      </div>
    </section>
  )
}

function LogicNode({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <p className="font-semibold text-white">{label}</p>
      <p className="mt-1 text-xs leading-5 text-white/46">{detail}</p>
    </div>
  )
}

function FlowArrow() {
  return <span className="text-[#ff9a3d]/80">→</span>
}

function OverlayCopy({
  align,
  index,
  title,
  body,
  opacity,
}: {
  align: "left" | "right"
  index: string
  title: string
  body: string
  opacity: ReturnType<typeof useTransform>
}) {
  return (
    <motion.div className="absolute bottom-0 left-0 right-0" style={{ opacity }}>
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.025_0.004_35)] via-[oklch(0.025_0.004_35)]/74 to-transparent" />
      <div
        className={`relative px-6 pb-14 md:px-12 md:pb-20 lg:px-20 ${
          align === "right" ? "ml-auto text-right" : ""
        }`}
      >
        <div className={align === "right" ? "ml-auto max-w-xl" : "max-w-xl"}>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ff9a3d]/80">{index}</p>
          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white md:text-6xl">{title}</h2>
          <p className="mt-4 text-sm leading-7 text-white/62 md:text-base">{body}</p>
        </div>
      </div>
    </motion.div>
  )
}
