import { motion } from 'framer-motion'
import { FiBookOpen, FiBriefcase, FiCode, FiMapPin, FiUser } from 'react-icons/fi'

const details = [
  { icon: FiUser, label: 'Name', value: 'Sahal Khaliif Mohamed' },
  { icon: FiBriefcase, label: 'Role', value: 'Junior Web Developer & Graphic Designer' },
  { icon: FiBookOpen, label: 'Education', value: 'B.Sc. Computer Science (Student)' },
  { icon: FiMapPin, label: 'Location', value: 'Hargeisa, Somaliland' },
]

function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-20 md:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">
            About Me
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            A little about my journey
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-10 md:grid-cols-5 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="space-y-5 text-[15px] leading-relaxed text-slate-600 md:col-span-3 md:text-base dark:text-slate-400"
          >
            <p>
              I&apos;m <strong className="font-semibold text-slate-900 dark:text-white">Sahal Khaliif Mohamed</strong>,
              a Junior Web Developer and Graphic Designer based in Hargeisa, Somaliland.
              My journey started with a simple curiosity about how websites work — that
              curiosity quickly turned into a passion for building them.
            </p>
            <p>
              As a Computer Science student, I enjoy learning the fundamentals behind
              software while applying them to real projects. Alongside development, my
              background in graphic design helps me pay close attention to detail,
              typography and user experience.
            </p>
            <p>
              My goal is to grow into a well-rounded full-stack developer and build useful
              digital products that solve real problems for people and businesses in
              Somaliland and beyond.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2 dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <FiCode className="text-indigo-500" size={18} />
              Quick facts
            </div>
            <ul className="space-y-4">
              {details.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-500 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {label}
                    </p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
