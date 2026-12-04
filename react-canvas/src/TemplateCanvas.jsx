import { useMemo, useRef, useState, useEffect } from 'react'
import { ReactFlow, ReactFlowProvider, Background, Controls, MiniMap, useNodesState, useEdgesState } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { SAMPLE, STEP_W, ADDABLE, STEP_TYPES, outIds, newStep, edge, uid, validate } from './model.js'
import { Actions, Info } from './context.js'
import StepNode from './StepNode.jsx'
import PlusEdge from './PlusEdge.jsx'
import EditPanel from './EditPanel.jsx'
import RunPanel from './RunPanel.jsx'

const nodeTypes = { step: StepNode }
const edgeTypes = { plus: PlusEdge }
const COLLIDE_Y = 170 // khoảng dọc tối thiểu giữa hai Bước cùng cột

const lock = (ns) => ns.map((n) => ({ ...n, deletable: n.data.type !== 'form' })) // Bước Điền form không xóa được

/**
 * Canvas thiết kế Mẫu quy trình.
 *  value:    { nodes, edges } (mặc định là mẫu thử)
 *  onChange: gọi mỗi khi lưu đồ đổi (kể cả khi kéo Bước); dev tự debounce rồi lưu bản Nháp
 *  readOnly: chỉ xem và chạy thử (Mẫu đã phát hành)
 */
function Canvas({ value = SAMPLE, onChange, readOnly = false }) {
  const [nodes, setNodes, onNodesChange] = useNodesState(lock(value.nodes))
  const [edges, setEdges, onEdgesChange] = useEdgesState(value.edges)
  const [selId, setSelId] = useState(null)
  const [run, setRun] = useState(null)
  const [menu, setMenu] = useState(false)
  const live = useRef({ nodes, edges })
  live.current = { nodes, edges }
  useEffect(() => { onChange?.({ nodes, edges }) }, [nodes, edges]) // eslint-disable-line

  const actions = useMemo(() => ({
    addAfter(srcId, handle, type) {
      const { nodes: ns, edges: es } = live.current
      const src = ns.find((n) => n.id === srcId)
      const x = src.position.x + STEP_W
      let y = src.position.y + Math.max(0, outIds(src.data).indexOf(handle)) * 30
      while (ns.some((n) => Math.abs(n.position.x - x) < 10 && Math.abs(n.position.y - y) < COLLIDE_Y)) y += COLLIDE_Y
      const node = { id: uid(), type: 'step', position: { x, y }, data: newStep(type) }
      setNodes([...ns, node]); setEdges([...es, edge(uid('e'), srcId, handle, node.id)]); setSelId(node.id)
    },
    insertOnEdge(edgeId, type) {
      const { nodes: ns, edges: es } = live.current
      const e = es.find((x) => x.id === edgeId), target = ns.find((n) => n.id === e.target)
      const down = new Set([e.target]), queue = [e.target] // mọi Bước phía sau dời sang phải một cột
      while (queue.length) { const c = queue.shift(); es.forEach((x) => { if (x.source === c && !down.has(x.target)) { down.add(x.target); queue.push(x.target) } }) }
      const data = newStep(type), id = uid()
      const ids = outIds(data), next = data.branches ? 'def' : ids[0]
      setNodes([...ns.map((n) => (down.has(n.id) ? { ...n, position: { ...n.position, x: n.position.x + STEP_W } } : n)),
        { id, type: 'step', position: { ...target.position }, data }])
      setEdges([...es.filter((x) => x.id !== edgeId), edge(uid('e'), e.source, e.sourceHandle, id), edge(uid('e'), id, next, e.target)])
      setSelId(id)
    },
    addFree(type) {
      const { nodes: ns } = live.current
      setNodes([...ns, { id: uid(), type: 'step', position: { x: 0, y: Math.max(...ns.map((n) => n.position.y)) + COLLIDE_Y }, data: newStep(type) }])
    },
    update(id, fn) {
      setNodes((ns) => ns.map((n) => { if (n.id !== id) return n; const d = structuredClone(n.data); fn(d); return { ...n, data: d } }))
    },
    removeBranch(nodeId, branchId) {
      actions.update(nodeId, (d) => { d.branches = d.branches.filter((b) => b.id !== branchId) })
      setEdges((es) => es.filter((e) => !(e.source === nodeId && e.sourceHandle === branchId)))
    },
    remove(id) {
      setNodes((ns) => ns.filter((n) => n.id !== id)); setEdges((es) => es.filter((e) => e.source !== id && e.target !== id)); setSelId(null)
    },
  }), []) // eslint-disable-line

  const issues = useMemo(() => validate(nodes, edges), [nodes, edges])
  const info = useMemo(() => ({ nodes, edges, run, issues, readOnly }), [nodes, edges, run, issues, readOnly])
  const cur = nodes.find((n) => n.id === selId)
  const panelOpen = !!run || (cur && !readOnly)

  return (
    <Info.Provider value={info}>
      <Actions.Provider value={actions}>
        <div className="tc">
          <div className="tb">
            <button className="go" onClick={() => { setSelId(null); setRun({ inputs: { amount: '60.000.000', device: 'Laptop', dept: 'Kế toán' }, cur: null, trail: [], edges: [], log: [] }) }}>▶ Chạy thử</button>
            {!readOnly && (
              <div style={{ position: 'relative' }}>
                <button className="tbb" onClick={() => setMenu(!menu)}>＋ Thêm Bước</button>
                {menu && (
                  <div className="pop" style={{ top: 38, left: 0 }}>
                    {ADDABLE.map((k) => (
                      <div key={k} className="it" onClick={() => { actions.addFree(k); setMenu(false) }}><i style={{ background: STEP_TYPES[k].color }} />{STEP_TYPES[k].label}</div>
                    ))}
                  </div>
                )}
              </div>
            )}
            <span className={'tbh' + (issues.orphans.size ? ' warn' : '')}>
              {nodes.length} Bước{issues.orphans.size ? ` · ${issues.orphans.size} Bước chưa có dây vào` : ''}
            </span>
          </div>
          {run
            ? <RunPanel run={run} setRun={setRun} nodes={nodes} edges={edges} close={() => setRun(null)} />
            : cur && !readOnly && (
              <EditPanel node={cur} update={(fn) => actions.update(cur.id, fn)} removeBranch={(b) => actions.removeBranch(cur.id, b)} remove={() => actions.remove(cur.id)} />
            )}
          <ReactFlow
            nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
            onConnect={(c) => setEdges((es) => [...es, edge(uid('e'), c.source, c.sourceHandle, c.target)])}
            isValidConnection={(c) => c.source !== c.target}
            nodeTypes={nodeTypes} edgeTypes={edgeTypes} fitView minZoom={0.2}
            nodesDraggable={!readOnly} nodesConnectable={!readOnly} deleteKeyCode={readOnly ? null : 'Backspace'}
            onNodeClick={(_, n) => !run && setSelId(n.id)} onPaneClick={() => setSelId(null)}
          >
            <Background variant="dots" gap={18} size={1.2} color="#cfd4dc" />
            <Controls showInteractive={false} />
            <MiniMap pannable zoomable style={{ right: panelOpen ? 336 : 12, bottom: 12 }} />
          </ReactFlow>
        </div>
      </Actions.Provider>
    </Info.Provider>
  )
}

export default function TemplateCanvas(props) {
  return <ReactFlowProvider><Canvas {...props} /></ReactFlowProvider>
}
