import { renderInline } from '../utils/inline'

export default function ContentSections({ sections }) {
  return sections.map((s) => (
    <section key={s.id} id={s.id} className="info-section">
      <h2>{s.heading}</h2>
      {(s.paragraphs ?? []).filter(Boolean).map((p) => (
        <p key={p.slice(0, 48)}>{renderInline(p)}</p>
      ))}
      {s.steps && (
        <ol className="info-steps">
          {s.steps.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {renderInline(step.text)}
            </li>
          ))}
        </ol>
      )}
      {s.list &&
        (s.ordered ? (
          <ol>
            {s.list.map((item) => (
              <li key={item}>{renderInline(item)}</li>
            ))}
          </ol>
        ) : (
          <ul>
            {s.list.map((item) => (
              <li key={item}>{renderInline(item)}</li>
            ))}
          </ul>
        ))}
      {s.table && (
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                {s.table.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, ci) => (
                    <td key={`${ci}-${cell}`}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  ))
}
