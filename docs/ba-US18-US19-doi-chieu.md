# Đối chiếu BA US_18 (Song song và Hợp nhất, v5) và US_19 (Bước Thực hiện, v9) với prototype

Đã đọc đủ: US_18 (page 107876854), US_19 (page 107876862). Chưa đọc: US_11, 12, 13, 14, 15, 16, 17 (chỉ dùng phần được US_18/19 nhắc).

## 1. Bảng truy vết (đã làm trong HTML)
| AC/BR | Thành phần | Chữ BA | Trạng thái |
|---|---|---|---|
| US_18 AC1 | Bảng chọn Bước, mũi tên ra từ Bắt đầu | "Cần có Bước khởi đầu trước khối Song song" (xám) | Đã làm |
| US_18 AC1 | Thêm khối | Thêm cặp Song song + Hợp nhất, 2 luồng phụ trống, mở khung sửa | Đã làm |
| US_18 AC1 | Khung "Sửa khối Song song": Tên | "Vui lòng nhập Tên" | Đã làm (tên trống khi mới tạo, bắt buộc) |
| US_18 AC1 | Khung "Khối Hợp nhất": Tên, Kiểu hợp nhất | "Chờ tất cả luồng phụ" / "Chờ luồng phụ được chọn"; "Luồng phụ cần hoàn thành" | Đã làm |
| US_18 AC1 | Lỗi chọn luồng phụ | "Vui lòng chọn luồng phụ cần hoàn thành, ít hơn tổng số luồng phụ" | Đã làm |
| US_18 AC1 | "Cho phép hợp nhất thủ công" | Mặc định TẮT | Đã làm |
| US_18 AC1 | Chân thẻ Hợp nhất | "Chờ 2/4 luồng phụ được chọn" | Đã làm |
| US_18 AC2 | Song song trong luồng phụ | Xám, không lồng | Đã làm |
| US_18 AC2 | Thêm luồng phụ (tối đa 10) | "Tối đa 10 luồng phụ" | Đã làm |
| US_18 AC2 | Xóa luồng phụ (tối thiểu 2) | "Cần ít nhất 2 luồng phụ"; bỏ khỏi lựa chọn Hợp nhất khi xóa | Đã làm |
| US_18 AC11 | Lỗi phát hành | "Khối [Tên khối] có luồng phụ chưa có Bước"; "Khối [Tên khối] cần chọn luồng phụ cần hoàn thành, ít hơn tổng số luồng phụ" | Đã làm (trong flCfg) |
| US_18 BR-13 | Menu "Thêm nhánh song song" | BA bỏ | Đã bỏ khỏi menu dấu cộng và menu kết quả |
| US_18 | Từ "nhánh" -> "luồng phụ" | | Đã đổi ở khung sửa, chân thẻ, nút thêm/xóa, thông báo; còn "nhánh" ở Điều kiện (đúng BA) |
| US_19 AC1 | Khung Bước Thực hiện: Tên Bước, Mô tả công việc (≤1.000) | | Đã làm |
| US_19 AC1 | Danh sách việc cần làm: Thêm việc, kéo đổi thứ tự, ⊗ xóa, "Bắt buộc" mặc định BẬT, ≤30 việc, ≤200 ký tự | "Vui lòng nhập tên việc" | Đã làm |
| US_19 AC1 | Người thực hiện + SLA (SLA không bắt buộc) | | Đã làm (dùng chung khối với Điền thông tin) |
| US_19 AC1 | Kết quả Hoàn thành duy nhất, bỏ "Không thể thực hiện" | | Đã làm |
| US_19 AC1 | "Cho phép Trả lại" (mặc định TẮT), "Trả lại về": "Người tạo Phiếu" / "Bước đứng trước", chọn Bước | "Vui lòng chọn Bước được trả lại" | Đã làm |
| US_19 AC4 | Bước Thực hiện không đứng đầu luồng | "Bước Thực hiện không đứng đầu luồng" (xám trong bảng chọn) | Đã làm |
| US_19 AC5 | Phát hành: Bước được trả lại chưa chọn | "Vui lòng chọn Bước được trả lại" | Đã làm |

## 2. Cập nhật 23/12/2026 (đã đọc lại US_18 v5, US_19 v9)
Đã làm thêm: Hợp nhất có "Xóa" (xóa cả cặp, không hỏi); menu luồng phụ (ô trống và Bước đầu luồng phụ): Thêm Bước, Thêm luồng phụ, Xóa luồng phụ (mờ + chú thích khi đủ 10 / còn 2); ô trống ghi "Chưa có Bước"; nhãn "Bắt buộc" trên luồng phụ được chọn; nhãn đỏ "Chưa cấu hình"; báo "Chỉ nối được tới Bước trong cùng luồng phụ hoặc khối Hợp nhất"; lỗi phát hành "Bước [Tên] nối ra ngoài luồng phụ"; Từ chối trong luồng phụ ghi "Kết thúc Phiếu: Từ chối" và không bị tính thiếu đích; Trả lại: mũi tên "Trả lại" tới Bước được chọn hoặc "Trả lại: Người tạo Phiếu" ở thẻ; lỗi "Vui lòng nhập Tên Bước", "Tên (Bước) tối đa 100 ký tự", "Mô tả công việc tối đa 1.000 ký tự", "Tên việc tối đa 200 ký tự", "Tối đa 30 việc"; Bỏ qua khi chưa có Tên Bước vẫn giữ Bước trên sơ đồ ở trạng thái "Chưa cấu hình".

## 3. Còn lệch, cần BA/bạn quyết
1. Nút: BA ghi "Lưu lại" / "Bỏ qua"; prototype dùng "Lưu thay đổi" / "Hủy" cho mọi Bước (theo Điền thông tin).
2. Tiêu đề khối trường của Thực hiện: BA gọi "Trường thông tin", prototype dùng "Trường dữ liệu" (cùng Điền thông tin). Thực hiện chỉ có Chỉ xem / Được sửa (công tắc "Sửa"), không có Ẩn.
3. "⋮" nằm ở thẻ Bước đầu luồng phụ hoặc ô trống, không có tiêu đề luồng phụ riêng khi luồng đã có Bước.
4. "Chưa cấu hình" khi Bỏ qua mới làm cho Thực hiện, Song song, Hợp nhất; các Bước khác chưa đổi.
5. Danh sách Hoàn tác: thao tác thêm/xóa khối, luồng phụ đã vào Hoàn tác; chưa kiểm từng dòng chữ.
6. Chạy Phiếu thật (US_18 AC4–AC9, US_19 AC2–AC3): ngoài phạm vi Studio.
7. Chưa đọc US_11, 12, 13, 15, 16, 17.

## 4. Câu hỏi cho BA
1. "Lưu lại/Bỏ qua" áp cho cả ba khối hay đổi toàn bộ Bước?
2. "Trường thông tin" (US_19) hay "Trường dữ liệu" (US_12)?
3. Bước đứng trước trong luồng phụ có tính Bước ngoài khối không? (BA ghi chỉ cùng luồng phụ; đang theo BA)
