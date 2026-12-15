import { useEffect, useMemo, useRef, useState } from 'react'
import { ReactFlow, ReactFlowProvider, Background, Controls, MiniMap, useNodesState, useEdgesState, useReactFlow, useNodesInitialized, Panel } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import ProtoNode from './ProtoNode.jsx'
import ProtoEdge from './ProtoEdge.jsx'
import NoteNode from './NoteNode.jsx'
import { Embed } from './embedContext.js'

const nodeTypes = { proto: ProtoNode, note: NoteNode }
const edgeTypes = { proto: ProtoEdge }

function Inner({ graph, host, run, readOnly, selected, fitKey }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const rf = useReactFlow()
  const [mode, setMode] = useState('select')
  const ready = useNodesInitialized()
  const lastFit = useRef(null), pendingFit = useRef(false)
  useEffect(() => {
    setNodes(graph.nodes.map((n) => ({ ...n, selected: n.id === selected })))
    setEdges(graph.edges)
    if (lastFit.current !== fitKey) { lastFit.current = fitKey; pendingFit.current = true }
  }, [graph, selected]) // eslint-disable-line
  // Chỉ fit khi các thẻ đã đo xong kích thước, và chỉ một lần mỗi lần mở lưu đồ.
  useEffect(() => {
    if (ready && pendingFit.current) { pendingFit.current = false; rf.fitView({ padding: 0.12, maxZoom: 1 }) }
  }, [ready, nodes]) // eslint-disable-line
  // Dây tự chọn cặp cạnh ngắn nhất theo vị trí hiện tại của hai Bước (kéo Bước đi đâu dây tự đổi cạnh theo)
  const shown = useMemo(() => {
    const box = (id) => { const n = nodes.find((x) => x.id === id); const w = n?.measured?.width, h = n?.measured?.height; return n && w ? { x: n.position.x, y: n.position.y, w, h } : null }
    const pt = (r, k) => (k === 't' ? [r.x + r.w / 2, r.y] : k === 'r' ? [r.x + r.w, r.y + r.h / 2] : k === 'b' ? [r.x + r.w / 2, r.y + r.h] : [r.x, r.y + r.h / 2])
    const first = edges.map((e) => {
      const a = box(e.source), b = box(e.target); if (!a || !b || e.data?.fixed) return { ...e, _ok: false } // dây người dùng tự chọn cổng thì giữ nguyên
      const gx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w)), gy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h))
      const dx = b.x + b.w / 2 - (a.x + a.w / 2), dy = b.y + b.h / 2 - (a.y + a.h / 2)
      const horiz = gx > 0 || gy > 0 ? gx >= gy : Math.abs(dx) >= Math.abs(dy)
      const [s, t] = horiz ? (dx >= 0 ? ['r', 'l'] : ['l', 'r']) : (dy >= 0 ? ['b', 't'] : ['t', 'b'])
      return { ...e, sourceHandle: 's-' + s, targetHandle: 's-' + t, _ok: true, _a: a, _b: b }
    })
    // một cổng không vừa là điểm ra vừa là điểm vào: dây quay ngược chuyển sang cổng khác của Bước
    const out = new Set(first.filter((e) => e._ok).map((e) => e.source + e.sourceHandle)), inn = new Set(first.filter((e) => e._ok).map((e) => e.target + e.targetHandle))
    const rows = first.map(({ _ok, _a, _b, ...e }) => {
      if (!_ok) return e
      const clash = (src, tgt) => (inn.has(e.source + 's-' + src) ? 1 : 0) + (out.has(e.target + 's-' + tgt) ? 1 : 0)
      const cur = clash(e.sourceHandle.slice(2), e.targetHandle.slice(2)); if (!cur) return e
      let best = null
      for (const sk of ['t', 'r', 'b', 'l']) for (const tk of ['t', 'r', 'b', 'l']) {
        const [x1, y1] = pt(_a, sk), [x2, y2] = pt(_b, tk), c = Math.hypot(x2 - x1, y2 - y1) + 600 * clash(sk, tk)
        if (!best || c < best.c) best = { c, sk, tk }
      }
      return { ...e, sourceHandle: 's-' + best.sk, targetHandle: 's-' + best.tk }
    })
    // nhiều dây đi ra cùng một cổng (vd Duyệt: Đồng ý, Từ chối, Trả lại): dây trên cùng ra cổng trên, dưới cùng ra cổng dưới, ở giữa giữ cổng cũ → không chồng lên nhau
    const grp = {}
    first.forEach((f, i) => { if (f._ok) (grp[f.source + f.sourceHandle] ||= []).push(i) })
    Object.values(grp).forEach((ix) => {
      if (ix.length < 3) return
      const h = first[ix[0]].sourceHandle.slice(2), horiz = h === 'r' || h === 'l'
      const key = (i) => { const b = first[i]._b; return horiz ? b.y + b.h / 2 : b.x + b.w / 2 }
      const o2 = [...ix].sort((x, y) => key(x) - key(y))
      rows[o2[0]] = { ...rows[o2[0]], sourceHandle: 's-' + (horiz ? 't' : 'l') }
      rows[o2[o2.length - 1]] = { ...rows[o2[o2.length - 1]], sourceHandle: 's-' + (horiz ? 'b' : 'r') }
    })
    return rows

  }, [nodes, edges])
  const ctx = useMemo(() => ({ host, nodes, edges: shown, run, readOnly }), [host, nodes, shown, run, readOnly])
  return (
    <Embed.Provider value={ctx}>
      <ReactFlow
        nodes={nodes} edges={shown} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes} edgeTypes={edgeTypes} minZoom={0.2} maxZoom={1.5}
        nodesDraggable={!readOnly && mode === 'select'} panOnDrag={mode === 'hand' ? true : [1, 2]} selectionOnDrag={mode === 'select'} nodesConnectable={!readOnly} deleteKeyCode={null}
        isValidConnection={(c) => c.source !== c.target}
        onNodeDragStart={() => host.onMoveStart?.()}
        onNodeDragStop={(_, n) => host.onMove?.(n.id, n.position.x, n.position.y)}
        onNodeClick={(_, n) => n.type === 'proto' && host.onSelect?.(n.id)}
        onPaneClick={() => host.onPane?.()}
        onEdgeClick={(_, e) => host.onEdgeSelect?.(e.id)}
        onMove={(_, vp) => host.onView?.(vp)}
        onNodeContextMenu={(e, n) => { e.preventDefault(); n.type === 'proto' && host.onMenu?.(n.id, e.clientX, e.clientY) }}
        onPaneContextMenu={(e) => { e.preventDefault(); host.onPaneMenu?.(e.clientX, e.clientY) }}
        connectionMode="loose" connectOnClick={false} edgesReconnectable={!readOnly} reconnectRadius={16} onReconnect={(old, c) => host.onReconnect?.(old.id, c)}
        // kéo dây ra chỗ trống rồi thả (kiểu Lucidchart): host mở bảng chọn loại Bước, tạo Bước tại chỗ thả và nối dây
        onConnectEnd={(e, st) => {
          if (readOnly || st.isValid || !st.fromHandle || !st.fromNode) return
          const pt = 'changedTouches' in e ? e.changedTouches[0] : e
          host.onDropNew?.(st.fromNode.id, st.fromHandle.id, rf.screenToFlowPosition({ x: pt.clientX, y: pt.clientY }))
        }}
        onConnect={(c) => host.onConnect?.(c.source, c.sourceHandle, c.target, c.targetHandle)}
      >
        <Background variant="dots" gap={18} size={1.2} color="#cfd4dc" />
        <Panel position="bottom-center" className="rf-tool">
          {!readOnly && <button aria-label="Thêm Bước" title="Thêm Bước: mở danh sách, kéo thả vào sơ đồ" onClick={() => host.onAddStep?.()}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>}
          {!readOnly && <button aria-label="Thêm ghi chú" title="Thêm ghi chú" onClick={() => { const a = document.querySelector('.react-flow')?.getBoundingClientRect(); host.onNote?.(rf.screenToFlowPosition({ x: a.left + a.width / 2 - 80, y: a.top + a.height / 2 - 40 })) }}><svg viewBox="0 0 24 24"><path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8l6-6V6a2 2 0 0 0-2-2h-4M14 20v-4a2 2 0 0 1 2-2h4M8 9h8"/></svg></button>}
          {!readOnly && <hr />}
          <button className={mode === 'select' ? 'on' : ''} aria-label="Chế độ chọn" title="Chế độ chọn" aria-pressed={mode === 'select'} onClick={() => setMode('select')}><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-2 6z" fill="currentColor"/></svg></button>
          <button className={mode === 'hand' ? 'on' : ''} aria-label="Chế độ kéo canvas" title="Chế độ kéo canvas" aria-pressed={mode === 'hand'} onClick={() => setMode('hand')}><svg viewBox="0 0 24 24"><path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-3.5a1.5 1.5 0 0 1 2.4-1.7L8 14"/></svg></button>
        </Panel>
        <Controls showInteractive={false} position="bottom-left" />
        <MiniMap pannable zoomable style={{ bottom: 12, right: 12 }} />
      </ReactFlow>
    </Embed.Provider>
  )
}
export default function EmbedCanvas(props) {
  return <ReactFlowProvider><Inner {...props} /></ReactFlowProvider>
}
