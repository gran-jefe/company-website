import { Check, CheckCheck, FileText, ShoppingBag } from 'lucide-react'

// Coded mock-ups for the "How it works" steps. Each one shows the moment the step describes,
// not a finished client project (client screenshots live only in Selected work).
// Decorative: the step title and body carry the meaning, so these are hidden from screen readers.

const frame =
  'relative mx-auto h-[260px] w-full max-w-[300px] overflow-hidden rounded-t-[20px] border-[5px] border-b-0 border-white bg-white shadow-lift transition-transform duration-500 ease-soft group-hover:-translate-y-2 dark:border-[#2A1420] dark:bg-[#1A0B13]'

/* Step 01: a client describing their business in a chat */
function ChatVisual() {
  return (
    <div className={frame} aria-hidden="true">
      <div className="flex items-center gap-2.5 border-b border-black/5 bg-[#F6EFE8] px-4 py-3 dark:border-white/10 dark:bg-[#22101A]">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-base text-[11px] font-bold text-brand-cream dark:bg-brand-cream dark:text-brand-base">GJ</span>
        <span>
          <span className="block text-[13px] font-bold text-ink">Gran Jefe Studio</span>
          <span className="block text-[11px] text-brand-teal">online</span>
        </span>
      </div>
      <div className="space-y-2.5 px-3.5 py-4 text-[12.5px] leading-snug">
        <p className="ml-auto max-w-[85%] rounded-[10px] rounded-br-[4px] bg-[#DCF5E7] px-3 py-2 text-[#123326]">
          Hi! I sell handmade bags. I want customers to order online instead of DMs.
          <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#3C6E57]">
            10:42 <CheckCheck size={12} />
          </span>
        </p>
        <p className="max-w-[85%] rounded-[10px] rounded-bl-[4px] bg-[#F3ECE6] px-3 py-2 text-ink dark:bg-[#2A1420]">
          Lovely! How many products, and do you deliver nationwide?
          <span className="mt-1 block text-right text-[10px] text-ink-soft">10:44</span>
        </p>
        <p className="ml-auto max-w-[60%] rounded-[10px] rounded-br-[4px] bg-[#DCF5E7] px-3 py-2 text-[#123326]">About 40, yes we do</p>
      </div>
    </div>
  )
}

/* Step 02: the plan and fixed quote they receive */
function PlanVisual() {
  const items = ['Online store, 40 products', 'Bank transfer checkout', 'Order tracking for customers']
  return (
    <div className={frame} aria-hidden="true">
      <div className="px-5 pt-5">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-terra-ink">
          <FileText size={14} /> Your plan
        </div>
        <p className="mt-2 font-display text-lg font-bold leading-tight text-ink">Online store for your bags</p>
        <ul className="mt-3 space-y-2 text-[12.5px] text-ink">
          {items.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-teal text-white">
                <Check size={10} strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-3 text-[12px]">
          <span>
            <span className="block text-ink-soft">Timeline</span>
            <span className="font-bold text-ink">3 weeks</span>
          </span>
          <span>
            <span className="block text-ink-soft">Quote</span>
            <span className="font-bold text-ink">Fixed price</span>
          </span>
        </div>
      </div>
    </div>
  )
}

/* Step 03: the live store receiving its first order */
function LaunchVisual() {
  return (
    <div className={frame} aria-hidden="true">
      <div className="border-b border-black/5 px-4 py-3 text-center text-[13px] font-bold text-ink dark:border-white/10">yourstore.com</div>
      <div className="grid grid-cols-2 gap-2.5 p-3.5">
        {['bg-brand-blush', 'bg-brand-mint', 'bg-[#F3E2D5]', 'bg-brand-blush'].map((tone, i) => (
          <div key={i}>
            <div className={`h-16 rounded-[10px] ${tone} dark:opacity-80`} />
            <div className="mt-1.5 h-2 w-3/4 rounded-full bg-black/10 dark:bg-white/15" />
          </div>
        ))}
      </div>
      {/* The notification is the point of the picture: the site is live and taking orders */}
      <div className="absolute inset-x-3 top-12 flex items-center gap-3 rounded-[14px] bg-white/95 p-3 shadow-lift ring-1 ring-black/5 dark:bg-[#2A1420]/95 dark:ring-white/10">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-brand-terra text-white">
          <ShoppingBag size={16} />
        </span>
        <span className="text-[12px] leading-snug">
          <span className="block font-bold text-ink">New order received</span>
          <span className="block text-ink-soft">2 items · paid by transfer</span>
        </span>
      </div>
    </div>
  )
}

export const stepVisuals = { chat: ChatVisual, plan: PlanVisual, launch: LaunchVisual } as const
export type StepVisualKey = keyof typeof stepVisuals
