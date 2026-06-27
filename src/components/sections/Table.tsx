interface TableProps {
  leftHeading: string;
  rightHeading: string;
  items: { heading: string; description: string }[];
}   

export default function Table({
  leftHeading,
  rightHeading,
  items,
}: TableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-primary-hover/60 my-2 text-text/85">
      <table>
        <thead className="border-b text-lg uppercase tracking-widest font-semibold text-text">
          <tr className="bg-surface text-left">
            <th className="w-1/4 px-6 py-4 text-lg  border-r border-white/10">
              {leftHeading}
            </th>
            <th className="px-6 py-4 text-lg  pl-10">{rightHeading}</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr
              key={item.heading}
              className="even:bg-surface-subtle odd:bg-[color-mix(in_srgb,var(--color-surface-subtle)_80%,var(--color-primary)_20%)] border-t border-white/20 hover:even:bg-surface-hover hover:odd:bg-[color-mix(in_srgb,var(--color-surface-subtle)_70%,var(--color-primary)_30%)] transition-all duration-300"


            >
              <td className="px-6 py-4 font-semibold align-top border-r   border-white/10">
                {item.heading}
              </td>

              <td className="px-6 pl-10 py-4 text-muted-foreground text-text/80 leading-6.5">
                {item.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
