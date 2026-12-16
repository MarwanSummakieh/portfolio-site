import { pc1Numbers } from "@/lib/pc1";

export default function Pc1Numbers() {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
      {pc1Numbers.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-2 max-w-[26ch] text-sm leading-6 text-cream-dim">{item.label}</dt>
          <dd className="display text-3xl sm:text-4xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
