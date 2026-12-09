# Trạng thái & Quyết định — E-Office / Workspace

- **Trạng thái hiện tại:** Đang chạy & kiểm thử prototype bên chat `E-Office — Workspace` (Item #11).
- **Quyết định đã chốt:** Ưu tiên Seva DS (`kVKzO1iNWcx05ilnUSRKJU`), phần chưa có dùng MUI; đa vai trò & đa quy mô.
- **Việc tiếp theo:** Gom phản hồi test từ chủ sở hữu → chỉnh sửa theo danh sách ngắn.

### Bản HTML Workspace theo BRD mới

- Giữ nguyên `prototype/index.html` hiện tại. Bản Workspace theo BRD mới sẽ nằm tại `prototype/workspace.html` để duyệt riêng.
- Đã đối chiếu mẫu Schedule trong `base-easy/index.html`: header tên và chức danh hai dòng, tab gạch chân, toolbar tìm kiếm và làm mới, bảng cuộn ngang khi hẹp.
- [BRD Confluence, page 105382289](https://confluence.sevatech.local/pages/viewpage.action?pageId=105382289) chưa mở được trong phiên kiểm tra vì lỗi xác thực chứng chỉ. Nội dung và phiên bản BRD mới chưa được xác minh.
- [Figma Cấu trúc UI ERP](https://www.figma.com/design/Livj6XHqRuvyKkNvwBpieT/Feature-b%E1%BB%95-sung?node-id=3085-12276) trỏ tới trang, MCP chỉ trả ảnh 1 × 1. Cần link frame Workspace và URL Schedule dev đã xác nhận để đối chiếu trực tiếp.

### Chi tiết dữ liệu chung · 2026-12-07

- Đã cập nhật [prototype Workspace](prototype/index.html#/shared-fields) theo BRD v8. Danh sách chưa có cột bổ sung mở ra canvas nền ngà với ô mặc định `Tên` và icon `+` bên cạnh. Icon `+` thêm ô tiếp theo. Bấm ô `Tên` để mở hoặc thu gọn breadcrumb và bảng bản ghi bên dưới. Đổi tên cột giữ giá trị của các bản ghi.
- Bảng bản ghi dùng các cột Mã, Tên, Người tạo và cột bổ sung, kèm tìm kiếm, phân trang cuối trang và icon thao tác. Thêm, sửa, xóa vẫn mở popup.
- Browser MCP đã kiểm desktop 1440 × 900 và mobile 390 × 844, gồm quay lại, tìm kiếm, phân trang, thêm/sửa/xóa, lưu sau tải lại và dùng giá trị trong Mẫu. [Desktop](prototype/workspace-master-data-desktop.png) · [Mobile](prototype/workspace-master-data-mobile.png).
- Đã xem các ảnh tham chiếu Inside Admin, Calendar và hai file Seva DS. URL ERP master data dev chuyển sang màn đăng nhập Sevago nên chưa đối chiếu được bảng ERP.

### Bảng bản ghi Tabulator · 2026-12-07

- Bấm ô `Tên` trên canvas để mở bảng Tabulator theo Seva DS. Bảng hiển thị dữ liệu hiện có, tìm kiếm, sắp xếp theo Tên/cột bổ sung và phân trang. Thao tác thêm/sửa/xóa tiếp tục dùng popup.
- Tabulator 6.7.1 (MIT) lấy từ gói npm `tabulator-tables@6.7.1`. `prototype/index.html` nạp JS và CSS từ `prototype/vendor/tabulator/`. Mở HTML cùng thư mục prototype để giữ đủ tài nguyên cục bộ. Khi offline, font web sẵn có của prototype chuyển sang font dự phòng.
- Browser MCP đã kiểm khi chặn HTTP/HTTPS, gồm thêm/đổi tên cột, nhập CSV, thêm/sửa/xóa bản ghi, xóa theo lựa chọn, tìm kiếm, phân trang, tải lại và chọn từ Mẫu. [Desktop](prototype/workspace-master-data-tabulator-desktop.png) · [Mobile](prototype/workspace-master-data-tabulator-mobile.png).

### Bản hiện tại · Bảng trên canvas

- Canvas nền `#E6EEED` dùng style bảng Chuyên mục đã có trong Workspace, bắt đầu với ô tiêu đề `Tên` và nút `+` liền cạnh để thêm cột. Bấm vào ô bất kỳ để sửa trực tiếp. `Thêm hàng` tạo dòng nhập mới. Dữ liệu tự lưu khi rời ô hoặc nhấn Enter. Dữ liệu danh mục lưu cùng nguồn mà Mẫu sử dụng.
- Browser MCP đã kiểm tạo bảng trống, thêm cột, nhập và lưu hàng, tải lại, kiểm tra tên trùng và thao tác trên mobile.

### Duyệt song song · BRD v8 F08 · 2026-12-08

- Đã mở lại cấu hình Duyệt tuần tự/song song và thêm kiểm tra chung cho số người nguyên hoặc tỷ lệ lớn hơn 0 đến 100%. Tỷ lệ làm tròn lên theo danh sách người duyệt thực tế. Cấu hình cũ gồm người duyệt dạng đối tượng và ngưỡng dạng `60%` vẫn đọc được.
- Chạy thử hiển thị tiến độ đồng ý, đi tiếp khi đủ ngưỡng và yêu cầu lý do khi từ chối hoặc trả lại theo F22. Trả lại đi về Bước đã chọn hoặc chuyển Phiếu sang Cần bổ sung nếu trả về người tạo.
- Đã kiểm Browser MCP bằng phiên Chrome riêng ở 1440 × 900 và kiểm độ rộng ô ngưỡng ở 390 × 844. Đã thử lưu/tải lại, dữ liệu cũ, chờ và đủ ngưỡng, từ chối và hai đích trả lại. [Prototype](http://127.0.0.1:8765/index.html#/studio) · [Cấu hình](prototype/f08-cau-hinh.png) · [Mô phỏng](prototype/f08-mo-phong.png).
- Điều kiện Điền thông tin đang chờ chủ sở hữu xác định tác dụng.
