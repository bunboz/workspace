import { createContext } from 'react'
/** Hành động sửa lưu đồ (thêm, chèn, xóa) cho Bước và dây. */
export const Actions = createContext({})
/** Dữ liệu chỉ đọc: nodes, edges, lần chạy thử, lỗi kiểm tra, chế độ chỉ xem. */
export const Info = createContext({ nodes: [], edges: [], run: null, issues: { orphans: new Set(), open: new Set() }, readOnly: false })
