// Mô hình dữ liệu của canvas. Thêm loại Bước mới = thêm một dòng vào STEP_TYPES.
export const STEP_TYPES = {
  form: { group: 'Bắt đầu', label: 'Điền thông tin', color: '#07554b', icon: 'F', start: true },
  approval: { group: 'Con người', label: 'Duyệt', color: '#7a5af8', icon: 'D', outs: ['Đồng ý', 'Từ chối', 'Trả lại'] },
  switch: { group: 'Luồng', label: 'Điều kiện', color: '#2e90fa', icon: '?', branching: true },
  task: { group: 'Con người', label: 'Ghi nhận', color: '#06aed4', icon: 'G' },
  feedback: { group: 'Con người', label: 'Góp ý', color: '#f79009', icon: 'Y' },
  wait: { group: 'Luồng', label: 'Chờ', color: '#ca8504', icon: 'C' },
  auto: { group: 'Hệ thống', label: 'Tự động', color: '#444ce7', icon: 'T' },
  webhook_out: { group: 'Hệ thống', label: 'Gọi API', color: '#175cd3', icon: 'A' },
  end: { group: 'Kết thúc', label: 'Kết thúc', color: '#12b76a', icon: 'K', terminal: true },
}
export const ADDABLE = Object.keys(STEP_TYPES).filter((k) => !STEP_TYPES[k].start)
export const STEP_W = 330 // khoảng cách ngang giữa hai cột Bước
export const OUT_COLORS = ['#12b76a', '#f04438', '#f79009']

// Trường dùng cho điều kiện (lấy từ "Trường dữ liệu" của Mẫu khi nối API thật).
export const FIELDS = {
  'Số tiền': { ops: ['>', '>=', '<', '<=', '='], list: null },
  'Loại thiết bị': { ops: ['là', 'không phải là'], list: ['Laptop', 'Máy in', 'Điện thoại', 'Màn hình'] },
  'Phòng ban': { ops: ['là', 'không phải là'], list: ['Kế toán', 'Mua sắm', 'Nhân sự', 'IT', 'Kho'] },
}

export const uid = (p = 'n') => p + crypto.randomUUID().slice(0, 8)
export const newBranch = () => ({ id: uid('b'), logic: 'and', conds: [{ f: 'Số tiền', op: '>', v: '' }] })

export function newStep(type) {
  const t = STEP_TYPES[type]
  const d = { type, title: type === 'approval' ? 'Duyệt mới' : type === 'switch' ? 'Điều kiện mới' : t.label }
  if (type === 'approval') d.sub = 'Chọn người duyệt'
  if (type === 'switch') { d.sub = 'Nhánh trên được xét trước'; d.branches = [newBranch()] }
  return d
}

export const summary = (b) =>
  b.conds.map((c) => `${c.f} ${c.op} ${c.v || '…'}`).join(b.logic === 'and' ? ' và ' : ' hoặc ')

/** Nhãn các cổng ra của một Bước (Điều kiện luôn có thêm nhánh Mặc định ở cuối). */
export function outsOf(d) {
  const t = STEP_TYPES[d.type]
  if (d.branches) return [...d.branches.map(summary), 'Mặc định']
  if (t.outs) return t.outs
  return t.terminal ? [] : ['']
}
/** Id ổn định của cổng ra: nhánh Điều kiện dùng id nhánh; còn lại o0, o1... */
export const outIds = (d) =>
  d.branches ? [...d.branches.map((b) => b.id), 'def'] : outsOf(d).map((_, i) => 'o' + i)
export const isMulti = (d) => outsOf(d).length > 1
export const dotColor = (d, i) =>
  d.branches ? (i < d.branches.length ? '#2e90fa' : '#98a2b3') : OUT_COLORS[i] || '#98a2b3'

export const edge = (id, source, sourceHandle, target) => ({
  id, source, sourceHandle, target, type: 'plus',
  markerEnd: { type: 'arrowclosed', color: '#98a2b3', width: 14, height: 14 },
})

