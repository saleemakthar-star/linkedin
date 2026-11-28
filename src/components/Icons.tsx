type IconProps = { className?: string }

function base(path: string, className?: string) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}

export function IconTarget({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  )
}

export function IconGear({ className }: IconProps) {
  return base(
    'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.4-2.1 1.2.7-1.2 2.1-1.3-.3a7.7 7.7 0 0 1-1.6.9l-.4 1.3H12.9l-.4-1.3a7.7 7.7 0 0 1-1.6-.9l-1.3.3L8.4 14l1.2-.7a7.2 7.2 0 0 1 0-1.8L8.4 10.8l1.2-2.1 1.3.3c.5-.4 1-.7 1.6-.9l.4-1.3h3.2l.4 1.3c.6.2 1.1.5 1.6.9l1.3-.3 1.2 2.1-1.2.7c.1.6.1 1.2 0 1.8Z',
    className,
  )
}

export function IconShield({ className }: IconProps) {
  return base('M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6l-7-3Zm0 4.2v9.6', className)
}

export function IconChart({ className }: IconProps) {
  return base('M4 19h16M7 16v-4M12 16V8M17 16v-7', className)
}

export function IconPeople({ className }: IconProps) {
  return base('M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 .5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3.5 19c.6-2.4 2.4-3.5 4.5-3.5s3.9 1.1 4.5 3.5M14 15.6c1.6-.2 3.2.5 4.2 2.4', className)
}

export function IconCloud({ className }: IconProps) {
  return base('M7 18h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.5 1.6A3.5 3.5 0 0 0 7 18Z', className)
}

export function IconBlocks({ className }: IconProps) {
  return base('M4 10h6v10H4V10Zm10-6h6v16h-6V4Z', className)
}

export function IconSpark({ className }: IconProps) {
  return base('M12 3l1.6 5.2L19 10l-5.4 1.8L12 17l-1.6-5.2L5 10l5.4-1.8L12 3Zm6 11 .7 2.2L21 17l-2.3.8L18 20l-.7-2.2L15 17l2.3-.8L18 14Z', className)
}

export function IconSun({ className }: IconProps) {
  return base('M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4', className)
}

export function IconMoon({ className }: IconProps) {
  return base('M16 3.2A8.5 8.5 0 1 0 20.8 14 7 7 0 0 1 16 3.2Z', className)
}

export function IconMenu({ className }: IconProps) {
  return base('M4 7h16M4 12h16M4 17h16', className)
}

export function IconClose({ className }: IconProps) {
  return base('M6 6l12 12M18 6 6 18', className)
}

const pillarIcons = {
  strategy: IconTarget,
  execution: IconGear,
  governance: IconShield,
  value: IconChart,
} as const

export function PillarIcon({ id, className }: { id: keyof typeof pillarIcons; className?: string }) {
  const Icon = pillarIcons[id]
  return <Icon className={className} />
}

const disciplineIcons = [IconPeople, IconShield, IconChart, IconCloud, IconSpark, IconBlocks]

export function DisciplineIcon({ index, className }: { index: number; className?: string }) {
  const Icon = disciplineIcons[index % disciplineIcons.length]
  return <Icon className={className} />
}
