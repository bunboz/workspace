import { memo, useContext } from 'react'
import { Handle, Position } from '@xyflow/react'
import { STEP_TYPES, outsOf, outIds, isMulti, dotColor } from './model.js'
import { Actions, Info } from './context.js'
import AddMenu from './AddMenu.jsx'

const HEAD = 44, SUB = 24, ROW = 28 // chiều cao cố định để cổng nối thẳng hàng với từng dòng nhánh

function StepNode({ id, data: d, selected }) {
  const act = useContext(Actions), info = useContext(Info)
  const t = STEP_TYPES[d.type], outs = outsOf(d), ids = outIds(d), multi = isMulti(d)
  const base = HEAD + (d.sub ? SUB : 0)
  const used = (h) => info.edges.some((e) => e.source === id && e.sourceHandle === h)
  const cls = ['nd', selected && 'sel', info.issues.orphans.has(id) && 'orphan',
    info.run?.cur === id ? 'rcur' : info.run?.trail.includes(id) && 'rdone'].filter(Boolean).join(' ')
  const out = (h, top, key, label) => (
    <span key={key}>
      <Handle id={h} type="source" position={Position.Right} style={{ top }} isConnectable={!info.readOnly} />
      {!used(h) && !info.readOnly && (
        <AddMenu className="plus" style={{ right: -34, top: top - 12 }} onPick={(k) => act.addAfter(id, h, k)} />
      )}
    </span>
  )
  return (
    <div className={cls} style={{ '--c': t.color }} title={info.issues.orphans.has(id) ? 'Chưa có dây nối vào Bước này' : undefined}>
      {!t.start && <Handle type="target" position={Position.Left} style={{ top: HEAD / 2 }} isConnectable={!info.readOnly} />}
      <div className="nh">
        <span className="ni">{t.icon}</span>
        <span className="nt">{d.title}</span>
        <span className="nk">{t.label}</span>
      </div>
      {d.sub && <div className="ns">{d.sub}</div>}
      {multi && outs.map((o, i) => (
        <div key={i} className="row" title={o}>
          <span className="dot" style={{ background: dotColor(d, i) }} />
          <span className="tx">{o}</span>
        </div>
      ))}
      <div className="pad" />
      {multi
        ? ids.map((h, i) => out(h, base + i * ROW + ROW / 2, h))
        : !t.terminal && out(ids[0], HEAD / 2, ids[0])}
    </div>
  )
}
export default memo(StepNode)
