import type { NextPicks } from '@/lib/printables/next-picks'
import { GearList } from './PrintableNextPicks'

/** Sidebar card on a printable's page: the one or two things that pair with it. */
export default function PrintableGearCard({ gear }: { gear: NextPicks['gear'] }) {
  if (gear.length === 0) return null
  return (
    <div className="rounded-2xl ring-1 ring-stone-200 p-6 md:p-7">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-stone-500 mb-2">Gear for this</p>
      <GearList gear={gear} />
    </div>
  )
}
