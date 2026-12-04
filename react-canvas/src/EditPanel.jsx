import { STEP_TYPES, FIELDS, newBranch } from './model.js'

const Select = ({ value, options, onChange }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map((o) => <option key={o} value={o}>{o}</option>)}
  </select>
)

/** Bảng sửa một Bước. `update(fn)` nhận bản sao data của Bước, sửa rồi trả lại. */
export default function EditPanel({ node, update, removeBranch, remove }) {
  const d = node.data, t = STEP_TYPES[d.type]
  return (
    <div className="panel">
      <div><span className="nk" style={{ '--c': t.color, fontSize: 12, padding: '2px 8px' }}>{t.label}</span></div>
      <div>
        <label>Tên Bước</label>
        <input value={d.title} onChange={(e) => update((x) => { x.title = e.target.value })} />
      </div>
      {d.sub !== undefined && !d.branches && (
        <div>
          <label>Mô tả</label>
          <input value={d.sub} onChange={(e) => update((x) => { x.sub = e.target.value })} />
        </div>
      )}
      {d.branches && d.branches.map((b, bi) => (
        <div key={b.id} className="br">
          <div className="brh">
            <b>Nhánh {bi + 1}</b>
            {d.branches.length > 1 && <button className="x" title="Xóa nhánh" onClick={() => removeBranch(b.id)}>×</button>}
          </div>
          {b.conds.map((c, ci) => {
            const F = FIELDS[c.f]
            return (
              <div key={ci} className="cd">
                {ci > 0 && (
                  <button className="lg" onClick={() => update((x) => { const q = x.branches[bi]; q.logic = q.logic === 'and' ? 'or' : 'and' })}>
                    {b.logic === 'and' ? 'VÀ' : 'HOẶC'}
                  </button>
                )}
                <div className="cr">
                  <Select value={c.f} options={Object.keys(FIELDS)} onChange={(v) => update((x) => { const q = x.branches[bi].conds[ci]; q.f = v; q.op = FIELDS[v].ops[0]; q.v = '' })} />
                  <Select value={c.op} options={F.ops} onChange={(v) => update((x) => { x.branches[bi].conds[ci].op = v })} />
                  {F.list
                    ? <Select value={c.v || F.list[0]} options={F.list} onChange={(v) => update((x) => { x.branches[bi].conds[ci].v = v })} />
                    : <input className="pv" placeholder="Giá trị" value={c.v} onChange={(e) => update((x) => { x.branches[bi].conds[ci].v = e.target.value })} />}
                  {b.conds.length > 1 && <button className="x" title="Xóa điều kiện" onClick={() => update((x) => { x.branches[bi].conds.splice(ci, 1) })}>×</button>}
                </div>
              </div>
            )
          })}
          <button className="ad" onClick={() => update((x) => { x.branches[bi].conds.push({ f: 'Số tiền', op: '>', v: '' }) })}>＋ Thêm điều kiện</button>
        </div>
      ))}
      {d.branches && <button className="ad big" onClick={() => update((x) => { x.branches.push(newBranch()) })}>＋ Thêm nhánh</button>}
      {d.branches && <div className="df">Mặc định: mọi trường hợp không khớp nhánh nào ở trên.</div>}
      {!t.start && <button className="dl" onClick={remove}>Xóa Bước</button>}
    </div>
  )
}
