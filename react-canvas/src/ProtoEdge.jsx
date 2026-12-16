import { useContext } from 'react'
import { BaseEdge, EdgeLabelRenderer } from '@xyflow/react'
import { Embed } from './embedContext.js'
import { route } from './PlusEdge.jsx'

/** Dây của prototype: vuông góc, gọn như bản dev — chỉ đường dây + mũi tên + tên nhánh. Chọn dây rồi Delete để xóa. */
export default function ProtoEdge(p) {
  const { nodes, edges, run } = useContext(Embed)
  const on = run?.edges.includes(p.id), bad = p.data?.bad
  const [path, x, y] = route(p, nodes, edges)
  const stroke = bad ? '#f04438' : p.selected ? '#2e6bd9' : on ? '#07554b' : '#b0b8c3'
  return (
    <>
      <BaseEdge id={p.id} path={path} markerEnd={p.markerEnd} style={{ stroke, strokeWidth: on || p.selected ? 2.2 : 1.5 }} />
      <title>{bad || ''}</title>
      {p.data?.label && (
        <EdgeLabelRenderer>
          <div className="rf-elab nodrag nopan" style={{ transform: `translate(-50%,-50%) translate(${x}px,${y}px)` }}>{p.data.label}</div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}
