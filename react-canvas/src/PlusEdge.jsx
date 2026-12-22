import { useContext } from 'react'
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath } from '@xyflow/react'
import { Actions, Info } from './context.js'
import AddMenu from './AddMenu.jsx'

/** Dây vuông góc. Dây đi xuôi rẽ sát nút nguồn; dây quay ngược xếp thành từng làn dưới luồng để không chồng. */
export function route(p, nodes, edges) {
  const { sourceX: sx, sourceY: sy, targetX: tx, targetY: ty } = p
  // Cuối nhánh gom về mép dưới khung: đi thẳng xuống, rẽ ngang ngay trên mép khung rồi hợp ở giữa.
  if (p.data?.fixed && nodes.find((n) => n.id === p.target)?.type === 'frame' && Math.abs(tx - sx) > 2 && ty - sy > 14) {
    const rr = Math.min(12, Math.abs(tx - sx) / 2, ty - sy), dir = tx > sx ? 1 : -1
    return [`M${sx} ${sy} V${ty - rr} Q${sx} ${ty} ${sx + dir * rr} ${ty} H${tx}`, (sx + tx) / 2, ty]
  }
  // Dây trong khung Làm cùng lúc (dưới → trên): rẽ ngang ở một đường chung, không băng qua Bước nào.
  if (p.data?.fixed && p.sourcePosition === 'bottom' && p.targetPosition === 'top' && Math.abs(tx - sx) > 2) {
    const toJoin = nodes.find((n) => n.id === p.target)?.className?.includes('ws-t-join')
    const yb = toJoin ? ty - 60 : sy + 28, rr = Math.min(12, Math.abs(tx - sx) / 2), dir = tx > sx ? 1 : -1
    if (yb - rr > sy && ty > yb + rr) return [`M${sx} ${sy} V${yb - rr} Q${sx} ${yb} ${sx + dir * rr} ${yb} H${tx - dir * rr} Q${tx} ${yb} ${tx} ${yb + rr} V${ty}`, (sx + tx) / 2, yb]
  }
  // Cổng trên/dưới hoặc cổng khác hai cổng mặc định (phải → trái): để React Flow tự vẽ vuông góc mượt.
  if (p.sourcePosition !== 'right' || p.targetPosition !== 'left') {
    const [d, lx, ly] = getSmoothStepPath({ sourceX: sx, sourceY: sy, sourcePosition: p.sourcePosition, targetX: tx, targetY: ty, targetPosition: p.targetPosition, borderRadius: 12 })
    return [d, lx, ly]
  }
  const node = (id) => nodes.find((n) => n.id === id)
  const bottom = (id) => { const n = node(id); return n ? n.position.y + (n.measured?.height ?? 130) : 0 }
  const r = 12
  if (tx - sx < 4) {
    // Dây quay ngược: mọi dây quay ngược xếp chồng thành làn riêng phía dưới (không đan chéo), mỗi làn cách 20px.
    const isBack = (e) => { const s = node(e.source), t = node(e.target); return !!(s && t && t.position.x <= s.position.x + 4) }
    const backs = edges.filter(isBack).sort((a, b) => bottom(a.source) - bottom(b.source) || (a.id < b.id ? -1 : 1))
    const k = Math.max(0, backs.findIndex((e) => e.id === p.id))
    const x1 = sx + 22, x2 = tx - 22
    const yb = Math.max(bottom(p.source), bottom(p.target), sy, ty) + 36 + k * 20
    return [`M${sx} ${sy} H${x1 - r} Q${x1} ${sy} ${x1} ${sy + r} V${yb - r} Q${x1} ${yb} ${x1 - r} ${yb} H${x2 + r} Q${x2} ${yb} ${x2} ${yb - r} V${ty + r} Q${x2} ${ty} ${x2 + r} ${ty} H${tx}`, (x1 + x2) / 2, yb]
  }
  // Dây xuôi: rẽ sát nút nguồn; các dây cùng ra một nút tách làn (16px) để không chồng đoạn dọc.
  const out = edges.filter((e) => e.source === p.source).sort((a, b) => (node(a.target)?.position.y ?? 0) - (node(b.target)?.position.y ?? 0) || (a.id < b.id ? -1 : 1))
  const k = Math.max(0, out.findIndex((e) => e.id === p.id))
  if (Math.abs(ty - sy) < 1) return [`M${sx} ${sy} L${tx} ${ty}`, (sx + tx) / 2, sy]
  const bx = tx - sx < 44 ? (sx + tx) / 2 : p.data?.sw ? Math.min(tx - 18, sx + 16 + k * 12) : Math.max(sx + 18, Math.min(tx - 18, sx + 22 + k * 16)) // Điều kiện: dây rẽ sớm, nằm trái cột ô nét đứt
  const d = ty > sy ? 1 : -1, rr = Math.min(r, Math.abs(ty - sy) / 2, bx - sx, tx - bx)
  // Nhãn nhánh nằm giữa dây (giữa đoạn dọc nếu có).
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
