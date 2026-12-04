import { createContext } from 'react'
/** Dữ liệu cho canvas nhúng: host (hàm gọi ngược về trang chủ), nodes, edges, lần chạy thử, chỉ xem. */
export const Embed = createContext({ host: {}, nodes: [], edges: [], run: null, readOnly: false })
