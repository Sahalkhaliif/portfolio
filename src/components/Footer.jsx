import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const socials = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/Sahalkhaliif' },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sahal-khaliif-mohamed-b66a29328/',
  },
  { icon: FiMail, label: 'Email', href: 'mailto:zzahalkhaliif@gmail.com' },
]

function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white px-6 py-8 dark:border-slate-800/70 dark:bg-[#0f172a]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Sahal Khaliif Mohamed<span className="text-indigo-500">.</span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} All rights reserved. Built with React &amp; Tailwind CSS.
          </p>
        </div>

        <ul className="flex items-center gap-3">
          {socials.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
              >
                <Icon size={17} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
