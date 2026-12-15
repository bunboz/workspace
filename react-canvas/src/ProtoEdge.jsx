import { useContext } from 'react'
import { BaseEdge, EdgeLabelRenderer } from '@xyflow/react'
import { Embed } from './embedContext.js'
import { route } from './PlusEdge.jsx'

/** Dây của prototype: vuông góc, nút ＋ chèn Bước và nút × xóa dây khi rê chuột vào giữa dây. */
export default function ProtoEdge(p) {
  const { host, nodes, edges, run, readOnly } = useContext(Embed)
  const on = run?.edges.includes(p.id), bad = p.data?.bad
  const [path, x, y] = route(p, nodes, edges)
  const stroke = bad ? '#f04438' : on ? '#07554b' : '#98a2b3'
  return (
    <>
      <BaseEdge id={p.id} path={path} markerEnd={p.markerEnd} style={{ stroke, strokeWidth: on ? 3 : 1.6 }} />
      <title>{bad || ''}</title>
      {p.data?.label && (
        <EdgeLabelRenderer>
          <div className="rf-elab nodrag nopan" style={{ transform: `translate(-50%,-50%) translate(${p.sourcePosition === 'bottom' ? p.sourceX : p.sourceX + 6}px,${p.sourcePosition === 'bottom' ? p.sourceY + 30 : p.sourceY}px)`, marginLeft: p.sourcePosition === 'bottom' ? 0 : undefined }}>{p.data.label}</div>
        </EdgeLabelRenderer>
      )}
      {!readOnly && (
        <EdgeLabelRenderer>
          <div className="rf-eplus nodrag nopan" style={{ transform: `translate(-50%,-50%) translate(${x}px,${y}px)` }}>
            <i className="rf-edot" />
            <span className="rf-ebtns">
              <button className="rf-pb" title="Chèn Bước vào giữa" aria-label="Chèn Bước vào giữa" onClick={() => host.onPlus(p.source, p.sourceHandle)}>+</button>
              <button className="rf-pb rf-cut" title="Xóa dây nối" aria-label="Xóa dây nối" onClick={() => host.onCut(p.source, p.sourceHandle)}>×</button>
            </span>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}
