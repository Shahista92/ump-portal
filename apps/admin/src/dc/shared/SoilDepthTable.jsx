import React from 'react';

// Recent soil probe readings across every depth, shown on device cards.
// Kept identical in apps/admin and apps/producer.
// cols: ['10 cm', ...]; rows: [{ l, u, c, p, vals: [...] }]
export default function SoilDepthTable({ cols = [], rows = [], label = 'Recent readings by depth' }) {
  const cell = { padding: '6px 4px', textAlign: 'right', whiteSpace: 'nowrap' };
  return (
    <div style={{ overflowX: 'auto', margin: '0 -2px' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums', tableLayout: 'auto' }}>
        <caption style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>{label}</caption>
        <thead>
          <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
            <th scope="col" style={{ ...cell, textAlign: 'left', paddingLeft: '2px', fontSize: '11px', fontWeight: '700', color: '#0F172A' }}>Depth</th>
            {cols.map(c => <th key={c} scope="col" style={{ ...cell, fontSize: '10.5px', fontWeight: '500', color: '#64748B' }}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.l} style={{ borderBottom: i < rows.length - 1 ? '1px solid #F1F5F9' : '0' }}>
              <th scope="row" style={{ ...cell, textAlign: 'left', paddingLeft: '2px', fontWeight: '500', fontSize: '11.5px', color: '#475569' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={r.c} aria-hidden="true" style={{ flexShrink: 0, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }}><path d={r.p} /></svg>
                  {r.l}{r.u ? <span style={{ color: '#64748B' }}>{' ' + r.u}</span> : null}
                </span>
              </th>
              {r.vals.map((v, j) => <td key={j} style={{ ...cell, fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
