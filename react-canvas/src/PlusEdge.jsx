import { useContext } from 'react'
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath } from '@xyflow/react'
import { Actions, Info } from './context.js'
import AddMenu from './AddMenu.jsx'

/** Dây vuông góc. Các dây vào cùng một cột được chia đều chỗ rẽ để không chồng lên nhau. */
export function route(p, nodes, edges) {
  const { sourceX: sx, sourceY: sy, targetX: tx, targetY: ty } = p
  // Dây nối ở cổng trên, dưới hoặc cổng khác hai cổng mặc định (phải → trái): để React Flow tự vẽ đường vuông góc
  if (p.sourcePosition !== 'right' || p.targetPosition !== 'left') {
    const [d, lx, ly] = getSmoothStepPath({ sourceX: sx, sourceY: sy, sourcePosition: p.sourcePosition, targetX: tx, targetY: ty, targetPosition: p.targetPosition, borderRadius: 12 })
    return [d, lx, ly]
  }
  const pos = (id) => nodes.find((n) => n.id === id)?.position ?? { x: 0, y: 0 }
  const bottom = (id) => { const n = nodes.find((x) => x.id === id); return n ? n.position.y + (n.measured?.height ?? 130) : 0 }
  const col = (e) => Math.round(pos(e.source).x / 10)
  const me = edges.find((e) => e.id === p.id)
  const group = me ? edges.filter((e) => col(e) === col(me)) : []
  group.sort((a, b) => pos(a.source).y - pos(b.source).y || pos(a.target).y - pos(b.target).y || (a.id < b.id ? -1 : 1))
  const k = Math.max(0, group.findIndex((e) => e.id === p.id)) // làn riêng cách nhau 14px
  const r = 12
  if (tx - sx < 4) { // hai thẻ sát nhau vẫn nối thẳng, chỉ vòng khi đích nằm phía sau
    // Dây quay ngược: ra phải, đi vòng phía dưới cả hai thẻ, rồi vào Bước đích từ bên trái.
    const x1 = sx + 22 + k * 14, x2 = tx - 22 - k * 14
    const yb = Math.max(bottom(me?.source), bottom(me?.target), sy, ty) + 36 + k * 14
    return [`M${sx} ${sy} H${x1 - r} Q${x1} ${sy} ${x1} ${sy + r} V${yb - r} Q${x1} ${yb} ${x1 - r} ${yb} H${x2 + r} Q${x2} ${yb} ${x2} ${yb - r} V${ty + r} Q${x2} ${ty} ${x2 + r} ${ty} H${tx}`, (x1 + x2) / 2, yb]
  }
  // Rẽ ngay sau khi rời Bước nguồn (không rẽ giữa đường), để dây dài không xuyên qua các thẻ ở giữa.
  const bx = tx - sx < 44 ? (sx + tx) / 2 : Math.max(sx + 18, Math.min(tx - 18, sx + 22 + k * 14))
  if (Math.abs(ty - sy) < 1) return [`M${sx} ${sy} L${tx} ${ty}`, (sx + tx) / 2, sy]
  const d = ty > sy ? 1 : -1, rr = Math.min(r, Math.abs(ty - sy) / 2, bx - sx, tx - bx)
  // Nhãn nhánh nằm giữa dây (giữa đoạn dọc nếu có, giống bản dev)
  const h1 = Math.abs(bx - sx), v = Math.abs(ty - sy), h2 = Math.abs(tx - bx), half = (h1 + v + h2) / 2
  const lx = half <= h1 ? sx + Math.sign(bx - sx) * half : half <= h1 + v ? bx : bx + Math.sign(tx - bx) * (half - h1 - v)
  const ly = half <= h1 ? sy : half <= h1 + v ? sy + Math.sign(ty - sy) * (half - h1) : ty
  return [`M${sx} ${sy} H${bx - rr} Q${bx} ${sy} ${bx} ${sy + d * rr} V${ty - d * rr} Q${bx} ${ty} ${bx + rr} ${ty} H${tx}`, lx, ly]
}

export default function PlusEdge(p) {
  const act = useContext(Actions), info = useContext(Info)
  const on = info.run?.edges.includes(p.id)
  const [path, x, y] = route(p, info.nodes, info.edges)
  return (
    <>
      <BaseEdge id={p.id} path={path} markerEnd={p.markerEnd} style={{ stroke: on ? '#07554b' : '#98a2b3', strokeWidth: on ? 3 : 1.6 }} />
      {!info.readOnly && (
        <EdgeLabelRenderer>
          <div className="eplus nodrag nopan" style={{ transform: `translate(-50%,-50%) translate(${x}px,${y}px)` }}>
            <div className="dot" />
            <AddMenu className="plus" noEnd style={{ left: 2, top: 2 }} onPick={(k) => act.insertOnEdge(p.id, k)} />
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}
