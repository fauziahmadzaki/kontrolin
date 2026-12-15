/* Tailwind CSS v4 compositions for the product-console mock inside the
   "Modul" section. Everything here is plain utility classes so it can be
   scanned by Tailwind and stays consistent with the design tokens. */

export const consoleStyles = {
  shell: 'relative overflow-hidden rounded-lg border border-white/15 bg-[#0d0f13] shadow-[var(--shadow-console)]',
  chrome:
    'flex h-[38px] items-center justify-between gap-3 border-b border-white/10 bg-[#0d0f13] px-3.5 font-mono text-[9.5px] tracking-[0.05em] text-on-dark/70',
  body: 'flex min-h-[516px] bg-[#f3f3f0] text-ink max-sm:min-h-0',
  rail: 'hidden w-12 flex-none flex-col items-center gap-1.5 border-r border-white/5 bg-[#0d0f13] py-3 sm:flex',
  railBtn:
    'grid size-8 place-items-center rounded-[7px] text-white/40 transition-colors duration-200',
  railBtnActive:
    'bg-signal text-white shadow-[0_8px_18px_-6px_rgba(46,99,246,0.7)]',
  main: 'flex min-w-0 flex-1 flex-col bg-[#f3f3f0] p-3.5 sm:p-4 lg:p-[18px]',
  card: 'rounded-[9px] border border-[#dfdfda] bg-surface',
  label:
    'font-mono text-[9px] leading-[1.3] font-medium tracking-[0.09em] text-[#5f6269] uppercase',
  heading: 'text-[17px] leading-[1.1] font-semibold tracking-[-0.03em]',
  chip: 'inline-flex h-[25px] items-center gap-1.5 rounded-sm border border-[#deded9] bg-surface px-2 font-mono text-[9px] font-medium tracking-[0.03em] whitespace-nowrap text-[#555960]',
  avatar:
    'grid size-[26px] flex-none place-items-center rounded-full bg-[#e9e9e5] font-mono text-[9px] font-medium tracking-[0.02em] text-[#4c4f56]',
  avatarBlue: 'bg-signal-soft text-signal-deep',
  progress: 'h-1 overflow-hidden rounded-full bg-[#e6e6e1]',
  progressBar: 'block h-full rounded-full bg-signal',
  row: 'flex items-center gap-2.5 border-t border-[#e8e8e4] px-3.5 py-2 first:border-t-0',
  tableHead:
    'flex items-center justify-between gap-2 border-b border-[#e8e8e4] px-3.5 py-2.5',
  kanban:
    'grid grid-cols-3 gap-2.5 max-sm:grid-cols-[repeat(3,156px)] max-sm:overflow-x-auto max-sm:no-scrollbar max-sm:px-1',
  kanbanCol: 'min-w-0 rounded-[9px] bg-[#ebebe7] p-2',
  kanbanCard: 'rounded-[7px] border border-[#deded9] bg-surface p-2.5',
  kanbanColHead:
    'mb-1.5 flex items-center justify-between gap-1 px-0.5 font-mono text-[8.5px] font-medium tracking-[0.08em] text-[#5f6269] uppercase',
  kanbanCount:
    'grid h-4 min-w-4 place-items-center rounded-full bg-white px-1 font-mono text-[8.5px] font-medium text-[#555960]',
  bubbleCustomer:
    'max-w-[88%] rounded-[10px] rounded-tl-[3px] border border-[#e0e0db] bg-surface px-3 py-2 text-[10.5px] leading-[1.55] text-[#3f4248]',
  bubbleAgent:
    'ml-auto max-w-[88%] rounded-[10px] rounded-tr-[3px] bg-signal-soft px-3 py-2 text-[10.5px] leading-[1.55] text-[#1c327d]',
  replyBar:
    'flex items-center gap-2 rounded-sm border border-[#deded9] bg-surface py-1.5 pr-1.5 pl-3',
} as const
