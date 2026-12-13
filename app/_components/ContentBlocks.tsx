import type { ContentBlock } from "@/lib/service-content";

export default function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, i) => (
    <section key={block.heading} className={i % 2 === 0 ? "band" : undefined}>
      <div className="section-head">
        <h2>{block.heading}</h2>
        {block.intro && <p>{block.intro}</p>}
      </div>
      {block.type === "cards" ? (
        <div className={block.items.length === 4 ? "card-grid card-grid-2" : "card-grid"}>
          {block.items.map(([title, text]) => (
            <div key={title} className="card">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="prose-table-wrap data-table">
          <table>
            <thead>
              <tr>
                {block.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  ));
}
