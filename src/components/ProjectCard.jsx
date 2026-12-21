import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

function ProjectCard({ project, index }) {
  const { title, category, description, tech, links = {} } = project

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.08 }}
      whileHover={{ y: -6, scale: 1.015 }}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10 md:p-7 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-indigo-400/40 dark:hover:shadow-indigo-500/10"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {category}
        </span>
        <span className="text-xs font-bold text-slate-300 dark:text-slate-600">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="text-lg font-bold tracking-tight text-slate-900 md:text-xl dark:text-white">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>

      {(links.live || links.github) && (
        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5 dark:border-slate-700/60">
          {links.live && (
            <a
              href={links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Live Demo
              <FiExternalLink size={15} />
            </a>
          )}
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              <FiGithub size={15} />
              Source Code
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}

export default ProjectCard
