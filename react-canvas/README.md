# Canvas Mẫu quy trình (React Flow)

Canvas để Admin thiết kế Mẫu quy trình: Bước, dây nối, điều kiện nhiều nhánh, chạy thử từng bước.
Làm theo prototype `../prototype/index.html` (màu, thẻ Bước, quy tắc) bằng `@xyflow/react` v12.

```bash
npm install
npm run dev      # trang thử ở http://localhost:5173
npm run build
```

## Dùng trong Workspace

```jsx
import TemplateCanvas from './TemplateCanvas.jsx'

<TemplateCanvas
  value={{ nodes, edges }}      // dữ liệu Mẫu từ API (mặc định: mẫu thử "Đề nghị mua thiết bị")
  onChange={({ nodes, edges }) => saveDraft(...)}  // gọi cả khi kéo Bước: tự debounce
  readOnly={template.stage !== 'draft'}            // Mẫu đã phát hành: chỉ xem và chạy thử
/>
```

Cần: thư mục cha có chiều cao (`height: 100%`).

## Tệp

| Tệp | Việc |
|---|---|
| `src/model.js` | Loại Bước (`STEP_TYPES`), trường điều kiện, kiểm tra lưu đồ, chạy thử, mẫu thử |
| `src/TemplateCanvas.jsx` | Component chính: trạng thái, thêm/chèn/xóa Bước, thanh trên |
| `src/StepNode.jsx` | Thẻ Bước (dòng nhánh phẳng, cổng nối thẳng hàng từng dòng) |
| `src/PlusEdge.jsx` | Dây vuông góc, chia chỗ rẽ cho các dây vào cùng cột, nút ＋ chèn Bước giữa dây |
| `src/AddMenu.jsx` | Bảng chọn loại Bước (tìm kiếm, nhóm) |
| `src/EditPanel.jsx` | Bảng sửa Bước, gồm sửa điều kiện và nhánh |
| `src/RunPanel.jsx` | Chạy thử từng bước với dữ liệu mẫu |

## Quy tắc đã làm
- Chỉ một Bước **Điền form**, là Bước bắt đầu, không xóa được và không có dây vào.
- **Kết thúc** không có cổng ra. Chèn Bước giữa dây không cho chọn Kết thúc.
- **Duyệt** có 3 cổng: Đồng ý, Từ chối, Trả lại. **Điều kiện** có nhiều nhánh (xét từ trên xuống) và luôn có nhánh **Mặc định** cuối.
- Bước chưa có dây vào: viền cam nét đứt và báo số lượng ở thanh trên.
- Cổng ra chưa nối: hiện nút ＋ cạnh cổng.

## Chưa làm / cần dev quyết
- **Logo "React Flow" ở góc dưới phải** đang hiện (mặc định của thư viện). Muốn bỏ: `proOptions={{ hideAttribution: true }}`; trang https://reactflow.dev/attribution đề nghị đăng ký gói Pro khi bỏ. Công ty tự quyết.
- Hoàn tác/làm lại, tự sắp xếp bố cục, chặn dây tạo vòng lặp, kiểm tra trước khi Phát hành.
- Danh sách trường điều kiện (`FIELDS`) và người duyệt đang là dữ liệu giả: lấy từ "Trường dữ liệu" và API người dùng.
- Dây chung cột chia chỗ rẽ theo thứ tự đơn giản: vẫn có thể cắt chéo ở lưu đồ lớn.
- Chưa đo độ mượt với 50–100 Bước.

## Bản nhúng vào prototype HTML (`../prototype`)

Tab **Lưu đồ** của `../prototype/index.html` đang vẽ bằng bản nhúng này, không còn dùng canvas tự viết.

```bash
npx vite build -c vite.embed.config.js          # ra dist-embed/ws-canvas.js và style.css
cp dist-embed/ws-canvas.js ../prototype/ws-canvas.js
cp dist-embed/style.css    ../prototype/ws-canvas.css
# rồi tăng số ?v=N sau ws-canvas.js và ws-canvas.css trong ../prototype/index.html để trình duyệt tải lại
```

- `src/embed.jsx` gắn `window.WSCanvas.mount(el, host)`. Canvas **không giữ dữ liệu**: prototype đưa `graph` (Bước + dây) vào qua `update(...)`, và canvas gọi ngược `host.onSelect / onMove / onConnect / onPlus / onCut`.
- Phần nối với dữ liệu `FL` của prototype nằm ở cuối `../prototype/index.html` (khối `Canvas React Flow nhúng`): `wsRfGraph()`, `WSRF_HOST`, `wsRfUpdate()`.
- Thao tác đều dùng lại hàm cũ của prototype: bấm Bước mở bảng "Sửa Bước", ＋ mở bảng "Thêm Bước", nối dây qua `flConnCheck` và `flCnApply`, xóa dây qua `flCut`, chạy thử qua `flRun`.
- Vị trí Bước: dữ liệu cũ xếp cây dọc nên đổi trục sang ngang; vị trí kéo lưu ở `b.rx / b.ry`.
- Mở `index.html` bằng Chrome (file://) cần hai tệp `ws-canvas.js` và `ws-canvas.css` nằm cạnh nó.
