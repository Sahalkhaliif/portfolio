import { motion } from 'framer-motion'
import {
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si'
import { TbBrandAdobeIllustrator, TbBrandAdobePhotoshop } from 'react-icons/tb'

const skills = [
  { name: 'HTML', category: 'Markup', icons: [SiHtml5] },
  { name: 'CSS', category: 'Styling', icons: [SiCss] },
  { name: 'JavaScript', category: 'Language', icons: [SiJavascript] },
  { name: 'React', category: 'Frontend', icons: [SiReact] },
  { name: 'Node.js / Express', category: 'Backend', icons: [SiNodedotjs, SiExpress] },
  { name: 'Git', category: 'Version Control', icons: [SiGit] },
  { name: 'Figma', category: 'UI/UX Design', icons: [SiFigma] },
  {
    name: 'Photoshop / Illustrator',
    category: 'Graphic Design',
    icons: [TbBrandAdobePhotoshop, TbBrandAdobeIllustrator],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-slate-200/70 bg-white/60 px-6 py-20 md:py-28 lg:px-8 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">
            My Skills
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Technologies I work with
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            From front-end interfaces to back-end logic and visual design — the tools I use
            to bring ideas to life.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {skills.map(({ name, category, icons }, index) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10 md:p-6 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-indigo-400/40 dark:hover:shadow-indigo-500/10"
            >
              <div className="mb-4 flex h-11 items-center gap-2 text-indigo-500 transition-colors group-hover:text-indigo-400 dark:text-indigo-400">
                {icons.map((Icon, iconIndex) => (
                  <Icon key={iconIndex} size={30} aria-hidden="true" />
                ))}
              </div>
              <h3 className="text-sm font-semibold text-slate-900 md:text-base dark:text-white">
                {name}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{category}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
