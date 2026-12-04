import { STEP_TYPES, FIELDS, advance } from './model.js'

/** Chạy thử từng bước với dữ liệu mẫu: Bước hiện tại sáng lên, dây đã đi tô đậm, nhật ký ghi lý do chọn nhánh. */
export default function RunPanel({ run, setRun, nodes, edges, close }) {
  const I = run.inputs, cur = run.cur && nodes.find((n) => n.id === run.cur)?.data
  const setI = (k, v) => setRun({ ...run, inputs: { ...I, [k]: v } })
  const reset = () => setRun({ ...run, cur: null, trail: [], edges: [], log: [] })
  const start = () => {
    const f = nodes.find((n) => n.data.type === 'form')
    setRun({ ...run, cur: f.id, trail: [f.id], log: [`Bắt đầu tại "${f.data.title}"`] })
  }
  return (
    <div className="panel">
      <b style={{ fontSize: 15 }}>Chạy thử từng bước</b>
      {!run.cur ? (
        <>
          <div className="df">Nhập dữ liệu của phiếu mẫu, rồi bấm Bắt đầu. Mỗi lần bấm là đi một Bước.</div>
          <div><label>Số tiền</label><input value={I.amount} onChange={(e) => setI('amount', e.target.value)} /></div>
          <div><label>Loại thiết bị</label>
            <select value={I.device} onChange={(e) => setI('device', e.target.value)}>{FIELDS['Loại thiết bị'].list.map((o) => <option key={o}>{o}</option>)}</select></div>
          <div><label>Phòng ban</label>
            <select value={I.dept} onChange={(e) => setI('dept', e.target.value)}>{FIELDS['Phòng ban'].list.map((o) => <option key={o}>{o}</option>)}</select></div>
          <button className="go" onClick={start}>Bắt đầu</button>
        </>
      ) : (
        <>
          <div className="curst"><small>Đang ở Bước</small><b>{cur.title}</b></div>
          {cur.type === 'end' ? <div className="endr">Kết thúc: {cur.title}</div>
            : cur.type === 'approval' ? (
              <div className="ch"><label>Người duyệt chọn:</label>
                {STEP_TYPES.approval.outs.map((o, i) => <button key={i} className="go sm" onClick={() => setRun(advance(run, nodes, edges, i))}>{o}</button>)}
              </div>
            ) : <button className="go" onClick={() => setRun(advance(run, nodes, edges))}>{cur.branches ? 'Xét điều kiện' : 'Bước tiếp'}</button>}
          <div className="log">{run.log.map((l, i) => <div key={i}>{i + 1}. {l}</div>)}</div>
          <button className="ad" onClick={reset}>Chạy lại từ đầu</button>
        </>
      )}
      <button className="dl" onClick={close}>Đóng chạy thử</button>
    </div>
  )
}
