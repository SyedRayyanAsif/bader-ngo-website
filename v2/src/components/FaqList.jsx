import { ChevronDown } from 'lucide-react';

export default function FaqList({ items }) {
  return (
    <div className="divide-y divide-sand-200 rounded-lg border border-sand-200 bg-white">
      {items.map((it, i) => (
        <details key={i} className="group p-5 open:bg-pine-50/60">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-pine-900 [&::-webkit-details-marker]:hidden">
            {it.q}
            <ChevronDown className="h-5 w-5 shrink-0 text-crimson-700 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-3 text-ink-soft">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
