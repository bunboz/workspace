# Vòng 3 — Bộ lọc/tìm kiếm/sắp xếp đang bật & cột sắp xếp (Hộp Phiếu)

## Câu hỏi nghiên cứu
Khi bộ lọc, tìm kiếm, sắp xếp, gom nhóm bị giấu trong popup/toolbar thì người dùng non-tech làm sao biết **đang lọc gì**, bỏ nhanh từng cái, biết kết quả còn bao nhiêu, và tránh mất phương hướng khi 0 kết quả?

## Nguồn mới đọc
- **Visa Product Design System — Filters** (https://design.visa.com/patterns/filters): "Always show a summary of active filters at the top of the results area"; cho phép bỏ từng filter và xoá nhanh.
- **Agriculture Design System — Search filters** (https://design-system.agriculture.gov.au/patterns/search-filters): filter đang bật hiện thành tag, bấm tag để bỏ; có "Clear filters"; empty state nói rõ "No results found / Try adjusting your filter options" kèm nút Clear filters; filter phức tạp (6+) dùng drawer có Apply/Clear/Cancel/Close.
- **Accessible Data Interfaces — Applied Filter Chips and Removal** (https://accessible-data-interfaces.com/core-aria-keyboard-navigation-for-data-uis/accessible-filtering-and-faceted-search/applied-filter-chips-and-removal): chips nằm trong list có heading, nút xoá đọc rõ "Remove filter Status: Overdue" (không chỉ "Remove"), xoá chip thì focus sang chip kế/trước hoặc heading, công bố số kết quả bằng `aria-live`, có Clear all, chip phải wrap không được cuộn ngang.
- **Baymard — How to design applied filters** (snippet): tổng quan filter đang áp dụng đặt trên danh sách; thiếu overview làm người dùng chậm thu hẹp và mất phương hướng.
- **Maersk Design System — Filter patterns** (snippet): làm nổi filter đang bật ở cả vị trí gốc (nút) lẫn khu vực "applied filters".
- **Nền tảng trước** trong repo: `research_notes/Danh sách Phiếu nhiều mục/grouping_filtering_views.md` (filter ẩn/bị quên, empty state), `scannability_status_density.md` (sort/pagination), `reports/Hộp Phiếu - Table list + Detail (MISA-style).md` (bố cục MISA).

## So sánh nhanh
| Tiêu chí | Visa / AgDS / ADI | Hộp Phiếu trước | Hộp Phiếu sau |
|---|---|---|---|
| Thấy ngay đang lọc gì | Overview/chips trên kết quả | Chỉ icon filter sáng + số nhỏ | Thanh `Đang áp dụng` ngay trên bảng, chip rõ từng điều kiện/tìm kiếm/sắp xếp/gom nhóm/màu |
| Bỏ nhanh từng điều kiện | × trên từng chip, tên rõ | Mở lại popup, xoá điều kiện | × từng chip; `Xóa tất cả`; focus sang chip kế |
| Số kết quả | `role=status` / "25 results" | Chỉ footer bảng | Chip bar có `N phiếu` + `aria-live` |
| 0 kết quả | Nói rõ đang lọc gì + nút xoá | "Không có phiếu khớp bộ lọc" | Nêu rõ từ khoá/giá trị/điều kiện đang lọc + nút xoá |
| Sắp xếp đang bật | Sort control/indicator rõ | Chỉ icon sáng | Mũi tên ↑/↓ trên tiêu đề cột, `aria-sort`, bấm tiêu đề để đổi ↑/↓/bỏ; chip "Sắp xếp: …" |
| Nhóm ổn định | Nhóm có thứ tự rõ | Nhóm theo thứ tự dòng đầu tiên (đổi khi sort) | Nhóm sắp alphabet tiếng Việt, giữ nguyên khi sort/lọc |
| Bàn phím / screen reader | Chip có heading, nút có tên đầy đủ, focus không mất | Thiếu focus-visible, header sort chỉ bấm chuột | Header sort là `<button>` (Tab + Enter), `:focus-visible` rõ, phím `/` focus tìm kiếm, focus giữ sau khi sort/xoá chip |
| View đã lưu | Lưu cả ngữ cảnh lọc | Không lưu tìm nhiều giá trị/exact/scope | Lưu thêm `multi`, `qmode`, `scope`; khôi phục đúng 0 kết quả/điều kiện |

## Đã chỉnh trong prototype
1. **Thanh `Đang áp dụng`** trên bảng: chip cho từ khoá (kèm `khớp chính xác` / `trong …`), tìm nhiều giá trị, từng điều kiện lọc, sắp xếp, gom nhóm, tô màu; `×` bỏ từng cái; `Xóa tất cả`; `N phiếu` cập nhật realtime, `aria-live="polite"`; chip wrap nhiều dòng.
2. **Empty state** nói rõ: `Đang lọc theo từ khóa “…” + N điều kiện lọc…` và nút `Xóa bộ lọc`.
3. **Sort trên tiêu đề cột**: `<button>` + mũi tên, `aria-sort`; bấm lần lượt tăng → giảm → bỏ; focus được giữ trên button sau re-render; hỗ trợ Tab/Enter; bổ sung sort cho `Trạng thái`, `Bước`, `Người thực hiện`, `Nhóm Mẫu`; đổi nhãn `Cập nhật` → `Ngày tạo`.
4. **Gom nhóm** ổn định theo alphabet tiếng Việt; nhãn cột/nhóm trạng thái dùng nhãn người dùng nhìn thấy.
5. **Focus-visible** cho mọi button/link/input trong `#hp`; `/` focus nhanh ô tìm kiếm; xoá chip xong focus sang chip kế hoặc nút Bộ lọc.
6. **Chế độ xem đã lưu** lưu/khôi phục thêm tìm nhiều giá trị, khớp chính xác, phạm vi tìm kiếm.

## Kiểm
- 1440×900 và 1366×768: thanh `Đang áp dụng` 4 chip 1 dòng ở 1366, không tràn ngang; xoá từng chip/cuối chip đúng focus; empty state hiện đúng nội dung.
- Header `Hạn xử lý`: bấm → `ascending` ↑`; bấm nữa → `descending` ↓; bấm nữa → `none`; chip sort khớp; keyboard Enter cũng đổi sort.
- Nhóm theo `Nhóm Mẫu`: Hành chính, IT, Kho vận, Kinh doanh, Marketing, Mua sắm, Nhân sự, Pháp chế, Sản xuất, Tài chính.
- View `Laptop chính xác`: lưu và khôi phục `Tìm “laptop” · khớp chính xác, trong Tên phiếu`, 0 phiếu.
- Ảnh: `reports/misa-ui/ux-applied-bar.png`, `ux-applied-bar-1366.png`.
