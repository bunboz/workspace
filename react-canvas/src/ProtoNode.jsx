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
  const used = (k) => edges.some((e) => e.source === id && (e.sourceHandle === k || (ports.length === 1 && String(e.sourceHandle).startsWith('s-'))))
  const cls = ['rf-nd', selected && 'sel', d.orphan && 'orphan', d.bad && 'bad',
    run?.cur === id ? 'rcur' : run?.trail.includes(id) && 'rdone'].filter(Boolean).join(' ')
  const out = (k, top) => (
    <span key={k}>
      <Handle id={k} type="source" position={Position.Right} style={{ top }} isConnectable={!readOnly} />
      {!used(k) && !readOnly && (
        <button className="rf-pb nodrag nopan" style={{ right: -36, top: top - 12 }} aria-label="Thêm Bước" title="Thêm Bước" onClick={(e) => { e.stopPropagation(); host.onPlus(id, k) }}>+</button>
      )}
    </span>
  )
  const hid = (pos, sid, st, type = 'source') => <Handle key={sid} id={sid} type={type} position={pos} style={st} isConnectable={!readOnly} />
  // 4 cổng ở bốn cạnh (connectionMode loose): kéo từ cổng bất kỳ, thả vào cổng bất kỳ của Bước đích
  const sides = (w, h) => [
    hid(Position.Top, 's-t', { left: w / 2 }),
    hid(Position.Bottom, 's-b', h ? { left: w / 2, top: h, bottom: 'auto' } : { left: w / 2 }),
    hid(Position.Left, 's-l', { top: h ? h / 2 : HEAD / 2 }),
  ]
  if (d.diamond) {
    return (
      <div className={cls + ' rf-dia'} style={{ '--c': d.color }} title={d.bad || (d.orphan ? 'Chưa có dây nối vào Bước này' : undefined)}>
        {sides(120, 120)}
        {!readOnly && <div className="rf-tb nodrag nopan"><button aria-label="Thao tác trên Bước" title="Thao tác" onClick={(e) => { e.stopPropagation(); host.onMenu?.(id, e.clientX, e.clientY) }}>⋯</button></div>}
        <div className="rf-dm"><svg viewBox="0 0 120 120"><polygon points="60,3 117,60 60,117 3,60" /></svg><span className="rf-ni"><Ic d={d} /></span></div>
        <div className="rf-dt" title={d.title}>{d.title}{d.bad && <span className="rf-bd">!</span>}</div>
        <div className="rf-dr">
          {ports.map((p, i) => (
            <div key={p.k} className="rf-row" title={p.l}>
              <span className="rf-dot" style={{ background: DOT[p.c] || DOT.neu }} />
              <span className="rf-tx">{p.l}</span>
              <Handle id={p.k} type="source" position={Position.Right} style={{ top: 14 + i * 28 }} isConnectable={!readOnly} />
              {!used(p.k) && !readOnly && <button className="rf-pb nodrag nopan" style={{ right: -36, top: 2 }} aria-label="Thêm Bước" title="Thêm Bước" onClick={(e) => { e.stopPropagation(); host.onPlus(id, p.k) }}>+</button>}
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className={cls} style={{ '--c': d.color }} title={d.bad || (d.orphan ? 'Chưa có dây nối vào Bước này' : undefined)}>
      {d.hasIn && sides(260)}
      {d.hasIn && <Handle id="s-r" type="target" position={Position.Right} style={{ top: HEAD / 2 + 16 }} isConnectable={!readOnly} />}
      {!d.hasIn && ports.length === 1 && sides(260).filter((h) => h.key !== 's-l')}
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
