# Research UI: cách trình bày Hộp Phiếu gọn, rõ và đẹp hơn

Ngày: 2026-12-30. Mục đích: tìm cách trình bày (không đổi nghiệp vụ) cho danh sách phiếu và trang chi tiết Hộp Phiếu, ưu tiên vai Trưởng phòng duyệt nhiều phiếu mỗi ngày.

## Nguồn đã đọc

| Nguồn | Điểm lấy được |
|---|---|
| [ENVY Design — APR-003 Approval inbox](https://envydesign.jp/patterns/en/approval-inbox) | Hàng đợi chỉ chứa phiếu đúng lượt mình; phiếu quá hạn có chữ "Quá hạn" chứ không chỉ màu; sau khi duyệt thì mở phiếu kế tiếp; mobile tách hẳn danh sách và chi tiết, có "Quay lại danh sách". Phiếu nhiều mục / nhiều tệp thì trang chi tiết riêng dễ đọc hơn split view. |
| [Getg — Approval workflow UI: 24 real examples](https://www.thegetg.com/studies/approval-workflow-ui) | Người duyệt cần thấy ngay: **đề nghị gì, ai gửi, bao nhiêu tiền, để làm gì, vì sao đến lượt tôi**. Brex đặt số tiền + mục đích ở đầu; ServiceNow nói lý do cần duyệt; nhiều người duyệt thì ghi rõ "một người đồng ý là đủ" hay "phải đủ tất cả". |
| [SaaSFrame — Inbox patterns](https://www.saasframe.io/patterns/inbox) | Dòng danh sách chỉ nên chứa thông tin phục vụ việc quyết định mở hay không; trạng thái chưa đọc / đang chọn / quá hạn phải khác nhau và không dựa hoàn toàn vào màu; thao tác hàng loạt phải nói rõ phạm vi. |
| Ảnh sản phẩm thật trong các bài trên (Brex, ENVY wireframe) | Chi tiết dạng "hero": tiêu đề lớn + số tiền/kỳ hạn bên phải; phần nội dung chia nhóm; hành động quyết định luôn trong tầm tay; cột tiến trình mỏng bên phải. |

## Kết luận thành quy tắc trình bày

1. Không đổi khung MISA (bảng danh sách + trang chi tiết riêng + rail tiến trình) vì phiếu có thể 30 trường, 20 bước.
2. Danh sách: giảm số cột mặc định xuống đúng thứ cần để quyết định; tăng nhịp dòng; trạng thái bình thường nói bằng chấm + chữ, chỉ ngoại lệ mới dùng pill màu; cột hành động không che cột khác.
3. Chi tiết: **một khối tóm tắt ở đầu trang** trả lời ngay: đề nghị gì, ai tạo, khi nào, bao nhiêu (hoặc hạn xử lý nếu không có số tiền), đang ở bước nào, có phải lượt tôi không.
4. Nội dung phiếu chia nhóm có tiêu đề, nhãn mạnh nhạt hơn giá trị; không để chuỗi trường dài một cột.
5. Rail phải: bước hiện tại nổi bật duy nhất; bước đã xong dùng dấu ✓ xanh; người theo dõi tách khỏi người duyệt.
6. Mobile: danh sách chuyển thành thẻ (mã + trạng thái → tiêu đề → người tạo + hạn → bước + hành động); chi tiết một cột, nút quyết định 44px.
7. Chỉ một màu nhấn là xanh Seva `#07554b`; bỏ các điểm xanh cyan/tím còn sót từ khung MISA cũ để trạng thái và hành động đọc bằng nghĩa, không bị loạn màu.

## Đã áp dụng vào demo

- `prototype/hop-phieu.js`:
  - Header danh sách có phụ đề theo tab; bộ lọc hạn chế dạng segmented control; bảng mặc định 7 cột (`ID, Tiêu đề, Người tạo, Trạng thái phiếu, Bước, Hạn xử lý, Thao tác`), các cột `Ngày tạo / Người thực hiện / Tiếp nhận` vẫn bật lại được ở "Quản lý cột".
  - Dòng cao 54px; tiêu đề chưa đọc đậm 700, đã đọc 500; "Đang thực hiện" thành chấm xanh + chữ; hạn xử lý có nhãn màu theo mức gấp; nút hành động 32px.
  - Chi tiết: hero tóm tắt với tiêu đề 23px, người tạo/ngày/nhóm/mã phiếu, ô số chính (Tổng giá trị hoặc Hạn xử lý) và badge "Đến lượt bạn · Bước x/y"; 3 chỉ số phụ bên dưới.
  - Nội dung chia nhóm (`Thiết bị & chi phí`, `Mục đích & thời hạn`, `Phân loại & chứng từ` cho PH-0142; nhóm theo Mẫu cho phiếu thật; `Tổng quan / Xử lý` cho phiếu mẫu thường).
  - Bỏ màu tím ở trạng thái "Đang chờ duyệt"; người theo dõi rỗng có câu rõ; thẻ bước hiện tại tô nền xanh nhạt.
  - Mobile: bảng → thẻ phiếu, không cuộn ngang; banner "Xử lý nhanh" chia lại 3 nút; hành động chi tiết 3 nút 44px cùng hàng; hero xuống 1 cột.
- Kiểm chứng:
  - 1440px: bảng `scrollWidth = clientWidth = 1140`, 7 cột, không cắt tên/hạn.
  - 375px: `document.scrollWidth = 375`; danh sách dạng thẻ, mở chi tiết được; hero và nội dung rộng 351px; nút 44px.
  - Mẫu stress (30 trường · 20 bước) tạo mới: hero hiện `Thành tiền 750.000.000 ₫`, `Số lượng 30`, `Mức độ ưu tiên Khẩn`, `Ngày cần giao 05/01/2027`; rail gom bước đã xong, bước hiện tại nổi bật.
  - Duyệt PH-0142: tự mở phiếu kế tiếp, toast "Đã duyệt PH-0142 · đang mở phiếu kế tiếp"; trạng thái đã khôi phục sau test; console 0 lỗi.

## Chưa làm (cân nhắc vòng sau)

- Chưa thêm cột "Số tiền" vào danh sách vì đa số phiếu mẫu không có dữ liệu tiền; khi API trả đủ thì thêm cột căn phải, tabular-nums.
- Chưa tách split-view danh sách + chi tiết trên desktop: phiếu thật có thể 30 trường, 20 bước nên trang chi tiết riêng dễ đọc hơn; ENVY cũng khuyến nghị vậy.
