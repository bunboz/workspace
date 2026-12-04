import { useState } from 'react'
import { ADDABLE, STEP_TYPES } from './model.js'

/** Nút ＋ mở bảng chọn loại Bước: có ô tìm kiếm và nhóm theo loại (giống Dify). `noEnd`: ẩn "Kết thúc" khi chèn vào giữa dây. */
export default function AddMenu({ onPick, noEnd, className, style }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const list = ADDABLE.filter((k) => !(noEnd && STEP_TYPES[k].terminal) && STEP_TYPES[k].label.toLowerCase().includes(q.trim().toLowerCase()))
  const groups = [...new Set(list.map((k) => STEP_TYPES[k].group))]
  const pick = (e, k) => { e.stopPropagation(); setOpen(false); setQ(''); onPick(k) }
  return (
    <div className={className} style={style}>
      <button className={'pb nodrag nopan' + (open ? ' open' : '')} aria-label="Thêm Bước" onClick={(e) => { e.stopPropagation(); setOpen(!open) }}>+</button>
      {open && (
        <div className="pop nodrag nopan" onClick={(e) => e.stopPropagation()}>
          <input autoFocus placeholder="Tìm loại Bước" value={q} onChange={(e) => setQ(e.target.value)} />
          {groups.map((g) => (
            <div key={g}>
              <small>{g}</small>
              {list.filter((k) => STEP_TYPES[k].group === g).map((k) => (
                <div key={k} className="it" onClick={(e) => pick(e, k)}><i style={{ background: STEP_TYPES[k].color }} />{STEP_TYPES[k].label}</div>
              ))}
            </div>
          ))}
          {!groups.length && <small>Không có loại nào khớp</small>}
        </div>
      )}
    </div>
  )
}
