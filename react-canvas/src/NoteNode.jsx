import { memo, useContext } from 'react'
import { Embed } from './embedContext.js'

/** Ghi chú dán trên canvas (không phải Bước, không nối dây). data: { text } */
function NoteNode({ id, data: d }) {
  const { host, readOnly } = useContext(Embed)
  return (
    <div className="rf-note">
      <div className="rf-note-h" title="Kéo để di chuyển ghi chú" />
      <textarea className="nodrag nopan nowheel" aria-label="Ghi chú" placeholder="Nhập ghi chú" value={d.text} readOnly={readOnly}
        onChange={(e) => host.onNoteEdit?.(id, e.target.value)} />
      {!readOnly && <button className="nodrag nopan" aria-label="Xóa ghi chú" title="Xóa ghi chú" onClick={() => host.onNoteDel?.(id)}>✕</button>}
    </div>
  )
}
export default memo(NoteNode)
