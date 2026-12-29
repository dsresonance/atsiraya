import { TECHNICAL_SPECIFICATIONS } from '../../data/product';

export function SpecificationTable() {
  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-y border-warm-charcoal/20">
              <th
                scope="col"
                className="py-4 pr-6 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-deep-botanical"
              >
                Specification Parameter
              </th>
              <th
                scope="col"
                className="py-4 pr-6 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-muted-green"
              >
                Category
              </th>
              <th
                scope="col"
                className="py-4 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-deep-botanical"
              >
                Information Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-warm-charcoal/15">
            {TECHNICAL_SPECIFICATIONS.map((row) => (
              <tr
                key={row.parameter}
                className="transition-colors duration-150 hover:bg-warm-sand/25"
              >
                <td className="py-4 pr-6 font-serif text-[20px] font-medium text-warm-charcoal">
                  {row.parameter}
                </td>
                <td className="py-4 pr-6 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-muted-green">
                  {row.category}
                </td>
                <td className="py-4 font-sans text-[14.5px] text-warm-charcoal/75">
                  {row.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 max-w-3xl font-sans text-[13px] leading-[1.7] text-warm-charcoal/65">
        <strong className="font-bold text-deep-botanical">Documentation note:</strong>{' '}
        Values such as citronellal content, geraniol content, relative density,
        and refractive index are intentionally withheld until verified from a
        current supplier-issued Technical Data Sheet (TDS) or batch-specific
        Certificate of Analysis (COA).
      </p>
    </div>
  );
}
