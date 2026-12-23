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
  if (d.slot) return (
    <div className="rf-slot" role="button" tabIndex={0} onClick={() => !readOnly && host.onPlus(d.parent, d.k, 'b')}>
      <Handle id="s-t" type="source" position={Position.Top} isConnectable={false} /><Handle id="s-b" type="source" position={Position.Bottom} isConnectable={false} /><Handle id="s-l" type="source" position={Position.Left} isConnectable={false} /><Handle id="s-r" type="source" position={Position.Right} isConnectable={false} />
      <span className="rf-sl-t">{d.req && <b className="rf-req">Bắt buộc</b>}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Thêm Bước</span>
      {!readOnly && <button type="button" className="rf-sl-m nodrag nopan" aria-label="Thao tác trên luồng phụ" title="Thao tác" onClick={(e) => { e.stopPropagation(); host.onMenu?.(d.parent, e.clientX, e.clientY, d.k) }}>⋮</button>}
    </div>
  )
  if (d.frame) return (
    <div className="rf-frame" style={{ width: d.w, height: d.h }}>
      <Handle id="s-t" type="source" position={Position.Top} isConnectable={false} /><Handle id="s-b" type="source" position={Position.Bottom} isConnectable={false} />
      {(d.lx || []).map((x, i) => <Handle key={i} id={'i-t' + i} type="source" position={Position.Bottom} style={{ top: 0, bottom: 'auto', left: x - 1.5 }} isConnectable={false} />)}<Handle id="i-b" type="source" position={Position.Top} style={{ bottom: 0, top: 'auto' }} isConnectable={false} />
    </div>
  )
  const ports = d.ports || [], multi = ports.length > 1, base = HEAD + (d.sub ? SUB : 0)
  const hon = new Set(edges.flatMap((e) => [e.source === id && e.sourceHandle, e.target === id && e.targetHandle]).filter(Boolean)) // cổng đã có dây thì luôn hiện
  const hc = (h) => [hon.has(h) && 'rf-hon', !(d.ports || []).some((p) => !edges.some((e) => e.id === id + ':' + p.k)) && 'rf-full', (multi || edges.some((e) => e.source === id)) && 'rf-out', multi && 'rf-multi'].filter(Boolean).join(' ') || undefined // rf-full: mọi kết quả đã có dây, chỉ còn nhận dây vào
  const used = (k) => edges.some((e) => e.id === id + ':' + k)
  // kiểu draw.io: rê vào Bước hiện 4 mũi tên ở 4 cạnh; bấm thì thêm Bước mới phía đó và nối luôn
  const free = (d.ports || []).find((p) => !used(p.k))
  // đã tắt: thêm Bước bằng cách kéo chấm nối ra chỗ trống (kiểu Lucidchart)
  // bấm vào chấm (dấu +) để thêm Bước ngay phía đó; kéo thì nối hoặc thả ra chỗ trống để tạo
  const clickAdd = (sd) => { if (!readOnly && free) host.onPlus(id, free.k, sd) }
  const arrows = false && !readOnly && free && ['t', 'r', 'b', 'l'].map((sd) => (
    <div key={sd} className={'rf-aw rf-aw-' + sd + ' nodrag nopan'}>
      <button className="rf-ar" aria-label="Thêm Bước phía này" title="Bấm để thêm Bước, hoặc kéo từ chấm tròn để nối" onClick={(e) => { e.stopPropagation(); host.onPlus(id, free.k, sd) }}>
        <svg viewBox="0 0 12 12" width="12" height="12"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
      </button>
    </div>
  ))
  const cls = ['rf-nd', selected && 'sel', d.orphan && 'orphan', d.bad && 'bad', (d.unconf || d.bad) && 'unc',
    run?.cur === id ? 'rcur' : run?.trail.includes(id) && 'rdone'].filter(Boolean).join(' ')
  const hid = (pos, sid) => <Handle key={sid} id={sid} className={hc(sid)} type="source" position={pos} isConnectable={!readOnly} isConnectableStart={!readOnly && !(hc(sid) || '').includes('rf-full')} onClick={() => clickAdd(sid.slice(2))} />
  // 4 cổng ở bốn cạnh (connectionMode loose): kéo từ cổng bất kỳ, thả vào cổng bất kỳ của Bước đích
  // mỗi Bước chỉ có đúng 4 điểm nối ở giữa 4 cạnh (trên, phải, dưới, trái)
  const sides = () => [['t', Position.Top], ['r', Position.Right], ['b', Position.Bottom], ['l', Position.Left]].map(([k, pos]) => hid(pos, 's-' + k))
  const pend = ports.some((p) => !used(p.k)) && (
      <div className="rf-pend nodrag nopan">
        {ports.filter((p) => !used(p.k)).map((p) => (
          <button key={p.k} className="rf-pchip" title={'Kết quả này chưa nối. Bấm để thêm Bước, hoặc kéo dây từ điểm nối rồi chọn.'} disabled={readOnly} onClick={(e) => { e.stopPropagation(); host.onPlus(id, p.k, 'r') }}>
            <span className="rf-dot" style={{ background: DOT[p.c] || DOT.neu }} />{String(p.l).replace(/^Nhánh (\d+)$/, 'Điều kiện $1')}<b>+</b><Handle id={'p-' + p.k} className="rf-ph nodrag nopan" type="source" position={Position.Right} isConnectable={!readOnly} />
          </button>
        ))}
      </div>
  )
  if (d.diamond) {
    // Hình thoi chỉ chứa tên Bước; mỗi nhánh là một dây đi ra từ đỉnh phải hoặc đỉnh dưới, tên nhánh ghi trên dây
    return (
      <div className={cls + ' rf-dia' + (d.rect ? ' rf-rect' : '')} style={{ '--c': d.color }} title={d.bad || (d.orphan ? 'Chưa có dây nối vào Bước này' : undefined)}>
        {sides()}
        {pend}
        {!readOnly && <div className="rf-tb nodrag nopan"><button aria-label="Thao tác trên Bước" title="Thao tác" onClick={(e) => { e.stopPropagation(); host.onMenu?.(id, e.clientX, e.clientY) }}>⋯</button></div>}
        <div className="rf-dm">{d.rect ? <svg viewBox="0 0 200 100"><rect x="2" y="2" width="196" height="96" rx="14" /></svg> : <svg viewBox="0 0 160 160"><polygon points="80,3 157,80 80,157 3,80" /></svg>}{d.rect && <span className="rf-ni"><Ic d={d} /></span>}<span className="rf-dt" title={d.title}><span>{d.title}</span></span></div>
      </div>
    )
  }
  return (
    <div className={cls} style={{ '--c': d.color }} title={d.bad || (d.orphan ? 'Chưa có dây nối vào Bước này' : undefined)}>
      {sides()}
      {!readOnly && (
        <div className="rf-tb nodrag nopan">
          <button aria-label="Thao tác trên Bước" title="Thao tác" onClick={(e) => { e.stopPropagation(); host.onMenu?.(id, e.clientX, e.clientY) }}>⋯</button>
        </div>
      )}
      <div className="rf-nh">
        <span className="rf-ni"><Ic d={d} /></span>
        <span className="rf-nt">{d.title}</span>
        <span className="rf-nk">{d.label}</span>
        {d.req && <b className="rf-req">Bắt buộc</b>}
        {(d.unconf || d.bad) && <svg className="rf-uw" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 3 2 21h20L12 3z" /><path d="M12 10v5M12 18v.01" strokeLinecap="round" /></svg>}
      </div>
      {(d.unconf || d.bad) && <div className="rf-unc">Chưa cấu hình</div>}
      {d.sub && <div className="rf-ns">{d.sub}</div>}
      {multi && pend}
      <div className="rf-pad" />
    </div>
  )
}
export default memo(ProtoNode)