/** Bước chưa có dây vào, và cổng ra chưa nối. Dùng để cảnh báo trước khi phát hành. */
export function validate(nodes, edges) {
  const hasIn = new Set(edges.map((e) => e.target))
  const orphans = nodes.filter((n) => n.data.type !== 'form' && !hasIn.has(n.id)).map((n) => n.id)
  const open = []
  nodes.forEach((n) =>
    outIds(n.data).forEach((h) => {
      if (!edges.some((e) => e.source === n.id && e.sourceHandle === h)) open.push(n.id + ':' + h)
    })
  )
  return { orphans: new Set(orphans), open: new Set(open) }
}

// ---- Chạy thử từng bước (không gọi server) ----
const num = (x) => parseFloat(String(x).replace(/\./g, '').replace(/,/g, '.')) || 0
function evalCond(c, inp) {
  if (c.f === 'Số tiền') {
    const a = num(inp.amount), b = num(c.v)
    return { '>': a > b, '>=': a >= b, '<': a < b, '<=': a <= b, '=': a === b }[c.op]
  }
  const val = c.f === 'Loại thiết bị' ? inp.device : inp.dept
  const want = c.v || FIELDS[c.f].list[0]
  return c.op === 'là' ? val === want : val !== want
}
const evalBranch = (b, inp) => {
  const r = b.conds.map((c) => evalCond(c, inp))
  return b.logic === 'and' ? r.every(Boolean) : r.some(Boolean)
}
/** Đi một Bước. `choice` chỉ dùng ở Bước Duyệt (0 Đồng ý, 1 Từ chối, 2 Trả lại). */
export function advance(run, nodes, edges, choice) {
  const n = nodes.find((x) => x.id === run.cur), d = n.data
  let handle, msg
  if (d.branches) {
    const hit = d.branches.find((b) => evalBranch(b, run.inputs))
    handle = hit ? hit.id : 'def'
    msg = hit ? `Điều kiện khớp "${summary(hit)}"` : 'Không nhánh nào khớp, đi nhánh Mặc định'
  } else if (d.type === 'approval') {
    handle = 'o' + choice
    msg = `Duyệt "${d.title}": ${STEP_TYPES.approval.outs[choice]}`
  } else {
    handle = 'o0'
    msg = `${STEP_TYPES[d.type].label} "${d.title}"`
  }
  const e = edges.find((x) => x.source === n.id && x.sourceHandle === handle)
  if (!e) return { ...run, log: [...run.log, `${msg} → nhánh này chưa nối tới Bước nào`] }
  const nx = nodes.find((x) => x.id === e.target)
  return { ...run, cur: nx.id, trail: [...run.trail, nx.id], edges: [...run.edges, e.id], log: [...run.log, `${msg} → ${nx.data.title}`] }
}

// ---- Mẫu thử: "Đề nghị mua thiết bị" ----
export const SAMPLE = {
  nodes: [
    { id: 'a', type: 'step', position: { x: 0, y: 190 }, data: { type: 'form', title: 'Đề nghị mua thiết bị', sub: 'Người nộp điền phiếu' } },
    { id: 'b', type: 'step', position: { x: STEP_W, y: 170 }, data: { type: 'switch', title: 'Kiểm tra giá trị', sub: 'Nhánh trên được xét trước', branches: [{ id: 'b1', logic: 'and', conds: [{ f: 'Số tiền', op: '>', v: '50.000.000' }] }] } },
    { id: 'c', type: 'step', position: { x: STEP_W * 2, y: 20 }, data: { type: 'approval', title: 'Giám đốc duyệt', sub: 'Hạn 16 giờ' } },
    { id: 'd', type: 'step', position: { x: STEP_W * 2, y: 300 }, data: { type: 'approval', title: 'Trưởng phòng duyệt', sub: 'Hạn 8 giờ' } },
    { id: 'e', type: 'step', position: { x: STEP_W * 3, y: 60 }, data: { type: 'end', title: 'Hoàn tất' } },
    { id: 'f', type: 'step', position: { x: STEP_W * 3, y: 330 }, data: { type: 'end', title: 'Từ chối' } },
  ],
  edges: [
    edge('1', 'a', 'o0', 'b'), edge('2', 'b', 'b1', 'c'), edge('3', 'b', 'def', 'd'),
    edge('4', 'c', 'o0', 'e'), edge('5', 'c', 'o1', 'f'), edge('6', 'd', 'o0', 'e'), edge('7', 'd', 'o1', 'f'),
  ],
}
