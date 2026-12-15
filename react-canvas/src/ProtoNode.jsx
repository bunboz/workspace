import { memo, useContext } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Embed } from './embedContext.js'

const HEAD = 44, SUB = 24, ROW = 28
const Ic = ({ d }) => d.svg
  ? <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d.svg }} />
  : d.icon
const DOT = { ok: '#12b76a', err: '#f04438', info: '#2e90fa', neu: '#98a2b3' }

/** Thẻ Bước của prototype. `data` do trang chủ dựng: { label, icon, color, title, sub, ports:[{k,l,c}], bad, orphan, empty }. */
function ProtoNode({ id, data: d, selected }) {
  const { host, edges, run, readOnly } = useContext(Embed)
  if (d.empty) {
    return (
      <div className="rf-nd rf-empty" onClick={() => host.onSelect(id)}>
        <b>＋ Thêm Bước khởi đầu</b><small>Chọn cách bắt đầu quy trình</small>
      </div>
    )
  }
  const ports = d.ports || [], multi = ports.length > 1, base = HEAD + (d.sub ? SUB : 0)
  const hon = new Set(edges.flatMap((e) => [e.source === id && e.sourceHandle, e.target === id && e.targetHandle]).filter(Boolean)) // cổng đã có dây thì luôn hiện
  const hc = (h) => (hon.has(h) ? 'rf-hon' : undefined)
  const used = (k) => edges.some((e) => e.source === id && (e.sourceHandle === k || (ports.length === 1 && String(e.sourceHandle).startsWith('s-'))))
  // kiểu draw.io: rê vào Bước hiện 4 mũi tên ở 4 cạnh; bấm thì thêm Bước mới phía đó và nối luôn
  const free = (d.ports || []).find((p) => !used(p.k))
  // đã tắt: thêm Bước bằng cách kéo chấm nối ra chỗ trống (kiểu Lucidchart)
  // bấm vào chấm (dấu +) để thêm Bước ngay phía đó; kéo thì nối hoặc thả ra chỗ trống để tạo
  const clickAdd = (k, sd) => { const key = k && !used(k) ? k : !k && free ? free.k : null; if (!readOnly && key) host.onPlus(id, key, sd) }
  const arrows = false && !readOnly && free && ['t', 'r', 'b', 'l'].map((sd) => (
    <div key={sd} className={'rf-aw rf-aw-' + sd + ' nodrag nopan'}>
      <button className="rf-ar" aria-label="Thêm Bước phía này" title="Bấm để thêm Bước, hoặc kéo từ chấm tròn để nối" onClick={(e) => { e.stopPropagation(); host.onPlus(id, free.k, sd) }}>
        <svg viewBox="0 0 12 12" width="12" height="12"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
      </button>
    </div>
  ))
  const cls = ['rf-nd', selected && 'sel', d.orphan && 'orphan', d.bad && 'bad',
    run?.cur === id ? 'rcur' : run?.trail.includes(id) && 'rdone'].filter(Boolean).join(' ')
  const out = (k, top) => (
    <span key={k}>
      <Handle id={k} className={hc(k)} type="source" position={Position.Right} style={{ top }} isConnectable={!readOnly} onClick={() => clickAdd(k, 'r')} />
    </span>
  )
  const hid = (pos, sid, st, type = 'source') => <Handle key={sid} id={sid} className={hc(sid)} type={type} position={pos} style={st} isConnectable={!readOnly} onClick={() => clickAdd(null, sid.slice(2))} />
  // 4 cổng ở bốn cạnh (connectionMode loose): kéo từ cổng bất kỳ, thả vào cổng bất kỳ của Bước đích
  const sides = (w, h) => [
    hid(Position.Top, 's-t', { left: w / 2 }),
    hid(Position.Bottom, 's-b', h ? { left: w / 2, top: h, bottom: 'auto' } : { left: w / 2 }),
    hid(Position.Left, 's-l', { top: h ? h / 2 : HEAD / 2 }),
  ]
  if (d.diamond) {
    // Hình thoi chỉ chứa tên Bước; mỗi nhánh là một dây đi ra từ đỉnh phải hoặc đỉnh dưới, tên nhánh ghi trên dây
    const W = 160, M = W / 2, off = (k) => (k ? (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 16 : 0)
    const slot = (i) => { const k = Math.floor(i / 2), o = off(k); return i % 2 === 0 ? { pos: Position.Right, style: { left: W - Math.abs(o), top: M + o }, btn: { left: W + 30, top: M + o - 12 } } : { pos: Position.Bottom, style: { left: M + o, top: W - Math.abs(o), bottom: 'auto' }, btn: { left: M + o - 12, top: W + 30 } } }
    return (
      <div className={cls + ' rf-dia'} style={{ '--c': d.color }} title={d.bad || (d.orphan ? 'Chưa có dây nối vào Bước này' : undefined)}>
        {hid(Position.Left, 's-l', { top: M })}
        {hid(Position.Top, 's-t', { left: M })}
        <Handle id="s-r" type="target" position={Position.Right} className={hc('s-r') || 'rf-sr'} style={{ top: M + 16 }} isConnectable={!readOnly} />
        {arrows}
        {!readOnly && <div className="rf-tb nodrag nopan"><button aria-label="Thao tác trên Bước" title="Thao tác" onClick={(e) => { e.stopPropagation(); host.onMenu?.(id, e.clientX, e.clientY) }}>⋯</button></div>}
        <div className="rf-dm"><svg viewBox="0 0 160 160"><polygon points="80,3 157,80 80,157 3,80" /></svg><span className="rf-dt" title={d.title}>{d.title}</span>{d.bad && <span className="rf-bd rf-dbd">!</span>}</div>
        {ports.map((p, i) => { const sl = slot(i); return (
          <span key={p.k}>
            <Handle id={p.k} className={hc(p.k)} type="source" position={sl.pos} style={sl.style} isConnectable={!readOnly} onClick={() => clickAdd(p.k, sl.pos === Position.Right ? 'r' : 'b')} />
          </span>) })}
      </div>
    )
  }
  return (
    <div className={cls} style={{ '--c': d.color }} title={d.bad || (d.orphan ? 'Chưa có dây nối vào Bước này' : undefined)}>
      {d.hasIn && sides(260)}
      {!d.hasIn && ports.length === 1 && sides(260).filter((h) => h.key !== 's-l')}
      {arrows}
      <Handle id="s-r" type="target" position={Position.Right} className={hc('s-r') || 'rf-sr'} style={{ top: HEAD / 2 + 16 }} isConnectable={!readOnly} />
      {!readOnly && (
        <div className="rf-tb nodrag nopan">
          <button aria-label="Thao tác trên Bước" title="Thao tác" onClick={(e) => { e.stopPropagation(); host.onMenu?.(id, e.clientX, e.clientY) }}>⋯</button>
        </div>
      )}
      <div className="rf-nh">
        <span className="rf-ni"><Ic d={d} /></span>
        <span className="rf-nt">{d.title}</span>
        {d.bad && <span className="rf-bd">!</span>}
        <span className="rf-nk">{d.label}</span>
      </div>
      {d.sub && <div className="rf-ns">{d.sub}</div>}
      {multi && ports.map((p) => (
        <div key={p.k} className="rf-row" title={p.l}>
          <span className="rf-dot" style={{ background: DOT[p.c] || DOT.neu }} />
          <span className="rf-tx">{p.l}</span>
        </div>
      ))}
      <div className="rf-pad" />
      {multi ? ports.map((p, i) => out(p.k, base + i * ROW + ROW / 2)) : ports.length === 1 && out(ports[0].k, HEAD / 2)}
    </div>
  )
}
export default memo(ProtoNode)
