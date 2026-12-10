# Epic 0_Config: đối chiếu BA với prototype (07/12/2026)

> Đã sửa prototype theo US_01–08 ngày 07/12/2026. Hai bảng dưới là hiện trạng TRƯỚC khi sửa. Câu hỏi cho BA vẫn còn mở.

Nguồn: [Epic 0](https://confluence.sevatech.local/spaces/STBO/pages/107872462) và US_01–US_08 (đã đọc đủ 8 trang). Chưa có link Figma và mockup trong BA.
Prototype đối chiếu: bản trên máy (chưa commit). Đối chiếu nhanh qua màn hình và code, chưa bấm thử từng AC.

## Nhóm Mẫu (US_01–04), hiện là "Danh mục"
| Mục | BA | Hiện tại |
|---|---|---|
| Tên gọi | "Nhóm Mẫu", nút "Tạo Nhóm Mẫu" | "Danh mục", "Thêm danh mục" |
| Cột | Tên, Số Mẫu, Trạng thái, Người tạo, Ngày cập nhật | #, Tên, Hiển thị |
| Thứ tự | A→Z, không tự sắp | theo thứ tự lưu |
| Lọc, phân trang | lọc Trạng thái, 20 dòng/trang | chỉ tìm, phân trang tĩnh |
| Trạng thái | Đang dùng / Đã tắt, tắt có Xác nhận; ô chọn khi tạo Mẫu chỉ có nhóm Đang dùng | công tắc Đang hiển thị / Đã ẩn |
| Chi tiết nhóm | Tên, Trạng thái, Số Mẫu, danh sách Mẫu | chưa có |
| Xóa nhóm còn Mẫu | chặn: "Nhóm còn N Mẫu, chuyển Mẫu sang nhóm khác trước khi xóa" | chưa thấy câu này |

## Dữ liệu dùng chung (US_05–08), hiện là "Dữ liệu chung"
| Mục | BA | Hiện tại |
|---|---|---|
| Cột danh sách | Tên, Trạng thái, Số Mẫu đang dùng, Người tạo, Ngày cập nhật | #, Tên, Số giá trị |
| Thứ tự | mới tạo ở trên | A→Z |
| Lọc, phân trang | lọc Trạng thái; 20/50/100 | chỉ tìm |
| Tạo | Tên + Mô tả → "Tiếp tục" → bảng 1 cột "Giá trị", 1 dòng → Lưu; thoát thì không tạo | popup tạo tên, thêm dữ liệu sau |
| Lưu | bấm Lưu | tự lưu khi rời ô |
| Chi tiết | thông tin chung + Mẫu đang dùng + bảng; tìm mọi cột, phân trang | chỉ bảng |
| Import | Excel/CSV, tối đa 5 MB | không còn (bản popup cũ có nhập CSV) |
| Trùng tên/giá trị | không kiểm tra | đang chặn trùng tên dòng và tên cột |
| Cột | đổi tên được mọi cột; còn ≥1 cột và 1 dòng | cột đầu không đổi tên/xóa được |
| Bật/Tắt | có | chưa có |
| Xóa bộ đang được dùng | chặn, kèm danh sách Mẫu | cho xóa |
| Trường của Mẫu | chọn cột hiển thị; không xóa được cột đang dùng | chưa có |

## Câu hỏi cho BA
1. Menu: BA ghi "Cấu hình", prototype và Figma ghi "Thiết lập". Dùng chữ nào?
2. US_01 AC4 và US_06 nhắc US_02, US_18, US_24, US_28… đánh số cũ, không khớp US_01–08.
3. Nhóm Mẫu phân trang 20 dòng; có đổi 20/50/100 như Dữ liệu dùng chung không?
4. US_07 AC7 có thông báo ghi "(US_30)", prototype đang hiện đúng nguyên văn cho người dùng. Bỏ mã US khỏi câu này?

## Cập nhật 08/12/2026 (đọc lại US_05 v4, US_06 v5, US_07 v5)
- US_05 AC1: danh sách có thêm "Loại dữ liệu". Đã làm.
- US_06: bộ tự tạo có loại "tùy chỉnh". Đã làm.
- US_07: chi tiết hiện "Loại dữ liệu" (hệ thống, tùy chỉnh), không sửa được; hệ thống chỉ xem. Đã làm.
- US_07 AC1 còn thiếu trên màn chi tiết: Mô tả, các Mẫu đang dùng, Người tạo, Ngày cập nhật, tìm dòng, phân trang (ô tìm đã bỏ theo yêu cầu).
- Hỏi BA: bộ hệ thống có được Bật/Tắt, Export không? Câu lỗi US_07 AC7 vẫn ghi "(US_30)".
- US_01–04, US_08 không đổi từ 07/12.
- 08/12: BA xác nhận miệng, màn chi tiết bộ dữ liệu chỉ có bảng, không có phần thông tin chung. Chữ US_07 AC1 trên Confluence chưa sửa theo.
- 08/12: Tạm bỏ chi tiết Nhóm Mẫu (US_03) theo yêu cầu thiết kế. Cần chốt lại với BA.
