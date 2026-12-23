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

## 2. Có trong BA, chưa làm
- US_18 "Chưa cấu hình" (khối đỏ) khi bấm Bỏ qua mà chưa có Tên; nút "Lưu lại"/"Bỏ qua" (prototype vẫn dùng "Hủy"/"Lưu thay đổi" cho mọi Bước).
- US_18 "⋮" trên tiêu đề luồng phụ trên lưu đồ; "Chưa có Bước" in trên luồng phụ trống (hiện nút "+ Thêm Bước"); nhãn "Bắt buộc" trên luồng phụ được chọn.
- US_18 Nối ra ngoài luồng phụ: mũi tên quay lại + thông báo "Chỉ nối được tới Bước trong cùng luồng phụ hoặc khối Hợp nhất"; Từ chối trong luồng phụ hiện "Kết thúc Phiếu: Từ chối"; lỗi phát hành "Bước [Tên Bước] nối ra ngoài luồng phụ", "Trường [Tên trường] đang được sửa ở nhiều luồng phụ của khối [Tên khối]".
- US_18/19 Danh sách Hoàn tác thêm: thêm/xóa cặp khối, thêm/xóa luồng phụ, Lưu lại.
- US_19 "Trường thông tin" chỉ "Chỉ xem"/"Được sửa" (đang dùng khối "Quyền trên trường" chung); mũi tên "Trả lại" hoặc nhãn "Trả lại: Người tạo Phiếu" trên lưu đồ (hiện chỉ ở chân thẻ); kéo/đổi loại Bước Thực hiện về đầu luồng.
- US_19 Bước được trả lại bị xóa/di chuyển -> Thực hiện đỏ "Chưa cấu hình"; danh sách "Trả lại về" loại Điều kiện/Gọi API/Tự động/Chờ (đã loại; chưa kiểm khi Bước bị xóa).
- AC4–AC9 (chạy thật: hợp nhất thủ công, "Hợp nhất ngay", tick việc, hộp thoại Trả lại): ngoài phạm vi Studio, chưa làm.

## 3. Không có trong BA nhưng đang có trong prototype
- "Danh sách luồng phụ" trong khung Song song có nút "Xóa luồng phụ" từng dòng (BA đặt "⋮" ở tiêu đề luồng phụ trên lưu đồ). Đề xuất giữ tạm tới khi làm "⋮".
- Chân thẻ Thực hiện: "Người thực hiện · Hạn · Trả lại" (BA không nêu).
- Dòng hướng dẫn nhỏ dưới Danh sách việc và Luồng phụ cần hoàn thành.

## 4. Xung đột / mơ hồ, câu hỏi cho BA
1. US_18 chỉ có "Lưu lại"/"Bỏ qua" cho khối; các Bước khác dùng "Lưu thay đổi"/"Hủy" (US_12 cũ). Đổi hết sang "Lưu lại"/"Bỏ qua" hay chỉ hai khối này?
2. US_18 khối Song song/Hợp nhất mới tạo: Tên trống hay có tên mặc định? Đang để trống, bắt buộc nhập.
3. US_18: chọn luồng phụ cần hoàn thành khi số luồng phụ giảm xuống còn 2 và đã chọn 1: hợp lệ (1 < 2). Khi chọn 2/2 thì đỏ. Đúng?
4. US_19: "Bước đứng trước" gồm cả Bước ở luồng chính trước khối Song song khi Thực hiện nằm trong luồng phụ? BA nói chỉ cùng luồng phụ. Đang theo BA.
5. US_19: Trường thông tin "Chỉ xem"/"Được sửa" có cần cho Thực hiện ở luồng phụ chống sửa trùng trường (AC11) ngay lúc lưu hay chỉ lúc phát hành?
