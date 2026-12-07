interface DataTableProps {
  caption?: string
  headers: string[]
  rows: Array<Array<string | number>>
}

/** Simple, accessible results/honours table used on competition pages. */
export default function DataTable({ caption, headers, rows }: DataTableProps) {
  return (
    <div className="overflow-x-auto border border-gray-100 rounded-lg">
      <table className="w-full text-sm text-left">
        {caption && (
          <caption className="caption-top text-left px-5 pt-4 pb-2 font-display font-bold text-xs uppercase tracking-widest text-misf-gold">
            {caption}
          </caption>
        )}
        <thead className="bg-misf-gray-light">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="px-5 py-3 font-display font-bold text-xs uppercase tracking-widest text-misf-blue-dark whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-5 py-3 text-gray-700 ${j === 0 ? 'font-medium text-misf-blue-dark whitespace-nowrap' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
