// Shared SQL highlighter (small standalone copy)
function SqlHighlight({ code }){
  const lines = code.split("\n");
  return lines.map((ln, li) => {
    if (/^\s*--/.test(ln)){
      return <div key={li}><span className="cm">{ln}</span>{"\n"}</div>;
    }
    // split into chunks separated by strings
    const strRe = /'[^']*'/g;
    let chunks = [];
    let cursor = 0;
    ln.replace(strRe, (m, idx) => {
      if (idx > cursor) chunks.push({ kind: "raw", text: ln.slice(cursor, idx) });
      chunks.push({ kind: "str", text: m });
      cursor = idx + m.length;
      return m;
    });
    if (cursor < ln.length) chunks.push({ kind: "raw", text: ln.slice(cursor) });

    const renderRaw = (text, ki) => {
      const out = [];
      const re = new RegExp(
        "(--.*$)|(\\b(?:CREATE|TABLE|PRIMARY|KEY|AUTOINCREMENT|NOT|NULL|UNIQUE|CHECK|FOREIGN|REFERENCES|DEFAULT|IN|AS|SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|GROUP|BY|HAVING|ORDER|LIMIT|VIEW|INDEX|AND|OR|IS|LIKE|BETWEEN|DESC|ASC|DISTINCT|CASE|WHEN|THEN|ELSE|END)\\b)|(\\b(?:INTEGER|TEXT|REAL|BLOB|DATE|TIME|DATETIME|BOOLEAN|DECIMAL)\\b)|(\\b(?:CURRENT_DATE|CURRENT_TIME|CURRENT_TIMESTAMP|COUNT|SUM|AVG|MIN|MAX|ROUND|COALESCE|STRFTIME)\\b)|(\\b\\d+(?:\\.\\d+)?\\b)",
        "g"
      );
      let m, last = 0;
      while ((m = re.exec(text)) !== null){
        if (m.index > last) out.push(text.slice(last, m.index));
        const [_, c, k, ty, fn, num] = m;
        if (c)  out.push(<span key={ki+"-c"+last} className="cm">{c}</span>);
        else if (k)  out.push(<span key={ki+"-k"+last} className="kw">{k}</span>);
        else if (ty) out.push(<span key={ki+"-t"+last} className="ty">{ty}</span>);
        else if (fn) out.push(<span key={ki+"-f"+last} className="cn">{fn}</span>);
        else if (num)out.push(<span key={ki+"-n"+last} className="num">{num}</span>);
        last = m.index + m[0].length;
      }
      if (last < text.length) out.push(text.slice(last));
      return out;
    };

    return (
      <div key={li}>
        {chunks.map((c, ci) =>
          c.kind === "str"
            ? <span key={ci} className="str">{c.text}</span>
            : <React.Fragment key={ci}>{renderRaw(c.text, ci)}</React.Fragment>
        )}
        {"\n"}
      </div>
    );
  });
}
window.SqlHighlight = SqlHighlight;

// Helper to render a query result table nicely.
function ResultTable({ cols, rows, caption }){
  return (
    <div className="mini-table" style={{width: "100%", minWidth: 0}}>
      <div className="cap mint">⚡ {caption || "resultado"} · {rows.length} {rows.length === 1 ? "fila" : "filas"}</div>
      <table>
        <thead>
          <tr>{cols.map(c => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={cols.length} style={{textAlign:"center", padding:14, color:"var(--ink-soft)"}}>Sin resultados</td></tr>
          ) : rows.map((r, i) => (
            <tr key={i}>
              {cols.map(c => <td key={c}>{r[c] === null || r[c] === undefined ? <span className="muted">NULL</span> : String(r[c])}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
window.ResultTable = ResultTable;
