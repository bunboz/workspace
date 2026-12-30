/* Hộp Phiếu dựng theo "Prototype Phiếu Workspace" (vai Trưởng phòng Kinh doanh). Dữ liệu mẫu chép từ prototype, tải lại trang là về ban đầu. */
(()=>{
const DEFAULT_USER='Trần Thị Bình',DEMO_USERS=[['Nguyễn Văn An','Nhân viên'],['Phạm Thu Dung','Kế toán trưởng'],['Trần Thị Bình','Trưởng phòng Kinh doanh'],['Ngô Thanh Hoa','Trưởng phòng Pháp chế'],['Lê Quốc Cường','CEO'],['Phan Minh Thành','Giám đốc khối']];
const demoUser=()=>{try{const s=localStorage.getItem('workspace-tk-me');return DEMO_USERS.some(u=>u[0]===s)?s:DEFAULT_USER}catch(e){return DEFAULT_USER}};
let ME=demoUser();const ME_U='Bạn đang giữ',LEAD='Trưởng phòng duyệt',AUTO='Hệ thống tự duyệt do quá hạn sla';
const R=(id,group,tpl,title,creator,n,total,step,holder,status,sla,upd,ago,x)=>Object.assign({id:'PH-0'+id,group,tpl,title,creator,n,total,step,holder,status,sla,upd,ago},x);
const appr=(id,group,tpl,title,creator,sla,ago,x)=>R(id,group,tpl,title,creator,2,3,LEAD,ME_U,'Đang xử lý',sla,creator+' gửi phiếu',ago,x);
const DATA=[
R(118,'Kinh doanh','Đề nghị chiết khấu','Chiết khấu 8% cho đại lý Kim Long quý I','Võ Ngọc Lan',3,4,'Giám đốc khối duyệt','Phan Minh Thành đang giữ','Đang xử lý','Còn 1 ngày',AUTO,'Vừa xong',{auto:'Quá hạn 1 ngày'}),
R(125,'Tài chính','Đề nghị thanh toán','Thanh toán hoa hồng tháng 11 nhóm Sales HCM','Đỗ Hoàng Minh',0,3,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 5 giờ'}),
R(139,'Mua sắm','Đề nghị mua thiết bị','Mua 6 màn hình 27 inch cho phòng thiết kế','Võ Ngọc Lan',0,4,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 3 giờ'}),
appr(141,'Tài chính','Đề nghị tạm ứng','Tạm ứng tiếp khách đối tác Hàn Quốc','Nguyễn Văn An','Còn 1 giờ','1 giờ trước'),
R(142,'Mua sắm','Đề nghị mua thiết bị · BRD v8','Mua 5 laptop cho team Sales mới','Nguyễn Văn An',3,6,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 2 giờ','Phạm Thu Dung nhắc tên bạn','50 phút trước'),
appr(143,'Nhân sự','Đề nghị tăng ca','Tăng ca kiểm kê cuối năm cửa hàng Q1, Q3','Lâm Thảo Vy','Còn 3 giờ','16 giờ trước'),
appr(145,'Mua sắm','Đề nghị xuất kho','Xuất mẫu nhẫn cưới trưng bày showroom Q3','Bùi Anh Tuấn','Còn 3 giờ','17 giờ trước'),
appr(146,'Nhân sự','Đề nghị đổi ca','Đổi ca trực cửa hàng Quận 1 tuần 52','Đỗ Hoàng Minh','Còn 1 ngày','15 giờ trước'),
appr(147,'Nhân sự','Đơn nghỉ phép','Nghỉ phép 2 ngày (29–30/12)','Võ Ngọc Lan','Còn 1 ngày','25 phút trước'),
appr(148,'Mua sắm','Đề nghị mua hàng','Mua quà Tết cho 40 khách hàng VIP','Hồ Diễm My','Còn 1 ngày','14 giờ trước'),
appr(149,'Nhân sự','Đề nghị công tác','Công tác Hà Nội gặp chuỗi bán lẻ PNJ Next','Đỗ Hoàng Minh','Còn 1 ngày','14 giờ trước',{stepState:'Chờ thực hiện lại'}),
appr(150,'Kinh doanh','Đề nghị điều chỉnh giá','Điều chỉnh giá bán bộ sưu tập Xuân 2027','Nguyễn Văn An','Còn 2 ngày','30 phút trước'),
appr(151,'Tài chính','Đề nghị hoàn ứng','Hoàn ứng công tác Cần Thơ','Bùi Anh Tuấn','Còn 2 ngày','21 giờ trước'),
appr(152,'Nhân sự','Đơn nghỉ phép','Nghỉ phép 1 ngày (26/12)','Lâm Thảo Vy','Còn 2 ngày','20 phút trước'),
appr(153,'Mua sắm','Đề nghị mua hàng','In 5.000 catalogue bộ sưu tập Tết','Hồ Diễm My','Còn 3 ngày','18 giờ trước'),
appr(154,'IT','Đề nghị cấp quyền','Cấp 2 tài khoản CRM cho Sales mới','Nguyễn Văn An','Còn 3 ngày','10 phút trước'),
R(130,'Kinh doanh','Đề xuất khuyến mãi','Khuyến mãi Noel: giảm 15% trang sức bạc','Trịnh Đăng Khoa',2,3,'Trưởng phòng Marketing duyệt','Trịnh Đăng Khoa đang giữ','Đang xử lý','Còn 5 giờ','Trịnh Đăng Khoa nhắc tên bạn','40 phút trước',{f:'Trịnh Đăng Khoa nhắc tên bạn trong bình luận'}),
R(131,'Tài chính','Đề nghị tạm ứng','Tạm ứng công tác Đà Nẵng','Đỗ Hoàng Minh',3,4,'Kế toán chi','Phạm Thu Dung đang giữ','Đang xử lý','Còn 3 giờ','Phạm Thu Dung nhắc tên bạn','45 phút trước',{f:'Phạm Thu Dung nhắc tên bạn trong bình luận'}),
R(112,'Kinh doanh','Phê duyệt hợp đồng','Hợp đồng đại lý Ngọc Bích 2027','Bạn',0,4,'','','Hoàn tất','—','Lê Quốc Cường đồng ý','15 giờ trước',{f:'Phiếu bạn tạo đã được CEO duyệt · Hoàn tất'}),
R(122,'Nhân sự','Đề nghị đổi ca','Đổi ca trực cửa hàng Q1 tuần 51','Lâm Thảo Vy',0,3,'','','Hoàn tất','—','Bạn đồng ý','15 giờ trước',{f:'Phiếu bạn đã duyệt đã hoàn tất'}),
R(116,'Tài chính','Đề nghị thanh toán','Chi phí hội nghị khách hàng thân thiết 2026','Hồ Diễm My',0,3,'','','Hoàn tất','—','Bạn đồng ý','15 giờ trước',{f:'Phiếu bạn đã duyệt đã hoàn tất'}),
R(135,'Tài chính','Đề xuất ngân sách','Ngân sách tham gia hội chợ trang sức JMA 2027','Bạn',3,4,'CEO duyệt cuối','Lê Quốc Cường đang giữ','Đang xử lý','Còn 1 ngày','Bạn bình luận','15 giờ trước',{f:'Phiếu bạn tạo: Kế toán đã góp ý, đang chờ CEO'}),
R(119,'Kinh doanh','Phê duyệt hợp đồng','Hợp đồng độc quyền phân phối với Kim Long 2027','Nguyễn Văn An',0,7,'','','Từ chối','—','Phạm Thu Dung từ chối','16 giờ trước',{f:'Pháp chế đã từ chối hợp đồng Kim Long bạn duyệt'}),
R(144,'Mua sắm','Đề nghị mua thiết bị','Mua máy in mã vạch cho kho','Nguyễn Văn An',1,4,'Đề nghị mua thiết bị','Nguyễn Văn An đang giữ','Cần bổ sung','Chờ bạn bổ sung','Bạn bình luận','17 giờ trước'),
R(137,'Nhân sự','Đề nghị tuyển dụng','Tuyển 2 nhân viên bán hàng chi nhánh Hà Nội','Bạn',3,4,'CEO duyệt cuối','Lê Quốc Cường đang giữ','Đang xử lý','Còn 2 ngày','Hệ thống hoàn thành bước','21 giờ trước'),
R(127,'Nhân sự','Đề nghị tuyển dụng','Tuyển trưởng cửa hàng Quận 7','Bạn',2,3,'Nhân sự xác nhận định biên','Mai Thu Trang đang giữ','Đang xử lý','Còn 1 ngày','Bạn gửi phiếu','2 ngày trước',{f:'Phiếu bạn tạo đang ở bước Nhân sự xác nhận định biên'}),
R(128,'Nhân sự','Đơn nghỉ phép','Nghỉ phép 3 ngày (22–24/12)','Nguyễn Văn An',0,3,'','','Hoàn tất','—','Bạn đồng ý','3 ngày trước',{f:'Phiếu bạn đã duyệt đã hoàn tất'}),
R(155,'Kho vận','Đề nghị xuất kho','Xuất 200 vòng bạc bộ sưu tập Tết cho 5 cửa hàng','Nguyễn Thị Hạnh',2,5,'Trưởng phòng Kho duyệt',ME_U,'Đang xử lý','Còn 2 giờ','Nguyễn Thị Hạnh gửi phiếu','12 phút trước',{next:['Trần Quốc Bảo','Lê Quốc Cường']}),
R(156,'Pháp chế','Phê duyệt hợp đồng','Rà soát hợp đồng thuê mặt bằng showroom Quận 7','Trần Quốc Bảo',3,6,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 4 giờ','Trần Quốc Bảo nhắc tên bạn','25 phút trước',{next:['Ngô Thanh Hoa','Lê Quốc Cường']}),
R(157,'Sản xuất','Đề nghị cấp vật tư','Cấp 15kg bạc 925 cho lô nhẫn cưới đơn hàng PNJ','Phạm Hải Yến',2,5,'Giám đốc sản xuất duyệt',ME_U,'Đang xử lý','Còn 1 giờ','Phạm Hải Yến gửi phiếu','1 giờ trước',{next:['Trần Văn Đức','Phan Minh Thành']}),
R(158,'Marketing','Đề xuất khuyến mãi','Kế hoạch truyền thông ra mắt bộ sưu tập Xuân 2027','Đặng Thùy Linh',2,5,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 2 ngày','Đặng Thùy Linh gửi phiếu','40 phút trước',{next:['Nguyễn Thị Hạnh','Lê Quốc Cường']}),
R(159,'IT','Cấp quyền truy cập hệ thống','Cấp quyền quản trị ERP cho 3 kế toán mới','Trần Văn Đức',3,5,'Trưởng bộ phận IT duyệt',ME_U,'Đang xử lý','Còn 6 giờ','Trần Văn Đức gửi phiếu','2 giờ trước',{next:['Phan Minh Thành']}),
R(160,'Hành chính','Đặt phòng họp','Đặt phòng họp tầng 3 cho buổi tiếp đối tác Nhật Bản','Đào Thu Trang',2,4,'Trưởng phòng Hành chính duyệt',ME_U,'Đang xử lý','Còn 3 giờ','Đào Thu Trang gửi phiếu','50 phút trước',{next:['Nguyễn Thị Hạnh']}),
R(161,'Nhân sự','Đề nghị tuyển dụng','Tuyển 3 KTV chế tác cho xưởng mới Bình Dương','Nguyễn Thị Hạnh',2,5,'Trưởng phòng Nhân sự duyệt',ME_U,'Đang xử lý','Còn 1 ngày','Nguyễn Thị Hạnh gửi phiếu','3 giờ trước',{next:['Lê Quốc Cường','Phan Minh Thành']}),
R(162,'Tài chính','Duyệt chi marketing','Duyệt chi 180 triệu chạy quảng cáo TikTok tháng 1','Đặng Thùy Linh',3,5,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 2 ngày','Đặng Thùy Linh gửi phiếu','4 giờ trước',{next:['Phan Minh Thành']}),
R(163,'Mua sắm','Đề nghị mua thiết bị','Mua 12 máy quét mã vạch và 4 máy in nhãn cho kho','Bùi Anh Tuấn',2,5,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 8 giờ','Bùi Anh Tuấn gửi phiếu','5 giờ trước',{next:['Nguyễn Thị Hạnh','Trần Quốc Bảo']}),
R(164,'Kinh doanh','Đề nghị chiết khấu','Chiết khấu 12% cho đơn hàng sỉ đại lý Phú Quý','Lý Thanh Tùng',2,4,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 2 ngày','Lý Thanh Tùng gửi phiếu','2 giờ trước',{next:['Phạm Thu Dung']}),
R(165,'Pháp chế','Gửi công văn','Công văn phản hồi Sở Công Thương về nhãn mác sản phẩm','Ngô Thanh Hoa',2,4,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 3 ngày','Ngô Thanh Hoa gửi phiếu','6 giờ trước',{next:['Phan Minh Thành']}),
R(166,'Hành chính','Đề nghị sửa chữa văn phòng','Sửa điều hòa và thay đèn trần phòng họp tầng 2','Đào Thu Trang',2,4,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 3 ngày','Đào Thu Trang gửi phiếu','1 ngày trước',{next:['Trần Văn Đức']}),
R(167,'Nhân sự','Đơn nghỉ phép','Nghỉ phép 3 ngày (05–07/01) về quê','Lâm Thảo Vy',2,4,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 5 giờ','Lâm Thảo Vy gửi phiếu','30 phút trước',{next:['Ngô Thanh Hoa']}),
R(168,'Mua sắm','Mua máy tính xách tay','Mua 4 laptop cho nhân viên Marketing mới','Lê Nhật Minh',2,5,'Trưởng phòng Kinh doanh duyệt',ME_U,'Đang xử lý','Còn 1 ngày','Lê Nhật Minh gửi phiếu','7 giờ trước',{next:['Phạm Thu Dung','Phan Minh Thành'],stepState:'Chờ thực hiện lại'}),
R(170,'Kho vận','Đề nghị nhập kho','Nhập kho 1.200 hộp đựng trang sức từ xưởng','Trần Văn Đức',0,4,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 2 giờ'}),
R(171,'Marketing','Đề nghị thanh toán','Thanh toán hợp đồng thiết kế bộ nhận diện thương hiệu','Đặng Thùy Linh',0,3,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 4 giờ'}),
R(172,'Sản xuất','Đề nghị xuất kho','Xuất 50 sản phẩm mẫu cho buổi chụp hình bộ sưu tập','Phạm Hải Yến',2,5,'Giám đốc sản xuất duyệt','Phan Minh Thành đang giữ','Đang xử lý','Còn 3 giờ',AUTO,'Vừa xong',{auto:'Quá hạn 1 ngày'}),
R(173,'Hành chính','Đặt vé máy bay công tác','Đặt vé khứ hồi HCM–Hà Nội cho đoàn kiểm toán','Đào Thu Trang',1,3,'Trưởng phòng Hành chính duyệt','Lê Quốc Cường đang giữ','Đang xử lý','Còn 1 ngày',AUTO,'Vừa xong',{auto:'Quá hạn 2 ngày'}),
R(174,'Pháp chế','Phê duyệt hợp đồng','Hợp đồng gia công bạc với xưởng Đại Phát','Trần Quốc Bảo',0,6,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 3 ngày'}),
R(175,'Tài chính','Đề nghị tạm ứng','Tạm ứng 20 triệu công tác Nhật Bản tuần sau','Lê Nhật Minh',3,5,'Kế toán trưởng duyệt','Phạm Thu Dung đang giữ','Đang xử lý','Còn 1 ngày','Phạm Thu Dung nhắc tên bạn','2 giờ trước',{f:'Phạm Thu Dung nhắc tên bạn trong PH-0175'}),
R(176,'Nhân sự','Đánh giá thử việc','Đánh giá thử việc nhân viên bán hàng cửa hàng Thủ Đức','Mai Thu Trang',2,4,'Trưởng phòng Nhân sự duyệt','Mai Thu Trang đang giữ','Đang xử lý','Còn 2 ngày','Mai Thu Trang mời bạn xem','1 ngày trước',{f:'Mai Thu Trang mời bạn theo dõi đánh giá thử việc'}),
R(177,'Kinh doanh','Điều chuyển nhân sự','Điều chuyển 2 nhân viên từ Q1 sang showroom Q7','Trần Quốc Bảo',4,6,'Giám đốc khối duyệt','Phan Minh Thành đang giữ','Đang xử lý','Còn 5 giờ','Trần Quốc Bảo gửi phiếu','3 giờ trước'),
R(178,'IT','Báo lỗi máy tính','Máy tính kế toán không kết nối được máy in hóa đơn','Nguyễn Thị Hạnh',1,3,'IT hỗ trợ','Trần Văn Đức đang giữ','Đang xử lý','Còn 4 giờ','Trần Văn Đức đang xử lý','30 phút trước'),
R(179,'Mua sắm','Thanh lý tài sản','Thanh lý 10 máy tính cũ phòng Marketing','Đặng Thùy Linh',2,4,'Kế toán trưởng duyệt','Phạm Thu Dung đang giữ','Đang xử lý','Còn 3 ngày','Đặng Thùy Linh gửi phiếu','1 ngày trước'),
R(180,'Mua sắm','Mua quà tặng đối tác','Mua 20 hộp quà Tết tặng đối tác Hàn Quốc','Hồ Diễm My',0,4,'','','Hoàn tất','—','Bạn đồng ý','2 ngày trước',{f:'Phiếu bạn đã duyệt đã hoàn tất'}),
R(181,'Hành chính','Đặt khách sạn công tác','Đặt 3 phòng khách sạn Hà Nội cho đoàn công tác','Đào Thu Trang',0,3,'','','Từ chối','—','Phạm Thu Dung từ chối','1 ngày trước',{f:'Kế toán từ chối do vượt định mức'}),
R(182,'Pháp chế','Gửi công văn','Trình ký công văn gửi khách hàng về chính sách bảo hành','Ngô Thanh Hoa',1,4,'Trưởng phòng Pháp chế duyệt','Ngô Thanh Hoa đang giữ','Cần bổ sung','Chờ bạn bổ sung','Bạn bình luận','4 giờ trước',{f:'Bạn yêu cầu bổ sung hồ sơ'}),
R(183,'Sản xuất','Đề nghị nhập kho','Nhập kho lô 500 dây chuyền mạ vàng đợt 2','Phạm Hải Yến',0,5,'','','Hoàn tất','—','Nguyễn Thị Hạnh đồng ý','4 ngày trước'),
R(184,'IT','Yêu cầu nâng cấp máy','Nâng RAM và ổ SSD cho 5 máy phòng Thiết kế','Lê Nhật Minh',3,5,'Trưởng bộ phận IT duyệt','Trần Văn Đức đang giữ','Đang xử lý','Còn 2 ngày','Lê Nhật Minh gửi phiếu','5 giờ trước'),
R(185,'Mua sắm','Đề nghị mua thiết bị','Bổ sung 2 máy in màu cho phòng Marketing','Bạn',2,5,'Kế toán trưởng duyệt','Phạm Thu Dung đang giữ','Đang xử lý','Còn 2 ngày','Bạn gửi phiếu','3 giờ trước',{next:['Ngô Thanh Hoa','Lê Quốc Cường']}),
R(186,'Kinh doanh','Đề nghị chiết khấu','Chiết khấu 10% cho chuỗi bán lẻ Vàng Bạc Á Châu','Bạn',3,5,'Giám đốc khối duyệt','Phan Minh Thành đang giữ','Đang xử lý','Còn 1 ngày','Bạn gửi phiếu','2 ngày trước'),
R(187,'Nhân sự','Đề nghị tuyển dụng','Tuyển Kế toán tổng hợp cho văn phòng Bình Dương','Bạn',2,4,'Nhân sự xác nhận định biên','Mai Thu Trang đang giữ','Đang xử lý','Còn 1 ngày','Bạn gửi phiếu','4 giờ trước'),
R(188,'Tài chính','Duyệt ngân sách quý','Duyệt ngân sách quý I/2027 cho khối Kinh doanh','Bạn',0,5,'','','Hoàn tất','—','Phan Minh Thành đồng ý','6 ngày trước'),
R(189,'Mua sắm','Thuê kho bãi','Thuê kho ngoại quan lưu trữ hàng Tết 2 tháng','Bạn',0,4,'','','Từ chối','—','Phạm Thu Dung từ chối','3 ngày trước'),
R(190,'Hành chính','Đặt tiệc nội bộ','Đặt tiệc Tất niên cho khối Kinh doanh (80 khách)','Bạn',0,3,'','','Hoàn tất','—','Ngô Thanh Hoa đồng ý','5 ngày trước'),
R(191,'Pháp chế','Rà soát hợp đồng','Rà soát hợp đồng phân phối độc quyền khu vực miền Tây','Bạn',1,4,'Pháp chế rà soát',ME_U,'Cần bổ sung','Còn 1 ngày','Ngô Thanh Hoa trả lại phiếu','1 ngày trước'),
R(192,'IT','Cấp tài khoản email','Cấp email cho 4 nhân viên mới gia nhập khối Kinh doanh','Bạn',1,3,'Điền thông tin',ME_U,'Nháp','—','Lưu nháp','15 phút trước')
];
const by=n=>DATA.find(t=>t.id===n||t.id==='PH-0'+n);
const LIST={todo:[118,125,139,141,142,143,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,170,171,172,173,174],follow:[130,131,112,122,116,135,119,127,128,175,176,177,178,179,180,181,182,183,184],mine:[112,135,137,127,185,186,187,188,189,190,191,192],done:[125,139,112,122,116,119,128,127,180,183,188,189,190],draft:[192],
  all:[139,118,125,154,152,147,150,130,131,142,141,149,148,112,122,116,135,146,143,119,144,145,153,151,137,127,128,155,156,157,158,159,160,161,162,163,164,165,166,167,168,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]};
const TABS=[['todo','Cần xử lý'],['follow','Theo dõi'],['mine','Phiếu tôi tạo'],['all','Tất cả phiếu']];
const SUB={todo:'Phiếu đang chờ bạn thao tác — ưu tiên theo hạn xử lý',follow:'Thông tin liên quan đến bạn, chỉ cần đọc',mine:'Phiếu bạn đã tạo',all:'Phạm vi xem: Phiếu của phòng Kinh doanh và phiếu bạn tham gia'};
const DEFAULT_HIDE='date holder receive';
const NOTI=[
 ['red','Bạn quá hạn duyệt Chiết khấu 8% cho đại lý Kim Long quý I. Hệ thống đã tự duyệt, phiếu đang chờ Phan Minh Thành duyệt','Quá hạn · Tự duyệt · 08:00 · bạn không duyệt được nữa',1,118],
 ['red','Bạn quá hạn 3 phiếu, hệ thống đã tự duyệt thay','Quá hạn · Tự duyệt · 08:00 · xem ở Cần xử lý › Quá hạn',1,0],
 ['do','Nguyễn Văn An gửi Mua 5 laptop','Chờ bạn duyệt · 16/12 14:20',1,142],
 ['do','Đỗ Hoàng Minh gửi Đổi ca trực cửa hàng Q1','Chờ bạn duyệt · Hôm qua 17:05',0,146],
 ['do','Nguyễn Văn An gửi Tạm ứng tiếp khách','Còn 1 giờ · 07:30',1,141],
 ['info','Phạm Thu Dung nhắc tên bạn trong PH-0131','07:45',1,131],
 ['info','Phiếu của bạn: Kế toán đã góp ý (+1 bình luận)','Hôm qua 16:30',1,135],
 ['info','2 phiếu bạn duyệt đã hoàn tất','Hôm qua',0,0],
 ['info','Trịnh Đăng Khoa nhắc tên bạn trong PH-0130','07:50',1,130],
 ['do','Nguyễn Thị Hạnh gửi Xuất 200 vòng bạc bộ sưu tập Tết','Chờ bạn duyệt · 12 phút trước',1,155],
 ['do','Phạm Hải Yến gửi Cấp 15kg bạc 925 cho lô nhẫn cưới','Chờ bạn duyệt · 1 giờ trước',0,157],
 ['do','Trần Quốc Bảo gửi Rà soát hợp đồng thuê mặt bằng showroom Quận 7','Chờ bạn duyệt · 25 phút trước',1,156],
 ['info','Đặng Thùy Linh mời bạn xem Kế hoạch truyền thông bộ sưu tập Xuân 2027','40 phút trước',1,158]];
/* Chi tiết đầy đủ chỉ có ở PH-0142, đúng như prototype; phiếu khác dùng khung chung. */
const FULL={created:'16/12 · 14:20',ver:'v8',
  fields:[['Tên thiết bị','Laptop Dell Latitude 5450'],['Số lượng','5'],['Đơn giá','25.000.000đ'],['Tổng giá trị','125.000.000đ'],['Lý do','5 nhân sự Sales mới nhận việc ngày 05/01/2027'],['Ngày cần','03/01/2027'],['Mức độ ưu tiên','Bình thường'],['Bộ phận đề nghị','Kinh doanh'],['Loại thiết bị','Laptop'],['Tệp đính kèm','BaoGia_Laptop.pdf']],
  people:[[DEFAULT_USER+' (bạn)','Trưởng phòng Kinh doanh','Đang chờ duyệt','Đã chờ 6 giờ']],
  talk:[['Nguyễn Văn An','16/12 · 14:25','Chị xem giúp em, team mới vào ngày 5/1 cần máy gấp ạ.'],['Phạm Thu Dung','17/12 · 07:40','@Trần Thị Bình Báo giá đã gồm VAT. Ngân sách thiết bị Q4 còn đủ chi khoản này.']],
  log:[['Nguyễn Văn An','tạo phiếu từ Mẫu Đề nghị mua thiết bị · BRD v8','16/12 · 14:20'],['Nguyễn Văn An','gửi phiếu tại bước Điền thông tin','16/12 · 14:20'],['Hệ thống','Ưu tiên khẩn? Không → Kế toán trưởng duyệt','16/12 · 14:20'],['Phạm Thu Dung','đồng ý · Kế toán trưởng duyệt','17/12 · 07:40'],['Nguyễn Văn An','bình luận','16/12 · 14:25'],['Phạm Thu Dung','bình luận, nhắc @Trần Thị Bình','17/12 · 07:40'],[DEFAULT_USER,'đang giữ bước Trưởng phòng Kinh doanh duyệt','']]};

const DEFAULT_FOLLOWERS=['Trần Vy','Bùi Tâm','Hà My','Tô Khoa','Mai Trang','Đỗ Phúc','Võ Lan','Đỗ Minh'];
const followerPeople=['Nguyễn Văn An','Phạm Thu Dung','Ngô Thanh Hoa','Lê Quốc Cường','Phan Minh Thành','Trần Thị Bình','Đỗ Hoàng Minh','Võ Ngọc Lan','Hồ Diễm My','Bùi Anh Tuấn','Lâm Thảo Vy',...DEFAULT_FOLLOWERS];
const readHpFiles=files=>Promise.all([...files].map(f=>new Promise(res=>{if(f.size>1500000){res({name:f.name,size:f.size,type:f.type||''});return}const r=new FileReader();r.onload=()=>res({name:f.name,size:f.size,type:f.type||'',data:r.result});r.onerror=()=>res({name:f.name,size:f.size,type:f.type||''});r.readAsDataURL(f)})));
const followersOf=t=>t.followers??(t.id==='PH-0142'?DEFAULT_FOLLOWERS:[]);
const S={tab:'todo',due:'',status:'',sort:'sla',group:'',tpl:'',q:'',open:null,step:0,side:'talk',noti:null,read:new Set(),sel:new Set(),hide:DEFAULT_HIDE};
/* Phiếu phải mở ra đọc, không duyệt chung. Danh sách đặt tạm, chờ BA quy định. */
const RISK={'PH-0142':'Tiền lớn (125 triệu)','PH-0150':'Đổi giá bán','PH-0156':'Hợp đồng > 500 triệu','PH-0162':'Chi 180 triệu ngoài ngân sách','PH-0164':'Chiết khấu trên 10%'};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hours=t=>{const m=/(Còn|Quá hạn) (\d+) (giờ|ngày)/.exec(sla(t));return m?(m[1]==='Còn'?1:-1)*m[2]*(m[3]==='ngày'?24:1):9999};
const ago=t=>{const m=/(\d+) (phút|giờ|ngày)/.exec(t.ago);return m?m[1]*({'phút':1,'giờ':60,'ngày':1440}[m[2]]):0};
const isAuto=t=>S.tab==='todo'&&t.auto;
const sla=t=>isAuto(t)?t.auto:t.sla;
const status=t=>isAuto(t)?'Đã tự duyệt':t.status;
const isBranchActive=t=>!!(t.real&&t.branches&&t.branches.length);
const mine=t=>t.real?(isBranchActive(t)?t.branches.some(b=>!b.done&&b.holder===ME):(t.holder===ME_U&&(t.status==='Đang xử lý'||t.status==='Cần bổ sung'))):(ME===DEFAULT_USER&&t.holder===ME_U&&t.status==='Đang xử lý');
const dueOf=t=>{const h=hours(t);return h<0?'late':h<=3?'soon':'ok'};
const tone=s=>/Quá hạn|Từ chối|Chờ bạn/.test(s)?'red':/tự duyệt|Cần bổ sung|Còn [123] giờ/.test(s)?'amb':/Đang/.test(s)?'blue':/Hoàn tất|Đã xong/.test(s)?'green':'gray';
const tag=s=>s==='—'?'<span class="mu">—</span>':`<span class="hp-tag ${tone(s)}">${esc(s)}</span>`;
const processedRows=()=>DATA.filter(t=>(t.real||ME===DEFAULT_USER)&&myHandled(t));
const tabRows=()=>S.tab==='processed'?processedRows():LIST[S.tab].map(by).filter(t=>(t.real||ME===DEFAULT_USER)&&(S.tab!=='todo'||mine(t)||t.auto)); // duyệt xong thì rời Cần xử lý
const canBatch=t=>S.tab==='todo'&&mine(t)&&t.status==='Đang xử lý'&&!t.need&&!RISK[t.id]&&!isBranchActive(t);
const dataOf=t=>t.data||(t.data={talk:t.id==='PH-0142'?[...FULL.talk]:[],log:t.id==='PH-0142'?[...FULL.log]:[[t.creator,'tạo phiếu từ Mẫu '+t.tpl,''],['',t.upd,t.ago]]});
const todoCount=()=>LIST.todo.map(by).filter(mine).length;
const ava=(name,i)=>`<i class="hp-ava" style="background:hsl(${[...name].reduce((a,c)=>a+c.charCodeAt(0),i||0)*47%360} 45% 42%)">${esc(name.replace(' (bạn)','').split(' ').slice(-2).map(w=>w[0]).join(''))}</i>`;
const opts=(list,sel)=>list.map(([v,l])=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(l)}</option>`).join('');
const uniq=(rows,k)=>[...new Set(rows.map(t=>t[k]))].sort().map(v=>[v,v+' ('+rows.filter(t=>t[k]===v).length+')']);

const searchCells=t=>{const a=S.scope?[t[S.scope]]:[t.id,t.title,t.creator,t.group,t.tpl,misaStatus(t)[0],t.step||'',holderOf(t),dateOf(t),S.tab==='todo'?deadlineDate(sla(t)):'',receiversOf(t).join(', ')];return a.map(x=>flFold(String(x??'')))};
function visible(){
  const q=flFold(S.q.trim()),many=(S.multi||[]).map(flFold);
  const hit=t=>{const cs=searchCells(t);return (!q||cs.some(c=>S.qmode==='exact'?c===q:c.includes(q)))&&(!many.length||cs.some(c=>many.includes(c)))};
  return tabRows().filter(t=>(!S.due||S.tab!=='todo'||dueOf(t)===S.due)&&match(t)&&hit(t))
    .sort(S.sorts?.length?bySorts:(S.tab==='all'||S.tab==='processed')?(a,b)=>ago(a)-ago(b):(a,b)=>hours(a)-hours(b));
}
const filterActive=()=>!!(S.q.trim()||S.multi?.length||S.conds?.length);
const autoShown=()=>S.autoOpen||S.due==='late';
const viewRows=()=>{const all=visible();if(S.tab!=='todo')return all;const auto=all.filter(t=>t.auto);return autoShown()||(filterActive()&&auto.length)?all:all.filter(t=>!t.auto)};
const emptyHtml=()=>{const q=S.q.trim(),active=!!(q||S.multi?.length||S.due||S.conds?.length);if(!active)return `<div class="hp-empty"><b>${S.tab==='todo'?(ME===DEFAULT_USER?'Bạn đã xử lý hết':'Không có phiếu nào đang chờ bạn'):S.tab==='processed'?'Bạn chưa xử lý phiếu nào.':'Chưa có phiếu nào'}</b></div>`;const parts=[q?`từ khóa “${esc(q)}”`:'',S.multi?.length?`${S.multi.length} giá trị tìm kiếm`:'',S.conds?.length?`${S.conds.length} điều kiện lọc`:'',S.due?'mốc hạn đang chọn':''].filter(Boolean).join(' + ');return `<div class="hp-empty"><b>Không có phiếu khớp bộ lọc</b><p>Đang lọc theo ${esc(parts)}. Thử bỏ bớt hoặc xóa bộ lọc.</p><button class="btn btn-secondary" data-do="clear">Xóa bộ lọc</button></div>`};
const pg={page:0,size:50};
window.hsPager=(k,v)=>{pg[k]=+v;S.sel.clear();render()};
DATA.forEach(t=>{if(/01(46|47|48|49|51)$/.test(t.id))t.seen=true}); /* demo: vài phiếu đã mở sẵn */
/* mỗi người một bộ lọc riêng; shortcut: lưu ở trình duyệt, hệ thống thật thì lưu theo tài khoản trên server */
const VKEY='workspace-hp-views',VF={tab:'todo',status:'',group:'',tpl:'',due:'',q:'',multi:null,qmode:'',scope:'',conds:[],match:'all',sorts:[],g1:'',g2:'',hide:'',colors:[]};
let views=[];try{views=JSON.parse(localStorage.getItem(VKEY))||[]}catch(e){}
const saveViews=()=>localStorage.setItem(VKEY,JSON.stringify(views));
const addView=()=>{const i=document.getElementById('hp-vname'),name=i.value.trim();if(!name){i.focus();return}
  const v={name};S.viewName=name;S.pop=null;Object.keys(VF).forEach(k=>v[k]=structuredClone(S[k]??VF[k]));views=[...views.filter(x=>x.name!==name),v];saveViews();render()};
const ic=(body,box='0 0 20 20')=>`<svg width="16" height="16" viewBox="${box}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const mat=d=>`<svg width="16" height="16" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const ICO={
  filter:ic('<path d="M2.126 5.399l5.33 4.619c.169.147.254.22.315.309.054.079.093.166.118.258.027.104.027.216.027.44v5.49c0 .33 0 .495.07.6a.417.417 0 00.262.177c.123.026.276-.035.582-.158l2.834-1.133c.151-.06.227-.091.282-.141a.417.417 0 00.11-.163c.027-.07.027-.152.027-.315v-4.357c0-.224 0-.336.027-.44a.833.833 0 01.118-.258c.061-.089.145-.162.315-.309l5.33-4.619c.169-.147.254-.22.314-.309a.833.833 0 00.118-.258c.028-.104.028-.216.028-.44v-.558c0-.467 0-.7-.091-.878a.833.833 0 00-.364-.364c-.179-.091-.412-.091-.879-.091H3c-.467 0-.7 0-.878.091a.833.833 0 00-.364.364c-.091.178-.091.411-.091.878v.558c0 .224 0 .336.027.44.024.092.064.179.118.258.061.089.146.162.315.309z"/>'),
  sort:mat('m208-380-23.85 68.27Q180-301 171-294.5t-21 6.5q-20 0-31-16.5t-4-34.5l116-308q4.75-11 14.26-18 9.5-7 21.86-7h28.51q12.36 0 21.87 7 9.5 7 14.31 18.46l116.45 308.4Q455-320 444.5-304T414-288q-12 0-22-7.21T378-313l-23-67H208Zm23-66h100l-48-143h-4l-48 143Zm390 89h161q14.17 0 24.08 9.88 9.92 9.88 9.92 24t-10 24.62Q796-288 781.55-288H558.11q-9.63 0-16.37-6.71T535-311v-37q0-6.3 2-12.15 2-5.85 6-10.85l187-232H578.39Q564-603 554-613.5t-10-24.62q0-14.12 10.5-24t24.81-9.88H791.1q9.54 0 16.22 6.71T814-649v37q0 6.3-2 12.15-2 5.85-6 10.85L621-357ZM382-744q-6 0-9-5t2.16-10.16L467-851q5-5 13-5t13 5l91.84 91.84Q590-754 587-749t-9 5H382Zm85 635-91.84-91.84Q370-206 373-211t9-5h196q6 0 9 5t-2.16 10.16L493-109q-5 5-13 5t-13-5Z'),
  group:mat('M323.79-288q15.21 0 25.71-10.29t10.5-25.5q0-15.21-10.29-25.71t-25.5-10.5q-15.21 0-25.71 10.29t-10.5 25.5q0 15.21 10.29 25.71t25.5 10.5Zm0-156q15.21 0 25.71-10.29t10.5-25.5q0-15.21-10.29-25.71t-25.5-10.5q-15.21 0-25.71 10.29t-10.5 25.5q0 15.21 10.29 25.71t25.5 10.5Zm0-156q15.21 0 25.71-10.29t10.5-25.5q0-15.21-10.29-25.71t-25.5-10.5q-15.21 0-25.71 10.29t-10.5 25.5q0 15.21 10.29 25.71t25.5 10.5ZM468-288h168q15.3 0 25.65-10.29Q672-308.58 672-323.79t-10.35-25.71Q651.3-360 636-360H468q-15.3 0-25.65 10.29Q432-339.42 432-324.21t10.35 25.71Q452.7-288 468-288Zm0-156h168q15.3 0 25.65-10.29Q672-464.58 672-479.79t-10.35-25.71Q651.3-516 636-516H468q-15.3 0-25.65 10.29Q432-495.42 432-480.21t10.35 25.71Q452.7-444 468-444Zm0-156h168q15.3 0 25.65-10.29Q672-620.58 672-635.79t-10.35-25.71Q651.3-672 636-672H468q-15.3 0-25.65 10.29Q432-651.42 432-636.21t10.35 25.71Q452.7-600 468-600ZM216-144q-29.7 0-50.85-21.15Q144-186.3 144-216v-528q0-29.7 21.15-50.85Q186.3-816 216-816h528q29.7 0 50.85 21.15Q816-773.7 816-744v528q0 29.7-21.15 50.85Q773.7-144 744-144H216Zm0-72h528v-528H216v528Zm0-528v528-528Z'),
  view:mat('m435-343.56 7 31.56q2.37 10.84 10.66 17.42Q460.95-288 472-288h15q11.2 0 19.6-6.5Q515-301 517-312l8-32q14-5 26.5-11.5T575-372l32 9q11 3 20.38-1.05Q636.75-368.1 642-377l8-13q5-9 3.5-19.5T644-428l-23-22q2-13 3-29.5t-2-29.5l22-21q8-8 9.5-18.5T650-568l-8-13q-5-9-15-13.5t-20-1.5l-31 9q-11-10-24-17t-27-12.29L518-647q-2-11-11-18t-20.45-7h-13.1Q462-672 453-665t-11 18l-7 30.55Q421-611 408-604q-13 7-24 17l-30-9q-11-3-21 1t-15 14l-8 12q-5 10-3.5 20.5T316-530l23 21q-3 14-3 29.5t3 29.5l-23 22q-8 8-9.5 18t3.67 20.42l6.66 13.03Q322-367 332.5-363t21.5 1l31-10q11 9 23.5 16t26.5 12.44ZM479.79-408Q450-408 429-429.21t-21-51Q408-510 429.21-531t51-21Q510-552 531-530.79t21 51Q552-450 530.79-429t-51 21ZM216-144q-29.7 0-50.85-21.15Q144-186.3 144-216v-528q0-29.7 21.15-50.85Q186.3-816 216-816h528q29.7 0 50.85 21.15Q816-773.7 816-744v528q0 29.7-21.15 50.85Q773.7-144 744-144H216Zm0-72h528v-528H216v528Zm0-528v528-528Z'),
  search:ic('<path d="M17.5 17.5l-2.917-2.917M16.667 9.583a7.083 7.083 0 11-14.167 0 7.083 7.083 0 0114.167 0z"/>'),
  gear:ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"/>','0 0 24 24'),
  refresh:ic('<path d="M18.333 8.333s-1.67-2.276-3.028-3.634A7.5 7.5 0 1017.207 12.083M13.333 8.333h5v-5"/>'),
  down:ic('<path d="M21 15v1.2c0 1.68 0 2.52-.327 3.162a3 3 0 01-1.311 1.311C18.72 21 17.88 21 16.2 21H7.8c-1.68 0-2.52 0-3.162-.327a3 3 0 01-1.311-1.311C3 18.72 3 17.88 3 16.2V15M7 10l5 5 5-5M12 15V3"/>','0 0 24 24'),
  more:ic('<path d="M13 12a1 1 0 11-2 0 1 1 0 012 0zM20 12a1 1 0 11-2 0 1 1 0 012 0zM6 12a1 1 0 11-2 0 1 1 0 012 0z"/>','0 0 24 24'),
  chev:ic('<path d="M5 7.5l5 5 5-5"/>'),
  x:ic('<path d="M18 6L6 18M6 6l12 12"/>','0 0 24 24')};
const pop=(key,label,icon,body,{on,text=''}={})=>`<span class="hp-pop-wrap"><button class="hp-tool${on?' on':''}${text?' txt':''}" data-pop="${key}" aria-expanded="${S.pop===key}" aria-label="${label}" title="${label}">${icon}${text}</button>${S.pop===key?`<div class="hp-pop${['cols','views','more'].includes(key)?'':' left'}" role="dialog" aria-label="${label}">${body()}</div>`:''}</span>`;
const FIELDS=[['id','Mã phiếu'],['title','Tên phiếu'],['creator','Người tạo'],['group','Nhóm Mẫu'],['tpl','Mẫu'],['status','Trạng thái']];
const OPS=[['has','Chứa'],['nothas','Không chứa'],['eq','Bằng'],['ne','Không bằng'],['start','Bắt đầu bằng'],['end','Kết thúc bằng'],['in','Thuộc một trong'],['nin','Không thuộc'],['empty','Trống'],['full','Không trống']];
const SORTS=[['sla','Hạn xử lý'],['id','Mã phiếu'],['title','Tên phiếu'],['creator','Người tạo'],['tpl','Mẫu'],['upd','Ngày tạo'],['status','Trạng thái phiếu'],['step','Bước'],['holder','Người thực hiện'],['group','Nhóm Mẫu']];
const COLORS=[['red','Đỏ','#fdeceb'],['amb','Vàng','#fff4d6'],['grn','Xanh lá','#e5f4ec'],['blue','Xanh dương','#e6f0fc']];
const noVal=c=>c.op==='empty'||c.op==='full', ready=c=>noVal(c)||!!String(c.v||'').trim();
const test=(t,c)=>{const xs=(c.f==='status'?[misaStatus(t)[0],t.status||'']:[t[c.f]??'']).map(x=>flFold(String(x))),v=flFold(String(c.v||'').trim()),list=v.split(',').map(y=>y.trim()).filter(Boolean);
  return {has:()=>xs.some(x=>x.includes(v)),nothas:()=>xs.every(x=>!x.includes(v)),eq:()=>xs.some(x=>x===v),ne:()=>xs.every(x=>x!==v),start:()=>xs.some(x=>x.startsWith(v)),end:()=>xs.some(x=>x.endsWith(v)),in:()=>xs.some(x=>list.includes(x)),nin:()=>xs.every(x=>!list.includes(x)),empty:()=>xs.every(x=>!x),full:()=>xs.some(x=>!!x)}[c.op]()};
const match=t=>!S.conds?.length||S.conds[S.match==='any'?'some':'every'](c=>test(t,c));
const sortKey=(t,k)=>k==='sla'?hours(t):k==='upd'?ago(t):k==='status'?misaStatus(t)[0]:k==='step'?stepProgress(t).label:k==='holder'?holderOf(t):String(t[k]||'');
const bySorts=(a,b)=>{for(const x of S.sorts){const p=sortKey(a,x.f),q=sortKey(b,x.f),d=typeof p==='number'?(p>q?1:p<q?-1:0):p.localeCompare(q,'vi');if(d)return x.dir==='desc'?-d:d}return 0};
const colorOf=t=>(S.colors||[]).find(c=>ready(c)&&test(t,c))?.color;
const openPop=key=>{if(S.pop===key){S.pop=null;return}S.pop=key;S.colq='';S.draft=structuredClone({conds:S.conds||[],match:S.match||'all',sorts:S.sorts||[],g1:S.g1||'',g2:S.g2||'',colors:S.colors||[],fmt:'xls',scope:'filtered',cols:'shown'})};
const head=(title,key,extra='')=>`<div class="hp-pop-h"><b>${title}</b><span class="sp"></span>${extra}<button class="hp-sbtn" data-pop="${key}" aria-label="Đóng">${ICO.x}</button></div>`;
const sel=(attr,list,v,label)=>`<select ${attr} aria-label="${label}">${opts(list,v)}</select>`;
const fieldVals=f=>[...new Set(tabRows().map(t=>f==='status'?misaStatus(t)[0]:String(t[f]??'')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'vi'));
const condRows=(kind,list)=>list.map((c,i)=>`<div class="hp-cond">${sel(`data-d="${kind}:${i}:f"`,FIELDS,c.f,'Cột')}${sel(`data-d="${kind}:${i}:op"`,OPS,c.op,'Phép so sánh')}${noVal(c)?'<span></span>':`<input class="fl-in" data-d="${kind}:${i}:v" list="hp-dl-${kind}-${i}" value="${esc(c.v||'')}" placeholder="${c.op==='in'||c.op==='nin'?'Cách nhau dấu phẩy':'Giá trị'}" aria-label="Giá trị"><datalist id="hp-dl-${kind}-${i}">${fieldVals(c.f).map(v=>`<option value="${esc(v)}"></option>`).join('')}</datalist>`}${kind==='colors'?sel(`data-d="colors:${i}:color"`,COLORS.map(x=>[x[0],x[1]]),c.color,'Màu'):''}<button class="hp-sbtn" data-del="${kind}:${i}" aria-label="Xóa điều kiện">${ICO.x}</button></div>`).join('');
const filterBody=()=>{const d=S.draft;return head('Lọc bản ghi','filters','')+(d.conds.length>1?sel('data-d="match"',[['all','Tất cả điều kiện'],['any','Một trong các điều kiện']],d.match,'Cách ghép điều kiện'):'')+(d.conds.length?condRows('conds',d.conds):'<small>Chưa có điều kiện lọc.</small>')+`<div><button class="hp-add" data-add="conds">＋ Thêm điều kiện</button></div><div class="hp-pop-f"><button class="hp-add" data-do="freset">Đặt lại</button><span class="sp"></span><button class="hp-add" data-pop="filters">Hủy</button><button class="btn btn-primary" data-do="fapply" ${d.conds.every(ready)?'':'disabled'}>Áp dụng</button></div>`};
const sortBody=()=>{const d=S.draft;return head('Sắp xếp nhiều cột','sort')+(d.sorts.length?d.sorts.map((x,i)=>`<div class="hp-cond sort"><span>${i+1}</span>${sel(`data-d="sorts:${i}:f"`,SORTS,x.f,'Cột sắp xếp')}${sel(`data-d="sorts:${i}:dir"`,[['asc','Tăng dần'],['desc','Giảm dần']],x.dir,'Chiều')}<button class="hp-sbtn" data-del="sorts:${i}" aria-label="Xóa cột sắp xếp">${ICO.x}</button></div>`).join(''):'<small>Chưa có sắp xếp.</small>')+`<div><button class="btn btn-secondary" data-add="sorts">＋ Thêm cột sắp xếp</button></div><div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-do="sreset">Đặt lại</button><button class="btn btn-primary" data-do="sapply">Áp dụng</button></div>`};
const groupBody=()=>{const d=S.draft,list=[['','Không nhóm'],['group','Nhóm Mẫu'],['tpl','Mẫu'],['creator','Người tạo'],['status','Trạng thái']];return head('Nhóm dữ liệu','group')+[1,2].map(n=>`<label>Cấp ${n}${sel(`data-d="g${n}"`,list,d['g'+n],'Cấp '+n)}</label>`).join('')+`<div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-do="gopen">Mở tất cả</button><button class="btn btn-secondary" data-do="gclose">Thu tất cả</button><button class="btn btn-primary" data-do="gapply">Áp dụng</button></div>`};
const hidden=()=>(S.hide||'').split(' ').filter(Boolean);
const COL_META={id:[44,'ID','Mã phiếu'],title:[340,'Tiêu đề','Tiêu đề'],who:[148,'Người tạo','Người tạo'],date:[122,'Ngày tạo','Ngày tạo'],status:[124,'Trạng thái phiếu','Trạng thái phiếu'],step:[218,'Bước','Bước'],holder:[128,'Người thực hiện','Người thực hiện'],deadline:[140,'Hạn xử lý','Hạn xử lý'],receive:[150,'Tiếp nhận','Tiếp nhận'],actions:[80,'Thao tác',null],tpl:[160,'Quy trình','Mẫu'],group:[140,'Nhóm quy trình','Nhóm Mẫu']};
const COL_SORT={id:'id',title:'title',who:'creator',date:'upd',status:'status',step:'step',holder:'holder',deadline:'sla',tpl:'tpl',group:'group'};
const layoutCols=()=>S.tab==='todo'?['id','title','who','date','status','step','holder','deadline','receive','actions']:['id','title','status','step','tpl','group','who','date','holder','receive','actions'];
const fixedCols=['id','title','actions'];
const optCols=()=>layoutCols().filter(k=>!fixedCols.includes(k));
const shownCols=()=>layoutCols().filter(k=>fixedCols.includes(k)||!hidden().includes(k));
const GROUP_LABELS={group:'Nhóm Mẫu',tpl:'Mẫu',creator:'Người tạo',status:'Trạng thái phiếu'};
const fieldLabel=Object.fromEntries(FIELDS),opLabel=Object.fromEntries(OPS),sortLabel=Object.fromEntries(SORTS);
const activeChips=()=>{const out=[],q=S.q.trim();if(q){const ex=[S.qmode==='exact'?'khớp chính xác':'',S.scope?'trong '+((FIELDS.find(f=>f[0]===S.scope)||[S.scope,S.scope])[1]):''].filter(Boolean).join(', ');out.push({k:'q',label:`Tìm “${q}”${ex?' · '+ex:''}`,title:q})}if(S.multi?.length)out.push({k:'multi',label:`${S.multi.length} giá trị tìm kiếm`,title:S.multi.join(', ')});(S.conds||[]).forEach((c,i)=>{const fl=fieldLabel[c.f]||c.f,ol=opLabel[c.op]||c.op,val=noVal(c)?'':` ${String(c.v||'').trim()}`;out.push({k:'cond:'+i,label:`${fl}: ${ol}${val}`,title:`${fl}: ${ol}${val}`})});if(S.sorts?.length)out.push({k:'sort',label:'Sắp xếp: '+S.sorts.map(x=>`${sortLabel[x.f]||x.f} ${x.dir==='desc'?'↓':'↑'}`).join(', ')});if(S.g1||S.g2)out.push({k:'group',label:'Gom nhóm: '+[S.g1,S.g2].filter(Boolean).map(k=>GROUP_LABELS[k]||k).join(' › ')});if(S.colors?.length)out.push({k:'colors',label:`Tô màu: ${S.colors.length} quy tắc`});return out};
const appliedBar=()=>{const chips=activeChips();if(!chips.length)return '';return `<div class="hp-applied" role="region" aria-label="Đang áp dụng"><span class="hp-applied-h">Đang áp dụng:</span><div class="hp-applied-chips">${chips.map(c=>`<button type="button" class="hp-chip-x" data-chip="${esc(c.k)}" title="${esc(c.title||c.label)}" aria-label="Bỏ ${esc(c.label)}">${esc(c.label)}<b aria-hidden="true">×</b></button>`).join('')}</div><span class="sp"></span><span class="hp-applied-count" role="status" aria-live="polite">${viewRows().length} phiếu</span><button type="button" class="hp-applied-clear" data-clearchips="1" title="Xóa tìm kiếm, bộ lọc, sắp xếp, gom nhóm và tô màu">Xóa tất cả</button></div>`};
const eye=off=>ic(off?'<path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6 0 10 7 10 7a18 18 0 01-3.3 4M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7a10 10 0 004-.8"/>':'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>','0 0 24 24');
const colRows=()=>layoutCols().filter(k=>flFold(COL_META[k][1]).includes(flFold(S.colq||''))).map(k=>{const label=COL_META[k][1],fixed=fixedCols.includes(k),off=!fixed&&hidden().includes(k);return `<div class="hp-colrow${off?' off':''}"><i>T</i><span>${label}</span><button class="hp-sbtn" data-eye="${k}" ${fixed?'disabled':''} aria-label="${fixed?'Cột '+label+' luôn hiển thị':(off?'Hiện':'Ẩn')+' cột '+label}" title="${fixed?'Luôn hiển thị':''}">${eye(off)}</button></div>`}).join('');
const colsBody=()=>head('Quản lý cột','cols')+`<input class="fl-in" id="hp-colq" placeholder="Tìm tên cột" aria-label="Tìm tên cột" value="${esc(S.colq||'')}"><small>${shownCols().length} / ${layoutCols().length} cột đang hiển thị</small><div id="hp-cols">${colRows()}</div><div class="hp-pop-f"><button class="hp-add" data-do="colall">Hiện tất cả</button></div>`;
const viewRow=(label,i)=>`<button class="hp-opt" data-view="${i}">${ICO.view}<span>${label}</span>${(S.viewName||'')===(i<0?'':views[i].name)?'<b>✓</b>':''}</button>`;
const viewsBody=()=>viewRow('Mặc định',-1)+views.map((v,i)=>viewRow(esc(v.name),i)).join('')+`<hr><button class="hp-opt" data-pop="vnew">＋ <span>Tạo chế độ xem</span></button><button class="hp-opt" data-pop="vman">${ICO.gear}<span>Quản lý chế độ xem</span></button><button class="hp-opt" data-view="-1">${ICO.refresh}<span>Khôi phục chế độ xem mặc định</span></button>`;
const vnewBody=()=>head('Tạo chế độ xem','vnew')+`<label>Tên chế độ xem<input id="hp-vname" class="fl-in" maxlength="40" placeholder="Ví dụ: Mua sắm gấp"></label><div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-pop="vnew">Hủy</button><button class="btn btn-primary" data-do="vsave">Lưu</button></div>`;
const vmanBody=()=>head('Quản lý chế độ xem','vman')+(views.length?views.map((v,i)=>`<div class="hp-colrow"><span>${esc(v.name)}</span><button class="hp-sbtn" data-vdel="${i}" aria-label="Xóa ${esc(v.name)}">${ICO.x}</button></div>`).join(''):'<small>Chưa có chế độ xem nào.</small>');
const radio=(key,v,label,note,off)=>`<label class="hp-check"><input type="radio" name="hp-${key}" data-d="${key}" value="${v}" ${S.draft[key]===v?'checked':''} ${off?'disabled':''}> ${label}<em>${note||''}</em></label>`;
const exportRows=scope=>scope==='all'?tabRows():scope==='picked'?tabRows().filter(t=>S.sel.has(t.id)):viewRows();
const exportBody=()=>head('Xuất dữ liệu','export')+`<small>Định dạng</small>${radio('fmt','xls','Excel (.xls)')}${radio('fmt','csv','CSV (.csv)')}<small>Phạm vi dữ liệu</small>${radio('scope','filtered','Dữ liệu đã lọc',viewRows().length+' bản ghi')}${radio('scope','picked','Bản ghi đã chọn',S.sel.size+' bản ghi',!S.sel.size)}${radio('scope','all','Toàn bộ dữ liệu được phép xuất',tabRows().length+' bản ghi')}<small>Cột dữ liệu</small>${radio('cols','shown','Các cột đang hiển thị')}${radio('cols','every','Tất cả cột được phép xuất')}<div class="hp-pop-f"><span class="sp"></span><button class="btn btn-primary" data-do="exrun">Xuất ${S.draft.fmt==='csv'?'CSV':'Excel'}</button></div>`;
const runExport=()=>{const d=S.draft;
  const keys=d.cols==='every'?['id','title','group','tpl','who','date','status','step','holder','deadline','receive']:shownCols().filter(k=>k!=='actions');
  const labels={id:'Mã phiếu',title:'Tiêu đề',group:'Nhóm Mẫu',tpl:'Mẫu',who:'Người tạo',date:'Ngày tạo',status:'Trạng thái phiếu',step:'Bước',holder:'Người thực hiện',deadline:'Hạn xử lý',receive:'Tiếp nhận'};
  const vals={id:t=>t.id,title:t=>t.title,group:t=>t.group,tpl:t=>t.tpl,who:t=>t.creator,date:t=>dateOf(t),status:t=>misaStatus(t)[0],step:t=>`${stepProgress(t).n}/${stepProgress(t).total} ${stepProgress(t).label}`,holder:t=>holderOf(t),deadline:t=>deadlineDate(sla(t)),receive:t=>receiversOf(t).join(', ')||'—'};
  const cols=keys.map(k=>[k,labels[k],vals[k]]);
  const safe=v=>/^[=+\-@]/.test(v=String(v))?"'"+v:v, rows=[cols.map(c=>c[1]),...exportRows(d.scope).map(t=>cols.map(c=>safe(c[2](t))))];
  const csv=d.fmt==='csv',body=csv?'\ufeff'+rows.map(r=>r.map(v=>'"'+v.replace(/"/g,'""')+'"').join(',')).join('\n'):'\ufeff<meta charset="utf-8"><table>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table>';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:csv?'text/csv':'application/vnd.ms-excel'}));a.download='phieu.'+d.fmt;a.click();URL.revokeObjectURL(a.href);S.pop=null;showToast('Đã xuất '+(rows.length-1)+' phiếu')};
const colorBody=()=>{const d=S.draft;return head('Tô màu theo điều kiện','color')+(d.colors.length?condRows('colors',d.colors):'<small>Chưa có quy tắc tô màu.</small>')+`<div><button class="hp-add" data-add="colors">＋ Thêm quy tắc</button></div><div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-pop="color">Hủy</button><button class="btn btn-primary" data-do="capply" ${d.colors.every(ready)?'':'disabled'}>Áp dụng</button></div>`};
const moreBody=()=>'<button class="hp-opt" data-pop="color">'+ic('<path d="M3 12l9-9h9v9l-9 9z"/><path d="M16 8h.01"/>','0 0 24 24')+'<span>Tô màu theo điều kiện</span></button><button class="hp-opt" data-do="treset">'+ic('<path d="M8 4v16M16 4v16"/>','0 0 24 24')+'<span>Khôi phục cấu hình bảng</span></button><button class="hp-opt" data-do="readall">✓<span>Đánh dấu đã đọc tất cả</span></button>';
const panel=(keys,label,icon,bodies,{on,text=''}={})=>`<span class="hp-pop-wrap"><button class="hp-tool${on?' on':''}${text?' txt':''}" data-pop="${keys[0]}" aria-expanded="${keys.includes(S.pop)}" aria-label="${label}" title="${label}">${icon}${text}</button>${keys.includes(S.pop)?`<div class="hp-pop ${S.pop}${S.pop==='filters'?' left':''}" role="dialog" aria-label="${label}">${bodies[S.pop]()}</div>`:''}</span>`;
const toolbarOld=()=>`<div class="hp-toolbar">${panel(['filters'],'Bộ lọc',ICO.filter,{filters:filterBody},{on:S.conds?.length,text:S.conds?.length?' '+S.conds.length:''})}${panel(['sort'],'Sắp xếp',ICO.sort,{sort:sortBody},{on:S.sorts?.length})}${panel(['group'],'Nhóm dữ liệu',ICO.group,{group:groupBody},{on:S.g1||S.g2})}<i class="vr"></i>
    <span class="hp-pop-wrap"><span class="hp-search">${ICO.search}${S.multi?.length?`<button class="hp-chip" data-pop="multi">${S.multi.length} giá trị ${ICO.chev}</button>`:''}<input id="hp-q" placeholder="Tìm kiếm theo ID, tiêu đề phiếu" aria-label="Tìm phiếu" value="${esc(S.q)}">${S.q||S.multi?.length?`<button class="hp-sbtn" data-do="qclear" aria-label="Xóa tìm kiếm" title="Xóa tìm kiếm">${ICO.x}</button>`:''}<button class="hp-sbtn" data-pop="sopt" aria-expanded="${S.pop==='sopt'}" aria-label="Tùy chọn tìm kiếm" title="Tùy chọn tìm kiếm">${ICO.more}</button></span>${S.pop==='sopt'?`<div class="hp-pop sopt" role="dialog" aria-label="Tùy chọn tìm kiếm"><div class="hp-pop-h"><b>Tùy chọn tìm kiếm</b><button class="hp-sbtn" data-pop="sopt" aria-label="Đóng">${ICO.x}</button></div><small>Chế độ tìm kiếm</small>${[['','Chứa từ khóa'],['exact','Khớp chính xác']].map(([v,l])=>`<label class="hp-check"><input type="radio" name="hp-qmode" data-opt="qmode" value="${v}" ${(S.qmode||'')===v?'checked':''}> ${l}</label>`).join('')}<div><button class="btn btn-secondary" data-pop="multi">Tìm kiếm nhiều giá trị</button></div><label>Phạm vi tìm kiếm<select data-opt="scope">${opts([['','Tất cả cột hiển thị'],['id','Mã phiếu'],['title','Tên phiếu'],['creator','Người tạo']],S.scope||'')}</select></label><small>Nhiều giá trị luôn khớp chính xác.</small></div>`:''}${S.pop==='multi'?`<div class="hp-pop sopt" role="dialog" aria-label="Tìm kiếm nhiều giá trị"><div class="hp-pop-h"><b>Tìm kiếm nhiều giá trị</b><button class="hp-sbtn" data-pop="multi" aria-label="Đóng">${ICO.x}</button></div><label>Mỗi dòng một giá trị (mã, tên phiếu hoặc người tạo)<textarea id="hp-multi" class="fl-in" rows="5">${esc((S.multi||[]).join('\n'))}</textarea></label><div class="hp-pop-f"><button class="btn btn-secondary" data-do="qclear">Đặt lại</button><span class="sp"></span><button class="btn btn-primary" data-do="mapply">Áp dụng</button></div></div>`:''}</span><span class="sp"></span>
    ${panel(['cols'],'Quản lý cột',ICO.gear,{cols:colsBody},{on:S.hide})}${panel(['views','vnew','vman'],'Chế độ xem',ICO.view,{views:viewsBody,vnew:vnewBody,vman:vmanBody},{text:` <span>${esc(S.viewName||'Mặc định')}</span> ${ICO.chev}`})}<i class="vr"></i>
    <button class="hp-tool" data-do="refresh" aria-label="Làm mới dữ liệu" title="Làm mới dữ liệu">${ICO.refresh}</button>${panel(['export'],'Xuất dữ liệu',ICO.down,{export:exportBody})}${panel(['more','color'],'Công cụ khác',ICO.more,{more:moreBody,color:colorBody},{on:S.colors?.length})}</div>`;
const rank=t=>mine(t)?(RISK[t.id]?0:1):2;
function listHtmlOld(){
  const todo=S.tab==='todo',rows=tabRows(),all=visible(),n=d=>rows.filter(t=>dueOf(t)===d).length;
  if(todo&&!S.sorts?.length)all.sort((a,b)=>rank(a)-rank(b));
  const auto=todo?all.filter(t=>t.auto):[],v=todo?all.filter(t=>!t.auto):all,page=v,quick=page.filter(canBatch),picked=quick.filter(t=>S.sel.has(t.id));
  const showAuto=S.autoOpen||S.due==='late';
  const pills=!todo?'<span></span>':'<div class="hp-pills">'+[['','Tất cả',rows.filter(t=>!t.auto).length],['late','Quá hạn',n('late')],['soon','Sắp hết hạn',n('soon')],['ok','Còn thời gian',n('ok')]].map(([k,l,c])=>`<button data-due="${k}" class="${S.due===k?'on':''} d-${k||'all'}">${l} <b>${c}</b></button>`).join('')+'</div>';
  const bar=picked.length?`<div class="hp-batch"><b>Đã chọn ${picked.length} phiếu</b><button class="btn btn-primary" data-do="batch">Duyệt ${picked.length} phiếu</button><button class="btn btn-secondary" data-do="nosel">Bỏ chọn</button></div>`:'';
  const row=t=>{
    const risk=todo&&mine(t)&&RISK[t.id]?` <span class="hp-tag amb">${RISK[t.id]}</span>`:'';
    const step=`<span class="hp-step" title="${t.n?`Bước ${t.n}/${t.total}`:'Đã kết thúc'}"><span class="seg" aria-hidden="true">${Array.from({length:t.total},(_,i)=>`<i class="${!t.n||i+1<t.n?'done':i+1===t.n?'cur':''}"></i>`).join('')}</span>${t.n?`<b>${t.n}/${t.total}</b> ${esc(t.step)}`:'Đã kết thúc'}</span>`;
    const who=todo||!t.n?'':` · ${esc(t.holder)}`;
    const act=mine(t)?`<button class="btn btn-secondary" data-open="${t.id}">Duyệt</button>`:isAuto(t)?`<button class="btn btn-secondary" data-open="${t.id}">Xem</button>`:'';
    const ck=!todo?'':`<td class="ck">${canBatch(t)?`<input type="checkbox" data-sel="${t.id}" ${S.sel.has(t.id)?'checked':''} aria-label="Chọn ${t.id}">`:'<input type="checkbox" disabled aria-label="Phiếu này phải mở ra duyệt riêng" title="Phiếu này phải mở ra duyệt riêng">'}</td>`;
    return `<tr class="d-${dueOf(t)}${t.seen?' seen':''}${colorOf(t)?' tint-'+colorOf(t):''}${todo&&S.sel.has(t.id)?' sel':''}">${ck}<td class="hp-name"><div><button class="hp-title" data-open="${t.id}" title="${esc(t.title)}">${esc(t.title)}</button>${risk}<span class="mu" title="${t.id}"> · ${esc(t.tpl)}</span></div></td><td class="c-sla">${tag(sla(t))}</td><td class="c-who"><span class="hp-who">${ava(t.creator)}${esc(t.creator)}</span></td><td class="c-step ${todo?'hp-end':''}">${step}${who}${todo&&!hidden().includes('step')?`<span class="hp-hover">${act}</span>`:''}</td>${todo?'':`<td>${tag(t.status)}</td>`}${todo?'':`<td>${esc(S.tab==='follow'&&t.f||(t.auto&&S.tab==='all'?AUTO:t.upd))} <span class="mu">· ${t.ago}</span></td>`}</tr>`;
  };
  const head=`<tr>${todo?`<th class="ck"><input type="checkbox" data-sel="all" ${quick.length&&picked.length===quick.length?'checked':''} ${quick.length?'':'disabled'} aria-label="Chọn tất cả phiếu duyệt được chung" title="Chọn tất cả phiếu duyệt được chung"></th>`:''}<th>Phiếu</th><th class="c-sla">SLA</th><th class="c-who">Người tạo</th><th class="c-step">Bước</th>${todo?'':'<th>Trạng thái</th>'}${todo?'':'<th>Cập nhật gần nhất</th>'}</tr>`;
  const gShut=S.shut||(S.shut=new Set()),label=Object.fromEntries(FIELDS);
  const body=(list,levels,path='')=>{if(!levels.length)return list.map(row).join('');const k=levels[0];return [...new Set(list.map(t=>t[k]))].map(g=>{const part=list.filter(t=>t[k]===g),key=path+'/'+g,shut=gShut.has(key)||(S.allShut&&!S.opened?.has(key));return `<tr class="hp-grp"><th colspan="9" style="padding-left:${path?32:12}px"><button data-g="${esc(key)}" aria-expanded="${!shut}">${shut?'▸':'▾'} ${label[k]}: ${esc(g)} (${part.length})</button></th></tr>`+(shut?'':body(part,levels.slice(1),key))}).join('')};
  const table=list=>`<div class="hp-scroll"><table class="${(S.hide||'').split(' ').filter(Boolean).map(k=>'no-'+k).join(' ')}"><thead>${head}</thead><tbody>${body(list,[S.g1,S.g2].filter(Boolean))}</tbody></table></div>`;
  const tail=auto.length?`<div class="hp-auto"><span class="hp-tag red">Quá hạn</span> ${auto.length} phiếu hệ thống đã tự duyệt <button data-do="auto">${showAuto?'Ẩn':'Xem'}</button></div>${showAuto?table(auto):''}`:'';
  return `
  <div class="hp-tabs hp-main-tabs">${TABS.map(([k,l])=>{const c=k==='todo'?todoCount():k==='follow'?5:0;return `<button data-tab="${k}" class="${S.tab===k?'on':''}">${l}${c?` <span class="${k}">${c}</span>`:''}</button>`}).join('')}</div>
  <div class="hp-card">${todo?pills:''}${toolbar()}
  <div id="hp-list">${S.recent?.length?`<div class="hp-recent"><span>Đã xem gần đây</span>${S.recent.map(id=>`<button data-open="${id}" title="${id} · ${esc(DATA.find(x=>x.id===id).title)}">${esc(DATA.find(x=>x.id===id).title)}</button>`).join('')}</div>`:''}
  ${bar}${v.length?table(page):auto.length&&showAuto?'':emptyHtml()}${tail}</div></div>`;
}

const misaTitle={todo:'Cần thực hiện',done:'Đã thực hiện',all:'Tất cả phiếu',follow:'Tôi theo dõi',mine:'Phiếu tôi tạo',draft:'Nháp'};
const misaInitials=name=>esc(String(name||'').replace(' (bạn)','').split(' ').filter(Boolean).slice(-2).map(w=>w[0]).join('').toUpperCase());
const firstWho=s=>String(s||'').split(', ').filter(Boolean)[0]||'';
const whoShort=(s,n=2)=>{const a=String(s||'').split(', ').filter(Boolean);return a.length>n?a.slice(0,n).join(', ')+' +'+(a.length-n)+' người':a.join(', ')};
const whoRail=s=>{const a=String(s||'').split(', ').filter(Boolean);return a.length>1?a[0]+' +'+(a.length-1):a.join(', ')};
const misaAva=(name,i)=>`<i class="hp-ava" style="background:hsl(${[...String(name)].reduce((a,c)=>a+c.charCodeAt(0),i||0)*47%360} 48% 48%)">${misaInitials(name)}</i>`;
const dateOf=t=>{if(t.id==='PH-0142')return '16/12/2026 14:20';const m=/(\d+) (phút|giờ|ngày)/.exec(t.ago||'');if(!m)return '30/12/2026 09:00';const d=new Date(2026,11,30,9,0);d.setMinutes(d.getMinutes()-(m[2]==='phút'?+m[1]:m[2]==='giờ'?+m[1]*60:+m[1]*1440));const p=n=>String(n).padStart(2,'0');return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`};
const misaStatus=t=>{const s=status(t);if(s==='Hoàn tất'||s==='Đã tự duyệt')return ['Đã hoàn thành','green'];if(s==='Từ chối')return ['Từ chối','red'];if(s==='Cần bổ sung')return ['Chờ thực hiện lại','amber'];if(s==='Nháp')return ['Nháp','gray'];return ['Đang thực hiện','blue']};
const misaStep=t=>{if(t.auto||t.status==='Hoàn tất')return ['Đã thực hiện','green'];if(t.status==='Từ chối')return ['Từ chối','red'];if(t.status==='Cần bổ sung'||t.stepState==='Chờ thực hiện lại')return ['Chờ thực hiện lại','amber'];if(mine(t))return ['Chờ thực hiện','amber'];return ['Chưa tới lượt','gray']};
const stepProgress=t=>{const done=t.auto||t.status==='Hoàn tất'||t.status==='Đã tự duyệt'||t.status==='Từ chối';const total=Math.max(1,+t.total||1);const n=done?total:Math.max(0,Math.min(total,+t.n||1));return {n,total,label:t.status==='Từ chối'?'Từ chối':done?'Hoàn tất':(t.step||'Đang xử lý')}};
function myHandled(t){
  let act='',step='';
  if(t.real){
    const tk=realTickets().find(x=>x.id===t.real);if(!tk)return null;
    for(const e of (tk.log||[])){if(!e)continue;const who=realUserName(e.by);if(who!==ME&&e.by!==ME)continue;const text=String(e.text||'');let m=/Đã\s+(duyệt|từ chối|trả lại|thực hiện)(?:\s+Phiếu)?(?:\s+ở)?\s+Bước\s+"([^"]+)"/.exec(text);if(m){act=m[1];step=m[2]}else{m=/Đã\s+điền thông tin\s+ở\s+Bước\s+"([^"]+)"/.exec(text);if(m){act='điền';step=m[1]}}}
  }else{
    const upd=String(t.upd||''),f=String(t.f||'');
    if(/Bạn (đã )?(đồng ý|duyệt)/i.test(upd)||/bạn (đã )?duyệt/i.test(f))act='duyệt';
    else if(/Bạn (đã )?từ chối/i.test(upd)||/bạn (đã )?từ chối/i.test(f))act='từ chối';
    else if(/Bạn (đã )?trả lại/i.test(upd)||/bạn (đã )?trả lại/i.test(f))act='trả lại';
  }
  if(!act)return null;
  const st=stepsOf(t),idx=step?st.findIndex(x=>x.name===step):-1,n=idx>=0?idx+1:0,total=st.length||+t.total||0;
  const verb={duyệt:'đã duyệt','từ chối':'đã từ chối','trả lại':'đã trả lại','thực hiện':'đã thực hiện','điền':'đã điền'}[act]||'đã xử lý';
  return {act,step,n,total,short:'Bạn đã xử lý'+(n?` bước ${n}/${total}`:''),title:`Bạn ${verb}${step?` bước “${step}”`:''}. Hiện tại: ${misaStatus(t)[0]} · ${stepProgress(t).label}`};
}
const holderOf=t=>t.holder?t.holder.replace(' đang giữ',''):'---';
const receiversOf=t=>{if(isBranchActive(t)){const p=[...new Set(t.branches.filter(b=>!b.done).map(b=>b.holder).filter(Boolean))];if(p.length)return p}try{const st=stepsOf(t),i=st.findIndex(s=>s.state==='cur');if(i>=0){const p=[...new Set(st.slice(i+1).map(s=>s.who).filter(w=>w&&!['Hệ thống','—',''].includes(w)).map(w=>w.replace(' (bạn)','')))];if(p.length)return p}}catch(e){}const h=holderOf(t);return h==='---'?[]:[h]};
const REAL_TPL='Đề nghị mua thiết bị · BRD v8';
const realTickets=()=>{try{return typeof wsTkAll==='function'?wsTkAll():[]}catch(e){return[]}};
const realSrcOf=tk=>{if(!tk)return null;if(tk.flow&&typeof tk.flow==='object')return tk.flow;try{let sv=tk.tplId&&state.services.find(x=>x.id===tk.tplId);if(!sv)sv=state.services.find(x=>dossierTitle(x)===tk.tpl);return sv&&typeof wsSrc==='function'?wsSrc(sv):null}catch(e){return null}};
const realUserName=u=>{try{return typeof wsToUser==='function'?wsToUser(u):u}catch(e){return u}};
const realApprovers=(b,tk)=>{try{if(typeof wsApprovers==='function')return wsApprovers(b,tk)}catch(e){}const o=b&&Array.isArray(b.levels)?b.levels.flatMap(l=>l&&l.who?[].concat(l.who):[]):(b&&b.assignee?[b.assignee]:[]);return [...new Set(o.map(realUserName).filter(Boolean))]};
const realCondHit=(c,D)=>{try{if(typeof wsCaseHit==='function')return wsCaseHit(c,D)}catch(e){}const rows=Array.isArray(c&&c.rows)?c.rows:[];if(!rows.length)return false;const ok=r=>{if(!r||!r.f)return false;const v=D[r.f];if(v===undefined||v===null||v==='')return r.op==='Rỗng';if(['Rỗng','Không rỗng'].includes(r.op))return false;const sv=String(v).trim().toLowerCase(),cv=String(r.v??'').trim().toLowerCase(),nv=Number(v),ncv=Number(r.v),num=Number.isFinite(nv)&&Number.isFinite(ncv);return ({'Bằng':num?nv===ncv:sv===cv,'Khác':num?nv!==ncv:sv!==cv,'Không bằng':num?nv!==ncv:sv!==cv,'Chứa':sv.includes(cv),'Không chứa':!sv.includes(cv),'Lớn hơn':num&&nv>ncv,'Lớn hơn hoặc bằng':num&&nv>=ncv,'Nhỏ hơn':num&&nv<ncv,'Nhỏ hơn hoặc bằng':num&&nv<=ncv}[r.op||'Bằng']===true)};return (c.logic==='Hoặc'?rows.some(ok):rows.every(ok))};
function realSwitchPick(src,b,D){const cs=Array.isArray(b.cases)?b.cases:[];for(let i=0;i<cs.length;i++){const c=cs[i],dest=b['c'+(i+1)]||c.dest;if((c.rows&&c.rows.length)||c.cond){if(dest&&realCondHit(c,D))return dest}else{const f=c.field,lab=f&&(((src.fields||[]).find(x=>x.id===f||x.label===f)||{}).label||f),v=String(D[lab]||'').trim().toLowerCase(),val=String(c.val||'').trim().toLowerCase();if(c.to&&v&&val&&v===val)return c.to||dest}}if(b.cField){const v=String(D[b.cField]||'').trim().toLowerCase(),val=String(b.case1||'').trim().toLowerCase(),op=b.op1||'Bằng';const hit=op==='Khác'?v!==val:op==='Chứa'?v.includes(val):op==='Lớn hơn'?Number(v)>Number(val):op==='Nhỏ hơn'?Number(v)<Number(val):v===val;if(hit&&b.c1)return b.c1}return null}
function realNextBlock(src,b,tk){const B=src.B||{},D=(tk&&tk.data)||{};if(!b)return null;let n=b.type==='switch'?b:null;if(!n){if(b.type==='approval')n=B[b.ok]||B[b.next]||null;else if(['form','task','feedback','wait'].includes(b.type))n=B[b.next]||B[b.ok]||B[b.done]||null;else n=B[b.next]||B[b.ok]||null}for(let g=0;n&&n.type==='switch'&&g++<30;){const pick=realSwitchPick(src,n,D);n=B[pick||n.def||n.next||n.c1]||null}return n||null}
function realBlockOf(src,tk){if(!src||!tk)return null;if(tk.draft||tk.step===(src.start?.title||'Bắt đầu'))return{type:'form',perm:src.start?.perm||{},next:src.start?.next};return Object.values(src.B||{}).find(b=>b.title===tk.step)||null}
function realFlowSeq(src,tk){if(!src||!src.start?.next)return[];const seq=[];if(src.start)seq.push({__start:true,id:'__start',title:src.start.title||'Bắt đầu',type:'form'});let b=src.B?.[src.start.next],guard=0;while(b&&guard++<40){if(b.type==='switch'){b=src.B?.[realSwitchPick(src,b,(tk&&tk.data)||{})||b.def||b.next||b.c1]||null;continue}if(b.type==='parallel'){const j=b.join?src.B?.[b.join]:null;b=j&&j.next?src.B?.[j.next]:null;continue}if(b.type==='join'){b=b.next?src.B?.[b.next]:null;continue}seq.push(b);if(b.type==='end')break;b=realNextBlock(src,b,tk)}return seq}
function realFlowSteps(tk){const src=realSrcOf(tk);if(!src)return null;let seq=realFlowSeq(src,tk);if(seq.length<2)return null;const rej=tk.done&&/từ chối/i.test(tk.step||'');let cur;if(rej){let rejStep='';for(const e of [...(tk.log||[])].reverse()){const m=/Bước "([^"]+)"/.exec(e.text||'');if(m&&/từ chối/i.test(e.text)){rejStep=m[1];break}}const idx=seq.findIndex(x=>x.title===rejStep);const rejBlock={__rej:true,id:'__rej',title:'Từ chối',type:'end'};seq=idx>=0?seq.slice(0,idx+1).concat([rejBlock]):seq.slice(0,-1).concat([rejBlock]);cur=seq.length-1}else{cur=tk.done?seq.length:seq.findIndex(x=>x.__start?(tk.draft||tk.step===x.title||tk.step==='Bước đầu tiên'):x.title===tk.step);if(cur<0)cur=seq.findIndex(x=>!x.__start&&x.id===tk.step);if(cur<0)cur=0}return seq.map((x,i)=>{const isRej=!!x.__rej;const state=(tk.done&&!isRej)||i<cur?'done':i===cur?'cur':'next';const who=isRej?'Hệ thống':(tk.need&&state==='cur')?(tk.creator||'Người tạo'):x.__start?(tk.creator||'Người tạo'):x.type==='end'?'Hệ thống':(realApprovers(x,tk).join(', ')||'Hệ thống');return{name:x.title,type:isRej?'Kết thúc':x.__start?'Điền thông tin':x.type==='approval'?'Duyệt':x.type==='form'?'Điền thông tin':x.type==='task'?'Thực hiện':x.type==='end'?'Kết thúc':'Bước',who,note:isRej?'Từ chối':state==='done'?'Đã xong':state==='cur'?(tk.need?'Chờ bổ sung':tk.draft?'Nháp':'Đang xử lý'):'Chưa tới',state,id:x.id,sla:x.sla||0}})}
function realHolderOf(src,b,tk,n){if(!n||n.type==='end')return'—';const a=realApprovers(n,tk);return a.length?a[0]:(n.assignee==='Người đã xử lý Bước N'?(tk.creator||'Người tạo'):'Chưa phân công')}
function realBlockForStep(src,st){if(!src||!st)return null;if(st.id==='__start'||st.name===(src.start?.title||'Bắt đầu')||st.name==='Bắt đầu'||st.name==='Bước đầu tiên')return src.start||null;if(st.id&&src.B?.[st.id])return src.B[st.id];return Object.values(src.B||{}).find(b=>b.title===st.name)||null}
function realBranchHolder(src,b,tk){const a=realApprovers(b,tk);return a[0]||(b.assignee==='Người đã xử lý Bước N'?(tk&&tk.creator)||'Người tạo':(b.assignee?realUserName(b.assignee):'Chưa phân công'))}
function realStartParallel(tk,src,P){const B=src.B||{},branches=[];(P.lanes||[]).forEach(lane=>{let b=B[typeof lane==='object'?lane.link:lane],g=0;while(b&&b.type==='switch'&&g++<10){const pick=realSwitchPick(src,b,tk.data||{});b=B[pick||b.def||b.next]||null}if(!b)return;branches.push({id:b.id,title:b.title,type:b.type,holder:realBranchHolder(src,b,tk),done:false,since:Date.now(),sla:b.sla||0})});const jb=P.join?B[P.join]:null;tk.step=P.title;tk.par={id:P.id,title:P.title,join:P.join||'',mode:jb?.joinMode||'Khi tất cả nhánh xong'};tk.branches=branches;tk.holder=[...new Set(branches.map(x=>x.holder).filter(Boolean))].join(', ');tk.since=Date.now();tk.sla=Math.min(...branches.map(x=>x.sla||0).filter(Boolean).concat(P.sla||0).filter(Boolean))||0;delete tk.need;delete tk.draft;delete tk.parHistory;return branches}
function realFlowStepsParallel(tk){const src=realSrcOf(tk);if(!src)return null;const out=[],tp=b=>b.type==='approval'?'Duyệt':b.type==='task'?'Thực hiện':b.type==='form'?'Điền thông tin':b.type==='end'?'Kết thúc':'Bước';out.push({id:'__start',name:src.start?.title||'Bắt đầu',type:'Điền thông tin',who:tk.creator||'Người tạo',note:'Đã xong',state:'done',sla:0});let b=src.B?.[src.start?.next],guard=0,parBlk=null;while(b&&guard++<30){if(b.type==='switch'){const pick=realSwitchPick(src,b,tk.data||{});b=src.B?.[pick||b.def||b.next]||null;continue}if(b.type==='parallel'){parBlk=b;break}if(b.type==='join'){b=b.next?src.B?.[b.next]:null;continue}out.push({id:b.id,name:b.title,type:tp(b),who:b.type==='end'?'Hệ thống':(realBranchHolder(src,b,tk)||'—'),note:'Đã xong',state:'done',sla:b.sla||0});if(b.type==='end')break;b=realNextBlock(src,b,tk)}(tk.branches||[]).forEach((br,i)=>{const blk=src.B?.[br.id]||{};out.push({id:br.id,name:br.title,type:tp(blk),who:br.holder||'—',note:'Song song · Việc '+(i+1)+' · '+(br.done?'Đã xong':'Đang làm'),state:br.done?'done':'cur',sla:blk.sla||br.sla||0,branchIndex:i,branchHolder:br.holder,branchDone:!!br.done})});const jb=parBlk&&parBlk.join?src.B?.[parBlk.join]:null;let p=jb&&jb.next?src.B?.[jb.next]:null,g2=0;while(p&&g2++<30){if(p.type==='switch'){const pick=realSwitchPick(src,p,tk.data||{});p=src.B?.[pick||p.def||p.next]||null;continue}if(p.type==='parallel'){const pj=p.join?src.B?.[p.join]:null;p=pj&&pj.next?src.B?.[pj.next]:null;continue}if(p.type==='join'){p=p.next?src.B?.[p.next]:null;continue}out.push({id:p.id,name:p.title,type:tp(p),who:p.type==='end'?'Hệ thống':(realBranchHolder(src,p,tk)||'—'),note:'Chưa tới',state:'next',sla:p.sla||0});if(p.type==='end')break;p=realNextBlock(src,p,tk)}return out.length>1?out:null}
function pickStep(t){if(t.id==='PH-0142')return 2;const st=stepsOf(t),i=st.findIndex(x=>x.state==='cur'&&(x.branchIndex===undefined||x.branchHolder===ME));if(i>=0)return i;const j=st.findIndex(x=>x.state==='cur');if(j>=0)return j;for(let k=st.length-1;k>=0;k--)if(st[k].type!=='Kết thúc')return k;return Math.max(0,(t.n||t.total)-1)}
function realFlowStepsAll(tk){const base=realFlowSteps(tk)||[];const hist=tk.parHistory;if(!hist||!hist.branches||!hist.branches.length)return base;const src=realSrcOf(tk),at=hist.after?base.findIndex(s=>s.name===hist.after):-1,pos=at>=0?at:Math.max(1,base.length-1);const ins=hist.branches.map((br,i)=>{const blk=src&&src.B?src.B[br.id]:{};return {id:br.id,name:br.title,type:br.type==='task'?'Thực hiện':br.type==='approval'?'Duyệt':'Điền thông tin',who:br.holder||'—',note:'Song song · Việc '+(i+1)+' · Đã xong',state:'done',sla:(blk&&blk.sla)||br.sla||0,branchIndex:i,branchHolder:br.holder,branchDone:true,history:true}});return [...base.slice(0,pos),...ins,...base.slice(pos)]}
function syncRealTickets(){
  for(const tk of realTickets()){
    if(!tk||(!tk.flow&&!tk.tplId))continue;
    const src=realSrcOf(tk),steps=(tk.branches&&tk.branches.length?realFlowStepsParallel(tk):realFlowStepsAll(tk));if(!src||!steps||!steps.length)continue;
    const blk=realBlockOf(src,tk),total=Math.max(steps.length,1),curIdx=steps.findIndex(s=>s.state==='cur'),n=tk.done?0:(curIdx>=0?curIdx+1:1);
    let holdName='';if(!tk.done&&!tk.draft&&!(tk.branches&&tk.branches.length)){holdName=tk.need?tk.creator:(realHolderOf(src,blk,tk,blk)||tk.holder||'');if((holdName==='Chưa phân công'||!holdName)&&tk.holder&&tk.holder!=='—')holdName=tk.holder;holdName=realUserName(holdName)}
    const holder=tk.branches&&tk.branches.length?tk.branches.filter(b=>!b.done).map(b=>b.holder).filter(Boolean).join(', '):(!holdName||holdName==='—'?'':(holdName===ME?ME_U:holdName+' đang giữ'));
    const rawSla=tk.sla||(blk&&blk.sla)||0,h=Math.max(0,Math.floor((Date.now()-(tk.since||tk.at||Date.now()))/36e5)),left=rawSla-h;
    const sla=tk.done||tk.draft||!rawSla?'—':left<0?`Quá hạn ${Math.abs(left)} giờ`:left<1?'Còn 1 giờ':`Còn ${left} giờ`;
    const creator=tk.creator===ME?'Bạn':(tk.creator||'—');
    const st=tk.draft?'Nháp':tk.done?(/từ chối/i.test(tk.step)?'Từ chối':'Hoàn tất'):tk.need?'Cần bổ sung':'Đang xử lý';
    const upd=tk.draft?'Lưu nháp':tk.done?st:tk.need?'Chờ bổ sung':(tk.log&&tk.log.length?tk.log[tk.log.length-1].text:'Đã gửi phiếu');
    const ago=h<1?'Vừa xong':h<24?h+' giờ trước':Math.floor(h/24)+' ngày trước';
    const patch={id:tk.id,tplId:tk.tplId||'',group:src.info?.group||'Khác',tpl:tk.tpl,title:tk.title,creator,n,total,step:tk.step,holder,status:st,sla,upd,ago,real:tk.id,need:tk.need||null,draft:!!tk.draft,attachments:tk.attachments||[],followers:tk.followers||[],branches:tk.branches||[],par:tk.par||null,parHistory:tk.parHistory||null};
    let t=DATA.find(x=>x.id===tk.id);if(!t){t=patch;DATA.push(t)}else Object.assign(t,patch);
    if(!LIST.all.includes(tk.id))LIST.all.push(tk.id);
    const setList=(key,on)=>{if(on){if(!LIST[key].includes(tk.id))LIST[key].push(tk.id)}else LIST[key]=LIST[key].filter(x=>x!==tk.id)};
    setList('todo',!tk.done&&!tk.draft&&mine(t));
    setList('mine',tk.creator===ME);
    setList('follow',(tk.followers||[]).includes(ME));
    setList('done',!!tk.done);
    setList('draft',!!tk.draft&&tk.creator===ME);
  }
}
function realAction(list,kind,why){
  const all=realTickets();let changed=0;
  for(const t of list){if(!t.real)continue;const tk=all.find(x=>x.id===t.real);if(!tk)continue;const src=realSrcOf(tk);if(!src)continue;const b=realBlockOf(src,tk);
    tk.log=tk.log||[];
    if(kind==='ok'){
      let n=tk.draft?realNextBlock(src,{type:'form',next:src.start?.next},tk):(b?realNextBlock(src,b,tk):null);if(n&&n.type==='form'&&src.start?.next===n.id)n=realNextBlock(src,n,tk);
      if(!n)continue;
      tk.log.push({by:ME,at:Date.now(),text:'Đã duyệt ở Bước "'+tk.step+'"',note:why||''});
      if(n.type==='parallel')realStartParallel(tk,src,n);
      else{tk.step=n.title;tk.holder=realHolderOf(src,b,tk,n);tk.done=n.type==='end';tk.sla=n.sla||0;tk.since=Date.now();delete tk.need;delete tk.draft}
    }else if(kind==='rej'){
      const end=b&&src.B?.[b.rej]||Object.values(src.B||{}).find(x=>x.type==='end'&&/từ chối/i.test(x.title))||{title:'Từ chối'};
      tk.log.push({by:ME,at:Date.now(),text:'Đã từ chối ở Bước "'+tk.step+'"',note:why||''});
      tk.step=end.title;tk.holder='—';tk.done=true;tk.sla=0;tk.since=Date.now();delete tk.need;delete tk.draft;
    }else if(kind==='back2'){
      tk.log.push({by:ME,at:Date.now(),text:'Đã trả lại ở Bước "'+tk.step+'"',note:why||''});
      tk.need={holder:tk.holder,note:why||''};tk.holder=tk.creator;tk.since=Date.now();delete tk.draft;
    }
    changed++;
  }
  if(changed)try{localStorage.setItem('workspace-tickets',JSON.stringify(all))}catch(e){}
  return changed;
}
function realUpdate(id,patch,logText,logNote){
  const all=realTickets(),tk=all.find(x=>x.id===id);if(!tk)return;
  if(patch)Object.assign(tk,patch);
  if(logText){tk.log=tk.log||[];tk.log.push({by:ME,at:Date.now(),text:logText,note:logNote||''})}
  try{localStorage.setItem('workspace-tickets',JSON.stringify(all))}catch(e){}
}
const deadlineDate=s=>{const m=/(Còn|Quá hạn) (\d+) (giờ|ngày)/.exec(s||'');if(!m)return '---';const d=new Date(2026,11,30,9,0);d.setMinutes(d.getMinutes()+(m[1]==='Còn'?1:-1)*(+m[2])*(m[3]==='ngày'?1440:60));const p=n=>String(n).padStart(2,'0');return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`};
const aiSummary=t=>{if(t.id==='PH-0142')return 'Đề nghị mua 5 laptop cho team Sales mới, tổng giá trị 125.000.000đ. Người tạo Nguyễn Văn An; Kế toán trưởng Phạm Thu Dung đã duyệt, đang chờ Trưởng phòng Kinh doanh quyết định.';const a=[`${t.creator} gửi phiếu "${t.title}" (${t.tpl}${t.group?' · '+t.group:''}).`,`Trạng thái: ${status(t)}.`];if(t.sla&&t.sla!=='—')a.push(`Hạn xử lý: ${sla(t)}.`);if(t.holder)a.push(`Người đang giữ: ${holderOf(t)}.`);return a.join(' ')};
const mIcon=d=>`<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const topHtml=()=>`<header class="m-top"><div class="m-top-l"><span class="m-grid" aria-hidden="true">⠿</span><span class="m-logo" aria-hidden="true"><i></i></span><b>Quy trình</b></div><div class="m-top-r"><button class="m-link" data-none="1"><span>◎</span> Bắt đầu sử dụng</button><div class="m-gsearch"><span>⌕</span><span>Tìm kiếm thông minh</span><em>AI</em></div><button class="hdr-icon-btn m-topicon" aria-label="Thông báo" data-n="0" title="Thông báo"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg></button><button class="m-topicon" data-none="1" title="Trợ giúp">?</button><button class="m-topicon" data-none="1" title="Cài đặt">${ICO.gear}</button><span class="m-user">TB</span></div></header>`;
const railHtml=()=>`<aside class="m-rail" aria-hidden="true">${['▤','✉','▣','◫','▦','◈','✦','⚙','◉'].map((x,i)=>`<button class="m-railbtn b${i}" tabindex="-1">${x}</button>`).join('')}</aside>`;
function sideHtml(){
  const c={todo:todoCount()};
  const it=(tab,label,badge,cls='')=>`<button type="button" class="sbn sbn-child hp-subitem${S.tab===tab?' active':''}" data-tab="${tab}"><span>${label}</span>${badge?`<em class="${cls||'hp-subcount'}">${badge}</em>`:''}</button>`;
  const icoClock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8.5A8 8 0 1 1 4.4 14"/><path d="M4.5 4.5v4h4"/><path d="M12 8v4l2.8 1.7"/></svg>';
  const icoGrid='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="6" height="6" rx="1.6"/><rect x="14" y="4" width="6" height="6" rx="1.6"/><rect x="4" y="14" width="6" height="6" rx="1.6"/><rect x="14" y="14" width="6" height="6" rx="1.6"/></svg>';
  const icoSort='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
  const icoPlus='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  const head=(sec,ico,label,open)=>`<button type="button" class="sbn hp-subhead" data-sec="${sec}" aria-expanded="${open}"><i class="hpi">${ico}</i><span class="hpt">${label}</span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></button>`;
  const runOpen=S.secRun!==false,folOpen=S.secFollow!==false;
  const myViews=(views||[]).map((v,i)=>`<button type="button" class="sbn sbn-child hp-subitem${S.viewName===v.name?' active':''}" data-view="${i}"><span>${esc(v.name)}</span></button>`).join('');
  return `${head('run',icoClock,'Danh sách phiếu',runOpen)}${runOpen?`${it('todo','Cần tôi duyệt',c.todo,'sbn-bd')}${it('processed','Phiếu tôi đã xử lý')}${it('mine','Phiếu tôi tạo')}${it('follow','Phiếu tôi theo dõi')}${it('all','Tất cả phiếu')}`:''}${head('follow',icoGrid,'Chế độ xem của tôi',folOpen)}${folOpen?`${myViews}<button type="button" class="sbn sbn-child hp-subitem hp-subadd" data-do="newview"><i class="hp-plus">${icoPlus}</i><span>Thêm chế độ xem</span></button>`:''}`;
}
const searchBox=()=>`<span class="hp-pop-wrap"><span class="hp-search">${ICO.search}${S.multi?.length?`<button class="hp-chip" data-pop="multi">${S.multi.length} giá trị ${ICO.chev}</button>`:''}<input id="hp-q" placeholder="Tìm theo mã, tiêu đề, người tạo..." aria-label="Tìm phiếu" title="Nhấn / để tìm nhanh" value="${esc(S.q)}"><button class="hp-sbtn" id="hp-qclear" data-do="qclear" aria-label="Xóa tìm kiếm" title="Xóa tìm kiếm" style="display:${S.q||S.multi?.length?'':'none'}">${ICO.x}</button><button class="hp-sbtn${S.qmode||S.scope?' hasopt':''}" data-pop="sopt" aria-expanded="${S.pop==='sopt'}" aria-label="Tùy chọn tìm kiếm" title="Tùy chọn tìm kiếm${S.qmode||S.scope?' (đang bật chế độ tìm nâng cao)':''}">${ICO.more}</button></span>${S.pop==='sopt'?`<div class="hp-pop sopt" role="dialog" aria-label="Tùy chọn tìm kiếm"><div class="hp-pop-h"><b>Tùy chọn tìm kiếm</b><button class="hp-sbtn" data-pop="sopt" aria-label="Đóng">${ICO.x}</button></div><small>Chế độ tìm kiếm</small>${[['','Chứa từ khóa'],['exact','Khớp chính xác']].map(([v,l])=>`<label class="hp-check"><input type="radio" name="hp-qmode" data-opt="qmode" value="${v}" ${(S.qmode||'')===v?'checked':''}> ${l}</label>`).join('')}<div><button class="btn btn-secondary" data-pop="multi">Tìm kiếm nhiều giá trị</button></div><label>Phạm vi tìm kiếm<select data-opt="scope">${opts([['','Tất cả cột'],['id','Mã phiếu'],['title','Tên phiếu'],['creator','Người tạo']],S.scope||'')}</select></label><small>Nhiều giá trị khớp chính xác theo phạm vi đang chọn.</small></div>`:''}${S.pop==='multi'?`<div class="hp-pop sopt" role="dialog" aria-label="Tìm kiếm nhiều giá trị"><div class="hp-pop-h"><b>Tìm kiếm nhiều giá trị</b><button class="hp-sbtn" data-pop="multi" aria-label="Đóng">${ICO.x}</button></div><label>Mỗi dòng một giá trị (theo phạm vi tìm kiếm)<textarea id="hp-multi" class="fl-in" rows="5">${esc((S.multi||[]).join('\n'))}</textarea></label><div class="hp-pop-f"><button class="btn btn-secondary" data-do="mclear">Xóa nhiều giá trị</button><span class="sp"></span><button class="btn btn-primary" data-do="mapply">Áp dụng</button></div></div>`:''}</span>`;
const toolbar=()=>`<div class="hp-toolbar m-toolbar">
  ${panel(['filters'],'Bộ lọc',ICO.filter,{filters:filterBody},{on:S.conds?.length,text:S.conds?.length?' '+S.conds.length:''})}
  ${searchBox()}<span class="sp"></span>
  ${panel(['group'],'Gom nhóm',ICO.group,{group:groupBody},{on:S.g1||S.g2,text:' Gom nhóm'})}<i class="vr"></i>
  ${panel(['sort'],'Sắp xếp',ICO.sort,{sort:sortBody},{on:S.sorts?.length})}
  <button class="hp-tool" data-do="refresh" aria-label="Làm mới dữ liệu" title="Làm mới dữ liệu">${ICO.refresh}</button>
  ${panel(['export'],'Xuất dữ liệu',ICO.down,{export:exportBody})}${panel(['cols'],'Quản lý cột',ICO.gear,{cols:colsBody},{on:S.hide})}
  ${panel(['more','color'],'Công cụ khác',ICO.more,{more:moreBody,color:colorBody},{on:S.colors?.length})}
</div>`;
function listHtml(){
  const todo=S.tab==='todo',rows=tabRows(),all=visible();
  if(todo&&!S.sorts?.length)all.sort((a,b)=>rank(a)-rank(b));
  const auto=!todo||filterActive()?[]:all.filter(t=>t.auto),v=todo?(filterActive()?all:all.filter(t=>!t.auto)):all;
  const grouped=!!(S.g1||S.g2),size=grouped?Math.max(1,v.length):(+(S.pageSize)||25),pages=grouped?1:Math.max(1,Math.ceil(v.length/size));pg.page=Math.min(pg.page,pages-1);
  const n=d=>rows.filter(t=>!t.auto&&dueOf(t)===d).length;
  const page=grouped?v:v.slice(pg.page*size,(pg.page+1)*size),picked=visible().filter(canBatch).filter(t=>S.sel.has(t.id));
  const showAuto=autoShown();
  const pills=todo?`<div class="hp-statusbar"><div class="hp-pills">${[['','Tất cả',rows.filter(t=>!t.auto).length],['late','Quá hạn',n('late')],['soon','Sắp hết hạn',n('soon')],['ok','Còn thời gian',n('ok')]].map(([k,l,c])=>`<button type="button" data-due="${k}" class="${S.due===k?'on':''} d-${k||'all'}">${l} <b>${c}</b></button>`).join('')}</div></div>`:'';
  const bulkBar=S.bulkMode&&todo?`<div class="hp-batch m-bulkbar"><b>Đã chọn ${picked.length} phiếu</b><span class="m-muted">Chỉ phiếu đủ điều kiện được chọn</span><span class="sp"></span><button class="m-btn blue" data-do="batch" ${picked.length?'':'disabled'}>Duyệt ${picked.length} phiếu</button><button class="m-btn danger" data-do="batchrej" ${picked.length?'':'disabled'}>Từ chối</button><button class="m-btn" data-do="nosel">Bỏ chọn</button></div>`:'';
  const typ=t=>`<span class="hp-tag gray">${esc(t)}</span>`;
  const row=t=>{
    const dl=sla(t),due=dl==='—'?'none':dueOf(t);
    const ck=S.bulkMode&&todo?`<td class="ck">${canBatch(t)?`<input type="checkbox" data-sel="${t.id}" ${S.sel.has(t.id)?'checked':''} aria-label="Chọn ${t.id}">`:'<input type="checkbox" disabled aria-label="Phiếu này phải mở ra duyệt riêng" title="Phiếu này phải mở ra duyệt riêng">'}</td>`:'';
    const sp=stepProgress(t),circ=2*Math.PI*12,ringColor=t.status==='Từ chối'?'#b42318':(t.status==='Cần bổ sung'||t.stepState==='Chờ thực hiện lại')?'#d97706':'#07554b';
    const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
    const eye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    const quick=mine(t)&&t.status==='Đang xử lý'&&!t.need&&!t.draft&&!t.auto&&!RISK[t.id];
    const recv=receiversOf(t);
    const cell={
      id:()=>`<td class="c-id">${esc(t.id.replace(/^PH-0?/,''))}</td>`,
      title:()=>{const my=myHandled(t);return `<td class="c-title"><div class="hp-titlewrap"><button class="hp-title" data-open="${t.id}" title="${esc(t.title)}">${esc(t.title)}</button>${my?`<span class="hp-mydone" title="${esc(my.title)}">✓ ${esc(my.short)}</span>`:''}</div></td>`},
      who:()=>`<td class="c-who"><span class="m-person">${misaAva(t.creator)}<span class="c-ellipsis">${esc(t.creator)}</span></span></td>`,
      date:()=>`<td class="c-date">${dateOf(t)}</td>`,
      status:()=>{const [l,c]=misaStatus(t);return `<td class="c-status"><span class="m-pill ${c}">${l}</span></td>`},
      step:()=>`<td class="c-step"><span class="step-prog" title="${sp.n}/${sp.total} ${esc(sp.label)}"><span class="step-ring-wrap"><svg class="step-ring" width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" fill="none" stroke="#e4e8e6" stroke-width="3"/><circle cx="15" cy="15" r="12" fill="none" stroke="${ringColor}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${(circ*(1-sp.n/sp.total)).toFixed(1)}" transform="rotate(-90 15 15)"/></svg><i class="step-ring-num">${sp.n}/${sp.total}</i></span><span class="step-name">${esc(sp.label)}</span></span></td>`,
      holder:()=>`<td class="c-holder"><span class="m-person">${holderOf(t)!=='---'?misaAva(holderOf(t)):'<i class="hp-ava" style="background:#c9ced4">-</i>'}<span class="c-ellipsis">${esc(holderOf(t))}</span></span></td>`,
      deadline:()=>`<td class="c-deadline due-${due}" title="${esc(dl)}">${esc(deadlineDate(dl))}</td>`,
      receive:()=>`<td class="c-receive">${recv.length===1?`<span class="rcv-one" title="${esc(recv[0])}">${misaAva(recv[0])}<span class="c-ellipsis">${esc(recv[0])}</span></span>`:recv.length?`<span class="rcv-group" title="${esc(recv.join(', '))}">${misaAva(recv[0])}${recv.length>1?`<span class="rcv-more">+${recv.length-1}</span>`:''}</span>`:'<span class="mu">—</span>'}</td>`,
      actions:()=>`<td class="c-actions"><span class="hp-rowacts">${quick?`<button type="button" class="hp-abtn ok" data-qok="${t.id}" title="Đồng ý" aria-label="Đồng ý ${t.id}">${check}</button><button type="button" class="hp-abtn rej" data-qrej="${t.id}" title="Từ chối" aria-label="Từ chối ${t.id}">${ICO.x}</button>`:mine(t)&&!t.auto?`<button type="button" class="hp-abtn" data-open="${t.id}" title="Mở phiếu để xử lý" aria-label="Mở phiếu ${t.id}">${eye}</button>`:''}</span></td>`,
      tpl:()=>`<td class="c-flow"><span class="c-ellipsis" title="${esc(t.tpl)}">${esc(t.tpl)}</span></td>`,
      group:()=>`<td class="c-group"><span class="c-ellipsis" title="${esc(t.group)}">${esc(t.group)}</span></td>`
    };
    return `<tr class="d-${due}${t.seen?' seen':''}${colorOf(t)?' tint-'+colorOf(t):''}${S.sel.has(t.id)?' sel':''}" data-id="${t.id}">${ck||''}${shownCols().map(k=>cell[k]()).join('')}</tr>`;
  };
  const colsShown=shownCols(),bulkCol=!!(S.bulkMode&&todo),colCount=colsShown.length+(bulkCol?1:0);
  const headCells=(bulkCol?`<th class="ck"><input type="checkbox" data-sel="all" ${picked.length&&picked.length===page.filter(canBatch).length?'checked':''} ${page.filter(canBatch).length?'':'disabled'} aria-label="Chọn tất cả phiếu đủ điều kiện"></th>`:'')+colsShown.map(k=>{const sk=COL_SORT[k],cur=sk&&S.sorts?.find(s=>s.f===sk),lab=COL_META[k][1];return `<th${sk?` class="col-sort${cur?' sorted':''}" data-sort="${sk}" aria-sort="${cur?(cur.dir==='desc'?'descending':'ascending'):'none'}"`:''}>${sk?`<button type="button" class="th-sort" title="Bấm để sắp xếp theo ${lab}">${lab}${cur?` <span class="sort-arw" aria-hidden="true">${cur.dir==='desc'?'↓':'↑'}</span>`:''}</button>`:lab}</th>`}).join('');
  const gShut=S.shut||(S.shut=new Set()),gval=(t,k)=>k==='status'?misaStatus(t)[0]:k==='creator'?String(t.creator??'—'):String(t[k]??'—');
  const body=(list,levels,path='')=>{if(!levels.length)return list.map(row).join('');const k=levels[0];return [...new Set(list.map(t=>gval(t,k)))].sort((a,b)=>a.localeCompare(b,'vi')).map(g=>{const part=list.filter(t=>gval(t,k)===g),key=path+'/'+g,shut=gShut.has(key)||(S.allShut&&!S.opened?.has(key));return `<tr class="hp-grp"><th colspan="${colCount}" style="padding-left:${path?32:12}px"><button data-g="${esc(key)}" aria-expanded="${!shut}">${shut?'▸':'▾'} ${GROUP_LABELS[k]||k}: ${esc(g)} (${part.length})</button></th></tr>`+(shut?'':body(part,levels.slice(1),key))}).join('')};
  const minW=colsShown.reduce((a,k)=>a+COL_META[k][0],0)+(bulkCol?40:0);
  const table=list=>`<div class="hp-scroll m-tablewrap"><table class="m-table" style="min-width:${minW}px"><colgroup>${bulkCol?'<col style="width:40px">':''}${colsShown.map(k=>`<col style="width:${COL_META[k][0]}px">`).join('')}</colgroup><thead><tr>${headCells}</tr></thead><tbody>${body(list,[S.g1,S.g2].filter(Boolean))}</tbody></table></div>`;
  const tail=auto.length?`<div class="hp-auto m-auto"><span class="m-pill red">Quá hạn</span> ${auto.length} phiếu hệ thống đã tự duyệt <button data-do="auto">${showAuto?'Ẩn':'Xem'}</button></div>${showAuto?table(auto):''}`:'';
  const from=v.length?pg.page*size+1:0,to=Math.min(v.length,(pg.page+1)*size);
  const foot=`<div class="m-tablefoot"><span>Tổng số: ${v.length}</span><span class="m-pager"><span>Số dòng/trang</span><select data-s="pageSize" aria-label="Số dòng trên trang" ${grouped?'disabled':''}>${[25,50,100].map(num=>`<option value="${num}" ${(+(S.pageSize)||25)===num?'selected':''}>${num}</option>`).join('')}</select><span>${from} - ${to}</span><button class="m-pgbtn" data-pgstep="-1" ${pg.page<=0?'disabled':''} aria-label="Trang trước">‹</button><button class="m-pgbtn" data-pgstep="1" ${pg.page>=pages-1?'disabled':''} aria-label="Trang sau">›</button></span></div>`;
  return `<div class="hp-listpage"><div class="hp-titlebar"><div class="hp-titleblock"><h1>Hộp Phiếu</h1><p>${esc(SUB[S.tab]||'')}</p></div><div class="hp-titleacts">${todo?`<button class="btn btn-secondary hp-quick${S.bulkMode?' on':''}" data-do="bulkmode" aria-pressed="${S.bulkMode}">Xử lý nhanh</button>`:''}<button class="btn btn-primary" data-do="new">+ Tạo phiếu</button></div></div>
  ${pills}<div class="hp-content"><div class="m-card hp-card">${bulkBar}${toolbar()}<div id="hp-list">${appliedBar()}${v.length?table(page):auto.length&&showAuto?'':emptyHtml()}${tail}${foot}</div></div></div></div>`;
}
function detailHtml(t){
  const real=t.real?realTickets().find(x=>x.id===t.real):null,rsrc=real?realSrcOf(real):null;
  const full=t.id==='PH-0142',steps=stepsOf(t),i=Math.min(S.step,steps.length-1),s=steps[i];
  const branchSelf=!!s&&(s.branchIndex===undefined||s.branchHolder===ME);
  const can=!!s&&s.state==='cur'&&s.type==='Duyệt'&&mine(t)&&branchSelf&&t.status==='Đang xử lý'&&!t.need&&!t.draft;
  const needMe=!!(real&&real.need&&real.creator===ME),draftMe=!!(real&&real.draft&&real.creator===ME);
  const canFill=!!(real&&s&&s.state==='cur'&&(s.type==='Điền thông tin'||s.type==='Thực hiện')&&mine(t)&&branchSelf&&!t.done&&!t.need&&!t.draft);
  const fmtTime=ms=>{try{return new Date(ms||Date.now()).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}catch(e){return''}};
  const d=real?{talk:(real.talk||[]),log:[...(real.log||[])].reverse().map(e=>[e.by||'Hệ thống',(e.text||'')+(e.note?' · '+e.note:''),fmtTime(e.at)])}:dataOf(t);
  const [stLbl,stCls]=misaStatus(t);
  let fields=full?FULL.fields:[['Người tạo',t.creator],['Ngày tạo',dateOf(t)],['Nhóm quy trình',t.group],['Quy trình',t.tpl],['Trạng thái',stLbl],['Hạn xử lý',sla(t)],['Người đang giữ',holderOf(t)],['Bước hiện tại',t.n?`${t.n}/${t.total} · ${t.step}`:'Đã kết thúc']];
  let fieldGroups=null,fieldVal=null;
  if(real){const data=real.data||{},allFs=(rsrc?.fields||[]).filter(f=>f.type!=='file'&&f.type!=='title'),blk=realBlockForStep(rsrc,s),visFs=(real.need?allFs:allFs.filter(f=>blk?.perm?.[f.id]?.v===true));
    fieldVal=f=>{const raw=data[f.label];if(raw===undefined||raw===null||raw==='')return '—';if(f.type==='money'){const n=Number(String(raw).replace(/[^\d.-]/g,''));return Number.isFinite(n)&&String(raw).trim()!==''?n.toLocaleString('vi-VN')+' ₫':String(raw)}if(f.type==='date'){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(raw));return m?`${m[3]}/${m[2]}/${m[1]}`:String(raw)}return String(raw)};
    const rows=visFs.map(f=>[f.label,fieldVal(f)]);fields=rows.length?rows:[['Trường dữ liệu','Bước này không có trường dữ liệu được xem.']];
    if(visFs.length&&rsrc?.info?.groups?.length)fieldGroups={visFs,groups:rsrc.info.groups};
  }
  const editFill=!!canFill,stepBlk=real?realBlockForStep(rsrc,s):null,realDefs=real?Object.fromEntries(((rsrc?.fields)||[]).map(f=>[f.label,f])):null;
  const endedView=!!(t.done||(real&&real.done)||t.status==='Hoàn tất'||t.status==='Từ chối'||t.status==='Đã tự duyệt'||s&&s.type==='Kết thúc');
  const fieldHtml=(k,v,idx,cls='')=>{const req=full&&['Tên thiết bị','Số lượng'].includes(k)?' <em>*</em>':'';const fld=real&&editFill?realDefs?.[k]:null;if(fld&&stepBlk?.perm?.[fld.id]?.e){const star=typeof wsIsReq==='function'&&wsIsReq(fld,real.data||{})?' <em>*</em>':'';return `<div class="m-frow${cls}"><label>${esc(k)}${star}</label><div>${typeof wsRunCtl==='function'?wsRunCtl(fld,'data-hpf',((real.data||{})[k])??''):esc(v)}</div></div>`}if(k==='Tệp đính kèm')return `<div class="m-frow${cls}"><label>${esc(k)}</label><div><span class="m-file"><i>X</i>${esc(v)}</span></div></div>`;return `<div class="m-frow${cls}"><label>${esc(k)}${req}</label><div>${esc(v)||'-'}</div></div>`};
  let fieldsHtml=fields.map((f,j)=>fieldHtml(f[0],f[1],j)).join(''),summaryHtml='',heroStats=[];
  const fieldRow=(label,value,wide)=>fieldHtml(label,value,0,wide?' wide':'');
  const groupHtml=(title,rows)=>rows.length?`<section class="m-fgroup"><h4>${esc(title)}</h4><div class="m-fgrid">${rows.map(([label,value,wide])=>fieldRow(label,value,wide)).join('')}</div></section>`:'';
  if(fieldGroups){
    fieldsHtml=fieldGroups.groups.map(g=>{const gf=fieldGroups.visFs.filter(f=>(g.ids||[]).includes(f.id));if(!gf.length)return '';
      return groupHtml(g.title,gf.map(f=>{const v=fieldVal(f),wide=f.type==='text'&&(f.typeConfig==='Nhiều dòng'||/địa điểm|ghi chú|điều khoản|nhà cung cấp|tên thiết bị/i.test(f.label))||String(v).length>42;return [f.label,v,wide]}))}).join('');
    const keys=[['Thành tiền','x06'],['Số lượng','x04'],['Mức độ ưu tiên','x10'],['Ngày cần giao','x09']];
    heroStats=keys.map(([lab,id])=>{const f=fieldGroups.visFs.find(x=>x.id===id);return f?{label:lab,value:fieldVal(f)}:null}).filter(Boolean);
  } else if(full){
    const fv=l=>{const f=FULL.fields.find(x=>x[0]===l);return f?f[1]:''};
    const groups=[
      ['Thiết bị & chi phí',['Tên thiết bị','Số lượng','Đơn giá','Tổng giá trị']],
      ['Mục đích & thời hạn',['Lý do','Ngày cần','Mức độ ưu tiên']],
      ['Phân loại & chứng từ',['Bộ phận đề nghị','Loại thiết bị','Tệp đính kèm']]
    ];
    fieldsHtml=groups.map(([title,labels])=>groupHtml(title,labels.filter(l=>FULL.fields.some(x=>x[0]===l)).map(l=>{const v=fv(l);return [l,v,l==='Lý do'||l==='Tệp đính kèm'||String(v).length>42]}))).join('');
    heroStats=[
      {label:'Tổng giá trị',value:fv('Tổng giá trị'),note:`${fv('Số lượng')} laptop · ${fv('Đơn giá')}/máy`},
      {label:'Số lượng',value:fv('Số lượng')},
      {label:'Ngày cần',value:fv('Ngày cần')},
      {label:'Mức độ ưu tiên',value:fv('Mức độ ưu tiên')}
    ].filter(x=>x.value);
  } else if(!real){
    const vm=Object.fromEntries(fields);
    const groups=[
      ['Tổng quan',['Người tạo','Ngày tạo','Nhóm quy trình','Quy trình']],
      ['Xử lý',['Trạng thái','Hạn xử lý','Người đang giữ','Bước hiện tại']]
    ];
    fieldsHtml=groups.map(([title,labels])=>groupHtml(title,labels.filter(l=>vm[l]!==undefined).map(l=>[l,vm[l],false]))).join('');
    const ddl=deadlineDate(sla(t));
    heroStats=[
      {label:'Hạn xử lý',value:sla(t),note:ddl&&ddl!=='---'?`Hạn chót ${ddl}`:'',cls:dueOf(t)},
      {label:'Người tạo',value:t.creator},
      {label:'Bước hiện tại',value:`${i+1}/${steps.length} · ${s?s.name:'Hoàn tất'}`},
      {label:'Quy trình',value:t.tpl}
    ].filter(x=>x.value);
  }
  if(!heroStats.length){const ddl=deadlineDate(sla(t));heroStats=[{label:'Hạn xử lý',value:sla(t),note:ddl&&ddl!=='---'?`Hạn chót ${ddl}`:'',cls:dueOf(t)},{label:'Trạng thái',value:stLbl},{label:'Người tạo',value:t.creator},{label:'Bước hiện tại',value:`${i+1}/${steps.length} · ${s?s.name:'Hoàn tất'}`}]}
  const heroLead=heroStats[0],heroRest=heroStats.slice(1);
  const cardTitle=(fieldGroups||full)?'Nội dung đề nghị':'Thông tin phiếu';
  const heroMeta=`<span class="m-hm m-hm-who">${misaAva(t.creator)}<span><b>${esc(t.creator)}</b><small>Người tạo</small></span></span><span class="m-hm"><small>Ngày tạo</small><b>${esc(dateOf(t))}</b></span><span class="m-hm"><small>Nhóm quy trình</small><b>${esc(t.group)}</b></span><span class="m-hm"><small>Mã phiếu</small><b>${esc(t.id)}${full?' · v8':''}</b></span>`;
  const stats=real&&s.type==='Duyệt'?[['Người xử lý',s.who],['SLA kỳ vọng',s.sla?`${s.sla} giờ`:'—'],['Hạn xử lý',sla(t)],['Kết quả',s.state==='done'?'Đã xong':s.state==='cur'?s.note:'Chưa tới']]:s.type==='Duyệt'?[['Luồng phê duyệt',full?'Duyệt lần lượt · 4 người':s.who],['SLA kỳ vọng',full?'8 giờ':'—'],['Khi quá hạn',full?'Hệ thống tự duyệt':'—'],['Kết quả',s.state==='done'?'Đồng ý':'Chưa quyết định']]:[['Người xử lý',s.who],['SLA kỳ vọng',s.sla?`${s.sla} giờ`:'—'],['Khi quá hạn','—'],['Kết quả',s.state==='done'?s.note:'Chưa quyết định']];
  const people=full&&i===2?`<div class="m-people"><div class="m-stepbox-h"><b>Người duyệt bước này</b><span class="m-people-sum">${FULL.people.filter(p=>p[2]==='Đã duyệt').length?`${FULL.people.filter(p=>p[2]==='Đã duyệt').length}/${FULL.people.length} đã duyệt`:'Chưa có ai duyệt'}</span></div>${FULL.people.map((p,j)=>{const st=j===0&&d.decided||p[2];return `<div class="m-prow">${misaAva(p[0],j)}<span><b>${p[0]}</b><small>${p[1]}</small></span><span class="st s-${st==='Đã duyệt'?'ok':j===0?'cur':'next'}"><b>${st}</b><small>${j===0&&d.decided?'Vừa xong':p[3]}</small></span></div>`}).join('')}</div>`:'';
  let next='';
  if(s.type==='Duyệt'){
    const nx=steps[i+1],nxName=nx&&nx.name&&nx.name!=='Kết thúc'?nx.name:'';
    const nxWho=nx&&nx.who&&!['Hệ thống','—',''].includes(nx.who)?` (${whoShort(nx.who,1)})`:'';
    next=`<div class="m-next"><div class="m-next-h">Sau khi bạn quyết định</div><ul class="m-next-list"><li><span class="m-next-k ok">Đồng ý</span><span>${nxName?`Chuyển sang bước <b>${esc(nxName)}</b>${esc(nxWho)}`:'Hoàn tất phiếu'}</span></li><li><span class="m-next-k rej">Từ chối</span><span>Kết thúc phiếu với trạng thái <b>Từ chối</b></span></li><li><span class="m-next-k back">Trả lại</span><span>Gửi về người tạo${t.creator?` (${esc(t.creator)})`:''} để bổ sung</span></li></ul></div>`;
  }else if(s.type==='Điền thông tin'){
    const nx=steps[i+1];next=`<div class="m-next"><div class="m-next-h">Sau khi bạn gửi</div><ul class="m-next-list"><li><span class="m-next-k go">Gửi</span><span>Chuyển sang bước <b>${esc(nx?.name==='Kết thúc'?'Hoàn tất':nx?.name||'tiếp theo')}</b></span></li></ul></div>`;
  }else if(s.type==='Thực hiện'){
    const nx=steps[i+1];next=`<div class="m-next"><div class="m-next-h">Sau khi bạn gửi</div><ul class="m-next-list"><li><span class="m-next-k go">Hoàn thành</span><span>${s.branchIndex!==undefined?'Xong việc <b>'+esc(s.name)+'</b>. Khi các việc song song khác cũng xong, phiếu sẽ tự chuyển sang bước tiếp theo.':'Chuyển sang bước <b>'+esc(nx?.name==='Kết thúc'?'Hoàn tất':nx?.name||'tiếp theo')+'</b>'}</span></li></ul></div>`;
  }
  if(s.state==='done')next='';
  const fl=followersOf(t);
  const more=S.pop==='detailmore'?`<div class="m-detailmore hp-pop" role="dialog" aria-label="Thao tác khác"><button data-do="back2" ${can?'':'disabled'}>↩ Trả lại</button><button data-do="transfer">⇢ Chuyển tiếp</button><button data-do="followers">☆ Theo dõi</button><button data-do="copy">⧉ Sao chép liên kết</button><button data-do="bookmark">🔖 Đánh dấu</button></div>`:'';
  const meta=[['ID',t.id],['Người tạo',t.creator],['Ngày tạo',dateOf(t)],['Quy trình',t.tpl],['Phiên bản','V1']];
  const stepBtn=(x,j)=>`<button class="m-step ${x.state}${j===i?' on':''}" data-step="${j}"><span class="m-steprail"><em class="m-stepnum">${x.state==='done'?'✓':j+1}</em>${j<steps.length-1?'<i class="m-stepline"></i>':''}</span><span class="m-stepbody"><b>${esc(x.name)}</b><small>${x.who?`<i class="hp-ava" style="width:18px;height:18px;font-size:8px;background:#18a293">${misaInitials(firstWho(x.who))}</i>`:''}<span title="${esc(x.who||'')}">${esc(whoRail(x.who||''))}${x.note?' · '+esc(x.note):''}</span></small></span></button>`;
  const doneCount=steps.filter(x=>x.state==='done').length,manySteps=steps.length>10&&doneCount>1,showDone=!!S.showDone;
  const stepsHtml=manySteps&&!showDone
    ? `<button type="button" class="m-step m-stepmore" data-do="toggleDone"><span class="m-steprail"><em class="m-stepnum">✓</em></span><span class="m-stepbody"><b>${doneCount} bước đã xong</b><small>Bấm để xem lại</small></span></button>`+steps.map((x,j)=>x.state==='done'?'':stepBtn(x,j)).join('')
    : steps.map(stepBtn).join('')+(manySteps?`<button type="button" class="m-step m-stepmore" data-do="toggleDone"><span class="m-steprail"><em class="m-stepnum">↑</em></span><span class="m-stepbody"><b>Thu gọn ${doneCount} bước đã xong</b></span></button>`:'');
  return `<div class="m-detail">
    <div class="m-detailbar"><button class="m-backbtn" data-do="back" aria-label="Quay lại danh sách">← <span>Hộp Phiếu</span></button><span class="m-crumb-sep">/</span><b class="m-crumb-id">${esc(t.id)}</b><span class="m-pill ${stCls}">${stLbl}</span><span class="sp"></span>${real?'':`<button class="m-btn" data-do="draft">Lưu nháp</button>`}${canFill?`<button class="m-btn blue" data-do="hpsend">Gửi xử lý</button>`:(endedView?'':`<button class="m-btn danger" data-do="rej" ${can?'':'disabled'} title="${can?'':'Chưa tới lượt bạn xử lý'}">Từ chối</button><button class="m-btn blue" data-do="ok" ${can?'':'disabled'} title="${can?'':'Chưa tới lượt bạn xử lý'}">Đồng ý</button>`)}<span class="hp-pop-wrap"><button class="m-morebtn" data-pop="detailmore" aria-label="Thao tác khác" aria-expanded="${S.pop==='detailmore'}">⋮</button>${more}</span></div>
    <div class="m-hero">
      <div class="m-hero-top">
        <div class="m-hero-main">
          <div class="m-kicker">${esc(t.tpl)}</div>
          <h1>${esc(t.title)}</h1>
          <div class="m-hero-meta">${heroMeta}</div>
        </div>
        <div class="m-hero-lead${heroLead.cls?' due-'+heroLead.cls:''}">
          <small>${esc(heroLead.label)}</small>
          <strong title="${esc(heroLead.value)}">${esc(heroLead.value)}</strong>
          ${heroLead.note?`<span>${esc(heroLead.note)}</span>`:''}
          ${can?`<em class="m-turn"><i></i> Đến lượt bạn · Bước ${i+1}/${steps.length}</em>`:''}
        </div>
      </div>
      ${heroRest.length?`<div class="m-hero-kpis">${heroRest.map(x=>`<div><small>${esc(x.label)}</small><b title="${esc(x.value)}">${esc(x.value)}</b></div>`).join('')}</div>`:''}
    </div>
    ${real&&real.branches&&real.branches.length&&!canFill?`<div class="m-alert"><b>Đang làm song song ${real.branches.length} việc (${real.branches.filter(b=>b.done).length} việc đã xong).</b> ${s.branchIndex!==undefined?(s.branchDone?'Việc này đã xong.':`Việc này do <b>${esc(s.branchHolder||'—')}</b> phụ trách.`):'Chọn một việc để xem chi tiết.'}${real.branches.some(b=>!b.done&&b.holder===ME)?' Bạn còn việc đang chờ làm.':''}${(()=>{const j=rsrc&&real.par&&real.par.join?rsrc.B?.[real.par.join]:null,nt=j&&j.next&&rsrc&&rsrc.B?rsrc.B[j.next]:null;return nt?` Khi cả ${real.branches.length} việc xong, phiếu tự chuyển sang bước “${esc(nt.title)}”.`:''})()}</div>`:''}
    ${real&&(real.need||real.draft||canFill)?`<div class="m-alert">${real.need?`<b>Phiếu bị trả lại.</b> Lý do: “${esc(real.need.note)}”. ${needMe?'Bổ sung nội dung hoặc tệp rồi gửi lại.':'Đang chờ người tạo bổ sung.'}`:real.draft?`<b>Phiếu đang lưu nháp.</b> ${draftMe?'Bổ sung nếu cần rồi bấm Gửi xử lý.':'Chưa gửi xử lý.'}`:`<b>${s.branchIndex!==undefined?'Đến lượt bạn làm việc này.':'Đến lượt bạn điền thông tin.'}</b> ${s.branchIndex!==undefined?`Việc “${esc(s.name)}” đang chờ bạn. Nhập thông tin bên dưới rồi bấm Gửi xử lý.`:'Nhập thông tin bên dưới rồi bấm Gửi xử lý.'}`}${needMe?` <button class="m-btn blue" data-do="resend">Gửi lại cho ${esc(real.need.holder)}</button> <a class="m-btn" href="#/ticket?id=${encodeURIComponent(real.id)}">Sửa nội dung rồi gửi</a>`:''}${draftMe?` <button class="m-btn blue" data-do="senddraft">Gửi xử lý</button> <a class="m-btn" href="#/ticket?id=${encodeURIComponent(real.id)}">Mở để bổ sung</a>`:''}${canFill?` <button class="m-btn blue" data-do="hpsend">Gửi xử lý</button>`:''}</div>`:''}
    <div class="m-detailgrid"><div class="m-maincard"><div class="m-cardhead"><h2>${cardTitle}</h2>${full?'<span class="m-ver">Phiên bản v8</span>':''}</div><div class="m-form">${summaryHtml}${fieldsHtml}${real?`<div class="m-frow"><label>Tệp đính kèm</label><div class="hp-files">${(real.attachments||[]).length?real.attachments.map(f=>`<span class="m-file"><i>X</i>${esc(f.name)}${f.data?` <a href="${f.data}" download="${esc(f.name)}" target="_blank" rel="noopener">Mở</a>`:''}</span>`).join(''):'<span class="m-rel-empty">Chưa có tệp đính kèm</span>'}${!real.done&&!real.draft?`<button type="button" class="m-addbtn" data-do="upload">＋ Tải tệp</button><input type="file" id="hp-file-input" multiple hidden>`:''}</div></div>`:''}</div><div class="m-formactions"><div class="m-related">${(t.related||[]).length?`<span class="m-rel-label">Người liên quan:</span>${t.related.map(n=>`<span class="m-rel-chip">${misaAva(n)}<b>${esc(n)}</b><button type="button" data-unrel="${esc(n)}" aria-label="Bỏ ${esc(n)}">×</button></span>`).join('')}`:'<span class="m-rel-empty">Chưa có người liên quan</span>'}</div><button class="m-addbtn" data-do="related">＋ Thêm người liên quan</button></div><div class="m-stepbox"><div class="m-stepbox-h"><b><small>Bước ${i+1}/${steps.length}</small>${esc(s.name)}</b><span class="m-pill ${s.state==='done'?'green':s.state==='cur'?(can?'blue':'amber'):'gray'}">${s.state==='done'?'Đã xong':s.state==='cur'?(can?'Chờ bạn duyệt':stLbl):'Chưa tới lượt'}</span></div><div class="m-stats">${stats.map(([k,v])=>{const many=k==='Người xử lý'&&String(v).split(', ').filter(Boolean).length>1;return `<div><small>${k}</small>${many?`<button type="button" class="m-peoplebtn" data-do="approvers" title="${esc(v)}" aria-label="Xem ${String(v).split(', ').filter(Boolean).length} người duyệt">${esc(whoShort(v,2))}</button>`:`<b title="${esc(v)}">${esc(whoShort(v,2))}</b>`}</div>`}).join('')}</div>${people}${next}</div></div>
    <div class="m-detailrail"><aside class="m-sidecard"><h3>Các bước thực hiện</h3><div class="m-stepper">${stepsHtml}</div></aside><aside class="m-sidecard m-followcard"><div class="m-stepbox-h"><h3>Người theo dõi (${fl.length})</h3><button class="m-addbtn" data-do="followers">＋ Theo dõi</button></div><p class="m-muted">Chỉ xem và nhận thông báo, không duyệt.</p><div class="m-followers">${fl.length?fl.map((n,j)=>`<span title="${esc(n)}">${misaAva(n,j)}</span>`).join(''):'<span class="m-rel-empty">Chưa có người theo dõi</span>'}</div></aside></div></div>
    <div class="m-bottomgrid"><div class="m-maincard m-talkcard"><div class="hp-tabs m-tabs2"><button data-side="talk" class="${S.side==='talk'?'on':''}">Trao đổi (${d.talk.length})</button><button data-side="log" class="${S.side==='log'?'on':''}">Lịch sử</button></div>${S.side==='talk'?`<div class="hp-talk">${d.talk.map(c=>`<div>${misaAva(c[0])}<span><b>${esc(c[0])}</b> <small>· ${c[1]}</small><p>${esc(c[2]).replace('@Trần Thị Bình','<strong>@Trần Thị Bình</strong>')}</p></span></div>`).join('')}</div><div class="hp-say"><small>Nhắc tên:</small> ${['Nguyễn Văn An','Phạm Thu Dung','Lê Quốc Cường'].map(n=>`<button class="chip" data-at="${n}">@${n}</button>`).join('')}<form><input id="hp-cmt" placeholder="Viết bình luận, @ để nhắc tên…" aria-label="Viết bình luận"><button class="btn btn-primary">Gửi</button></form></div>`:`<ul class="hp-log">${d.log.map(l=>`<li><b>${esc(l[0])}</b> ${esc(l[1])}<small>${l[2]}</small></li>`).join('')}</ul>`}</div>
</div>
  </div>`;
}

function stepsOf(t){
  if(t.real){const tk=realTickets().find(x=>x.id===t.real);const rs=tk?(tk.branches&&tk.branches.length?realFlowStepsParallel(tk):realFlowStepsAll(tk)):null;if(rs&&rs.length)return rs}
  const full=t.id==='PH-0142',done=t.n===0;
  const names=full?[['Điền thông tin','Điền thông tin',t.creator,'Đã gửi'],['Kế toán trưởng duyệt','Duyệt','Phạm Thu Dung','Đã duyệt'],['Trưởng phòng Kinh doanh duyệt','Duyệt',DEFAULT_USER+' +3 người','Đang xử lý · 6 giờ'],['Trưởng phòng Pháp chế duyệt','Duyệt','Ngô Thanh Hoa','Chưa tới'],['CEO duyệt cuối','Duyệt','Lê Quốc Cường','Chưa tới'],['Hoàn tất','Kết thúc','Hệ thống','Chưa tới']]
    :Array.from({length:t.total},(_,i)=>{const n=i+1,cur=n===t.n;return[n===1?t.tpl:n===t.total?'Kết thúc':cur?t.step:'Bước '+n,n===1?'Điền thông tin':n===t.total?'Kết thúc':'Duyệt',n===1?t.creator:n===t.total?'Hệ thống':cur?t.holder.replace(' đang giữ',''):(Array.isArray(t.next)&&t.next[n-1-t.n]?t.next[n-1-t.n]:'—'),done||n<t.n?'Đã xong':cur?t.status:'Chưa tới']});
  return names.map((x,i)=>({name:x[0],type:x[1],who:x[2],note:x[3],state:done||i+1<t.n?'done':i+1===t.n?'cur':'next'}));
}
function detailHtmlOld(t){
  const full=t.id==='PH-0142',steps=stepsOf(t),i=Math.min(S.step,steps.length-1),s=steps[i],can=s.state==='cur'&&mine(t),d=dataOf(t);
  const kv=rows=>'<dl>'+rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')+'</dl>';
  const stats=s.type==='Duyệt'?[['Luồng phê duyệt',full?'Duyệt lần lượt · 4 người':s.who],['SLA kỳ vọng',full?'8 giờ':'—'],['Khi quá hạn','Hệ thống tự duyệt'],['Kết quả',s.state==='done'?'Đồng ý':'Chưa có']]
    :[['Người xử lý',s.who],['SLA kỳ vọng','—'],['Khi quá hạn','—'],['Kết quả',s.state==='done'?s.note:'Chưa có']];
  const people=full&&i===2?`<div class="hp-h3"><h3>Người xét duyệt của bước</h3><b>${FULL.people.filter(p=>p[2]==='Đã duyệt').length}/${FULL.people.length} đã duyệt</b></div><div class="hp-people">${FULL.people.map((p,j)=>{const st=j===0&&d.decided||p[2];return `<div>${ava(p[0],j)}<span><b>${p[0]}</b><small>${p[1]}</small></span><span class="st s-${st==='Đã duyệt'?'ok':j===0?'cur':'next'}"><b>${st}</b><small>${j===0&&d.decided?'Vừa xong':p[3]}</small></span><em class="s-${st==='Đã duyệt'?'ok':st==='Đang chờ duyệt'?'cur':'next'}">${st==='Đã duyệt'?'✓':''}</em></div>`}).join('')}</div>`:'';
  const info=s.type==='Duyệt'?[['Quyền trên trường','Chỉ xem toàn bộ thông tin phiếu'],['Ý kiến duyệt','Không bắt buộc khi Đồng ý']]:full&&i===0?FULL.fields:[];
  const next=s.type==='Duyệt'?['Đồng ý → '+(steps[i+1]?.name==='Kết thúc'?'Hoàn tất':steps[i+1]?.name),'Từ chối → Từ chối','Trả lại → Người tạo bổ sung']:s.type==='Điền thông tin'?['Gửi → '+steps[i+1].name]:[];
  return `<div class="hp-crumb"><button data-do="back" aria-label="Quay lại">‹</button><span>Phiếu › ${esc(t.group)} › ${esc(t.tpl)}${full?' · v8':''}</span></div>
  <div class="hp-card hp-top"><div class="row"><div><small>${t.id} ${tag(t.status)} ${tag(t.sla==='—'?t.status:t.sla)}</small><h1>${esc(t.title)}</h1></div><span class="sp"></span>
    ${[['Nhóm Mẫu › Mẫu',t.group+' › '+t.tpl],['Người tạo',t.creator],['Ngày tạo',full?FULL.created:'—'],['Tiến độ',t.n?'Bước '+t.n+'/'+t.total:'Đã kết thúc']].map(([k,v])=>`<span class="meta"><small>${k}</small><b>${esc(v)}</b></span>`).join('')}</div>
    <p class="hp-banner">${mine(t)?'<b>Bạn là người xử lý bước hiện tại</b> Thông tin chỉ xem, quyết định ở cuối khung giữa.':'<b>Bạn đang xem phiếu</b> Thông tin chỉ xem.'}</p></div>
  <div class="hp-cols">
    <div class="hp-card hp-steps"><h2>Các bước của phiếu</h2><p class="mu">Theo cấu hình Mẫu${full?' v8':''}. Bấm để xem từng bước.</p>${steps.map((x,j)=>`<button data-step="${j}" class="${j===i?'on':''}"><em class="${x.state}">${x.state==='done'?'✓':j+1}</em><span><b>${esc(x.name)}</b><small>${x.type} · ${esc(x.who)}</small><strong class="${x.state}">${esc(x.note)}</strong></span></button>`).join('')}</div>
    <div class="hp-card hp-main"><div class="hp-h2"><span class="hp-tag ${s.type==='Duyệt'?'violet':'gray'}">${s.type}</span><h2>${esc(s.name)}</h2><span class="sp"></span>${tag(s.state==='done'?'Đã xong':s.state==='cur'?t.status:'Chưa tới')}</div>
      ${full&&i===2?'<h3>Thông tin phiếu</h3>'+kv(FULL.fields):''}
      <div class="hp-stats">${stats.map(([k,v])=>`<div><small>${k}</small><b class="${v==='Hệ thống tự duyệt'?'warn':''}">${esc(v)}</b></div>`).join('')}</div>${people}
      ${info.length?'<h3>Thông tin của bước</h3>'+kv(info):''}
      ${next.length?'<h3>Kết quả có thể và bước tiếp theo</h3><div class="hp-next">'+next.map(x=>`<span class="hp-tag gray">${esc(x)}</span>`).join('')+'</div>':''}
      ${can?'<div class="hp-acts"><button class="btn btn-primary" data-do="ok">✓ Đồng ý</button><button class="btn btn-secondary" data-do="back2">↩ Trả lại</button><button class="btn btn-secondary hp-danger" data-do="rej">✕ Từ chối</button><span class="mu">Từ chối và Trả lại bắt buộc nhập lý do</span></div>':''}</div>
    <div><div class="hp-card hp-follow"><div class="hp-h3"><h4>NGƯỜI THEO DÕI (${followersOf(t).length})</h4><button data-do="followers">+ Theo dõi</button></div><p class="mu">Chỉ xem và nhận thông báo, không duyệt.</p><div>${followersOf(t).map(ava).join('')}</div></div>
      <div class="hp-card hp-side"><div class="hp-tabs"><button data-side="talk" class="${S.side==='talk'?'on':''}">Trao đổi (${d.talk.length})</button><button data-side="log" class="${S.side==='log'?'on':''}">Lịch sử</button></div>
      ${S.side==='talk'?`<div class="hp-talk">${d.talk.map(c=>`<div>${ava(c[0])}<span><b>${esc(c[0])}</b> <small>· ${c[1]}</small><p>${esc(c[2]).replace('@Trần Thị Bình','<strong>@Trần Thị Bình</strong>')}</p></span></div>`).join('')}</div>
        <div class="hp-say"><small>Nhắc tên:</small> ${['Nguyễn Văn An','Phạm Thu Dung','Lê Quốc Cường'].map(n=>`<button class="chip" data-at="${n}">@${n}</button>`).join('')}<form><input id="hp-cmt" placeholder="Viết bình luận, @ để nhắc tên…" aria-label="Viết bình luận"><button class="btn btn-primary">Gửi</button></form></div>`
      :`<ul class="hp-log">${d.log.map(l=>`<li><b>${esc(l[0])}</b> ${esc(l[1])}<small>${l[2]}</small></li>`).join('')}</ul>`}</div></div>
  </div>`;
}

function notiHtml(){
  const all=NOTI.map((n,i)=>[n,i]),todo=all.filter(([n])=>todoNoti(n)),fyi=all.filter(([n])=>n[0]!=='do');
  const item=([n,i])=>`<button data-n="${i}" class="${n[3]&&!S.read.has(i)?'unread':''}"><em class="${n[0]}">${n[0]==='do'?'✓':'i'}</em><span><b>${esc(n[1])}</b><small>${esc(n[2])}</small></span></button>`;
  const list=(S.noti==='do'?'':'<h3>Cần bạn làm</h3>')+(todo.map(item).join('')||'<p class="mu" style="padding:16px">Không còn việc nào</p>')+(S.noti==='do'?'':'<h3>Để biết</h3>'+fyi.map(item).join(''));
  return `<div class="hp-noti-h"><h2>Thông báo</h2><span class="sp"></span><button data-do="seen">Đánh dấu đã đọc</button><button data-do="closenoti" aria-label="Đóng">✕</button></div>
  <div class="hp-tabs"><button data-noti="do" class="${S.noti==='do'?'on':''}">Cần làm (${todo.length})</button><button data-noti="all" class="${S.noti==='all'?'on':''}">Tất cả</button></div>
  <div class="hp-noti-l">${list}</div>
  <div class="hp-noti-f"><span class="mu">Thông báo cùng phiếu được gộp</span><button data-do="allwork">Xem tất cả việc</button></div>`;
}
const todoNoti=n=>n[0]==='do'&&mine(by(n[4])); // xử lý xong thì thôi là việc
const badge=()=>NOTI.filter((n,i)=>todoNoti(n)&&n[3]&&!S.read.has(i)).length;

function render(){
  syncRealTickets();
  const root=document.getElementById('hp');
  if(root){
    const t=S.open&&DATA.find(x=>x.id===S.open);
    root.classList.toggle('is-detail',!!t);
    const sub=document.getElementById('hp-subnav');if(sub)sub.innerHTML=sideHtml();
    document.getElementById('hp-body').innerHTML=t?detailHtml(t):listHtml();
    const all=root.querySelector('[data-sel="all"]');if(all)all.indeterminate=!all.checked&&!!root.querySelector('[data-sel]:not([data-sel="all"]):checked');
  }
  let p=document.getElementById('hp-noti');
  if(!S.noti){p?.remove()}else{if(!p){p=document.createElement('div');p.id='hp-noti';p.setAttribute('role','dialog');p.setAttribute('aria-label','Thông báo');document.body.appendChild(p)}p.innerHTML=notiHtml()}
  document.querySelector('.hdr-icon-btn[aria-label="Thông báo"]')?.setAttribute('data-n',badge());
}
const open=id=>{const t=DATA.find(x=>x.id===id);if(!t)return;t.seen=true;S.recent=[id,...(S.recent||[]).filter(x=>x!==id)].slice(0,3);NOTI.forEach((n,i)=>{if(n[0]==='do'&&n[4]===+t.id.slice(-3))S.read.add(i)});S.open=id;S.step=pickStep(t);S.side='talk';render()};
function decide(t,kind,why){
  const d=dataOf(t);
  if(kind==='ok'){d.decided='Đã duyệt';const last=t.n>=t.total-1;Object.assign(t,last?{n:0,status:'Hoàn tất',sla:'—',holder:''}:{n:t.n+1,holder:'Người duyệt tiếp theo đang giữ',step:'Bước '+(t.n+1)})}
  else if(kind==='rej'){d.decided='Đã từ chối';Object.assign(t,{n:0,status:'Từ chối',sla:'—',holder:''})}
  else{d.decided='Đã trả lại';Object.assign(t,{n:1,step:t.tpl,status:'Cần bổ sung',sla:'Còn 1 ngày',holder:t.creator+' đang giữ'})}
  const word={ok:'đồng ý',rej:'từ chối',back2:'trả lại'}[kind];
  d.log.push([ME,word+(why?': '+why:''),'Vừa xong']);Object.assign(t,{upd:'Bạn '+word,ago:'Vừa xong'});
}
/* Quyết định + Hoàn tác trong 8 giây; đang ở màn chi tiết thì nhảy sang phiếu kế cần làm. */
let undoTimer;
function hideUndo(){clearTimeout(undoTimer);document.getElementById('hp-undo')?.remove()}
function act(list,kind,why){
  const real=list.filter(t=>t.real),mock=list.filter(t=>!t.real),word={ok:'duyệt',rej:'từ chối',back2:'trả lại'}[kind];
  if(real.length){realAction(real,kind,why);S.sel.clear();render();const rt=S.open&&DATA.find(x=>x.id===S.open);if(rt){S.step=pickStep(rt);render()}showToast('Đã '+word+' '+real.map(t=>t.id).join(', '));}
  if(!mock.length)return;
  const before=mock.map(t=>[t,structuredClone({...t,data:dataOf(t)})]),wasOpen=S.open,sel=new Set(S.sel);
  mock.forEach(t=>decide(t,kind,why));S.sel.clear();
  let next;
  if(wasOpen&&S.tab==='todo'){next=visible().filter(mine).sort((a,b)=>rank(a)-rank(b)||hours(a)-hours(b))[0];if(next){open(next.id)}else{S.open=null;render()}}else render();
  hideUndo();
  const bar=document.createElement('div');bar.id='hp-undo';bar.setAttribute('role','status');
  bar.innerHTML=`<span>Đã ${word} ${mock.length>1?mock.length+' phiếu':mock[0].id}${next?' · đang mở phiếu kế tiếp':''}</span><button type="button">Hoàn tác</button>`;
  bar.querySelector('button').onclick=()=>{before.forEach(([t,old])=>{delete t.auto;Object.assign(t,old)});S.sel=sel;hideUndo();if(wasOpen)open(wasOpen);else render()};
  document.body.appendChild(bar);undoTimer=setTimeout(hideUndo,8000);
}

function approversModal(t,st){
  const names=String(st.who||'').split(', ').filter(Boolean);if(!names.length)return;
  const tk=t.real?realTickets().find(x=>x.id===t.real):null;
  const logs=tk?[...(tk.log||[])]:dataOf(t).log.map(l=>({by:l[0],text:l[1]}));
  const actor=[...logs].reverse().find(e=>/Đã duyệt/.test(e.text||'')&&String(e.text||'').includes('"'+st.name+'"'))?.by;
  const row=n=>{let lbl,cls;if(st.state==='done'){lbl=n===actor?'Đã duyệt':'Không cần duyệt';cls=n===actor?'ok':'muted'}else if(st.state==='cur'){lbl=n===ME?'Chờ bạn duyệt':'Đang chờ';cls=n===ME?'cur':'wait'}else{lbl='Chưa tới lượt';cls='muted'}return `<div class="hp-aprow"><span class="hp-apname">${misaAva(n)}<b>${esc(n)}${n===ME?' (bạn)':''}</b></span><span class="hp-tag ${cls}">${lbl}</span></div>`};
  const note=st.state==='done'?'Bước đã xong. Chỉ cần 1 trong '+names.length+' người duyệt.':'Chỉ cần 1 trong '+names.length+' người duyệt.';
  dossierModal(`Người duyệt bước "${st.name}"`,`<div class="fl-f"><p class="hp-apnote">${esc(note)}</p><div class="hp-aplist">${names.map(row).join('')}</div></div>`,`<button class="btn btn-primary" onclick="dossierClose()">Đóng</button>`);
}
function pplPickerModal(title,current,onSave){
  const all=(typeof FUSERS!=='undefined'&&FUSERS.length?FUSERS:followerPeople).slice();
  const sel=new Set(current);
  const dlg=dossierModal(title,`<div class="fl-f"><label class="hp-ppl-lab" for="hp-ppl-q">Tìm người trong công ty (${all.length} người)</label><input class="fl-in" id="hp-ppl-q" type="search" placeholder="Nhập tên để tìm…" autocomplete="off"><p class="hp-ppl-note" id="hp-ppl-count"></p><div class="hp-ppl-list" id="hp-ppl-list"></div></div>`,`<button class="btn btn-primary" id="hp-ppl-ok">Lưu</button>`);
  const q=dlg.querySelector('#hp-ppl-q'),list=dlg.querySelector('#hp-ppl-list'),count=dlg.querySelector('#hp-ppl-count');
  const fold=s=>typeof flFold==='function'?flFold(s):String(s).toLowerCase();
  let found=[];
  const upd=()=>{count.textContent='Đang chọn '+sel.size+' người'+(found.length>80?' · hiển thị 80/'+found.length+' — nhập thêm để lọc':' · '+found.length+' người')};
  const draw=()=>{const k=fold(q.value.trim());found=all.filter(n=>!k||fold(n).includes(k));const show=found.slice(0,80);list.innerHTML=show.length?show.map(n=>`<label class="hp-ppl-row"><input type="checkbox" data-p="${esc(n)}" ${sel.has(n)?'checked':''}><span>${esc(n)}</span></label>`).join(''):'<p class="hp-rel-empty">Không tìm thấy người phù hợp.</p>';upd()};
  list.onchange=e=>{const cb=e.target.closest('input[data-p]');if(!cb)return;const n=cb.dataset.p;if(cb.checked)sel.add(n);else sel.delete(n);upd()};
  q.oninput=()=>{draw();list.scrollTop=0};
  dlg.querySelector('#hp-ppl-ok').onclick=()=>{onSave([...sel]);dossierClose()};
  draw();q.focus();
}
document.addEventListener('click',e=>{
  if(e.target.closest('.hdr-icon-btn[aria-label="Thông báo"]')){S.noti=S.noti?null:'do';render();return}
  const th=e.target.closest('#hp th[data-sort]');
  if(th){const key=th.dataset.sort,cur=(S.sorts||[]).find(s=>s.f===key);if(!cur)S.sorts=[{f:key,dir:'asc'}];else if(cur.dir==='asc')S.sorts=[{f:key,dir:'desc'}];else S.sorts=[];S.pop=null;S.sel.clear();pg.page=0;render();document.querySelector(`#hp thead th[data-sort="${key}"] .th-sort`)?.focus();return}
  const b=e.target.closest('#hp button, #hp-noti button, #hp-subnav button');
  if(S.pop&&!e.target.closest('.hp-pop-wrap')){S.pop=null;if(!b)render()}
  if(!b){if(S.noti&&!e.target.closest('#hp-noti')){S.noti=null;render()}return}
  const a=b.dataset,t=DATA.find(x=>x.id===S.open);
  if(a.tab||a.due!==undefined||a.do==='clear'||a.chip||a.clearchips)pg.page=0;
  if(a.tab){if(b.closest('#hp-subnav'))S.open=null;S.sel.clear();Object.assign(S,{tab:a.tab,due:'',status:'',group:'',tpl:'',sort:'sla',bulkMode:false})}
  else if(a.due!==undefined){S.due=a.due;S.sel.clear()}
  else if(a.do==='bulkmode'){S.bulkMode=!S.bulkMode;S.sel.clear()}
  else if(a.pgstep!==undefined){pg.page=Math.max(0,pg.page+(+a.pgstep));S.sel.clear()}
  else if(a.do==='nosel')S.sel.clear();
  else if(a.chip){const idx=activeChips().findIndex(c=>c.k===a.chip),k=a.chip;if(k==='q')S.q='';else if(k==='multi')S.multi=null;else if(k==='due')S.due='';else if(k==='sort')S.sorts=[];else if(k==='group'){S.g1='';S.g2='';S.shut=new Set();S.opened=new Set();S.allShut=false}else if(k==='colors')S.colors=[];else if(k.startsWith('cond:')){S.conds=(S.conds||[]).filter((_,j)=>j!==+k.slice(5));if(!S.conds.length)S.match='all'}S.viewName='';S.sel.clear();render();const bs=[...document.querySelectorAll('#hp .hp-chip-x')];(bs[Math.min(idx,bs.length-1)]||document.querySelector('#hp .hp-tool[aria-label="Bộ lọc"]'))?.focus();return}
  else if(a.clearchips){Object.assign(S,{q:'',multi:null,qmode:'',scope:'',due:'',conds:[],match:'all',sorts:[],g1:'',g2:'',colors:[],viewName:'',pop:null,allShut:false});S.shut=new Set();S.opened=new Set();S.sel.clear();render();document.querySelector('#hp .hp-tool[aria-label="Bộ lọc"]')?.focus();return}
  else if(a.pop){if(b.closest('#hp-subnav')&&['filters','views'].includes(a.pop))S.open=null;openPop(a.pop)}
  else if(a.add){S.draft[a.add].push(a.add==='sorts'?{f:'sla',dir:'asc'}:{f:'title',op:'has',v:'',color:'amb'})}
  else if(a.del){const [k,i]=a.del.split(':');S.draft[k].splice(+i,1)}
  else if(a.eye){const h=new Set(hidden());h.has(a.eye)?h.delete(a.eye):h.add(a.eye);S.hide=[...h].join(' ');S.viewName=''}
  else if(a.g!==undefined){S.shut||=new Set();S.opened||=new Set();const open=b.getAttribute('aria-expanded')==='true';open?(S.shut.add(a.g),S.opened.delete(a.g)):(S.shut.delete(a.g),S.opened.add(a.g))}
  else if(a.do==='fapply'){S.conds=S.draft.conds;S.match=S.draft.match;S.pop=null;S.viewName='';S.sel.clear();pg.page=0}
  else if(a.do==='freset'){S.conds=[];S.draft.conds=[];S.match='all';S.viewName='';S.sel.clear()}
  else if(a.do==='sapply'){S.sorts=S.draft.sorts;S.pop=null;S.viewName='';pg.page=0}
  else if(a.do==='sreset'){S.sorts=[];S.draft.sorts=[];S.viewName=''}
  else if(a.do==='gapply'){S.g1=S.draft.g1;S.g2=S.draft.g2;S.pop=null;S.viewName='';S.shut=new Set();S.opened=new Set();S.allShut=false;pg.page=0}
  else if(a.do==='gopen'||a.do==='gclose'){S.g1=S.draft.g1;S.g2=S.draft.g2;S.shut=new Set();S.opened=new Set();S.allShut=a.do==='gclose'}
  else if(a.do==='colall'){S.hide='';S.viewName='';pg.page=0}
  else if(a.do==='exrun')runExport();
  else if(a.do==='capply'){S.colors=S.draft.colors;S.pop=null;S.viewName=''}
  else if(a.do==='treset'){Object.assign(S,{conds:[],sorts:[],g1:'',g2:'',hide:DEFAULT_HIDE,colors:[],viewName:'',pop:null,allShut:false,due:'',autoOpen:false});S.shut=new Set();S.opened=new Set();pg.page=0;showToast('Đã khôi phục cấu hình bảng')}
  else if(a.do==='qclear'){S.q='';S.multi=null;S.qmode='';S.scope='';S.pop=null;pg.page=0}
  else if(a.do==='mapply'){S.multi=document.getElementById('hp-multi').value.split('\n').map(x=>x.trim()).filter(Boolean);S.pop=null;pg.page=0;S.sel.clear()}
  else if(a.do==='mclear'){S.multi=null;pg.page=0;S.sel.clear()}
  else if(a.do==='refresh'){syncRealTickets();render();showToast('Đã làm mới danh sách')}
  else if(a.do==='vsave'){addView();return}
  else if(a.view){const v=views[+a.view];Object.assign(S,structuredClone(VF),structuredClone(v||{}),{pop:null,open:null,viewName:v?.name||''});delete S.name;S.sel.clear();pg.page=0}
  else if(a.vdel){views.splice(+a.vdel,1);saveViews()}
  else if(a.do==='clear'){Object.assign(S,{q:'',multi:null,qmode:'',scope:'',due:'',conds:[],match:'all',viewName:''})}
  else if(a.do==='auto')S.autoOpen=!S.autoOpen;

  else if(a.do==='batch'){
    const list=visible().filter(x=>canBatch(x)&&S.sel.has(x.id));
    wsNotice('Duyệt '+list.length+' phiếu','<ul>'+uniq(list,'tpl').map(x=>'<li>'+esc(x[1])+'</li>').join('')+'</ul><p>Duyệt xong có 8 giây để hoàn tác.</p>',()=>{act(list,'ok')},'Duyệt '+list.length+' phiếu');return}
  else if(a.do==='batchrej'){
    const list=visible().filter(x=>canBatch(x)&&S.sel.has(x.id));if(!list.length)return;
    const dlg=dossierModal('Từ chối '+list.length+' phiếu','<div class="fl-f"><label for="hp-why">Lý do chung (bắt buộc)</label><textarea class="fl-in" id="hp-why" rows="3" style="height:auto;padding:8px 10px"></textarea></div>','<button class="btn btn-primary" id="hp-why-ok">Từ chối</button>');
    dlg.querySelector('#hp-why-ok').onclick=()=>{const box=dlg.querySelector('#hp-why'),why=box.value.trim();if(!why){box.focus();showToast('Nhập lý do trước khi từ chối');return}dossierClose();act(list,'rej',why)};return}
  else if(a.open){open(a.open);return}
  else if(a.step)S.step=+a.step;
  else if(a.side)S.side=a.side;
  else if(a.noti)S.noti=a.noti;
  else if(a.n){const n=NOTI[a.n];S.read.add(+a.n);S.noti=null;if(location.hash!=='#/inbox')location.hash='#/inbox';if(n[4]){setTimeout(()=>open('PH-0'+n[4]));return}Object.assign(S,{open:null,tab:n[1].includes('quá hạn')?'todo':'follow',due:n[1].includes('quá hạn')?'late':''})}
  else if(a.at){const i=document.getElementById('hp-cmt');i.value+='@'+a.at+' ';i.focus();return}
  else if(a.do==='back')S.open=null;
  else if(a.do==='ok'){act([t],'ok');return}
  else if(a.do==='rej'||a.do==='back2'){
    const word=a.do==='rej'?'Từ chối':'Trả lại',kind=a.do;
    const dlg=dossierModal(word+' '+t.id,'<div class="fl-f"><label for="hp-why">Lý do (bắt buộc)</label><textarea class="fl-in" id="hp-why" rows="3" style="height:auto;padding:8px 10px"></textarea></div>','<button class="btn btn-primary" id="hp-why-ok">'+word+'</button>');
    dlg.querySelector('#hp-why-ok').onclick=()=>{const box=dlg.querySelector('#hp-why'),why=box.value.trim();if(!why){box.focus();showToast('Nhập lý do trước khi '+word.toLowerCase());return}dossierClose();act([t],kind,why)};return}
  else if(a.do==='seen')NOTI.forEach((n,i)=>S.read.add(i));
  else if(a.do==='closenoti')S.noti=null;
  else if(a.do==='allwork'){S.noti=null;Object.assign(S,{open:null,tab:'todo',due:''});location.hash='#/inbox'}
  else if(a.do==='new'){wsTkNew();return}
  else if(a.qok){const qt=DATA.find(x=>x.id===a.qok);if(qt)act([qt],'ok');return}
  else if(a.qrej){const qt=DATA.find(x=>x.id===a.qrej);if(!qt)return;const dlg=dossierModal('Từ chối '+qt.id,'<div class="fl-f"><label for="hp-why">Lý do (bắt buộc)</label><textarea class="fl-in" id="hp-why" rows="3" style="height:auto;padding:8px 10px"></textarea></div>','<button class="btn btn-primary" id="hp-why-ok">Từ chối</button>');dlg.querySelector('#hp-why-ok').onclick=()=>{const box=dlg.querySelector('#hp-why'),why=box.value.trim();if(!why){box.focus();showToast('Nhập lý do trước khi từ chối');return}dossierClose();act([qt],'rej',why)};return}
  else if(a.do==='newview'){
    const dlg=dossierModal('Thêm chế độ xem','<div class="fl-f"><label for="hp-vname">Tên chế độ xem</label><input class="fl-in" id="hp-vname" maxlength="40" placeholder="Ví dụ: Mua sắm gấp"></div>','<button class="btn btn-primary" id="hp-vnew-ok">Lưu</button>');
    const save=()=>{const i=dlg.querySelector('#hp-vname'),name=i.value.trim();if(!name){i.focus();return}const v={name};Object.keys(VF).forEach(k=>v[k]=structuredClone(S[k]??VF[k]));views=[...views.filter(x=>x.name!==name),v];saveViews();dossierClose();S.viewName=name;S.pop=null;render()};
    dlg.querySelector('#hp-vnew-ok').onclick=save;
    dlg.querySelector('#hp-vname').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();save()}});
    return;
  }
  else if(a.do==='approvers'){if(!t)return;const st=stepsOf(t)[Math.min(S.step,stepsOf(t).length-1)];if(st)approversModal(t,st);return}
  else if(a.do==='toggleDone'){S.showDone=!S.showDone;render();return}
  else if(a.do==='related'){
    if(!t)return;
    pplPickerModal('Thêm người liên quan',t.related||[],picked=>{if(t.real)realUpdate(t.real,{related:picked},'cập nhật người liên quan');else{t.related=picked;dataOf(t).log.push([ME,'cập nhật người liên quan','Vừa xong'])}});
    return;
  }
  else if(a.unrel){if(t){t.related=(t.related||[]).filter(n=>n!==a.unrel);render()}return}
  else if(a.do==='followers'){
    if(!t)return;
    pplPickerModal('Chọn người theo dõi',followersOf(t),picked=>{if(t.real)realUpdate(t.real,{followers:picked},'cập nhật người theo dõi');else{t.followers=picked;dataOf(t).log.push([ME,'cập nhật người theo dõi','Vừa xong'])}render();showToast(picked.length?'Đã cập nhật người theo dõi ('+picked.length+')':'Đã bỏ hết người theo dõi')});
    return;
  }
  else if(a.do==='upload'){document.getElementById('hp-file-input')?.click();return}
  else if(a.do==='resend'){
    if(!t||!t.real)return;const tk=realTickets().find(x=>x.id===t.real);if(!tk||!tk.need)return;
    const nxt=tk.need.holder;realUpdate(t.real,{holder:nxt,need:null,since:Date.now()},'Đã bổ sung và gửi lại','chuyển cho '+nxt);S.pop=null;render();showToast('Đã gửi lại cho '+nxt);
    return;
  }
  else if(a.do==='senddraft'){
    if(!t||!t.real)return;const tk=realTickets().find(x=>x.id===t.real);if(!tk||!tk.draft)return;const src=realSrcOf(tk);let n=src?realNextBlock(src,{type:'form',next:src.start?.next},tk):null;if(n&&n.type==='form'&&src.start?.next===n.id)n=realNextBlock(src,n,tk);if(!n){showToast('Mẫu chưa có bước kế tiếp.');return}
    const miss=(src?.fields||[]).find(f=>f.type!=='title'&&f.type!=='file'&&!f.cond&&(tk.data?.[f.label]===undefined||tk.data[f.label]===''));if(miss){showToast('Bổ sung trường bắt buộc: '+miss.label);location.hash='#/ticket?id='+encodeURIComponent(tk.id);return}
    realUpdate(t.real,{step:n.title,holder:realHolderOf(src,null,tk,n),done:n.type==='end',sla:n.sla||0,since:Date.now(),draft:false},'Đã gửi xử lý phiếu');S.step=0;render();showToast('Đã gửi xử lý phiếu');
    return;
  }
  else if(a.do==='hpsend'){
    if(!t||!t.real)return;const tk=realTickets().find(x=>x.id===t.real);if(!tk)return;const src=realSrcOf(tk);if(!src)return;
    const data={...(tk.data||{})};document.querySelectorAll('#hp [data-hpf]').forEach(i=>{const k=i.dataset.hpf,v=i.multiple&&i.tagName==='SELECT'?[...i.selectedOptions].map(o=>o.value).join(', '):i.value.trim();if(v!=='')data[k]=v;else delete data[k]});
    const st=stepsOf(t),sel=st[Math.min(S.step,st.length-1)];
    if(tk.branches&&tk.branches.length&&sel&&sel.branchIndex!==undefined){
      const bi=sel.branchIndex,br=tk.branches[bi];if(!br||br.done)return;if(br.holder!==ME){showToast('Chưa tới lượt bạn xử lý luồng này.');return}
      const b=src.B?.[br.id];if(!b)return;
      const miss=(src.fields||[]).find(f=>f.type!=='title'&&f.type!=='file'&&b.perm?.[f.id]?.e&&(typeof wsIsReq==='function'?wsIsReq(f,data):f.req)&&String(data[f.label]??'').trim()==='');
      if(miss){showToast('Nhập trường bắt buộc: '+miss.label);const el=document.querySelector('#hp [data-hpf="'+CSS.escape(miss.label)+'"]');el?.focus();return}
      const tk2={...tk,data},n=realNextBlock(src,b,tk2),jb=tk.par?.join?src.B?.[tk.par.join]:null;
      let branches=tk.branches.map((x,i)=>i===bi?{...x,done:true,doneAt:Date.now()}:x);const patch={data};const laneEnd=!n||n.type==='join'||n.type==='end'||(jb&&n.id===jb.id);
      if(!laneEnd){branches[bi]={...branches[bi],id:n.id,title:n.title,type:n.type,holder:realBranchHolder(src,n,tk2),done:false,since:Date.now(),sla:n.sla||0};patch.branches=branches;patch.since=Date.now()}
      else{const all=branches.every(x=>x.done),mode=jb?.joinMode||'Khi tất cả nhánh xong';if(all||/một nhánh/.test(mode)){const after=jb?realNextBlock(src,{type:'form',next:jb.next},tk2):null;patch.parHistory={after:after?after.title:'',branches:branches.map(x=>({...x}))};if(after){patch.step=after.title;patch.holder=realHolderOf(src,b,tk2,after);patch.done=after.type==='end';patch.sla=after.sla||0;patch.since=Date.now();patch.branches=[];patch.par=null;patch.need=null;patch.draft=false}else{patch.done=true;patch.step=jb?.title||tk.step;patch.holder='—';patch.sla=0;patch.branches=[];patch.par=null;patch.need=null;patch.draft=false}}else{patch.branches=branches;patch.since=Date.now()}}
      realUpdate(t.real,patch,'Đã thực hiện Bước "'+b.title+'"');S.pop=null;render();const tt=DATA.find(x=>x.id===t.id);if(tt){S.step=pickStep(tt);render()}showToast(laneEnd?'Đã xong việc “'+b.title+'”':'Đã lưu việc “'+b.title+'”');return
    }
    const b=realBlockOf(src,tk);if(!b)return;
    const miss=(src.fields||[]).find(f=>f.type!=='title'&&f.type!=='file'&&b.perm?.[f.id]?.e&&(typeof wsIsReq==='function'?wsIsReq(f,data):f.req)&&String(data[f.label]??'').trim()==='');
    if(miss){showToast('Nhập trường bắt buộc: '+miss.label);const el=document.querySelector('#hp [data-hpf="'+CSS.escape(miss.label)+'"]');el?.focus();return}
    const tk2={...tk,data},n=realNextBlock(src,b,tk2);if(!n){showToast('Mẫu chưa có bước kế tiếp.');return}
    const from=tk.step,patch={data,need:null,draft:false};
    if(n.type==='parallel'){const tmp={...tk2};realStartParallel(tmp,src,n);Object.assign(patch,{step:tmp.step,holder:tmp.holder,branches:tmp.branches,par:tmp.par,sla:tmp.sla,since:tmp.since,parHistory:null})}
    else Object.assign(patch,{step:n.title,holder:realHolderOf(src,b,tk2,n),done:n.type==='end',sla:n.sla||0,since:Date.now()});
    realUpdate(t.real,patch,'Đã điền thông tin ở Bước "'+from+'"');S.pop=null;render();const tt=DATA.find(x=>x.id===t.id);if(tt){S.step=pickStep(tt);render()}showToast('Đã gửi xử lý phiếu');return
  }
  else if(a.do==='watch'){showToast('Đã theo dõi phiếu');return}
  else if(a.do==='draft'){showToast('Đã lưu nháp');return}
  else if(a.do==='transfer'){showToast('Đã chuyển tiếp phiếu');return}
  else if(a.do==='copy'){showToast('Đã sao chép liên kết');return}
  else if(a.do==='bookmark'){showToast('Đã đánh dấu phiếu');return}
  else if(a.do==='readall'){tabRows().forEach(t=>t.seen=true);S.pop=null;showToast('Đã đánh dấu đọc tất cả')}
  else if(a.sec){const k=a.sec==='run'?'secRun':'secFollow';S[k]=S[k]===false}
  else return;
  render();
});
document.addEventListener('change',e=>{const k=e.target.closest('#hp [data-s]');if(k){S[k.dataset.s]=k.dataset.s==='pageSize'?+k.value:k.value;if(k.dataset.s==='pageSize')pg.page=0;S.sel.clear();render()}
  const c=e.target.closest('#hp [data-sel]');if(c){const ids=c.dataset.sel==='all'?visible().filter(canBatch).map(t=>t.id):[c.dataset.sel];ids.forEach(id=>c.checked?S.sel.add(id):S.sel.delete(id));render()}});
document.addEventListener('input',e=>{if(e.target.id!=='hp-q')return;S.q=e.target.value;pg.page=0;S.sel.clear();const cl=document.getElementById('hp-qclear');if(cl)cl.style.display=S.q||S.multi?.length?'':'none';const d=document.createElement('div');d.innerHTML=listHtml();document.getElementById('hp-list').replaceWith(d.querySelector('#hp-list'))});
const draftSet=el=>{const [k,i,key]=el.dataset.d.split(':');if(i===undefined)S.draft[k]=el.value;else S.draft[k][+i][key]=el.value};
document.addEventListener('input',e=>{if(e.target.id==='hp-colq'){S.colq=e.target.value;document.getElementById('hp-cols').innerHTML=colRows();return}
  const d=e.target.closest('#hp input.fl-in[data-d]');if(!d)return;draftSet(d);const btn=d.closest('.hp-pop').querySelector('[data-do$="apply"]');if(btn)btn.disabled=!S.draft[d.dataset.d.split(':')[0]].every(ready)});
document.addEventListener('change',e=>{const d=e.target.closest('#hp [data-d]');if(d){if(!d.matches('input.fl-in')){draftSet(d);render()}return}const o=e.target.closest('#hp [data-opt]');if(o){S[o.dataset.opt]=o.value;pg.page=0;S.sel.clear();render();return}});
document.addEventListener('submit',e=>{if(!e.target.closest('#hp'))return;e.preventDefault();const v=document.getElementById('hp-cmt').value.trim();if(!v)return;const t=DATA.find(x=>x.id===S.open);if(!t)return;if(t.real){const tk=realTickets().find(x=>x.id===t.real);if(tk){tk.talk=tk.talk||[];tk.talk.push([ME,new Date().toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}),v]);realUpdate(t.real)}render()}else{dataOf(t).talk.push([ME,'Vừa xong',v]);render()}});
document.addEventListener('change',async e=>{if(e.target.id!=='hp-file-input')return;const t=DATA.find(x=>x.id===S.open);if(!t||!t.real)return;const files=await readHpFiles(e.target.files||[]);if(!files.length)return;const tk=realTickets().find(x=>x.id===t.real);if(!tk)return;const attachments=[...(tk.attachments||[]),...files];realUpdate(t.real,{attachments},'Đính kèm '+files.map(f=>f.name).join(', '));render();showToast('Đã tải lên '+files.length+' tệp')});
document.addEventListener('keydown',e=>{
  if(!document.getElementById('hp')||e.isComposing||e.repeat)return;
  const why=document.getElementById('hp-why');
  if(e.key==='Enter'&&e.target.id==='hp-vname'){e.preventDefault();addView();return}
  if(e.key==='F8'){if(why){e.preventDefault();document.getElementById('hp-why-ok').click()}return}
  if(e.key==='/'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!S.open&&!S.pop){const q=document.getElementById('hp-q');if(q){e.preventDefault();q.focus();q.select();return}}
  if(e.key!=='Escape'||why||document.getElementById('ws-ok'))return;
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&e.target.type!=='checkbox'){e.target.blur();return}
  if(S.pop)S.pop=null;else if(S.noti)S.noti=null;else if(S.open)S.open=null;else return;
  render();
});
addEventListener('hashchange',()=>{hideUndo();if(S.noti){S.noti=null;render()}});

window.hsPage=()=>`<div class="ws-shell" id="hp"><style>${CSS}${MISA_CSS}${WS_CSS}</style><div class="m-content"><div id="hp-body"></div></div></div>`;
window.hsInit=()=>{S.open=null;S.bulkMode=false;document.body.classList.add('hp-misa');syncHeaderUser();render()};
window.hpOpenTicket=id=>{syncRealTickets();const t=DATA.find(x=>x.id===id);if(!t)return false;t.seen=true;S.recent=[id,...(S.recent||[]).filter(x=>x!==id)].slice(0,3);S.open=id;S.step=pickStep(t);S.side='talk';S.pop=null;render();return true};
function closeUserMenu(){document.getElementById('ws-user-menu')?.remove()}
function syncHeaderUser(){
  const u=DEMO_USERS.find(x=>x[0]===ME)||['',''];
  const box=document.querySelector('#sevago-header .hdr-user-box');if(!box)return;
  box.setAttribute('role','button');box.setAttribute('tabindex','0');box.setAttribute('aria-haspopup','menu');box.title='Đổi người dùng để test luồng';
  const nm=box.querySelector('.hdr-user-name'),rl=box.querySelector('.hdr-user-role'),av=box.querySelector('.hdr-avatar');
  if(nm)nm.textContent=ME;if(rl)rl.textContent=u[1]||'Người dùng';if(av){av.textContent='';av.appendChild(Object.assign(document.createElement('span'),{style:'font:700 12px/1 inherit;letter-spacing:.2px',textContent:misaInitials(ME)}))}
}
function openUserMenu(){
  closeUserMenu();const box=document.querySelector('#sevago-header .hdr-user-box');if(!box)return;const r=box.getBoundingClientRect();
  const menu=document.createElement('div');menu.id='ws-user-menu';menu.setAttribute('role','menu');menu.style.cssText='position:fixed;top:'+(r.bottom+8)+'px;right:12px;z-index:10000;width:300px;background:#fff;border:1px solid #dfe5e2;border-radius:12px;box-shadow:0 14px 36px rgba(16,24,40,.18);padding:8px;font-family:inherit;color:#1d2825';
  menu.innerHTML='<div style="padding:8px 10px 10px"><b style="display:block;font-size:14px">Đổi người dùng (demo)</b><small style="display:block;color:#5c6b66;font-size:12px;margin-top:2px">Mỗi người có việc riêng trong Hộp Phiếu. Dùng để test tạo phiếu, duyệt, theo dõi.</small></div>'+DEMO_USERS.map(([name,role])=>{const on=name===ME;return `<button type="button" role="menuitem" data-user="${esc(name)}" style="display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:8px;background:${on?'#eef5f2':'transparent'};cursor:pointer;text-align:left;font-family:inherit;color:#1d2825"><span style="width:30px;height:30px;border-radius:50%;background:${on?'#07554b':'#e6eeec'};color:${on?'#fff':'#07554b'};display:grid;place-items:center;font-size:11px;font-weight:700;flex:none">${misaInitials(name)}</span><span style="flex:1;min-width:0"><b style="display:block;font-size:13.5px;font-weight:600">${esc(name)}</b><small style="display:block;font-size:12px;color:#5c6b66">${esc(role)}</small></span>${on?'<b style="color:#07554b">✓</b>':''}</button>`}).join('');
  document.body.appendChild(menu);
  menu.querySelectorAll('[data-user]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();setDemoUser(b.dataset.user)}));
}
function setDemoUser(name){
  if(!DEMO_USERS.some(u=>u[0]===name))return;
  try{localStorage.setItem('workspace-tk-me',name)}catch(e){}
  ME=name;syncHeaderUser();closeUserMenu();
  const r=location.hash.split('?')[0];
  if(r==='#/inbox'){S.open=null;S.tab='todo';S.due='';S.step=0;S.side='talk';S.pop=null;S.sel.clear();if(typeof renderApp==='function')renderApp();else render();}
  else if(['#/ticket','#/tickets','#/board','#/settings','#/inbox-cu'].includes(r)&&typeof renderApp==='function')renderApp();
  showToast('Đang dùng: '+name+' · '+((DEMO_USERS.find(u=>u[0]===name)||[])[1]||''));
}
document.addEventListener('click',e=>{
  if(e.target.closest('#sevago-header .hdr-user-box')){e.preventDefault();if(document.getElementById('ws-user-menu'))closeUserMenu();else openUserMenu();return}
  if(!e.target.closest('#ws-user-menu'))closeUserMenu();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeUserMenu()});
try{localStorage.setItem('workspace-tk-me',ME)}catch(e){}
try{syncHeaderUser()}catch(e){}
document.head.insertAdjacentHTML('beforeend','<style>#sevago-header .hdr-icon-btn[aria-label="Thông báo"][data-n]::after{content:attr(data-n)}#sevago-header .hdr-icon-btn[aria-label="Thông báo"][data-n="0"]::after{display:none}</style>');

const CSS=`#hp{width:100%;align-self:stretch;overflow:auto;padding:0 24px 24px;color:#1d2825;font-size:14px;background:#f5f7f6}
#hp h1{font-size:24px;margin:20px 0 16px}#hp #hp-body>.hp-tabs{margin-top:12px}#hp h2{font-size:17px;margin:0}#hp h3{font-size:14px;margin:16px 0 8px}#hp h4{font-size:13px;margin:0;color:#07554b}
#hp button,#hp-noti button{font:inherit;cursor:pointer;background:none;border:0;color:inherit;padding:0}
#hp small,#hp-noti small{display:block;font-size:12.5px;color:#5c6b66}#hp .mu,#hp-noti .mu{color:#5c6b66}#hp .sp,#hp-noti .sp{flex:1}
#hp input,#hp select{font:inherit;height:36px;border:1px solid #dfe4e2;border-radius:8px;padding:0 12px;background:#fff;min-width:0}
#hp .hp-bar{display:flex;gap:12px;margin:0 -24px;padding:12px 24px;background:#fff;border-bottom:1px solid #e4e8e6}#hp .hp-bar[hidden]{display:none}#hp-q{width:min(440px,60%)}


#hp .hp-tabs,#hp-noti .hp-tabs{display:flex;gap:24px;border-bottom:1px solid #e4e8e6}.hp-tabs button{height:40px;font-weight:600!important;color:#5c6b66!important;border-bottom:2px solid transparent!important}
.hp-tabs button.on{color:#07554b!important;border-bottom-color:#07554b!important}.hp-tabs span{display:inline-block;border-radius:10px;padding:0 7px;font-size:12px;background:#e6eae8}.hp-tabs span.todo{background:#6549ee;color:#fff}
#hp .hp-pills{display:inline-flex;gap:4px;background:#e9edeb;border-radius:10px;padding:4px;margin-top:16px}#hp .hp-pills button{padding:6px 14px;border-radius:8px;font-weight:600;color:#5c6b66}
#hp .hp-pills button.on{background:#fff;color:#1d2825}.hp-pills button::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px;background:#8b9692}.hp-pills .d-all::before{background:#07554b}.hp-pills .d-late::before{background:#c4321f}.hp-pills .d-soon::before{background:#e08600}
#hp .hp-card{background:#fff;border:1px solid #e4e8e6;border-radius:12px;margin-top:16px}
#hp .hp-filter{display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:12px 16px}#hp .hp-filter label{display:flex;gap:8px;align-items:center;color:#5c6b66;margin:0}#hp .vr{width:1px;height:36px;background:#e4e8e6}
#hp .hp-scroll{overflow-x:auto}#hp .ck{width:40px;padding-right:0}#hp .ck input{width:18px;height:18px;padding:0}#hp table{width:100%;min-width:860px;border-collapse:collapse}#hp th{text-align:left;font-size:12.5px;color:#5c6b66;background:#f7f9f8;padding:10px 14px;border-block:1px solid #e4e8e6}
#hp td{padding:12px 14px;border-bottom:1px solid #eef1f0;vertical-align:middle}#hp td b{display:block;font-weight:600}#hp td small b{display:inline}#hp .end{text-align:right}
#hp .hp-title{display:block;font-weight:700;font-size:15px;color:#07554b;text-align:left}#hp .hp-title::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:#07554b;margin-right:8px}
#hp .hp-prog{display:block;width:140px;height:5px;border-radius:3px;background:#e4e8e6;margin-bottom:6px;overflow:hidden}#hp .hp-prog i{display:block;height:100%;background:#6549ee}#hp .hp-prog.done i{background:#07554b}
#hp .hp-tag{display:inline-block;padding:2px 10px;border-radius:10px;font-size:12px;font-weight:600;white-space:nowrap}.hp-tag.red{background:#fdeceb;color:#b42318}.hp-tag.amb{background:#fff2da;color:#8a5300}.hp-tag.blue{background:#e8efff;color:#2447c6}.hp-tag.green{background:#e4f3ea;color:#1f6b45}.hp-tag.gray{background:#eef1f0;color:#44514d}.hp-tag.violet{background:#eeebff;color:#4a2fd0}
#hp .hp-crumb{display:flex;gap:12px;align-items:center;margin-top:20px;color:#5c6b66}#hp .hp-crumb button{width:36px;height:36px;border:1px solid #dfe4e2;border-radius:8px;background:#fff;font-size:20px}
#hp .hp-top{padding:16px 20px}#hp .row{display:flex;flex-wrap:wrap;gap:24px}#hp .hp-top h1{margin:4px 0 0}#hp .meta b{display:block}
#hp .hp-banner{margin:16px 0 0;padding:10px 16px;border-radius:8px;background:#f4f6f5;color:#5c6b66}#hp .hp-banner b{color:#1d2825;margin-right:8px}
#hp .hp-cols{display:grid;grid-template-columns:300px minmax(0,1fr) 300px;gap:16px;align-items:start}@media(max-width:1280px){#hp .hp-cols{grid-template-columns:260px minmax(0,1fr)}#hp .hp-cols>div:last-child{grid-column:2}}
#hp .hp-steps{padding:16px 10px}#hp .hp-steps h2,#hp .hp-steps p{padding:0 8px}#hp .hp-steps p{margin:4px 0 12px;font-size:12.5px}
#hp .hp-steps button{display:flex;gap:12px;width:100%;text-align:left;padding:10px;border:1px solid transparent;border-radius:10px}#hp .hp-steps button.on{background:#eef5f2;border-color:#bcd6cb}#hp .hp-steps strong{display:block;font-size:12.5px}
#hp .hp-steps em{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:700}#hp em.done{background:#07554b;color:#fff}#hp em.cur{border:2px solid #6549ee;color:#6549ee}#hp em.next{border:1px dashed #aab5b1;color:#8b9692}
#hp strong.done{color:#1f6b45}#hp strong.cur{color:#4a2fd0}#hp strong.next{color:#8b9692}
#hp .hp-main{padding:20px}#hp .hp-h2,#hp .hp-h3{display:flex;gap:12px;align-items:center}#hp .hp-h3{justify-content:space-between}#hp .hp-h3>b{color:#1f6b45;font-size:13px}
#hp .hp-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px}#hp .hp-stats div{background:#f7f9f8;border-radius:8px;padding:10px 12px}#hp .hp-stats b.warn{color:#8a5300}
#hp .hp-people,#hp dl{border:1px solid #e4e8e6;border-radius:10px;margin:0}#hp .hp-people>div{display:flex;gap:12px;align-items:center;padding:10px 14px}#hp .hp-people>div+div{border-top:1px solid #eef1f0}#hp .hp-people span:nth-of-type(1){flex:1}#hp .hp-people .st{text-align:right}
#hp .st.s-ok b{color:#1f6b45}#hp .st.s-cur b{color:#4a2fd0}#hp .st.s-next b{color:#8b9692}#hp .hp-people em{width:22px;height:22px;border-radius:50%;border:2px solid #cfd6d3;display:grid;place-items:center;font-style:normal;font-size:12px}#hp .hp-people em.s-ok{background:#2f9e5b;border-color:#2f9e5b;color:#fff}#hp .hp-people em.s-cur{border:6px solid #eeebff;background:#4a2fd0}
.hp-ava{flex:none;display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;color:#fff;font-style:normal;font-size:11px;font-weight:700}
#hp dl{display:grid;grid-template-columns:190px 1fr}#hp dt,#hp dd{margin:0;padding:9px 14px;border-bottom:1px solid #eef1f0}#hp dt{color:#5c6b66;font-weight:400}#hp dd{font-weight:600}#hp dl>:nth-last-child(-n+2){border:0}
#hp .hp-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:16px}#hp .hp-row .hp-pills{margin-top:0}#hp .hp-batch{display:flex;width:max-content;max-width:calc(100% - 24px);gap:16px;align-items:center;margin:12px;padding:8px 12px;background:#fff;border:1px solid #d5e3de;border-radius:8px;font-size:13px}#hp .hp-danger{color:#b42318}#hp .hp-pop-wrap{position:relative}#hp .hp-pop{position:absolute;right:0;top:calc(100% + 6px);z-index:20;width:320px;display:grid;gap:12px;padding:16px;background:#fff;border:1px solid #dfe5e2;border-radius:8px;box-shadow:0 12px 32px rgba(0,0,0,.14)}#hp .hp-pop label{display:grid;gap:4px;margin:0;font-size:13px;color:#5c6b66}#hp .hp-pop select{height:32px;width:100%}#hp .hp-pop-f{display:flex;gap:8px}#hp td .hp-title{display:inline;font-weight:500;font-size:14px;color:#1d2825}#hp td .hp-title::before{content:none}#hp td .hp-title:hover{color:#07554b;text-decoration:underline}#hp td .hp-title+.hp-tag{margin-left:8px}#hp td small{margin-top:2px}#hp td.hp-name{width:100%;max-width:0}#hp .hp-name>div{display:flex;align-items:center;gap:8px;white-space:nowrap;min-width:0}#hp td .hp-name .hp-title,#hp .hp-name .hp-title{overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}#hp .hp-name .mu{overflow:hidden;text-overflow:ellipsis;font-size:12.5px;flex:0 100 auto}#hp .hp-name .hp-tag{flex:none}#hp td .hp-title+.hp-tag{margin-left:0}#hp td{padding-top:6px;padding-bottom:6px;height:45px;white-space:nowrap}#hp td.hp-end{position:relative;min-width:110px}#hp .hp-hover{position:absolute;justify-content:flex-end;right:8px;top:4px;bottom:4px;display:flex;gap:4px;align-items:center;padding-left:12px;background:#fff;opacity:0;pointer-events:none}#hp tr:hover .hp-hover,#hp tr:focus-within .hp-hover{opacity:1;pointer-events:auto}@media(hover:none){#hp .hp-hover{position:static;opacity:1;pointer-events:auto}}#hp tbody tr:hover{position:relative;box-shadow:0 1px 6px rgba(0,0,0,.18)}#hp .hp-empty{display:grid;justify-items:center;gap:12px;padding:40px 16px}#hp-undo{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:1000;display:flex;gap:16px;align-items:center;padding:12px 16px;border-radius:8px;background:#1d2825;color:#fff;font-size:14px;white-space:nowrap}#hp-undo button{background:none;border:0;color:#9fe0c4;font:inherit;font-weight:700;cursor:pointer}#hp .hp-auto{display:flex;gap:8px;align-items:center;padding:12px 16px}#hp .hp-auto button{color:#07554b;font-weight:600}#hp .hp-main .hp-acts{position:sticky;bottom:-24px;background:#fff;padding-bottom:12px;z-index:1}#hp .hp-next{display:flex;flex-wrap:wrap;gap:8px}#hp .hp-acts{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:20px;padding-top:16px;border-top:1px solid #e4e8e6}
#hp .hp-follow{padding:14px 16px}#hp .hp-follow button{color:#07554b}#hp .hp-follow p{margin:6px 0;font-size:12.5px}#hp .hp-follow>div:last-child{display:flex;flex-wrap:wrap;gap:6px}
#hp .hp-side .hp-tabs{padding:0 16px}#hp .hp-talk{padding:12px 16px}#hp .hp-talk>div{display:flex;gap:10px;margin-bottom:12px}#hp .hp-talk small{display:inline}#hp .hp-talk p{margin:4px 0 0;background:#f4f6f5;border-radius:8px;padding:8px 10px}#hp .hp-talk strong{color:#07554b}
#hp .hp-say{padding:12px 16px;border-top:1px solid #e4e8e6}#hp .hp-say small{display:inline}#hp .chip{border:1px solid #cfe0d8;border-radius:12px;padding:2px 10px;margin:0 2px 6px;font-size:12.5px;color:#07554b}#hp .hp-say form{display:flex;gap:8px;margin:4px 0 0}#hp .hp-say input{flex:1}
#hp .hp-log{list-style:none;margin:0;padding:12px 16px}#hp .hp-log li{border-left:2px solid #cfe0d8;padding:0 0 12px 12px}
#hp-noti{position:fixed;top:56px;right:16px;z-index:999;width:400px;max-width:calc(100vw - 32px);max-height:calc(100vh - 72px);display:flex;flex-direction:column;background:#fff;border:1px solid #e4e8e6;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.16);color:#1d2825;font-size:14px}
#hp-noti .hp-noti-h{display:flex;gap:12px;align-items:center;padding:14px 16px 4px}#hp-noti h2{font-size:17px;margin:0}#hp-noti .hp-noti-h button,#hp-noti .hp-noti-f button{color:#07554b;font-weight:600}#hp-noti .hp-tabs{padding:0 16px}
#hp-noti .hp-noti-l{overflow:auto}#hp-noti .hp-noti-l h3{font-size:12px;margin:0;padding:8px 16px;background:#f7f9f8}#hp-noti .hp-noti-l button{display:flex;gap:12px;width:100%;text-align:left;padding:12px 16px;border-bottom:1px solid #eef1f0}#hp-noti .hp-noti-l b{display:block;font-weight:400}
#hp-noti .hp-noti-l .unread{background:#f3f8f6}#hp-noti .unread b{font-weight:700}#hp-noti .hp-noti-l span{flex:1}#hp-noti .unread::after{content:'';flex:none;width:8px;height:8px;border-radius:50%;background:#07554b;margin-top:6px}
#hp-noti em{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-weight:700;background:#eef1f0}#hp-noti em.red{background:#fdeceb;color:#b42318}#hp-noti em.do{background:#eeebff;color:#4a2fd0}#hp-noti em.red+span small{color:#b42318}
#hp-noti .hp-noti-f{display:flex;justify-content:space-between;padding:12px 16px;font-size:13px}#hp .hp-tag.red{background:#fdeceb;color:#b42318}#hp td .hp-tag.amb{background:#fff0cc;color:#8a5300}#hp td .hp-tag.gray{background:#e3e8e6;color:#26332f}#hp td{color:#14201c}#hp td .mu,#hp th{color:#44524d}#hp th{background:#eef2f0}#hp td .hp-title{color:#14201c;font-weight:600}#hp tbody tr:hover,#hp tbody tr:hover .hp-hover{background:#eaf4f0}#hp tbody tr:hover .hp-hover .btn-secondary{background:#07554b!important;border-color:#07554b!important;color:#fff!important}#hp .hp-who{display:flex;align-items:center;gap:8px}#hp .hp-who .hp-ava{width:26px;height:26px;font-size:10px}#hp .hp-step{display:inline-flex;align-items:center;gap:8px}#hp .hp-step .seg{display:flex;gap:2px}#hp .hp-step .seg i{width:12px;height:6px;border-radius:3px;background:#d5dcd9}#hp .hp-step .seg i.done{background:#07554b}#hp .hp-step .seg i.cur{background:#f59e0b}#hp td .hp-title{font-weight:700}#hp tr.seen td .hp-title{font-weight:400;color:#3d4a46}#hp tbody tr.seen:not(:hover){background:#f2f6fc}#hp tr:not(.seen) .hp-who{font-weight:700}#hp tbody tr.sel,#hp tbody tr.sel:hover,#hp tbody tr.sel .hp-hover{background:#d9ece5}#hp .hp-recent{display:flex;align-items:center;gap:8px;margin-top:12px;min-width:0;font-size:13px;color:#44524d}#hp .hp-recent>span{flex:none}#hp .hp-recent button{flex:0 1 auto;min-width:0;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 12px;border:1px solid #d5e3de;border-radius:16px;background:#fff;color:#14201c;font:inherit;cursor:pointer}#hp .hp-recent button:hover{background:#eaf4f0}#hp tbody td.ck input{opacity:0}#hp tbody tr:hover td.ck input,#hp tbody tr:focus-within td.ck input,#hp table:has(tbody td.ck input:checked) td.ck input{opacity:1}@media(hover:none){#hp tbody td.ck input{opacity:1}}#hp tbody td.ck{position:relative}#hp tr.d-soon td.ck::before,#hp tr.d-late td.ck::before{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#f59e0b;pointer-events:none}#hp tr.d-late td.ck::before{background:#d92d20}#hp tbody tr:hover td.ck::before,#hp tbody tr:focus-within td.ck::before,#hp table:has(tbody td.ck input:checked) tr td.ck::before{display:none}#hp tr.d-soon td.ck::before,#hp tr.d-late td.ck::before{animation:hp-blink 1.4s ease-in-out infinite}@keyframes hp-blink{50%{opacity:.2}}@media(prefers-reduced-motion:reduce){#hp tr td.ck::before{animation:none!important}}#hp .hp-view{display:flex;gap:4px}#hp .hp-view button{border:0;background:none;font:inherit;cursor:pointer;padding:6px 8px;border-radius:6px;color:#14201c}#hp .hp-view button:first-child{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#hp .hp-view button:hover{background:#eaf4f0}#hp .hp-pop small{color:#44524d}#hp .hp-bar{align-items:center}#hp .hp-bar h1{margin:0;font-size:18px}#hp .hp-bar .btn{border-radius:4px}#hp .hp-main-tabs{display:flex;gap:0;width:max-content;margin-top:12px;background:#fff;border:0;border-radius:8px 8px 0 0;padding:0 8px}#hp .hp-main-tabs button{height:44px;padding:0 18px;font-size:14px;font-weight:500!important;color:#4c4d4d!important}#hp .hp-main-tabs button.on{color:#07554b!important}#hp .hp-main-tabs+.hp-card{margin-top:0;border-top-left-radius:0;overflow:visible}#hp .hp-card>.hp-pills{display:flex;gap:4px;margin:0;padding:8px 12px;background:none;border-radius:0;border-bottom:1px solid #e4e6e6}#hp .hp-card>.hp-pills button{height:32px;padding:0 14px;border:1px solid transparent;border-radius:6px;font-size:14px;font-weight:500;color:#4c4d4d}#hp .hp-card>.hp-pills button.on{border-color:#053c35;background:#f3f7f6;color:#053c35}#hp .hp-toolbar{display:flex;align-items:center;gap:4px;padding:8px 12px}#hp .hp-toolbar .vr{width:1px;height:24px;margin:0 6px;background:#e4e6e6}#hp .hp-tool{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:32px;height:32px;padding:0 6px;border:0;border-radius:6px;background:none;color:#303434;font:500 14px/1 inherit;cursor:pointer}#hp .hp-tool:hover,#hp .hp-tool[aria-expanded=true]{background:#f3f7f6}#hp .hp-tool.on{background:#e3f1ec;color:#07554b}#hp .hp-search{display:flex;align-items:center;gap:8px;width:min(284px,30vw);height:32px;padding:0 10px;border:1px solid #e4e6e6;border-radius:6px}#hp .hp-search input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:13px}#hp .hp-search:focus-within{border-color:#07554b}#hp .hp-pop.left{left:0;right:auto}#hp .hp-opt{border:0;background:none;text-align:left;padding:6px 8px;border-radius:6px;font:inherit;cursor:pointer}#hp .hp-opt:hover,#hp .hp-opt.on{background:#eaf4f0}#hp .hp-pop label.hp-check{display:flex;align-items:center;gap:8px;color:#14201c}#hp table.no-sla .c-sla,#hp table.no-who .c-who{display:none}#hp tr.hp-grp th{background:#f5f6f7;color:#14201c;font-size:13px}#hp #hp-list>.hp-recent{margin:0;padding:8px 12px}#hp .hp-search input#hp-q{width:100%;height:28px;margin:0;padding:0;border:0!important;background:none;box-shadow:none!important}#hp{padding:0 8px 8px}#hp .hp-bar{margin:0 -8px;padding:8px}#hp .hp-bar h1{font-size:16px;font-weight:600}#hp .hp-main-tabs{margin-top:8px}#hp .hp-main .hp-acts{bottom:-8px}#hp th,#hp td{height:36px;padding:2px 12px;border-right:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb}#hp th{border-top:1px solid #e5e7eb}#hp th:last-child,#hp td:last-child{border-right:0}#hp td .hp-who .hp-ava{width:24px;height:24px}#hp #hp-list .ws-pagination{display:flex;align-items:center;gap:12px;padding:8px 12px;margin:0}#hp #hp-list .ws-pagination>span{margin-right:auto;font-size:12px;color:#4c4d4d}#hp .hp-toolbar{gap:8px;padding:8px}#hp .hp-toolbar .vr{margin:0 0}#hp .hp-tool{width:auto;min-width:32px;height:32px;padding:0 8px;border-radius:4px;color:#4c4d4d}#hp .hp-tool.on{background:#e6eeed;color:#07554b}#hp .hp-tool.txt svg+span+svg{width:14px}#hp .hp-search{width:320px;max-width:40vw;height:32px;padding:0 8px;gap:6px;border:1px solid #d5d9dc;border-radius:6px;background:#fff;color:#262727}#hp .hp-search svg{flex:none}#hp .hp-sbtn{display:grid;place-items:center;flex:none;width:20px;height:24px;padding:0;border:0;border-radius:4px;background:none;color:#262727;cursor:pointer}#hp .hp-sbtn:hover,#hp .hp-sbtn[aria-expanded=true]{background:#e6eeed}#hp .hp-chip{display:inline-flex;align-items:center;gap:4px;flex:none;padding:0 6px;border:0;border-radius:4px;background:#e6eeed;color:#07554b;font:inherit;font-size:13px;cursor:pointer}#hp .hp-pop.sopt{left:0;right:auto;width:300px;gap:10px}#hp .hp-pop input[type=radio]{accent-color:#07554b;margin:0}#hp .hp-pop label.hp-check{min-height:0;margin:0}#hp .hp-pop-h{display:flex;justify-content:space-between;align-items:center;margin:-4px -16px 0;padding:0 12px 8px 16px;border-bottom:1px solid #e4e6e6;font-size:14px}#hp .hp-pop textarea{height:auto;padding:8px 10px}#hp .hp-pop.filters,#hp .hp-pop.color{width:540px;max-width:80vw}#hp .hp-pop.sort{width:420px}#hp .hp-pop.group,#hp .hp-pop.cols,#hp .hp-pop.export{width:320px;max-height:70vh;overflow:auto}#hp .hp-pop.views,#hp .hp-pop.more{width:270px;gap:2px;padding:8px}#hp .hp-cond{display:grid;grid-template-columns:1fr 1fr 1fr 20px;gap:8px;align-items:center}#hp .color .hp-cond{grid-template-columns:1fr 1fr 1fr 90px 20px}#hp .hp-cond.sort{grid-template-columns:16px 1fr 110px 20px}#hp .hp-cond input,#hp .hp-pop select{height:32px;min-width:0;margin:0}#hp .hp-add{border:0;background:none;padding:6px 8px;font:500 13px inherit;color:#14201c;cursor:pointer;border-radius:6px}#hp .hp-add:hover{background:#eaf4f0}#hp .hp-opt{display:flex;align-items:center;gap:10px;width:100%}#hp .hp-opt span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#hp .hp-pop hr{border:0;border-top:1px solid #e4e6e6;margin:4px 0}#hp .hp-colrow{display:flex;align-items:center;gap:10px;min-height:32px}#hp .hp-colrow i{width:14px;text-align:center;font-style:normal;color:#44524d}#hp .hp-colrow span{flex:1}#hp .hp-colrow.off{color:#9aa5a1}#hp .hp-check em{margin-left:auto;font-style:normal;font-size:12px;color:#5c6b66}#hp tr.hp-grp button{border:0;background:none;padding:0;font:600 13px inherit;cursor:pointer}#hp table.no-step .c-step{display:none}#hp tbody tr.tint-red:not(:hover){background:#fdeceb}#hp tbody tr.tint-amb:not(:hover){background:#fff4d6}#hp tbody tr.tint-grn:not(:hover){background:#e5f4ec}#hp tbody tr.tint-blue:not(:hover){background:#e6f0fc}#hp .hp-pop,#hp .hp-pop *{box-sizing:border-box}#hp .hp-pop{grid-template-columns:minmax(0,1fr);overflow-x:hidden}#hp .hp-pop select,#hp .hp-pop input.fl-in,#hp .hp-pop textarea{width:100%;max-width:100%;min-width:0}#hp .hp-pop-f{flex-wrap:wrap;justify-content:flex-end}#hp .hp-pop.group{width:340px}#hp .hp-pop.group .hp-pop-f{flex-wrap:nowrap;gap:6px}#hp .hp-pop.group .hp-pop-f .sp{display:none}#hp .hp-pop.group .hp-pop-f .btn{padding:0 10px;white-space:nowrap}`;
const MISA_CSS=`
body.hp-misa #main-viewport{overflow:hidden;background:var(--ws-bg)}
body.hp-misa #hp.ws-shell{padding:0;min-height:0;gap:0;flex:1;height:100%}
#hp{width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--ws-bg);color:#333;font-family:inherit;font-size:13px;padding:0}
#hp *{box-sizing:border-box}
#hp button,#hp-noti button{font:inherit;cursor:pointer;background:none;border:0;color:inherit;padding:0}
#hp input,#hp select,#hp textarea{font:inherit;font-size:13px;color:#333}
#hp .sp{flex:1}
#hp .m-top{height:52px;flex:none;background:#fff;border-bottom:1px solid #e6e6e6;display:flex;align-items:center;padding:0 14px;gap:12px;z-index:10}
#hp .m-top-l{display:flex;align-items:center;gap:10px;font-size:15px;color:#222}
#hp .m-top-l b{font-weight:650;letter-spacing:-.1px}
#hp .m-grid{font-size:20px;color:#555;line-height:1;letter-spacing:-2px}
#hp .m-logo{width:28px;height:28px;border-radius:7px;background:linear-gradient(145deg,#18b9ec,#009bd6);display:grid;place-items:center;flex:none}
#hp .m-logo i{width:13px;height:13px;border:2px solid #fff;border-radius:50%;display:block;position:relative}
#hp .m-logo i::after{content:"";position:absolute;right:-4px;bottom:-3px;width:6px;height:2px;background:#fff;transform:rotate(45deg);border-radius:2px}
#hp .m-top-r{margin-left:auto;display:flex;align-items:center;gap:14px}
#hp .m-link{display:inline-flex;align-items:center;gap:6px;color:#009fd6;font-size:12.5px}
#hp .m-gsearch{width:245px;height:32px;border:1px solid #b9d8ee;border-radius:6px;background:#fff;display:flex;align-items:center;gap:7px;padding:0 8px;color:#a7b1ba;font-size:12.5px;box-shadow:inset 0 0 0 1px rgba(0,158,211,.05)}
#hp .m-gsearch em{margin-left:auto;font-style:normal;font-size:10px;font-weight:700;color:#fff;background:linear-gradient(135deg,#8e74f5,#4c9cf2);border-radius:4px;padding:1px 5px;letter-spacing:.3px}
#hp .m-top .hdr-icon-btn{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#666;position:relative;background:none}
#hp .m-top .hdr-icon-btn:hover{background:#f3f4f6}
#hp .m-top .hdr-icon-btn::after{content:attr(data-n);position:absolute;top:-4px;right:-8px;min-width:16px;height:16px;padding:0 4px;border-radius:9px;background:#f04438;color:#fff;font-size:9px;font-weight:700;line-height:16px;text-align:center}
#hp .m-top .hdr-icon-btn[data-n="0"]::after{display:none}
#hp .m-topicon{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#666;font-size:15px;font-weight:600}
#hp .m-topicon:hover{background:#f3f4f6}
#hp .m-user{width:30px;height:30px;border-radius:50%;background:#19a89a;color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center;flex:none}
#hp .m-body{flex:1;min-height:0;display:flex;background:#f4f5f7}
#hp .m-side{width:218px;flex:none;background:#fff;border-right:1px solid #e8e8e8;padding:10px 8px 16px;overflow:auto}
#hp .m-side-top{padding:0 2px 10px}
#hp .m-runbtn{width:100%;height:34px;border:1px solid #72cceb!important;border-radius:4px;background:#fff;color:#009fd6!important;font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px}
#hp .m-runbtn:hover{background:#f0fbfe}
#hp .m-sidesec{padding:4px 0 8px}
#hp .m-sidesep{border-top:1px solid #eee;margin-top:4px;padding-top:10px}
#hp .m-sechead{width:100%;display:flex;align-items:center;gap:7px;padding:7px 8px;text-align:left;color:#222;font-size:13px;font-weight:600;border-radius:4px}
#hp .m-sechead:hover{background:#f6fafc}
#hp .m-si{color:#7f8b94;font-size:14px;width:16px;text-align:center}
#hp .m-chev{margin-left:auto;color:#999;font-size:12px}
#hp .m-sideitem{width:100%;height:32px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px 0 29px;border-radius:4px;text-align:left;color:#333;font-size:13px;transition:background .12s}
#hp .m-sideitem:hover{background:#f4fbfe;color:#009fd6}
#hp .m-sideitem.on{background:#e6f6fd;color:#009fd6;font-weight:600}
#hp .m-sideadd{color:#009fd6;padding-left:29px}
#hp .m-badge{font-style:normal;font-size:11px;line-height:18px;min-width:18px;height:18px;padding:0 5px;border-radius:10px;background:#f04438;color:#fff;text-align:center;font-weight:600}
#hp .m-badge.gray{background:#e5e8eb;color:#5b6570}
#hp .m-content{flex:1;min-width:0;overflow:auto;background:#f4f5f7}
#hp .m-rail{width:46px;flex:none;background:#fff;border-left:1px solid #e8e8e8;padding:10px 7px;display:flex;flex-direction:column;align-items:center;gap:8px;overflow:hidden}
#hp .m-railbtn{width:28px;height:28px;border-radius:7px!important;color:#fff!important;font-size:13px;display:grid;place-items:center;flex:none;font-weight:700}
#hp .m-railbtn.b0{background:#2f7df6}#hp .m-railbtn.b1{background:#6c63e8}#hp .m-railbtn.b2{background:#28a99b}#hp .m-railbtn.b3{background:#f0a12a}#hp .m-railbtn.b4{background:#7367e8}#hp .m-railbtn.b5{background:#3b82f6}#hp .m-railbtn.b6{background:#ef772e}#hp .m-railbtn.b7{background:#f5b023}#hp .m-railbtn.b8{background:#31b46b}
#hp .m-page{padding:0 20px 20px;min-width:0}
#hp .m-pagehead{display:flex;align-items:center;gap:22px;height:58px;padding-left:4px}
#hp .m-pagehead h1{font-size:16px;font-weight:650;color:#222;margin:0;white-space:nowrap}
#hp .m-subtabs{display:flex;align-items:stretch;height:58px;gap:24px}
#hp .m-subtabs button{position:relative;height:58px;font-size:13px;color:#333;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
#hp .m-subtabs button b{font-weight:500;color:#8a949c}
#hp .m-subtabs button.on{color:#009fd6;font-weight:600}
#hp .m-subtabs button.on b{color:#009fd6}
#hp .m-subtabs button.on::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:#0aa7df;border-radius:2px}
#hp .m-actions{margin-left:auto;display:flex;align-items:center;gap:8px}
#hp .m-btnprimary{height:34px;padding:0 14px;background:#0aa7df!important;color:#fff!important;border:1px solid #0aa7df!important;border-radius:4px;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
#hp .m-btn-outline{height:34px;padding:0 12px;background:#fff!important;color:#009fd6!important;border:1px solid #6fcceb!important;border-radius:4px;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
#hp .m-btn-outline:hover{background:#f0fbfe!important}
#hp .m-card{background:#fff;border:1px solid #ebebeb;border-radius:6px;overflow:hidden;box-shadow:0 1px 2px rgba(16,24,40,.03)}
#hp .m-toolbar{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#fff;border-bottom:1px solid #ededed}
#hp .m-toolbar .hp-pop-wrap{display:inline-flex}
#hp .hp-toolbar .sp{flex:1}
#hp .hp-search{display:flex;align-items:center;gap:7px;width:300px;height:34px;border:1px solid #dadde0;border-radius:4px;background:#fff;padding:0 9px;color:#999}
#hp .hp-search input{flex:1;height:30px;border:0!important;outline:0;padding:0!important;background:transparent;font-size:13px;color:#333;min-width:0;box-shadow:none!important}
#hp .hp-search input::placeholder{color:#a8afb5}
#hp .hp-search .hp-sbtn{color:#888;display:inline-flex;align-items:center}
#hp .hp-search .hp-chip{height:24px;border:1px solid #cde9f5;border-radius:4px;background:#f2fbfe;color:#009fd6;padding:0 5px;font-size:11.5px;display:inline-flex;align-items:center;gap:2px;white-space:nowrap}
#hp .hp-tool{height:34px;min-width:34px;padding:0 8px;border:1px solid #dadde0!important;border-radius:4px;background:#fff!important;color:#555!important;display:inline-flex;align-items:center;justify-content:center;gap:5px;font-size:13px}
#hp .hp-tool:hover{background:#f5fbfe!important;border-color:#a7dced!important;color:#009fd6!important}
#hp .hp-tool.on{color:#009fd6!important;border-color:#8bd5ee!important;background:#f2fbfe!important}
#hp .hp-tool.txt{padding:0 12px}
#hp .hp-tool svg{width:15px;height:15px}
#hp .hp-toolbar .vr{width:1px;height:24px;background:#e4e6e8;margin:0 2px}
#hp .hp-toolbar .hp-pop{top:calc(100% + 8px)}
#hp .hp-pop{background:#fff!important;border:1px solid #e2e4e6!important;border-radius:6px!important;box-shadow:0 8px 26px rgba(16,24,40,.16)!important;color:#333;font-size:13px;padding:14px!important;width:330px;z-index:60}
#hp .hp-pop h5,#hp .hp-pop b{color:#222}
#hp .hp-pop label{font-size:12.5px;color:#555;margin:0}
#hp .hp-pop .fl-in,#hp .hp-pop select{height:32px;border:1px solid #d9dde0!important;border-radius:4px;padding:0 8px;width:100%;background:#fff;font-size:13px;color:#333}
#hp .hp-pop textarea.fl-in{height:auto;padding:6px 8px}
#hp .hp-pop .btn{height:32px!important;padding:0 12px!important;font-size:12.5px!important;border-radius:4px!important}
#hp .btn-primary{background:#0aa7df!important;border-color:#0aa7df!important;color:#fff!important}
#hp .btn-secondary{background:#fff!important;border-color:#d6dadd!important;color:#444!important}
#hp .hp-pop-h{display:flex;align-items:center;gap:8px;margin-bottom:2px}
#hp .hp-pop-h b{font-size:14px;font-weight:650}
#hp .hp-sbtn{color:#888;display:inline-flex;align-items:center}
#hp .hp-cond{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#hp .hp-cond select,#hp .hp-cond .fl-in{height:30px;font-size:12.5px;border:1px solid #d9dde0;border-radius:4px;padding:0 6px;min-width:0}
#hp .hp-pop-f{display:flex;gap:8px;justify-content:flex-end;align-items:center}
#hp .hp-add{color:#009fd6;font-size:12.5px;font-weight:500;display:inline-flex;align-items:center;gap:4px}
#hp .hp-opt{display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:8px 6px;border-radius:4px;font-size:13px;color:#333}
#hp .hp-opt:hover{background:#f2fbfe;color:#009fd6}
#hp .hp-opt b{margin-left:auto;color:#009fd6}
#hp .hp-check{display:flex!important;align-items:center;gap:6px;font-size:12.5px;color:#444}
#hp .hp-check input{height:auto;width:auto}
#hp .hp-colrow{display:flex;align-items:center;gap:8px;padding:6px 2px;font-size:13px}
#hp .hp-colrow span{flex:1}
#hp .hp-colq{margin:2px 0}
#hp .hp-batch{margin:0;border-radius:0;border:0;border-bottom:1px solid #c7e8f5;background:#eaf9fe;padding:9px 14px;display:flex;align-items:center;gap:10px;font-size:13px;color:#333}
#hp .m-bulkbar .m-muted{color:#6b7a83;font-size:12px}
#hp .m-btn{height:32px;border:1px solid #d6dadd!important;border-radius:4px;background:#fff!important;color:#555!important;padding:0 14px;font-size:13px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap}
#hp .m-btn:hover{background:#f8fafb!important}
#hp .m-btn.blue{border-color:#78d0ed!important;color:#009fd6!important}
#hp .m-btn.danger{border-color:#f0a8a8!important;color:#e05555!important}
#hp .m-btn:disabled{opacity:.45;cursor:not-allowed}
#hp .m-tablewrap{overflow:auto}
#hp .m-table{width:100%;min-width:1040px;border-collapse:collapse;table-layout:fixed;background:#fff}
#hp .m-table td,#hp .m-table th{overflow:hidden;text-overflow:ellipsis}
#hp .hp-title{width:100%;overflow-wrap:anywhere;white-space:normal!important;height:auto}
#hp .m-table th,#hp .m-table td{padding-left:8px;padding-right:8px}
#hp .m-table tbody td.ck input{opacity:1!important}
#hp .m-table tbody td.ck::before{display:none!important}
#hp .m-table th.ck{width:40px;padding-left:8px}
#hp .m-table td.c-title{min-width:190px;max-width:290px}
#hp .m-table .c-flow,#hp .m-table .c-group{max-width:145px}
#hp .m-person{max-width:145px}
#hp .m-table .c-date{font-size:12.5px}
#hp .m-table td.c-id{width:58px}
#hp .m-table .m-pill{padding:0 8px}
#hp .m-table td.c-deadline{font-size:12.5px}
#hp .m-table th{height:38px;padding:0 8px;text-align:left;background:#f6f6f6;border-bottom:1px solid #e5e5e5;color:#333;font-size:12.5px;font-weight:600;white-space:nowrap}
#hp .m-table td{height:46px;padding:0 8px;border-bottom:1px solid #ededed;color:#222;font-size:13px;vertical-align:middle;background:#fff}
#hp .m-table tbody tr:hover td{background:#f7fcfe}
#hp .m-table tbody tr.sel td{background:#f0fbfe}
#hp .m-table .ck{width:40px;padding:0 0 0 8px;text-align:left}
#hp .m-table .ck input{width:16px;height:16px;accent-color:#0aa7df;margin:0;vertical-align:middle}
#hp .m-table th.ck{width:40px;padding-left:8px}
#hp .m-table td.c-id{width:72px;white-space:nowrap;color:#333;font-weight:500}
#hp .m-table td.c-title{min-width:190px;max-width:290px;width:24%}
#hp .hp-title{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-height:39px;text-align:left;font-size:13px;line-height:1.4;font-weight:500;color:#222!important;text-decoration:none}
#hp .hp-title::before{display:none!important}
#hp .hp-title:hover{color:#009fd6!important}
#hp .m-table .c-flow,.m-table .c-group{max-width:190px}
#hp .c-ellipsis{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#hp .m-person{display:inline-flex;align-items:center;gap:7px;max-width:180px;min-width:0}
#hp .m-person .hp-ava{width:22px!important;height:22px!important;font-size:9px!important;flex:none}
#hp .m-table .c-date{white-space:nowrap;color:#333}
#hp .m-table .c-deadline{white-space:nowrap;font-weight:500;color:#555}
#hp .m-table .c-deadline.due-late{color:#e05a5a}
#hp .m-table .c-deadline.due-soon{color:#e08a00}
#hp .m-table .c-deadline.due-none{color:#777}
#hp .m-pill{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:3px;border:1px solid;font-size:11.5px;font-weight:500;white-space:nowrap;line-height:1}
#hp .m-pill.blue{color:#009fd6;border-color:#88d7ef;background:#f0fbfe}
#hp .m-pill.green{color:#2b9d60;border-color:#9ddbba;background:#f1fbf5}
#hp .m-pill.amber{color:#c18a00;border-color:#efd489;background:#fff9e9}
#hp .m-pill.red{color:#df5a5a;border-color:#efb0b0;background:#fef2f2}
#hp .m-pill.gray{color:#78848d;border-color:#d8dee3;background:#f5f7f9}
#hp .hp-titlewrap{display:flex;align-items:flex-start;gap:6px;min-width:0}
#hp .hp-titlewrap .hp-title{flex:1;min-width:0}
#hp .hp-mydone{flex:none;display:inline-flex;align-items:center;gap:2px;height:20px;margin-top:1px;padding:0 6px;border:1px solid #bfe6cf;border-radius:10px;background:#e9f7ef;font-size:10.5px;line-height:1;font-weight:600;color:#027a48;white-space:nowrap}
#hp .m-tablefoot{height:46px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;background:#fff;color:#444;font-size:12.5px}
#hp .m-pager{display:flex;align-items:center;gap:8px}
#hp .m-pager select{height:28px;border:1px solid #d9dde0;border-radius:4px;padding:0 6px;font-size:12.5px;background:#fff;width:56px}
#hp .m-pgbtn{width:24px;height:24px;border:1px solid transparent!important;border-radius:4px;color:#555;display:inline-grid;place-items:center;font-size:15px}
#hp .m-pgbtn:hover:not(:disabled){background:#f0fbfe;color:#009fd6}
#hp .m-pgbtn:disabled{opacity:.35;cursor:not-allowed}
#hp .m-auto{border-top:1px solid #f0dede;border-bottom:1px solid #f0dede;background:#fff9f9;padding:9px 14px;font-size:12.5px;color:#555;display:flex;align-items:center;gap:8px}
#hp .m-auto button{color:#009fd6;font-weight:500}
#hp .hp-empty{background:#fff;padding:48px 20px;text-align:center;color:#777;font-size:13px}
#hp .hp-empty b{display:block;color:#333;font-size:14px;margin-bottom:10px}
#hp .m-table .hp-grp th{height:34px;background:#f8f9fa;border-bottom:1px solid #e9e9e9;padding:0 12px}
#hp .m-table .hp-grp button{font-size:12.5px;font-weight:600;color:#333}
#hp.is-detail .m-top,#hp.is-detail .m-side,#hp.is-detail .m-rail{display:none!important}
#hp.is-detail .m-body{display:block;overflow:auto}
#hp.is-detail .m-content{overflow:visible;min-height:100%;background:#f4f5f7}
#hp .m-detail{display:grid;grid-template-columns:minmax(0,1fr) 292px;column-gap:16px;align-items:start;padding:0 20px 32px;min-height:100%}
#hp .m-detail>.m-detailbar,#hp .m-detail>.m-metarow{grid-column:1/-1;margin:0 -20px}
#hp .m-detail>.m-ai{grid-column:1/-1;margin:12px 0 0}
#hp .m-detail>.m-alert{grid-column:1/-1;margin:10px 0 0}
#hp .m-detailbar{display:flex;align-items:center;gap:12px;padding:12px 20px;background:#fff;border-bottom:1px solid #ececec;position:sticky;top:0;z-index:25}
#hp .m-backbtn{font-size:20px;line-height:1;color:#555;width:28px;height:28px;display:grid;place-items:center}
#hp .m-dtitle{display:flex;align-items:center;gap:10px;min-width:0}
#hp .m-dtitle h1{font-size:15px;margin:0;font-weight:650;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hp .m-morebtn{width:30px;height:32px;display:grid;place-items:center;color:#666;font-size:19px}
#hp .m-detailmore{display:block!important;position:absolute!important;right:0!important;top:calc(100% + 4px)!important;width:210px!important;padding:6px!important;z-index:80}
#hp .m-detailmore button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:8px 10px!important;border-radius:4px!important;font-size:13px!important;color:#333!important}
#hp .m-detailmore button:hover{background:#f2fbfe!important;color:#009fd6!important}
#hp .m-detailmore button:disabled{opacity:.45;cursor:not-allowed}
#hp .m-metarow{display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:9px 20px;background:#f7f8fa;border-bottom:1px solid #eee;color:#666;font-size:12.5px}
#hp .m-metarow b{color:#333;font-weight:600}
#hp .m-metarow i{font-style:normal;color:#c6ccd2}
#hp .m-ai{margin:12px 20px 0;background:#fff;border:1px solid #d9dce2;border-radius:8px;padding:12px 16px}
#hp .m-ai-h{display:flex;align-items:center;gap:7px;color:#4a3aa8;font-size:13px;margin-bottom:5px}
#hp .m-ai-h span{font-size:15px;line-height:1}
#hp .m-ai-h b{font-weight:650}
#hp .m-ai p{margin:0;color:#333;font-size:13px;line-height:1.5}
#hp .m-detailgrid{display:contents}
#hp .m-detailgrid>.m-maincard{grid-column:1;margin-top:16px}
#hp .m-detailgrid>.m-detailrail{grid-column:2;grid-row:span 2;margin-top:16px}
#hp .m-detailrail{display:flex;flex-direction:column;gap:16px;min-width:0}
#hp .m-maincard{background:#fff;border:1px solid #ebebeb;border-radius:8px;padding:16px 20px;min-width:0}
#hp .m-form{padding:2px 0}
#hp .m-frow{display:grid;grid-template-columns:168px minmax(0,1fr);gap:12px;padding:8px 0;font-size:13px;line-height:1.4}
#hp .m-frow label{color:#666;font-weight:400}
#hp .m-frow label em{color:#e05555;font-style:normal}
#hp .m-frow>div{color:#222;font-weight:500;overflow-wrap:anywhere}
#hp .m-frow .fl-in{width:min(420px,100%);height:36px;font-weight:400}
#hp .m-frow textarea.fl-in{height:auto;min-height:74px;padding:8px 12px}
#hp .m-file{display:inline-flex;align-items:center;gap:7px;border:1px solid #e8eaec;background:#f7f8fa;border-radius:4px;padding:5px 10px;color:#333;font-weight:500}
#hp .m-file i{font-style:normal;width:18px;height:18px;background:#2ba66a;color:#fff;border-radius:3px;display:grid;place-items:center;font-size:10px;font-weight:700}
#hp .m-formactions{margin-top:10px;padding-top:12px;border-top:1px solid #f0f1f2}
#hp .m-addbtn{height:30px;border:1px solid #7ed2ec!important;border-radius:4px;background:#fff!important;color:#009fd6!important;padding:0 10px;font-size:12.5px;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
#hp .m-addbtn:hover{background:#f0fbfe!important}
#hp .m-stepbox{margin-top:14px;border-top:1px solid #f0f1f2;padding-top:12px}
#hp .m-stepbox-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}
#hp .m-stepbox-h b{font-size:13px;color:#222}
#hp .m-stepbox-h small{display:inline;color:#2b9d60;font-size:12px}
#hp .m-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
#hp .m-stats div{background:#f7f8fa;border:1px solid #f0f1f2;border-radius:4px;padding:8px 10px}
#hp .m-stats small{display:block;color:#777;font-size:11.5px;margin-bottom:3px}
#hp .m-stats b{font-size:12.5px;color:#333;font-weight:600}
#hp .m-next{display:block;margin-top:12px;padding:10px 12px;border:1px solid #e4e8e6;border-radius:8px;background:#f8faf9}
#hp .m-next-h{font-size:12.5px;font-weight:600;color:#242727;margin-bottom:6px}
#hp .m-next-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#hp .m-next-list li{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 10px;background:#fff;border:1px solid #e8ecea;border-radius:8px;font-size:12.5px;color:#475467;line-height:1.4}
#hp .m-next-k{flex:none;min-width:62px;padding:1px 7px;border-radius:10px;font-size:11.5px;font-weight:600;text-align:center}
#hp .m-next-k.ok{background:#e8f5ee;color:#027A48}
#hp .m-next-k.rej{background:#fdeceb;color:#b42318}
#hp .m-next-k.back{background:#fff4e5;color:#b54708}
#hp .m-next-k.go{background:#e8f1fd;color:#175CD3}
#hp .m-people-sum{font-size:12px;color:#5c6b66}
#hp .m-sidecard{background:#fff;border:1px solid #ebebeb;border-radius:8px;padding:14px 12px;min-width:0}
#hp .m-sidecard h3{font-size:13px;font-weight:650;color:#222;margin:0 0 12px 4px}
#hp .m-stepper{display:flex;flex-direction:column}
#hp .m-step{display:flex;gap:9px;width:100%;text-align:left;padding:0 4px 10px;background:none!important}
#hp .m-step:last-child{padding-bottom:0}
#hp .m-steprail{width:22px;flex:none;display:flex;flex-direction:column;align-items:center}
#hp .m-stepnum{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:600;color:#009fd6;border:1.5px solid #8bd5ee;background:#fff;flex:none}
#hp .m-step.done .m-stepnum{background:#2eaf6a;border-color:#2eaf6a;color:#fff}
#hp .m-step.cur .m-stepnum{background:#e7f8fe;border-color:#0aa7df;color:#009fd6}
#hp .m-stepline{width:1.5px;flex:1;min-height:20px;background:#e4e7ea;margin:3px 0 -1px}
#hp .m-stepbody{min-width:0;padding-top:1px}
#hp .m-stepbody b{display:block;font-size:12.5px;font-weight:600;color:#333;line-height:1.35;margin-bottom:4px}
#hp .m-step.cur .m-stepbody b{color:#009fd6}
#hp .m-stepbody small{display:flex;align-items:center;gap:5px;font-size:11.5px;color:#7b858d;line-height:1.35}
#hp .m-step.done .m-stepbody small{color:#2b9d60}
#hp .m-step.cur .m-stepbody small{color:#009fd6}
#hp .m-stepbody small .hp-ava{flex:none;border-radius:50%;color:#fff;display:inline-grid;place-items:center;font-style:normal;font-weight:700}
#hp .m-people{margin-top:12px}
#hp .m-prow{display:flex;align-items:center;gap:9px;padding:8px 0;border-top:1px solid #f1f2f4}
#hp .m-prow>span:nth-of-type(1){flex:1;min-width:0}
#hp .m-prow b{display:block;font-size:12.5px;color:#222}
#hp .m-prow small{display:block;font-size:11.5px;color:#888;margin-top:2px}
#hp .m-prow .st{text-align:right}
#hp .m-prow em{width:20px;height:20px;border-radius:50%;border:1.5px solid #cfd5da;display:grid;place-items:center;font-style:normal;font-size:10px;flex:none}
#hp .m-prow em.s-ok{background:#2eaf6a;border-color:#2eaf6a;color:#fff}
#hp .m-bottomgrid{grid-column:1;display:block;padding:0;margin-top:16px}
#hp .m-talkcard{padding:0;overflow:hidden}
#hp .m-tabs2{display:flex;gap:22px;padding:0 16px;border-bottom:1px solid #ececec}
#hp .m-tabs2 button{height:42px;border-bottom:2px solid transparent;color:#666;font-size:13px;font-weight:500}
#hp .m-tabs2 button.on{color:#009fd6!important;border-bottom-color:#0aa7df!important;font-weight:600}
#hp .hp-talk{padding:12px 16px}
#hp .hp-talk>div{display:flex;gap:9px;margin-bottom:12px}
#hp .hp-talk .hp-ava{width:26px!important;height:26px!important;font-size:9px!important;flex:none}
#hp .hp-talk small{display:inline;color:#888;font-size:11.5px}
#hp .hp-talk p{margin:4px 0 0;background:#f5f7f9;border-radius:6px;padding:7px 10px;color:#333;font-size:13px;line-height:1.45}
#hp .hp-talk strong{color:#009fd6}
#hp .hp-say{padding:10px 16px 14px;border-top:1px solid #f0f1f3}
#hp .hp-say small{display:inline;color:#888;font-size:12px}
#hp .chip{border:1px solid #bfe4f3!important;border-radius:12px;padding:2px 9px;margin:0 2px 6px;font-size:12px;color:#009fd6!important;background:#f5fbfe}
#hp .hp-say form{display:flex;gap:8px;margin-top:4px}
#hp .hp-say input{flex:1;height:34px;border:1px solid #d9dde0;border-radius:4px;padding:0 10px;font-size:13px}
#hp .hp-log{list-style:none;margin:0;padding:12px 16px}
#hp .hp-log li{border-left:2px solid #cfe9f4;padding:0 0 12px 12px;font-size:12.5px;color:#333;line-height:1.45}
#hp .hp-log small{display:block;color:#888;font-size:11.5px;margin-top:2px}
#hp .m-followcard .m-stepbox-h{margin-bottom:6px}
#hp .m-followcard h3{margin:0}
#hp .m-followcard .m-muted{color:#888;font-size:12px;margin:0 0 10px 4px}
#hp .m-followers{display:flex;flex-wrap:wrap;gap:6px;padding:0 4px}
#hp .m-followers .hp-ava{width:26px!important;height:26px!important;font-size:9px!important}
#hp .m-detail .hp-pop-wrap{position:relative;display:inline-flex}
#hp .hp-tag{background:#f5f7f9;border:1px solid #d8dee3;color:#55616a;border-radius:3px;font-size:11.5px;padding:1px 7px}
#hp .hp-auto{margin:0}
#hp-noti{top:56px;right:52px;border-radius:6px;border-color:#e0e3e6;box-shadow:0 10px 30px rgba(16,24,40,.18);color:#333;font-size:13px}
#hp-noti .hp-noti-h{padding:14px 16px 6px}
#hp-noti h2{font-size:16px}
#hp-noti .hp-noti-h button,#hp-noti .hp-noti-f button{color:#009fd6;font-weight:600}
#hp-noti .hp-tabs{padding:0 16px}
#hp-noti .hp-noti-l h3{background:#f6f7f8;color:#555}
#hp-noti .unread{background:#f2fbfe}
#hp-noti .unread::after{background:#0aa7df}
#hp-noti .hp-noti-l button:hover{background:#f7fcfe}
#hp-noti em{background:#f0f2f4;color:#555}
#hp-noti em.red{background:#fef0f0;color:#e05555}
#hp-noti em.do{background:#eaf8fe;color:#009fd6}
body.hp-misa #dossier-dialog .modal-dialog{width:460px!important;border-radius:8px!important;background:#fff!important;box-shadow:0 14px 44px rgba(16,24,40,.22)!important}
body.hp-misa #dossier-dialog .fl-dh{padding:18px 20px 8px!important;border-bottom:0!important;background:#fff!important;font-size:16px!important}
body.hp-misa #dossier-dialog .fl-db{padding:6px 20px 14px!important;background:#fff!important;gap:14px}
body.hp-misa #dossier-dialog .fl-df{padding:12px 20px 16px!important;border-top:1px solid #f0f1f3!important;background:#fff!important;justify-content:flex-end!important}
body.hp-misa #dossier-dialog .fl-f label{font-size:13px!important;font-weight:600!important;color:#333!important;margin-bottom:6px!important}
body.hp-misa #dossier-dialog .fl-in{border:1px solid #d9dde0!important;border-radius:4px!important;height:36px;font-size:13px!important}
body.hp-misa #dossier-dialog .btn{height:34px!important;border-radius:4px!important;font-size:13px!important;min-width:78px!important}
body.hp-misa #dossier-dialog .btn-primary{background:#0aa7df!important;border-color:#0aa7df!important;color:#fff!important}
body.hp-misa #dossier-dialog .btn-secondary{background:#fff!important;border-color:#d6dadd!important;color:#444!important}
@media(max-width:1180px){#hp .m-rail{display:none}#hp .m-gsearch{width:190px}}
@media(max-width:980px){#hp .m-detail{grid-template-columns:1fr}#hp .m-detailgrid>.m-maincard,#hp .m-detailgrid>.m-detailrail,#hp .m-bottomgrid{grid-column:1}#hp .m-detailgrid>.m-detailrail{grid-row:auto}#hp .m-side{width:186px}#hp .m-pagehead{gap:12px;flex-wrap:wrap;height:auto;padding:12px 0}#hp .m-subtabs{height:38px;gap:16px}#hp .m-subtabs button{height:38px}#hp .hp-search{width:220px}}
@media(max-width:760px){#hp .m-side{display:none}#hp .m-page{padding:0 10px 14px}#hp .m-top-l b{display:none}#hp .m-link,#hp .m-gsearch{display:none}#hp .m-detail{padding:0 12px 32px}#hp .m-detailbar{padding:10px 12px;gap:6px;flex-wrap:wrap}#hp .m-dtitle h1{font-size:14px;max-width:180px}#hp .m-detail>.m-detailbar,#hp .m-detail>.m-metarow{margin:0 -12px}#hp .m-metarow{padding:8px 12px}#hp .m-detail>.m-ai{margin:10px 0 0}#hp .m-detail>.m-alert{margin:10px 0 0}#hp .m-detailgrid>.m-maincard,#hp .m-detailgrid>.m-detailrail,#hp .m-bottomgrid{margin-top:12px}#hp .m-frow{grid-template-columns:120px 1fr}#hp .m-toolbar{flex-wrap:wrap}#hp .hp-search{width:100%}}
`;
const WS_CSS=`
#hp .m-content{flex:1;min-width:0;min-height:0;overflow:auto;background:var(--ws-bg)}
#hp.is-detail .m-content{overflow:auto;min-height:0;height:100%}
#hp .hp-listpage{display:flex;flex-direction:column;height:100%;min-height:0}
#sevago-sidebar #hp-subnav{display:none;flex-direction:column;gap:2px;margin:-2px 0 4px;padding:0}
body.hp-misa #sevago-sidebar #hp-subnav{display:flex}
#hp .m-table th,#hp .m-table td{padding-left:8px;padding-right:8px}
#hp .m-table th{font-size:12.5px}
#hp .m-table td.c-date,#hp .m-table td.c-deadline{font-size:12.5px}
#hp .m-table .m-person{gap:4px}
#hp .m-table .m-person .hp-ava{width:20px!important;height:20px!important;font-size:9px!important}
#hp .m-table .hp-abtn svg{width:16px;height:16px}
#hp .m-table .c-step .step-prog{display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%}
#hp .m-table .step-ring-wrap{position:relative;display:inline-flex;flex:none;width:30px;height:30px}
#hp .m-table .step-ring{display:block;width:30px;height:30px}
#hp .m-table .step-ring-num{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:7.5px;font-weight:700;color:#07554b;line-height:1;letter-spacing:-.2px}
#hp .m-table .step-name{min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;font-size:12px;line-height:15px;max-height:30px;color:#334139}
#hp .m-table .c-receive .rcv-group{display:inline-flex;align-items:center;vertical-align:middle}
#hp .m-table .c-receive .rcv-one{display:inline-flex;align-items:center;gap:6px;max-width:100%;min-width:0;vertical-align:middle;font-size:13.5px;color:#222}
#hp .m-table .c-receive .rcv-one .hp-ava{width:24px!important;height:24px!important;font-size:9px!important;flex:none}
#hp .m-table .c-receive .rcv-group .hp-ava{width:24px!important;height:24px!important;font-size:9px!important;border:1.5px solid #fff;box-sizing:border-box}
#hp .m-table .c-receive .rcv-more{display:inline-flex;align-items:center;justify-content:center;flex:none;width:24px;height:24px;margin-left:-5px;border-radius:50%;border:1.5px solid #fff;background:#e8f0ee;color:#07554b;font-size:10.5px;font-weight:600;box-sizing:border-box}
#hp .hp-abtn.hp-linkbtn{width:auto;padding:0 8px;font-size:12px;color:var(--primary-500)!important;border-color:#bcd6cb!important}
#hp .m-formactions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
#hp .m-related{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12.5px;color:#5c6b66}
#hp .m-rel-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 6px 3px 4px;border:1px solid #dfe4e2;border-radius:14px;background:#f7faf9;color:#242727}
#hp .m-rel-chip .hp-ava{width:20px!important;height:20px!important;font-size:8px!important}
#hp .m-rel-chip b{font-weight:500}
#hp .m-rel-chip button{width:16px;height:16px;border-radius:50%;color:#5c6b66;font-size:13px;line-height:1}
#hp .m-rel-chip button:hover{background:#e4ebe9;color:#b42318}
#hp .m-rel-empty{color:#7b858d;font-size:12.5px}
#hp .hp-rowacts{display:inline-flex;align-items:center;gap:4px}
#hp .hp-abtn{width:30px;height:30px;border:1px solid #aebcb6!important;border-radius:7px;background:#fff!important;color:#34423d!important;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:none}
#hp .hp-abtn:hover{background:#e8f3ef!important;color:#07554b!important;border-color:#07554b!important}
#hp .hp-abtn.ok{color:#05603a!important;border-color:#7cc4a4!important;background:#f2fbf6!important}
#hp .hp-abtn.ok:hover{background:#dcf5e7!important}
#hp .hp-abtn.rej{color:#b42318!important;border-color:#e0a39d!important;background:#fff5f4!important}
#hp .hp-abtn.rej:hover{background:#fde4e1!important}
#hp .hp-abtn svg{width:16px;height:16px;stroke-width:2.1}
#sevago-sidebar #hp-subnav .sbn{width:100%;height:38px;margin:0;padding:0 8px 0 34px;justify-content:flex-start;gap:8px;border:0;border-radius:8px;background:none;color:#fff;font-family:inherit;font-size:14px;font-weight:400;text-align:left;white-space:nowrap;overflow:hidden;cursor:pointer}
#sevago-sidebar #hp-subnav .sbn>span{flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis}
#sevago-sidebar #hp-subnav .sbn:hover,#sevago-sidebar #hp-subnav .sbn.active{background:#39776f;color:#fff;font-weight:400}
#sevago-sidebar #hp-subnav .sbn.hp-subhead .hpi{display:inline-flex;align-items:center;justify-content:center;flex:none;width:24px;height:24px;font-style:normal}
#sevago-sidebar #hp-subnav .sbn.hp-subhead .hpi svg{width:22px;height:22px;stroke-width:1.5}
#sevago-sidebar #hp-subnav .sbn.hp-subhead .chev{flex:none;width:16px;height:16px;margin-left:auto;opacity:.85;transition:transform .15s}
#sevago-sidebar #hp-subnav .sbn.hp-subhead[aria-expanded="false"] .chev{transform:rotate(-90deg)}
#sevago-sidebar #hp-subnav .sbn.hp-subitem{height:36px;padding-left:64px;font-size:13.5px;color:#e3eeeb}
#sevago-sidebar #hp-subnav .sbn.hp-subitem.active{background:#39776f;color:#fff;font-weight:600}
#sevago-sidebar #hp-subnav .sbn-bd{flex:none;font-style:normal;font-size:12px;line-height:18px;min-width:24px;padding:0 6px;border-radius:9px;background:#d92d20;color:#fff;text-align:center;font-weight:600}
#sevago-sidebar #hp-subnav .sbn.hp-subitem.hp-subadd{padding-left:64px;color:#fff;font-weight:500;gap:6px}
#sevago-sidebar #hp-subnav .sbn.hp-subitem.hp-subadd .hp-plus{display:inline-flex;flex:none;width:18px;height:18px;color:currentColor;font-style:normal}
#sevago-sidebar #hp-subnav .sbn.hp-subitem.hp-subadd .hp-plus svg{width:18px;height:18px}
#hp .m-table{width:100%;min-width:1596px;max-width:none}
#hp .m-table td.c-title{min-width:190px;max-width:none}
#hp .m-table thead tr:not(.hp-grp) th:last-child,#hp .m-table td.c-actions{position:sticky;right:0;z-index:2;background:#fff;box-shadow:-6px 0 8px -6px rgba(16,24,40,.12),inset 1px 0 0 #ededed}
#hp .m-table thead tr:not(.hp-grp) th:last-child{background:#f6f6f6;z-index:3}
#hp .m-table tbody tr:hover td.c-actions{background:#f7fcfe}
#hp .m-table tbody tr.sel td.c-actions{background:#f0fbfe}
#hp .m-secbody{display:block}
#hp .m-sidesec.closed .m-secbody{display:none}
#hp .m-sechead{cursor:pointer}
#hp .m-sidesec.closed .m-chev{color:var(--primary-500)}
#hp .hp-titlebar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:#fff;border-bottom:1px solid var(--ws-line);flex:none}
#hp .hp-titlebar h1{margin:0;font-size:18px;line-height:1.25;font-weight:650;color:#161616}
#hp .hp-titleacts{display:flex;align-items:center;gap:8px}
#hp .hp-titleacts .btn{height:32px;padding:0 12px;font-size:13px}
#hp .hp-quick.on{border-color:var(--primary-500)!important;color:var(--primary-500)!important;background:#eef5f2!important}
#hp .hp-tabbar{display:flex;align-items:stretch;gap:24px;padding:0 20px;background:#fff;border-bottom:1px solid var(--ws-line);flex:none}
#hp .hp-tabbar button{display:inline-flex;align-items:center;gap:6px;height:44px;border-bottom:2px solid transparent;color:#4c4d4d;font-size:14px;white-space:nowrap}
#hp .hp-tabbar button.on{color:var(--primary-500);font-weight:600;border-bottom-color:var(--primary-500)}
#hp .hp-tabbar .hp-count{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:20px;padding:0 6px;border-radius:10px;background:#6549ee;color:#fff;font-style:normal;font-size:11px;font-weight:600;line-height:1}
#hp .hp-tabbar .hp-count.plain{background:#e6eeed;color:#07554b}
#hp .hp-content{flex:1;min-height:0;overflow:auto;padding:12px 20px 20px;background:var(--ws-bg)}
#hp .hp-statusbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0;padding:12px 20px 10px}
#hp .hp-pills{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0;padding:0;background:none;border-radius:0}
#hp .hp-pills button{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:1px solid #dfe4e2;border-radius:15px;background:#fff;color:#44524d;font-size:12.5px}
#hp .hp-pills button b{color:#161616;font-weight:600}
#hp .hp-pills button.on{border-color:var(--primary-500);color:var(--primary-500);background:#f3f8f6}
#hp .hp-pills button::before{content:'';width:7px;height:7px;border-radius:50%;background:#aab5b1;margin:0}
#hp .hp-pills .d-all::before{background:var(--primary-500)}
#hp .hp-pills .d-late::before{background:#d92d20}
#hp .hp-pills .d-soon::before{background:#f59e0b}
#hp .hp-pills .d-ok::before{background:#98a29e}
#hp .hp-card{margin:0;border:1px solid var(--ws-line);border-radius:8px;box-shadow:0 1px 3px #1018280d;background:#fff;overflow:hidden}
#hp .m-card{background:#fff;border:1px solid var(--ws-line);border-radius:8px;overflow:hidden}
#hp .m-toolbar{padding:8px 12px;border-bottom:1px solid var(--ws-line)}
#hp .hp-tool:hover{background:#eef5f2;color:var(--primary-500)}
#hp .hp-tool.on{background:#e6efec;color:var(--primary-500)}
#hp .hp-search{width:min(320px,38vw);height:32px;border:1px solid #d5d9dc;border-radius:6px;background:#fff}
#hp .hp-search:focus-within{border-color:var(--primary-500)}
#hp .hp-search .hp-sbtn{position:relative}
#hp .hp-search .hp-sbtn.hasopt::after{content:'';position:absolute;top:5px;right:4px;width:6px;height:6px;border-radius:50%;background:var(--primary-500)}
#hp .hp-search .hp-chip{background:#e6efec;color:var(--primary-500)}
#hp .m-table th{height:38px;background:#f1f1f1;color:#242727;font-weight:600;font-size:12.5px;border-bottom:1px solid #e8e9e9}
#hp .m-table td{height:46px;border-bottom:1px solid #e8e9e9;color:#242727;font-size:13px}
#hp .m-table tbody tr:hover td{background:#f7faf9}
#hp .m-table tbody tr.sel td{background:#eef5f2}
#hp .hp-title{color:var(--primary-500)!important}
#hp .hp-title:hover{color:#053c35!important}
#hp .m-table tbody tr:not(.seen) .hp-title{font-weight:700}
#hp .m-table tbody tr.seen:not(:hover) td{background:#f2f6fc}
#hp .m-table tbody tr.seen .hp-title{font-weight:400;color:#3d4a46!important}
#hp .m-table tbody tr.seen:not(:hover) .hp-title:hover{color:var(--primary-500)!important}
#hp .m-table tbody tr.sel:not(:hover) td{background:#eef5f2}
#hp .m-table .ck input,#hp .hp-pop input[type=checkbox],#hp .hp-pop input[type=radio]{accent-color:var(--primary-500)}
#hp .m-btnprimary,#hp .btn-primary,body.hp-misa #dossier-dialog .btn-primary{background:var(--primary-500)!important;border-color:var(--primary-500)!important;color:#fff!important}
#hp .m-btnprimary:hover,#hp .btn-primary:hover{background:#064D44!important;border-color:#064D44!important}
#hp .m-btn-outline,#hp .m-addbtn{color:var(--primary-500)!important;border-color:#bcd6cb!important;background:#fff!important}
#hp .m-btn-outline:hover,#hp .m-addbtn:hover{background:#eef5f2!important}
#hp .m-bulkbar{background:#eef5f2;border-bottom-color:#bcd6cb}
#hp .m-btn.blue{border-color:var(--primary-500)!important;color:var(--primary-500)!important}
#hp .m-alert{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 20px 0;padding:10px 14px;border:1px solid #f3d49a;border-radius:8px;background:#fff8e8;color:#7a4b00;font-size:13px}
#hp .m-alert b{color:#5c3800}
#hp .hp-files{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
#hp .hp-files .m-file a{color:var(--primary-500);font-size:12px;font-weight:600;text-decoration:none}
#hp .m-tablefoot{color:#44524d;border-top:1px solid var(--ws-line)}
#hp .m-pgbtn:hover:not(:disabled){background:#eef5f2;color:var(--primary-500)}
#hp .m-table .hp-grp th{background:#f5f6f7}
#hp .m-tabs2 button.on{color:var(--primary-500)!important;border-bottom-color:var(--primary-500)!important}
#hp .m-stepnum{color:var(--primary-500);border-color:#bcd6cb}
#hp .m-step.done .m-stepnum{background:var(--primary-500);border-color:var(--primary-500)}
#hp .m-step.cur .m-stepnum{background:#eef5f2;border-color:var(--primary-500);color:var(--primary-500)}
#hp .m-step.cur .m-stepbody b,#hp .m-step.cur .m-stepbody small{color:var(--primary-500)}
#hp .m-step.done .m-stepbody small,#hp .m-stepbox-h small{color:#027A48}
#hp .m-prow em.s-ok{background:#027A48;border-color:#027A48}
#hp .m-detailmore button:hover{background:#eef5f2!important;color:var(--primary-500)!important}
#hp .hp-talk strong{color:var(--primary-500)}
#hp .chip{border-color:#bcd6cb!important;color:var(--primary-500)!important;background:#f3f8f6}
#hp .hp-log li{border-left-color:#bcd6cb}
@media(max-width:980px){#hp .hp-titlebar,#hp .hp-tabbar{padding-left:14px;padding-right:14px}#hp .hp-content{padding:10px 14px 16px}#hp .hp-statusbar{padding-left:14px;padding-right:14px}#hp .hp-tabbar{gap:18px}}
@media(max-width:760px){#hp .hp-titlebar{padding:10px 12px}#hp .hp-titlebar h1{font-size:16px}#hp .hp-tabbar{overflow-x:auto;padding:0 12px;gap:16px}#hp .hp-tabbar button{height:40px;font-size:13px}#hp .hp-content{padding:10px 12px 14px}#hp .hp-statusbar{padding:10px 12px 8px}}
#hp .hp-content:has(.hp-pop),#hp .hp-card:has(.hp-pop),#hp .m-card:has(.hp-pop){overflow:visible}
#hp .m-table tbody tr.tint-red td{background:#fdeceb}
#hp .m-table tbody tr.tint-amb td{background:#fff4d6}
#hp .m-table tbody tr.tint-grn td{background:#e5f4ec}
#hp .m-table tbody tr.tint-blue td{background:#e6f0fc}
#hp .m-table tbody tr.tint-red:hover td{background:#fbdcd9}
#hp .m-table tbody tr.tint-amb:hover td{background:#fbeabc}
#hp .m-table tbody tr.tint-grn:hover td{background:#d8ecdf}
#hp .m-table tbody tr.tint-blue:hover td{background:#dbe7f7}
#hp .hp-applied{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:8px 12px;border-bottom:1px solid var(--ws-line);background:#f7faf9;font-size:12.5px;color:#44524d}
#hp .hp-applied-h{font-weight:600;color:#242727;white-space:nowrap}
#hp .hp-applied-chips{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
#hp .hp-applied-chips .hp-chip-x{display:inline-flex;align-items:center;gap:4px;max-width:360px;height:24px;padding:0 8px;border:1px solid #c7ddd5!important;border-radius:12px;background:#eaf3ef!important;color:#07554b!important;font-size:12px!important;font-weight:500!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hp .hp-applied-chips .hp-chip-x:hover{background:#dcebe5!important}
#hp .hp-applied-chips .hp-chip-x b{margin-left:2px;font-size:14px;line-height:1;font-weight:500}
#hp .hp-applied-count{color:#5c6b66;white-space:nowrap}
#hp .hp-applied-clear{color:#07554b!important;font-weight:600!important;font-size:12px!important;padding:0 4px!important;white-space:nowrap}
#hp .m-table th.col-sort{user-select:none}
#hp .m-table th.col-sort:hover{background:#e8efec}
#hp .m-table th.col-sort .th-sort{display:flex;align-items:center;gap:2px;width:100%;font:inherit;color:inherit;text-align:left;line-height:inherit}
#hp .m-table th.col-sort .th-sort:hover,#hp .m-table th.col-sort .th-sort:focus-visible{color:var(--primary-500)}
#hp .m-table th.col-sort .sort-arw{margin-left:3px;color:var(--primary-500);font-size:11px;font-weight:700}
#hp :is(button,a,input,select,textarea):focus-visible,#hp-noti button:focus-visible{outline:2px solid var(--primary-500);outline-offset:2px}
#hp .hp-empty p{margin:0 0 12px;color:#6b7580}
/* --- Detail: nhóm trường, tóm tắt, người duyệt, chọn người, mobile --- */
#hp .m-detail>.m-detailbar .m-btn{height:38px;padding:0 16px;font-size:13.5px;font-weight:600}
#hp .m-btn.blue{background:var(--primary-500)!important;border-color:var(--primary-500)!important;color:#fff!important;font-weight:600}
#hp .m-btn.blue:hover:not(:disabled){background:#064d44!important;border-color:#064d44!important}
#hp .m-btn.danger{border-color:#e7b3b3!important;color:#b42318!important;background:#fff!important}
#hp .m-btn.danger:hover:not(:disabled){background:#fff5f4!important}
#hp .m-frow{font-size:14px;line-height:1.45;padding:8px 0}
#hp .m-frow label{color:#555}
#hp .m-fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 22px}
#hp .m-fgrid .m-frow{grid-template-columns:128px minmax(0,1fr);padding:7px 0}
#hp .m-fgrid .m-frow.wide{grid-column:1/-1}
#hp .m-fgroup{margin-top:14px;padding-top:12px;border-top:1px solid #eef1f0}
#hp .m-fgroup:first-of-type{margin-top:2px;padding-top:0;border-top:0}
#hp .m-fgroup h4{font-size:13px;font-weight:650;color:#1f3a33;margin:0 0 3px;letter-spacing:.01em}
#hp .m-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 12px}
#hp .m-sumchip{background:#f5f8f7;border:1px solid #e4ece9;border-radius:6px;padding:8px 10px;min-width:0}
#hp .m-sumchip small{display:block;font-size:11.5px;color:#5b6964;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hp .m-sumchip b{display:block;font-size:13.5px;color:#12352f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hp .m-peoplebtn{appearance:none;border:1px solid #b5d8cf;background:#f1faf7;color:#07554b;border-radius:6px;padding:4px 8px;font:inherit;font-size:12.5px;font-weight:650;text-align:left;cursor:pointer;max-width:100%;line-height:1.35}
#hp .m-peoplebtn:hover{background:#e3f4ee;border-color:#8cc7b9}
#hp .hp-aprow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 2px;border-bottom:1px solid #f0f2f3;font-size:13.5px}
#hp .hp-aprow:last-child{border-bottom:0}
#hp .hp-apname{display:flex;align-items:center;gap:8px;min-width:0}
#hp .hp-apname b{font-weight:600;color:#222;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#hp .hp-apname .hp-ava{width:26px;height:26px;font-size:9px;flex:none;border-radius:50%;display:inline-grid;place-items:center;color:#fff;font-style:normal;font-weight:700}
#hp .hp-apnote{margin:0 0 8px;font-size:12.5px;color:#4f5f59;background:#f5f8f7;border:1px solid #e4ece9;border-radius:6px;padding:8px 10px}
#hp .hp-aplist{max-height:54vh;overflow:auto;padding-right:2px}
#hp .hp-tag.ok{background:#e9f7ef;border-color:#bfe6cf;color:#027a48}
#hp .hp-tag.cur{background:#e6f4fb;border-color:#a9d9ee;color:#005f82}
#hp .hp-tag.wait{background:#fff7e6;border-color:#f1d39a;color:#7a4f00}
#hp .hp-tag.muted{background:#f5f7f9;border-color:#d8dee3;color:#4d5b63}
#hp .hp-ppl-lab{font-size:13px;font-weight:600;color:#333;display:block;margin-bottom:6px}
#hp .hp-ppl-note{font-size:12px;color:#4f5f59;margin:0 0 6px}
#hp .hp-ppl-list{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px;max-height:46vh;overflow:auto;padding-right:4px}
#hp .hp-ppl-row{display:flex;align-items:center;gap:8px;padding:7px 4px;border-radius:4px;font-size:13.5px;color:#242727;cursor:pointer}
#hp .hp-ppl-row:hover{background:#f4f8f6}
#hp .hp-ppl-row input{accent-color:var(--primary-500)}
#hp .hp-ppl-row span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#hp .m-stepmore{background:#f7faf9!important;border:1px dashed #c7d8d2;border-radius:6px;padding:6px 8px;margin:0 0 8px;width:100%}
#hp .m-stepmore .m-stepbody b{color:#07554b;font-size:12.5px}
#hp .m-stepmore .m-stepbody small{color:#4f5f59}
#hp .m-stepbody small{color:#55645e;font-size:12px}
#hp .m-step.done .m-stepbody small{color:#157a4a}
#hp .m-step.cur .m-stepbody b,#hp .m-step.cur .m-stepbody small{color:#00658b}
#hp .m-followcard .m-muted{color:#55645e;font-size:12.5px}
#hp .m-rel-empty{color:#5f6b65;font-size:12.5px}
#hp .m-stepbox-h b{font-size:14px}
#hp .m-metarow{font-size:13px}
#hp .m-stepbody b{font-size:13px}
@media(min-width:981px){#hp .m-detailgrid>.m-detailrail{position:sticky;top:68px;align-self:start;max-height:calc(100vh - 84px);overflow:auto;padding-right:4px}}
@media(max-width:980px){#hp .m-fgrid{grid-template-columns:1fr}#hp .m-summary{grid-template-columns:1fr 1fr}#hp .hp-ppl-list{grid-template-columns:1fr}}
@media(max-width:760px){
 #hp .m-detailbar{padding:10px 12px;gap:8px;flex-wrap:wrap;align-items:center}
 #hp .m-detailbar>.sp{display:none}
 #hp .m-dtitle{flex:1 1 60%;min-width:0;gap:6px;flex-wrap:wrap}
 #hp .m-dtitle h1{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14.5px;line-height:1.3;max-width:none;flex:1 1 100%}
 #hp .m-detailbar>.hp-pop-wrap{order:2;margin-left:auto}
 #hp .m-detail>.m-detailbar>.m-btn{order:3;height:44px;font-size:14px;flex:1 1 0;min-width:112px;padding:0 12px}
 #hp .m-detail>.m-detailbar>.m-btn.danger{flex:0 1 36%}
 #hp .m-detail>.m-detailbar>.m-btn.blue{flex:1 1 46%}
 #hp .m-backbtn{width:36px;height:36px;font-size:22px}
 #hp .m-fgrid{grid-template-columns:1fr}
 #hp .m-fgrid .m-frow{grid-template-columns:130px minmax(0,1fr)}
 #hp .m-summary{grid-template-columns:1fr 1fr}
 #hp .hp-ppl-list{grid-template-columns:1fr}
 #hp .m-detailgrid>.m-detailrail{position:static;max-height:none;overflow:visible}
}
/* --- Presentation polish: phân tầng rõ, bề mặt dịu, đồng bộ màu Seva --- */
#hp .hp-titlebar{padding:16px 24px 14px;align-items:flex-end}
#hp .hp-titleblock{min-width:0}
#hp .hp-titleblock h1{font-size:20px;line-height:1.25;font-weight:650;color:#132f29;letter-spacing:-.01em}
#hp .hp-titleblock p{margin:4px 0 0;font-size:12.5px;line-height:1.35;color:#596b64;font-weight:400}
#hp .hp-titleacts{align-items:center;gap:8px}
#hp .hp-titleacts .btn{height:36px!important;min-height:36px!important;padding:0 14px!important;border-radius:8px!important;font-size:13px!important}
#hp .hp-titleacts .btn-primary{box-shadow:0 1px 2px rgba(7,85,75,.18)}
#hp .hp-statusbar{padding:10px 24px 12px;background:#fff;border-bottom:1px solid var(--ws-line)}
#hp .hp-pills{gap:2px;padding:3px;background:#eff4f2;border-radius:10px}
#hp .hp-pills button{height:32px;padding:0 12px;border:1px solid transparent;border-radius:8px;background:transparent;color:#4f615b;font-size:12.5px;gap:6px;white-space:nowrap;flex:none}
#hp .hp-pills button b{font-weight:650;font-variant-numeric:tabular-nums}
#hp .hp-pills button::before{width:6px;height:6px}
#hp .hp-pills button.on{background:#fff;border-color:#d2e1db;color:#07554b;font-weight:600;box-shadow:0 1px 2px rgba(16,24,40,.06)}
#hp .hp-content{padding:16px 24px 24px}
#hp .hp-card{border:1px solid #dfe7e3;border-radius:12px;box-shadow:0 1px 2px rgba(16,24,40,.04)}
#hp .m-toolbar{padding:10px 14px;gap:8px;background:#fff;border-bottom:1px solid #e8eeeb}
#hp .hp-search{height:36px;border-radius:8px;border-color:#d5ded9;background:#f8faf9}
#hp .hp-search:focus-within{background:#fff;border-color:var(--primary-500)}
#hp .hp-tool{height:36px;min-width:36px;border-color:#d5ded9!important;border-radius:8px;color:#42524c!important}
#hp .hp-tool:hover{background:#f3f8f6!important;border-color:#c7dcd5!important;color:#07554b!important}
#hp .hp-tool.on{background:#eef6f3!important;border-color:#b9d6cd!important;color:#07554b!important}
#hp .m-table th{height:44px;padding:0 10px;background:#f4f7f5;color:#52615b;font-size:12px;font-weight:650;letter-spacing:.02em;border-bottom:1px solid #e1e9e5}
#hp .m-table td{height:54px;padding:0 10px;border-bottom:1px solid #edf1ef;font-size:13px;color:#25332e}
#hp .m-table tbody tr:last-child td{border-bottom:0}
#hp .m-table tbody tr:not([class*="tint-"]):hover td{background:#f6faf8}
#hp .m-table tbody tr.seen:not([class*="tint-"]):not(:hover) td{background:#fff!important}
#hp .m-table tbody tr.sel:not([class*="tint-"]) td{background:#edf7f3!important}
#hp .m-table tbody tr.tint-red:hover td{background:#fbdcd9}
#hp .m-table tbody tr.tint-amb:hover td{background:#fbeabc}
#hp .m-table tbody tr.tint-grn:hover td{background:#d8ecdf}
#hp .m-table tbody tr.tint-blue:hover td{background:#dbe7f7}
#hp .hp-title{font-size:13.5px;line-height:1.45;font-weight:600;color:#123d34!important;letter-spacing:-.005em;max-height:40px}
#hp .m-table tbody tr:not(.seen) .hp-title{font-weight:700;color:#0f2f29!important}
#hp .m-table tbody tr.seen .hp-title{font-weight:500;color:#42544d!important}
#hp .hp-title:hover{color:var(--primary-500)!important}
#hp .m-person{gap:8px;max-width:170px}
#hp .m-person .hp-ava{width:26px!important;height:26px!important;font-size:9.5px!important}
#hp .m-person .c-ellipsis{font-size:13px;color:#33433d}
#hp .m-pill{height:24px;padding:0 9px;border-radius:6px;font-size:11.5px;font-weight:600;letter-spacing:.005em}
#hp .m-pill.blue{color:#1f5f55;border-color:#b9d8ce;background:#eef7f4}
#hp .m-pill.green{color:#146c43;border-color:#a8d7bd;background:#eaf7f0}
#hp .m-pill.amber{color:#7a5200;border-color:#ecd08d;background:#fff8e8}
#hp .m-pill.red{color:#b42318;border-color:#eab5b0;background:#fef2f2}
#hp .m-pill.gray{color:#56665f;border-color:#d6dfdb;background:#f5f8f7}
#hp .m-table .c-step .step-prog{gap:9px}
#hp .m-table .step-name{font-size:12px;line-height:1.4;max-height:34px;color:#41524c;font-weight:500}
#hp .m-table .step-ring-num{font-size:8px;color:#065f52;font-variant-numeric:tabular-nums}
#hp .m-table .c-date,#hp .m-table .c-deadline{font-size:12.5px;font-variant-numeric:tabular-nums}
#hp .m-table .c-deadline{font-weight:600;color:#42524c}
#hp .m-table .c-deadline.due-soon{color:#a15c00}
#hp .m-table .c-deadline.due-late{color:#b42318}
#hp .m-table td.c-status .m-pill.blue{display:inline-flex;align-items:center;gap:6px;padding:0;border-color:transparent;background:transparent;color:#1f5f55}
#hp .m-table td.c-status .m-pill.blue::before{content:"";width:6px;height:6px;border-radius:50%;background:#2d9a80;flex:none}
#hp .m-table thead tr:not(.hp-grp) th:last-child,#hp .m-table td.c-actions{box-shadow:none;border-left:1px solid #edf1ef}
#hp .m-table td.c-actions{background:#fff}
#hp .m-table tbody tr:not([class*="tint-"]):hover td.c-actions{background:#f6faf8}
#hp .m-table tbody tr.seen:not([class*="tint-"]):not(:hover) td.c-actions{background:#fff}
#hp .hp-abtn{width:32px;height:32px;border-radius:8px;border-color:#d5ded9!important;background:#fff!important;color:#40524b!important}
#hp .hp-abtn.ok{color:#096b45!important;border-color:#a9d6bf!important;background:#f3fbf7!important}
#hp .hp-abtn.rej{color:#b42318!important;border-color:#e5b5af!important;background:#fff6f5!important}
#hp .m-tablefoot{height:50px;border-top:1px solid #edf1ef;padding:0 14px}
#sevago-sidebar #hp-subnav .sbn-bd{background:rgba(255,255,255,.94);color:#07554b}
/* Detail: hero tóm tắt, thẻ nội dung, rail gọn */
#hp .m-detail{padding:0 24px 40px;column-gap:18px;grid-template-columns:minmax(0,1fr) 296px}
#hp .m-detail>.m-detailbar{grid-column:1/-1;margin:0 -24px}
#hp .m-detail>.m-hero{grid-column:1/-1;margin:16px 0 0}
#hp .m-detailbar{padding:10px 24px;gap:10px;background:#fff;border-bottom:1px solid #e5ece8}
#hp .m-backbtn{width:auto;height:34px;display:inline-flex;align-items:center;gap:6px;padding:0 10px;border:1px solid #dbe5e0;border-radius:8px;background:#fff;color:#3c4c46;font-size:13px;font-weight:550;line-height:1}
#hp .m-backbtn:hover{background:#f2f8f5;color:#07554b;border-color:#bdd7cd}
#hp .m-crumb-sep{color:#b4c1bb;font-size:13px}
#hp .m-crumb-id{font-size:13px;color:#40514b;font-weight:650;font-variant-numeric:tabular-nums}
#hp .m-detail>.m-detailbar .m-btn{height:36px;padding:0 15px;font-size:13px;border-radius:8px}
#hp .m-hero{background:#fff;border:1px solid #dfe8e4;border-radius:12px;padding:20px 22px;display:flex;flex-direction:column;gap:16px}
#hp .m-hero-top{display:flex;align-items:flex-start;gap:24px}
#hp .m-hero-main{min-width:0;flex:1}
#hp .m-kicker{font-size:11.5px;font-weight:650;letter-spacing:.04em;text-transform:uppercase;color:#596d65;margin-bottom:8px}
#hp .m-hero h1{margin:0;font-size:23px;line-height:1.28;font-weight:650;color:#122f29;letter-spacing:-.01em;max-width:760px;overflow-wrap:anywhere}
#hp .m-hero-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin-top:12px;color:#596b64;font-size:12px}
#hp .m-hm{display:inline-flex;align-items:center;gap:7px;min-width:0}
#hp .m-hm small{display:block;font-size:11px;color:#60716a;line-height:1.2;white-space:nowrap;flex:none}
#hp .m-hm b{display:block;font-size:12.5px;color:#31433d;font-weight:600;line-height:1.25}
#hp .m-hm-who .hp-ava{width:30px!important;height:30px!important;font-size:10px!important;flex:none}
#hp .m-hero-lead{flex:0 0 auto;min-width:210px;max-width:260px;padding-left:22px;border-left:1px solid #e7eeeb;text-align:right}
#hp .m-hero-lead small{display:block;font-size:11px;font-weight:650;letter-spacing:.04em;text-transform:uppercase;color:#596d65;margin-bottom:4px}
#hp .m-hero-lead strong{display:block;font-size:24px;line-height:1.2;font-weight:700;color:#0f3d33;letter-spacing:-.01em;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
#hp .m-hero-lead>span{display:block;margin-top:5px;font-size:12px;color:#60716a}
#hp .m-hero-lead.due-soon strong{color:#a15c00}
#hp .m-hero-lead.due-late strong{color:#b42318}
#hp .m-turn{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:4px 9px;border-radius:999px;background:#eef7f3;border:1px solid #cbe1d8;color:#07554b;font-style:normal;font-size:11.5px;font-weight:650}
#hp .m-turn i{width:6px;height:6px;border-radius:50%;background:#0f8f75}
#hp .m-hero-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding-top:14px;border-top:1px solid #edf2ef}
#hp .m-hero-kpis>div{min-width:0;padding:0 2px}
#hp .m-hero-kpis small{display:block;font-size:11.5px;color:#52645e;margin-bottom:4px}
#hp .m-hero-kpis b{display:block;font-size:13px;line-height:1.4;font-weight:600;color:#263a34;overflow-wrap:anywhere}
#hp .m-detailgrid>.m-maincard{margin-top:16px}
#hp .m-maincard{border:1px solid #dfe8e4;border-radius:12px;padding:0;overflow:hidden;background:#fff}
#hp .m-cardhead{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:15px 22px;border-bottom:1px solid #edf2ef}
#hp .m-cardhead h2{margin:0;font-size:15px;font-weight:650;color:#1b3931}
#hp .m-ver{font-size:11.5px;color:#566a63;border:1px solid #dbe6e1;border-radius:999px;padding:3px 9px;background:#f7faf9}
#hp .m-form{padding:16px 22px}
#hp .m-fgroup{margin-top:18px;padding-top:16px}
#hp .m-fgroup:first-of-type{margin-top:0;padding-top:0;border-top:0}
#hp .m-fgroup h4{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:650;letter-spacing:.02em;color:#07554b;margin:0 0 8px}
#hp .m-fgroup h4::before{content:"";width:3px;height:13px;border-radius:2px;background:#3f9a83}
#hp .m-fgrid{gap:0 26px}
#hp .m-fgrid .m-frow{grid-template-columns:136px minmax(0,1fr);padding:8px 0;font-size:13.5px;line-height:1.5}
#hp .m-frow label{color:#5f6f69;font-size:13px}
#hp .m-frow>div{color:#1d2f2a;font-weight:600}
#hp .m-file{padding:7px 12px;border-radius:8px;background:#f5f9f7;border-color:#d9e6e1;font-size:13px}
#hp .m-file i{background:#2b8a70}
#hp .m-formactions{padding:13px 22px;margin:0;border-top:1px solid #edf2ef;background:#fbfcfc}
#hp .m-addbtn{height:32px;border-radius:8px;font-weight:600}
#hp .m-stepbox{margin-top:0;padding:16px 22px 18px;border-top:1px solid #edf2ef;background:#fbfcfc}
#hp .m-stepbox-h{margin-bottom:10px}
#hp .m-stepbox-h b{font-size:15px;font-weight:650;color:#18372f;display:flex;flex-direction:column;gap:2px}
#hp .m-stepbox-h b small{font-size:11px;font-weight:650;letter-spacing:.04em;text-transform:uppercase;color:#60716a}
#hp .m-stats{gap:8px}
#hp .m-stats div{background:#fff;border:1px solid #e3ebe8;border-radius:8px;padding:10px 12px}
#hp .m-stats small{color:#5f7069;font-size:11px}
#hp .m-stats b{font-size:13px;color:#243a34}
#hp .m-people{margin-top:14px}
#hp .m-prow{padding:10px 0;gap:10px;border-top-color:#e9efec}
#hp .m-prow b{font-size:13px}
#hp .m-prow small{color:#60716a}
#hp .m-prow .st.s-ok b{color:#146c43}
#hp .m-prow .st.s-cur b{color:#07554b}
#hp .m-prow .st.s-next b{color:#60716a}
#hp .m-next{margin-top:14px;padding:12px 14px;background:#fff;border-color:#e1eae6;border-radius:10px}
#hp .m-next-h{font-size:12px;color:#52645e;text-transform:uppercase;letter-spacing:.03em;margin-bottom:8px}
#hp .m-next-list{gap:8px}
#hp .m-next-list li{padding:9px 10px;border-radius:8px;border-color:#e5ede9;align-items:flex-start;flex-direction:column;gap:4px;font-size:12.5px;line-height:1.45;color:#43534e}
#hp .m-next-k{min-width:0}
#hp .m-sidecard{border:1px solid #dfe8e4;border-radius:12px;padding:16px 14px;background:#fff}
#hp .m-sidecard h3{font-size:14px;font-weight:650;color:#193930;margin:0 0 12px 2px}
#hp .m-step{padding:0 2px 12px}
#hp .m-step.cur{background:#f1f8f5;border:1px solid #d4e8e0;border-radius:10px;padding:9px 8px 10px;margin:0 0 8px}
#hp .m-steprail{width:24px}
#hp .m-stepnum{width:24px;height:24px;font-size:11.5px}
#hp .m-stepbody b{font-size:13px;line-height:1.35;color:#31443e}
#hp .m-step.cur .m-stepbody b{color:#07554b}
#hp .m-stepbody small{font-size:11.5px;color:#667873}
#hp .m-followcard .m-stepbox-h{margin-bottom:4px}
#hp .m-followcard .m-muted{margin:0 0 10px}
#hp .m-bottomgrid{margin-top:16px}
#hp .m-talkcard{border:1px solid #dfe8e4;border-radius:12px;overflow:hidden;background:#fff}
#hp .m-tabs2{padding:0 20px;gap:24px;border-bottom-color:#edf2ef}
#hp .m-tabs2 button{height:46px;font-size:13px;color:#5c6e68}
#hp .hp-talk{padding:14px 20px}
#hp .hp-talk>div{gap:10px;margin-bottom:14px}
#hp .hp-talk p{background:#f4f8f6;border:1px solid #e7efec;border-radius:4px 10px 10px 10px;padding:8px 12px;font-size:13.5px;line-height:1.5;color:#2c403a}
#hp .hp-say{padding:12px 20px 16px;background:#fbfcfc}
#hp .hp-say input{height:38px;border-radius:8px;border-color:#d5e1dc;font-size:13.5px}
#hp .hp-say .btn{height:38px!important;border-radius:8px!important;padding:0 16px!important}
@media(max-width:980px){
 #hp .m-detail{grid-template-columns:minmax(0,1fr);padding:0 14px 28px}
 #hp .m-detail>.m-detailbar{margin:0 -14px}
 #hp .m-detailgrid>.m-maincard,#hp .m-detailgrid>.m-detailrail,#hp .m-bottomgrid{grid-column:1}
 #hp .m-detailgrid>.m-detailrail{grid-row:auto}
 #hp .m-hero-top{flex-direction:column;gap:14px}
 #hp .m-hero-lead{text-align:left;padding-left:0;padding-top:12px;border-left:0;border-top:1px solid #edf2ef;min-width:0;max-width:none;width:100%}
 #hp .m-hero h1{font-size:21px}
}
@media(max-width:760px){
 #hp .hp-titlebar{padding:12px 12px 10px;align-items:center}
 #hp .hp-titleblock h1{font-size:18px}
 #hp .hp-titleblock p{font-size:12px}
 #hp .hp-titleacts .btn{height:38px!important;min-height:38px!important;padding:0 10px!important;font-size:12.5px!important}
 #hp .hp-statusbar{padding:8px 12px 10px;overflow-x:auto}
 #hp .hp-pills{flex-wrap:nowrap;width:max-content}
 #hp .hp-content{padding:10px 12px 16px}
 #hp .m-detail{padding:0 12px 28px}
 #hp .m-detail>.m-detailbar{margin:0 -12px;padding:10px 12px;gap:7px}
 #hp .m-backbtn{width:auto;height:36px;padding:0 8px;font-size:12.5px}
 #hp .m-detailbar .m-pill{font-size:11px}
 #hp .m-detail>.m-detailbar>.hp-pop-wrap{order:2;margin-left:auto}
 #hp .m-detail>.m-detailbar>.m-btn{order:3;height:44px;font-size:13.5px;flex:1 1 96px!important;min-width:0;padding:0 8px;border-radius:8px}
 #hp .m-detail>.m-detailbar>.m-btn.danger,#hp .m-detail>.m-detailbar>.m-btn.blue{flex:1 1 96px!important}
 #hp .m-hero{padding:16px 14px;border-radius:10px}
 #hp .m-hero h1{font-size:19px}
 #hp .m-hero-lead strong{font-size:22px}
 #hp .m-hero-meta{gap:8px 12px}
 #hp .m-hm{flex:1 1 42%}
 #hp .m-hero-kpis{grid-template-columns:1fr;gap:8px}
 #hp .m-hero-kpis>div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:0}
 #hp .m-hero-kpis small{margin:0;flex:none}
 #hp .m-hero-kpis b{text-align:right}
 #hp .m-maincard{border-radius:10px}
 #hp .m-cardhead{padding:13px 14px}
 #hp .m-form{padding:12px 14px}
 #hp .m-fgrid .m-frow{grid-template-columns:120px minmax(0,1fr);font-size:13.5px}
 #hp .m-formactions{padding:12px 14px}
 #hp .m-stepbox{padding:14px}
 #hp .m-sidecard{padding:14px 12px}
 /* Danh sách trên điện thoại: mỗi phiếu thành thẻ gọn, không cuộn ngang */
 #hp .hp-titleblock p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 #hp .hp-statusbar::-webkit-scrollbar{height:4px}
 #hp .hp-statusbar::-webkit-scrollbar-thumb{background:#d2ddd8;border-radius:4px}
 #hp .hp-statusbar::-webkit-scrollbar-track{background:transparent}
 #hp .m-tablewrap{overflow:visible}
 #hp .m-table{display:block;width:100%;min-width:0!important;table-layout:auto}
 #hp .m-table colgroup,#hp .m-table thead{display:none}
 #hp .m-table tbody{display:block}
 #hp .m-table tbody tr{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"id status" "title title" "who deadline" "step actions";gap:6px 10px;padding:12px 12px 12px 14px;border-bottom:1px solid #edf1ef;position:relative;background:#fff}
 #hp .m-table tbody tr:last-child{border-bottom:0}
 #hp .m-table tbody tr:not([class*="tint-"]) td{background:transparent!important;border:0;height:auto;padding:0}
 #hp .m-table tbody tr:not([class*="tint-"]):hover{background:#f6faf8}
 #hp .m-table tbody tr.seen:not([class*="tint-"]){background:#fff}
 #hp .m-table tbody tr.sel:not([class*="tint-"]){background:#edf7f3}
 #hp .m-table td.c-id{grid-area:id;font-size:11px;font-weight:650;color:#60716a;letter-spacing:.03em}
 #hp .m-table td.c-title{grid-area:title;width:auto;min-width:0;max-width:none;white-space:normal}
 #hp .m-table td.c-title .hp-title{font-size:14.5px;line-height:1.4;max-height:none;-webkit-line-clamp:3;font-weight:650}
 #hp .m-table td.c-title .hp-mydone{margin-top:2px}
 #hp .m-table td.c-status{grid-area:status;justify-self:end}
 #hp .m-table td.c-actions{min-width:32px}
 #hp .m-table td.c-who{grid-area:who;min-width:0}
 #hp .m-table td.c-who .m-person{max-width:100%}
 #hp .m-table td.c-deadline{grid-area:deadline;justify-self:end;font-size:12px}
 #hp .m-table td.c-deadline::before{content:"Hạn xử lý: ";font-weight:500;color:#5f7069;font-size:11.5px}
 #hp .m-table td.c-step{grid-area:step;min-width:0}
 #hp .m-table td.c-actions{grid-area:actions;justify-self:end;position:static;border:0;box-shadow:none;background:transparent!important}
 #hp .m-table td.c-date,#hp .m-table td.c-holder,#hp .m-table td.c-receive,#hp .m-table td.c-flow,#hp .m-table td.c-group{display:none}
 #hp .m-table tbody tr td.ck{grid-area:id;display:block;box-shadow:none;position:static;width:auto}
 #hp .m-table tbody tr:has(td.ck) td.c-id{display:none}
 #hp .m-table tbody tr.hp-grp{display:block;padding:8px 12px;background:#f4f7f5!important}
 #hp .m-table tbody tr.hp-grp th{display:block;height:auto;padding:0!important;border:0;background:transparent;font-size:12px}
 #hp .hp-batch{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:auto;max-width:none;margin:0;padding:10px 12px}
 #hp .hp-batch b,#hp .hp-batch .m-muted{grid-column:1/-1}
 #hp .hp-batch .m-muted{font-size:12px}
 #hp .hp-batch .sp{display:none}
 #hp .hp-batch .m-btn{width:100%;min-width:0;height:36px!important;padding:0 6px!important;font-size:12.5px}
}
`;
const syncMisa=()=>{const on=location.hash.startsWith('#/inbox');document.body.classList.toggle('hp-misa',on);if(on){const hp=document.getElementById('hp');if(hp)hp.classList.remove('is-detail')}else{const sub=document.getElementById('hp-subnav');if(sub)sub.innerHTML=''}};
addEventListener('hashchange',syncMisa);syncMisa();
})();
