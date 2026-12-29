/* Hộp Phiếu dựng theo "Prototype Phiếu Workspace" (vai Trưởng phòng Kinh doanh). Dữ liệu mẫu chép từ prototype, tải lại trang là về ban đầu. */
(()=>{
const ME='Trần Thị Bình',ME_U='Bạn đang giữ',LEAD='Trưởng phòng duyệt',AUTO='Hệ thống tự duyệt do quá hạn sla';
const R=(id,group,tpl,title,creator,n,total,step,holder,status,sla,upd,ago,x)=>Object.assign({id:'PH-0'+id,group,tpl,title,creator,n,total,step,holder,status,sla,upd,ago},x);
const appr=(id,group,tpl,title,creator,sla,ago,x)=>R(id,group,tpl,title,creator,2,3,LEAD,ME_U,'Đang xử lý',sla,creator+' gửi phiếu',ago,x);
const DATA=[
R(118,'Kinh doanh','Đề nghị chiết khấu','Chiết khấu 8% cho đại lý Kim Long quý I','Võ Ngọc Lan',3,4,'Giám đốc khối duyệt','Phan Minh Thành đang giữ','Đang xử lý','Còn 1 ngày',AUTO,'Vừa xong',{auto:'Quá hạn 1 ngày'}),
R(125,'Tài chính','Đề nghị thanh toán','Thanh toán hoa hồng tháng 11 nhóm Sales HCM','Đỗ Hoàng Minh',0,3,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 5 giờ'}),
R(139,'Mua sắm','Đề nghị mua thiết bị','Mua 6 màn hình 27 inch cho phòng thiết kế','Võ Ngọc Lan',0,4,'','','Hoàn tất','—',AUTO,'Vừa xong',{auto:'Quá hạn 3 giờ'}),
appr(141,'Tài chính','Đề nghị tạm ứng','Tạm ứng tiếp khách đối tác Hàn Quốc','Nguyễn Văn An','Còn 1 giờ','1 giờ trước'),
R(142,'Mua sắm','Đề nghị mua thiết bị','Mua 5 laptop cho team Sales mới','Nguyễn Văn An',3,4,LEAD,ME_U,'Đang xử lý','Còn 2 giờ','Phạm Thu Dung nhắc tên bạn','50 phút trước'),
appr(143,'Nhân sự','Đề nghị tăng ca','Tăng ca kiểm kê cuối năm cửa hàng Q1, Q3','Lâm Thảo Vy','Còn 3 giờ','16 giờ trước'),
appr(145,'Mua sắm','Đề nghị xuất kho','Xuất mẫu nhẫn cưới trưng bày showroom Q3','Bùi Anh Tuấn','Còn 3 giờ','17 giờ trước'),
appr(146,'Nhân sự','Đề nghị đổi ca','Đổi ca trực cửa hàng Quận 1 tuần 52','Đỗ Hoàng Minh','Còn 1 ngày','15 giờ trước'),
appr(147,'Nhân sự','Đơn nghỉ phép','Nghỉ phép 2 ngày (29–30/12)','Võ Ngọc Lan','Còn 1 ngày','25 phút trước'),
appr(148,'Mua sắm','Đề nghị mua hàng','Mua quà Tết cho 40 khách hàng VIP','Hồ Diễm My','Còn 1 ngày','14 giờ trước'),
appr(149,'Nhân sự','Đề nghị công tác','Công tác Hà Nội gặp chuỗi bán lẻ PNJ Next','Đỗ Hoàng Minh','Còn 1 ngày','14 giờ trước'),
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
R(128,'Nhân sự','Đơn nghỉ phép','Nghỉ phép 3 ngày (22–24/12)','Nguyễn Văn An',0,3,'','','Hoàn tất','—','Bạn đồng ý','3 ngày trước',{f:'Phiếu bạn đã duyệt đã hoàn tất'})];
const by=n=>DATA.find(t=>t.id==='PH-0'+n);
const LIST={todo:[118,125,139,141,142,143,145,146,147,148,149,150,151,152,153,154],follow:[130,131,112,122,116,135,119,127,128],mine:[112,135,137,127],
  all:[139,118,125,154,152,147,150,130,131,142,141,149,148,112,122,116,135,146,143,119,144,145,153,151,137,127,128]};
const TABS=[['todo','Cần xử lý'],['follow','Theo dõi'],['mine','Phiếu tôi tạo'],['all','Tất cả phiếu']];
const SUB={todo:'Phiếu đang chờ bạn thao tác',follow:'Thông tin liên quan đến bạn, chỉ cần đọc',mine:'Phiếu bạn đã tạo',all:'Phạm vi xem: Phiếu của phòng Kinh doanh và phiếu bạn tham gia'};
const NOTI=[
 ['red','Bạn quá hạn duyệt Chiết khấu 8% cho đại lý Kim Long quý I. Hệ thống đã tự duyệt, phiếu đang chờ Phan Minh Thành duyệt','Quá hạn · Tự duyệt · 08:00 · bạn không duyệt được nữa',1,118],
 ['red','Bạn quá hạn 3 phiếu, hệ thống đã tự duyệt thay','Quá hạn · Tự duyệt · 08:00 · xem ở Cần xử lý › Quá hạn',1,0],
 ['do','Nguyễn Văn An gửi Mua 5 laptop','Chờ bạn duyệt · 16/12 14:20',1,142],
 ['do','Đỗ Hoàng Minh gửi Đổi ca trực cửa hàng Q1','Chờ bạn duyệt · Hôm qua 17:05',0,146],
 ['do','Nguyễn Văn An gửi Tạm ứng tiếp khách','Còn 1 giờ · 07:30',1,141],
 ['info','Phạm Thu Dung nhắc tên bạn trong PH-0131','07:45',1,131],
 ['info','Phiếu của bạn: Kế toán đã góp ý (+1 bình luận)','Hôm qua 16:30',1,135],
 ['info','2 phiếu bạn duyệt đã hoàn tất','Hôm qua',0,0],
 ['info','Trịnh Đăng Khoa nhắc tên bạn trong PH-0130','07:50',1,130]];
/* Chi tiết đầy đủ chỉ có ở PH-0142, đúng như prototype; phiếu khác dùng khung chung. */
const FULL={created:'16/12 · 14:20',ver:'v8',
  fields:[['Tên thiết bị','Laptop Dell Latitude 5450'],['Số lượng','5'],['Đơn giá','25.000.000đ'],['Tổng giá trị','125.000.000đ'],['Lý do','5 nhân sự Sales mới nhận việc ngày 05/01/2027'],['Ngày cần','03/01/2027'],['Tệp đính kèm','BaoGia_Laptop.pdf']],
  people:[['Phạm Thu Dung','Kế toán trưởng','Đã duyệt','17/12 · 07:40'],[ME+' (bạn)','Trưởng phòng Kinh doanh','Đang chờ duyệt','Đã chờ 6 giờ'],['Ngô Thanh Hoa','Trưởng phòng Pháp chế','Chưa tới lượt',''],['Lê Quốc Cường','CEO · Khối giám sát','Chưa tới lượt','']],
  talk:[['Nguyễn Văn An','16/12 · 14:25','Chị xem giúp em, team mới vào ngày 5/1 cần máy gấp ạ.'],['Phạm Thu Dung','17/12 · 07:40','@Trần Thị Bình Báo giá đã gồm VAT. Ngân sách thiết bị Q4 còn đủ chi khoản này.']],
  log:[['Nguyễn Văn An','tạo phiếu từ Mẫu Đề nghị mua thiết bị v8','16/12 · 14:20'],['Nguyễn Văn An','Đã gửi tại bước Đề nghị mua thiết bị','16/12 · 14:20'],['Hệ thống','Đi Nhánh 1 (125 triệu ≥ 50 triệu) tại bước Kiểm tra giá trị đề nghị','16/12 · 14:20'],['Nguyễn Văn An','bình luận','16/12 · 14:25'],['Phạm Thu Dung','bình luận, nhắc @Trần Thị Bình','17/12 · 07:40'],[ME,'đang giữ bước Trưởng phòng duyệt','']]};

const S={tab:'todo',due:'',status:'',sort:'sla',group:'',tpl:'',q:'',open:null,step:0,side:'talk',noti:null,read:new Set(),sel:new Set()};
/* Phiếu phải mở ra đọc, không duyệt chung. Danh sách đặt tạm, chờ BA quy định. */
const RISK={'PH-0142':'Tiền lớn (125 triệu)','PH-0150':'Đổi giá bán'};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hours=t=>{const m=/(Còn|Quá hạn) (\d+) (giờ|ngày)/.exec(sla(t));return m?(m[1]==='Còn'?1:-1)*m[2]*(m[3]==='ngày'?24:1):9999};
const ago=t=>{const m=/(\d+) (phút|giờ|ngày)/.exec(t.ago);return m?m[1]*({'phút':1,'giờ':60,'ngày':1440}[m[2]]):0};
const isAuto=t=>S.tab==='todo'&&t.auto;
const sla=t=>isAuto(t)?t.auto:t.sla;
const status=t=>isAuto(t)?'Đã tự duyệt':t.status;
const mine=t=>t.holder===ME_U&&t.status==='Đang xử lý';
const dueOf=t=>{const h=hours(t);return h<0?'late':h<=3?'soon':'ok'};
const tone=s=>/Quá hạn|Từ chối|Chờ bạn/.test(s)?'red':/tự duyệt|Cần bổ sung|Còn [123] giờ/.test(s)?'amb':/Đang/.test(s)?'blue':/Hoàn tất|Đã xong/.test(s)?'green':'gray';
const tag=s=>s==='—'?'<span class="mu">—</span>':`<span class="hp-tag ${tone(s)}">${esc(s)}</span>`;
const tabRows=()=>LIST[S.tab].map(by).filter(t=>S.tab!=='todo'||mine(t)||t.auto); // duyệt xong thì rời Cần xử lý
const canBatch=t=>S.tab==='todo'&&mine(t)&&!RISK[t.id];
const dataOf=t=>t.data||(t.data={talk:t.id==='PH-0142'?[...FULL.talk]:[],log:t.id==='PH-0142'?[...FULL.log]:[[t.creator,'tạo phiếu từ Mẫu '+t.tpl,''],['',t.upd,t.ago]]});
const todoCount=()=>LIST.todo.map(by).filter(mine).length;
const ava=(name,i)=>`<i class="hp-ava" style="background:hsl(${[...name].reduce((a,c)=>a+c.charCodeAt(0),i||0)*47%360} 45% 42%)">${esc(name.replace(' (bạn)','').split(' ').slice(-2).map(w=>w[0]).join(''))}</i>`;
const opts=(list,sel)=>list.map(([v,l])=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(l)}</option>`).join('');
const uniq=(rows,k)=>[...new Set(rows.map(t=>t[k]))].sort().map(v=>[v,v+' ('+rows.filter(t=>t[k]===v).length+')']);

function visible(){
  const q=flFold(S.q.trim()),many=(S.multi||[]).map(flFold);
  const cells=t=>(S.scope?[t[S.scope]]:[t.id,t.title,t.creator]).map(flFold);
  const hit=t=>(!q||cells(t).some(c=>S.qmode==='exact'?c===q:c.includes(q)))&&(!many.length||cells(t).some(c=>many.includes(c)));
  return tabRows().filter(t=>(!S.due||S.tab!=='todo'||dueOf(t)===S.due)&&match(t)&&hit(t))
    .sort(S.sorts?.length?bySorts:S.tab==='all'?(a,b)=>ago(a)-ago(b):(a,b)=>hours(a)-hours(b));
}
const emptyHtml=()=>S.q||S.multi?.length||S.due||S.conds?.length
  ?'<div class="hp-empty"><b>Không có phiếu khớp bộ lọc</b><button class="btn btn-secondary" data-do="clear">Xóa bộ lọc</button></div>'
  :`<div class="hp-empty"><b>${S.tab==='todo'?'Bạn đã xử lý hết':'Chưa có phiếu nào'}</b></div>`;
const pg={page:0,size:50};
window.hsPager=(k,v)=>{pg[k]=+v;S.sel.clear();render()};
DATA.forEach(t=>{if(/01(46|47|48|49|51)$/.test(t.id))t.seen=true}); /* demo: vài phiếu đã mở sẵn */
/* mỗi người một bộ lọc riêng; shortcut: lưu ở trình duyệt, hệ thống thật thì lưu theo tài khoản trên server */
const VKEY='workspace-hp-views',VF={tab:'todo',status:'',group:'',tpl:'',due:'',q:'',conds:[],match:'all',sorts:[],g1:'',g2:'',hide:'',colors:[]};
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
const SORTS=[['sla','SLA'],['id','Mã phiếu'],['title','Tên phiếu'],['creator','Người tạo'],['tpl','Mẫu'],['upd','Cập nhật']];
const COLS=[['sla','SLA'],['who','Người tạo'],['step','Bước']];
const COLORS=[['red','Đỏ','#fdeceb'],['amb','Vàng','#fff4d6'],['grn','Xanh lá','#e5f4ec'],['blue','Xanh dương','#e6f0fc']];
const noVal=c=>c.op==='empty'||c.op==='full', ready=c=>noVal(c)||!!String(c.v||'').trim();
const test=(t,c)=>{const x=flFold(String(t[c.f]||'')),v=flFold(String(c.v||'').trim()),list=v.split(',').map(y=>y.trim()).filter(Boolean);
  return {has:()=>x.includes(v),nothas:()=>!x.includes(v),eq:()=>x===v,ne:()=>x!==v,start:()=>x.startsWith(v),end:()=>x.endsWith(v),in:()=>list.includes(x),nin:()=>!list.includes(x),empty:()=>!x,full:()=>!!x}[c.op]()};
const match=t=>!S.conds?.length||S.conds[S.match==='any'?'some':'every'](c=>test(t,c));
const sortKey=(t,k)=>k==='sla'?hours(t):k==='upd'?ago(t):String(t[k]||'');
const bySorts=(a,b)=>{for(const x of S.sorts){const p=sortKey(a,x.f),q=sortKey(b,x.f),d=typeof p==='number'?(p>q?1:p<q?-1:0):p.localeCompare(q,'vi');if(d)return x.dir==='desc'?-d:d}return 0};
const colorOf=t=>(S.colors||[]).find(c=>ready(c)&&test(t,c))?.color;
const openPop=key=>{if(S.pop===key){S.pop=null;return}S.pop=key;S.colq='';S.draft=structuredClone({conds:S.conds||[],match:S.match||'all',sorts:S.sorts||[],g1:S.g1||'',g2:S.g2||'',colors:S.colors||[],fmt:'xls',scope:'filtered',cols:'shown'})};
const head=(title,key,extra='')=>`<div class="hp-pop-h"><b>${title}</b><span class="sp"></span>${extra}<button class="hp-sbtn" data-pop="${key}" aria-label="Đóng">${ICO.x}</button></div>`;
const sel=(attr,list,v,label)=>`<select ${attr} aria-label="${label}">${opts(list,v)}</select>`;
const condRows=(kind,list)=>list.map((c,i)=>`<div class="hp-cond">${sel(`data-d="${kind}:${i}:f"`,FIELDS,c.f,'Cột')}${sel(`data-d="${kind}:${i}:op"`,OPS,c.op,'Phép so sánh')}${noVal(c)?'<span></span>':`<input class="fl-in" data-d="${kind}:${i}:v" value="${esc(c.v||'')}" placeholder="Giá trị" aria-label="Giá trị">`}${kind==='colors'?sel(`data-d="colors:${i}:color"`,COLORS.map(x=>[x[0],x[1]]),c.color,'Màu'):''}<button class="hp-sbtn" data-del="${kind}:${i}" aria-label="Xóa điều kiện">${ICO.x}</button></div>`).join('');
const filterBody=()=>{const d=S.draft;return head('Lọc bản ghi','filters','')+(d.conds.length>1?sel('data-d="match"',[['all','Tất cả điều kiện'],['any','Một trong các điều kiện']],d.match,'Cách ghép điều kiện'):'')+(d.conds.length?condRows('conds',d.conds):'<small>Chưa có điều kiện lọc.</small>')+`<div><button class="hp-add" data-add="conds">＋ Thêm điều kiện</button></div><div class="hp-pop-f"><button class="hp-add" data-do="freset">Đặt lại</button><span class="sp"></span><button class="hp-add" data-pop="filters">Hủy</button><button class="btn btn-primary" data-do="fapply" ${d.conds.every(ready)?'':'disabled'}>Áp dụng</button></div>`};
const sortBody=()=>{const d=S.draft;return head('Sắp xếp nhiều cột','sort')+(d.sorts.length?d.sorts.map((x,i)=>`<div class="hp-cond sort"><span>${i+1}</span>${sel(`data-d="sorts:${i}:f"`,SORTS,x.f,'Cột sắp xếp')}${sel(`data-d="sorts:${i}:dir"`,[['asc','Tăng dần'],['desc','Giảm dần']],x.dir,'Chiều')}<button class="hp-sbtn" data-del="sorts:${i}" aria-label="Xóa cột sắp xếp">${ICO.x}</button></div>`).join(''):'<small>Chưa có sắp xếp.</small>')+`<div><button class="btn btn-secondary" data-add="sorts">＋ Thêm cột sắp xếp</button></div><div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-do="sreset">Đặt lại</button><button class="btn btn-primary" data-do="sapply">Áp dụng</button></div>`};
const groupBody=()=>{const d=S.draft,list=[['','Không nhóm'],['group','Nhóm Mẫu'],['tpl','Mẫu'],['creator','Người tạo'],['status','Trạng thái']];return head('Nhóm dữ liệu','group')+[1,2].map(n=>`<label>Cấp ${n}${sel(`data-d="g${n}"`,list,d['g'+n],'Cấp '+n)}</label>`).join('')+`<div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-do="gopen">Mở tất cả</button><button class="btn btn-secondary" data-do="gclose">Thu tất cả</button><button class="btn btn-primary" data-do="gapply">Áp dụng</button></div>`};
const hidden=()=>(S.hide||'').split(' ').filter(Boolean);
const eye=off=>ic(off?'<path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6 0 10 7 10 7a18 18 0 01-3.3 4M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7a10 10 0 004-.8"/>':'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>','0 0 24 24');
const colRows=()=>[['name','Phiếu'],...COLS].filter(([k,l])=>flFold(l).includes(flFold(S.colq||''))).map(([k,l])=>{const off=hidden().includes(k);return `<div class="hp-colrow${off?' off':''}"><i>T</i><span>${l}</span><button class="hp-sbtn" data-eye="${k}" ${k==='name'?'disabled':''} aria-label="${off?'Hiện':'Ẩn'} cột ${l}">${eye(off)}</button></div>`}).join('');
const colsBody=()=>head('Quản lý cột','cols')+`<input class="fl-in" id="hp-colq" placeholder="Tìm tên cột" aria-label="Tìm tên cột" value="${esc(S.colq||'')}"><small>${4-hidden().length} / 4 cột đang hiển thị</small><div id="hp-cols">${colRows()}</div><div class="hp-pop-f"><button class="hp-add" data-do="colall">Hiện tất cả</button><span class="sp"></span><button class="hp-add" data-do="colall">Khôi phục mặc định</button></div>`;
const viewRow=(label,i)=>`<button class="hp-opt" data-view="${i}">${ICO.view}<span>${label}</span>${(S.viewName||'')===(i<0?'':views[i].name)?'<b>✓</b>':''}</button>`;
const viewsBody=()=>viewRow('Mặc định',-1)+views.map((v,i)=>viewRow(esc(v.name),i)).join('')+`<hr><button class="hp-opt" data-pop="vnew">＋ <span>Tạo chế độ xem</span></button><button class="hp-opt" data-pop="vman">${ICO.gear}<span>Quản lý chế độ xem</span></button><button class="hp-opt" data-view="-1">${ICO.refresh}<span>Khôi phục chế độ xem mặc định</span></button>`;
const vnewBody=()=>head('Tạo chế độ xem','vnew')+`<label>Tên chế độ xem<input id="hp-vname" class="fl-in" maxlength="40" placeholder="Ví dụ: Mua sắm gấp"></label><div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-pop="vnew">Hủy</button><button class="btn btn-primary" data-do="vsave">Lưu</button></div>`;
const vmanBody=()=>head('Quản lý chế độ xem','vman')+(views.length?views.map((v,i)=>`<div class="hp-colrow"><span>${esc(v.name)}</span><button class="hp-sbtn" data-vdel="${i}" aria-label="Xóa ${esc(v.name)}">${ICO.x}</button></div>`).join(''):'<small>Chưa có chế độ xem nào.</small>');
const radio=(key,v,label,note,off)=>`<label class="hp-check"><input type="radio" name="hp-${key}" data-d="${key}" value="${v}" ${S.draft[key]===v?'checked':''} ${off?'disabled':''}> ${label}<em>${note||''}</em></label>`;
const exportRows=scope=>scope==='all'?tabRows():scope==='picked'?tabRows().filter(t=>S.sel.has(t.id)):visible();
const exportBody=()=>head('Xuất dữ liệu','export')+`<small>Định dạng</small>${radio('fmt','xls','Excel (.xls)')}${radio('fmt','csv','CSV (.csv)')}<small>Phạm vi dữ liệu</small>${radio('scope','filtered','Dữ liệu đã lọc',visible().length+' bản ghi')}${radio('scope','picked','Bản ghi đã chọn',S.sel.size+' bản ghi',!S.sel.size)}${radio('scope','all','Toàn bộ dữ liệu được phép xuất',tabRows().length+' bản ghi')}<small>Cột dữ liệu</small>${radio('cols','shown','Các cột đang hiển thị')}${radio('cols','every','Tất cả cột được phép xuất')}<div class="hp-pop-f"><span class="sp"></span><button class="btn btn-primary" data-do="exrun">Xuất ${S.draft.fmt==='csv'?'CSV':'Excel'}</button></div>`;
const runExport=()=>{const d=S.draft,off=d.cols==='shown'?hidden():[];
  const cols=[['','Mã',t=>t.id],['','Phiếu',t=>t.title],['sla','SLA',t=>sla(t)],['who','Người tạo',t=>t.creator],['step','Bước',t=>t.n?`${t.n}/${t.total} ${t.step}`:'Đã kết thúc'],...(d.cols==='every'?[['','Mẫu',t=>t.tpl],['','Nhóm Mẫu',t=>t.group],['','Trạng thái',t=>status(t)]]:[])].filter(c=>!off.includes(c[0]));
  const safe=v=>/^[=+\-@]/.test(v=String(v))?"'"+v:v, rows=[cols.map(c=>c[1]),...exportRows(d.scope).map(t=>cols.map(c=>safe(c[2](t))))];
  const csv=d.fmt==='csv',body=csv?'\ufeff'+rows.map(r=>r.map(v=>'"'+v.replace(/"/g,'""')+'"').join(',')).join('\n'):'\ufeff<meta charset="utf-8"><table>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table>';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:csv?'text/csv':'application/vnd.ms-excel'}));a.download='phieu.'+d.fmt;a.click();URL.revokeObjectURL(a.href);S.pop=null;showToast('Đã xuất '+(rows.length-1)+' phiếu')};
const colorBody=()=>{const d=S.draft;return head('Tô màu theo điều kiện','color')+(d.colors.length?condRows('colors',d.colors):'<small>Chưa có quy tắc tô màu.</small>')+`<div><button class="hp-add" data-add="colors">＋ Thêm quy tắc</button></div><div class="hp-pop-f"><span class="sp"></span><button class="btn btn-secondary" data-pop="color">Hủy</button><button class="btn btn-primary" data-do="capply" ${d.colors.every(ready)?'':'disabled'}>Áp dụng</button></div>`};
const moreBody=()=>'<button class="hp-opt" data-pop="color">'+ic('<path d="M3 12l9-9h9v9l-9 9z"/><path d="M16 8h.01"/>','0 0 24 24')+'<span>Tô màu theo điều kiện</span></button><button class="hp-opt" data-do="treset">'+ic('<path d="M8 4v16M16 4v16"/>','0 0 24 24')+'<span>Khôi phục cấu hình bảng</span></button><button class="hp-opt" data-do="readall">✓<span>Đánh dấu đã đọc tất cả</span></button>';
const panel=(keys,label,icon,bodies,{on,text=''}={})=>`<span class="hp-pop-wrap"><button class="hp-tool${on?' on':''}${text?' txt':''}" data-pop="${keys[0]}" aria-expanded="${keys.includes(S.pop)}" aria-label="${label}" title="${label}">${icon}${text}</button>${keys.includes(S.pop)?`<div class="hp-pop ${S.pop}${['filters','sort','group'].includes(S.pop)?' left':''}" role="dialog" aria-label="${label}">${bodies[S.pop]()}</div>`:''}</span>`;
const toolbar=()=>`<div class="hp-toolbar">${panel(['filters'],'Bộ lọc',ICO.filter,{filters:filterBody},{on:S.conds?.length,text:S.conds?.length?' '+S.conds.length:''})}${panel(['sort'],'Sắp xếp',ICO.sort,{sort:sortBody},{on:S.sorts?.length})}${panel(['group'],'Nhóm dữ liệu',ICO.group,{group:groupBody},{on:S.g1||S.g2})}<i class="vr"></i>
    <span class="hp-pop-wrap"><span class="hp-search">${ICO.search}${S.multi?.length?`<button class="hp-chip" data-pop="multi">${S.multi.length} giá trị ${ICO.chev}</button>`:''}<input id="hp-q" placeholder="Tìm kiếm phiếu..." aria-label="Tìm phiếu" value="${esc(S.q)}">${S.q||S.multi?.length?`<button class="hp-sbtn" data-do="qclear" aria-label="Xóa tìm kiếm" title="Xóa tìm kiếm">${ICO.x}</button>`:''}<button class="hp-sbtn" data-pop="sopt" aria-expanded="${S.pop==='sopt'}" aria-label="Tùy chọn tìm kiếm" title="Tùy chọn tìm kiếm">${ICO.more}</button></span>${S.pop==='sopt'?`<div class="hp-pop sopt" role="dialog" aria-label="Tùy chọn tìm kiếm"><div class="hp-pop-h"><b>Tùy chọn tìm kiếm</b><button class="hp-sbtn" data-pop="sopt" aria-label="Đóng">${ICO.x}</button></div><small>Chế độ tìm kiếm</small>${[['','Chứa từ khóa'],['exact','Khớp chính xác']].map(([v,l])=>`<label class="hp-check"><input type="radio" name="hp-qmode" data-opt="qmode" value="${v}" ${(S.qmode||'')===v?'checked':''}> ${l}</label>`).join('')}<div><button class="btn btn-secondary" data-pop="multi">Tìm kiếm nhiều giá trị</button></div><label>Phạm vi tìm kiếm<select data-opt="scope">${opts([['','Tất cả cột hiển thị'],['id','Mã phiếu'],['title','Tên phiếu'],['creator','Người tạo']],S.scope||'')}</select></label><small>Nhiều giá trị luôn khớp chính xác.</small></div>`:''}${S.pop==='multi'?`<div class="hp-pop sopt" role="dialog" aria-label="Tìm kiếm nhiều giá trị"><div class="hp-pop-h"><b>Tìm kiếm nhiều giá trị</b><button class="hp-sbtn" data-pop="multi" aria-label="Đóng">${ICO.x}</button></div><label>Mỗi dòng một giá trị (mã, tên phiếu hoặc người tạo)<textarea id="hp-multi" class="fl-in" rows="5">${esc((S.multi||[]).join('\n'))}</textarea></label><div class="hp-pop-f"><button class="btn btn-secondary" data-do="qclear">Đặt lại</button><span class="sp"></span><button class="btn btn-primary" data-do="mapply">Áp dụng</button></div></div>`:''}</span><span class="sp"></span>
    ${panel(['cols'],'Quản lý cột',ICO.gear,{cols:colsBody},{on:S.hide})}${panel(['views','vnew','vman'],'Chế độ xem',ICO.view,{views:viewsBody,vnew:vnewBody,vman:vmanBody},{text:` <span>${esc(S.viewName||'Mặc định')}</span> ${ICO.chev}`})}<i class="vr"></i>
    <button class="hp-tool" data-do="refresh" aria-label="Làm mới dữ liệu" title="Làm mới dữ liệu">${ICO.refresh}</button>${panel(['export'],'Xuất dữ liệu',ICO.down,{export:exportBody})}${panel(['more','color'],'Công cụ khác',ICO.more,{more:moreBody,color:colorBody},{on:S.colors?.length})}</div>`;
const rank=t=>mine(t)?(RISK[t.id]?0:1):2;
function listHtml(){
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

function stepsOf(t){
  const full=t.id==='PH-0142',done=t.n===0;
  const names=full?[['Đề nghị mua thiết bị','Điền thông tin',t.creator,'Đã gửi'],['Kiểm tra giá trị đề nghị','Điều kiện','Hệ thống (tự động)','Đi Nhánh 1 (125 triệu ≥ 50 triệu)'],[LEAD,'Duyệt',ME+' +3 người','Đang xử lý · 6 giờ'],['Kết thúc','Kết thúc','Hệ thống','Chưa tới']]
    :Array.from({length:t.total},(_,i)=>{const n=i+1,cur=n===t.n;return[n===1?t.tpl:n===t.total?'Kết thúc':cur?t.step:'Bước '+n,n===1?'Điền thông tin':n===t.total?'Kết thúc':'Duyệt',n===1?t.creator:n===t.total?'Hệ thống':cur?t.holder.replace(' đang giữ',''):'—',done||n<t.n?'Đã xong':cur?t.status:'Chưa tới']});
  return names.map((x,i)=>({name:x[0],type:x[1],who:x[2],note:x[3],state:done||i+1<t.n?'done':i+1===t.n?'cur':'next'}));
}
function detailHtml(t){
  const full=t.id==='PH-0142',steps=stepsOf(t),i=Math.min(S.step,steps.length-1),s=steps[i],can=s.state==='cur'&&mine(t),d=dataOf(t);
  const kv=rows=>'<dl>'+rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')+'</dl>';
  const stats=s.type==='Duyệt'?[['Luồng phê duyệt',full?'Duyệt lần lượt · 4 người':s.who],['SLA kỳ vọng',full?'8 giờ':'—'],['Khi quá hạn','Hệ thống tự duyệt'],['Thời gian thực tế',full?'6 giờ (đang chạy)':'—'],['Kết quả',s.state==='done'?'Đồng ý':'Chưa có']]
    :[['Người xử lý',s.who],['SLA kỳ vọng','—'],['Khi quá hạn','—'],['Thời gian thực tế',full&&i===0?'12 phút':'—'],['Kết quả',s.state==='done'?s.note:'Chưa có']];
  const people=full&&i===2?`<div class="hp-h3"><h3>Người xét duyệt của bước</h3><b>${FULL.people.filter(p=>p[2]==='Đã duyệt').length}/4 đã duyệt</b></div><div class="hp-people">${FULL.people.map((p,j)=>{const st=j===1&&d.decided||p[2];return `<div>${ava(p[0],j)}<span><b>${p[0]}</b><small>${p[1]}</small></span><span class="st s-${st==='Đã duyệt'?'ok':j===1?'cur':'next'}"><b>${st}</b><small>${j===1&&d.decided?'Vừa xong':p[3]}</small></span><em class="s-${st==='Đã duyệt'?'ok':st==='Đang chờ duyệt'?'cur':'next'}">${st==='Đã duyệt'?'✓':''}</em></div>`}).join('')}</div>`:'';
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
    <div><div class="hp-card hp-follow"><div class="hp-h3"><h4>NGƯỜI THEO DÕI (${full?8:0})</h4><button data-do="watch">+ Theo dõi</button></div><p class="mu">Chỉ xem và nhận thông báo, không duyệt.</p><div>${full?['Trần Vy','Bùi Tâm','Hà My','Tô Khoa','Mai Trang','Đỗ Phúc','Võ Lan','Đỗ Minh'].map(ava).join(''):''}</div></div>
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
  const root=document.getElementById('hp');
  if(root){const t=S.open&&DATA.find(x=>x.id===S.open);document.getElementById('hp-body').innerHTML=t?detailHtml(t):listHtml();root.querySelector('.hp-bar').hidden=!!t;const all=root.querySelector('[data-sel="all"]');if(all)all.indeterminate=!all.checked&&!!root.querySelector('[data-sel]:not([data-sel="all"]):checked')}
  let p=document.getElementById('hp-noti');
  if(!S.noti){p?.remove()}else{if(!p){p=document.createElement('div');p.id='hp-noti';p.setAttribute('role','dialog');p.setAttribute('aria-label','Thông báo');document.body.appendChild(p)}p.innerHTML=notiHtml()}
  document.querySelector('.hdr-icon-btn[aria-label="Thông báo"]')?.setAttribute('data-n',badge());
}
const open=id=>{const t=DATA.find(x=>x.id===id);if(!t)return;t.seen=true;S.recent=[id,...(S.recent||[]).filter(x=>x!==id)].slice(0,3);NOTI.forEach((n,i)=>{if(n[0]==='do'&&n[4]===+t.id.slice(-3))S.read.add(i)});S.open=id;S.step=t.id==='PH-0142'?2:Math.max(0,(t.n||t.total)-1);S.side='talk';render()};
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
  const before=list.map(t=>[t,structuredClone({...t,data:dataOf(t)})]),wasOpen=S.open,sel=new Set(S.sel);
  list.forEach(t=>decide(t,kind,why));S.sel.clear();
  let next;
  if(wasOpen&&S.tab==='todo'){next=visible().filter(mine).sort((a,b)=>rank(a)-rank(b)||hours(a)-hours(b))[0];if(next){open(next.id)}else{S.open=null;render()}}else render();
  const word={ok:'duyệt',rej:'từ chối',back2:'trả lại'}[kind];
  hideUndo();
  const bar=document.createElement('div');bar.id='hp-undo';bar.setAttribute('role','status');
  bar.innerHTML=`<span>Đã ${word} ${list.length>1?list.length+' phiếu':list[0].id}${next?' · đang mở phiếu kế tiếp':''}</span><button type="button">Hoàn tác</button>`;
  bar.querySelector('button').onclick=()=>{before.forEach(([t,old])=>{delete t.auto;Object.assign(t,old)});S.sel=sel;hideUndo();if(wasOpen)open(wasOpen);else render()};
  document.body.appendChild(bar);undoTimer=setTimeout(hideUndo,8000);
}

document.addEventListener('click',e=>{
  if(e.target.closest('.hdr-icon-btn[aria-label="Thông báo"]')){S.noti=S.noti?null:'do';render();return}
  const b=e.target.closest('#hp button, #hp-noti button');
  if(S.pop&&!e.target.closest('.hp-pop-wrap')){S.pop=null;if(!b)render()}
  if(!b){if(S.noti&&!e.target.closest('#hp-noti')){S.noti=null;render()}return}
  const a=b.dataset,t=DATA.find(x=>x.id===S.open);
  if(a.tab||a.due!==undefined||a.do==='clear')pg.page=0;
  if(a.tab){S.sel.clear();Object.assign(S,{tab:a.tab,due:'',status:'',group:'',tpl:'',sort:'sla'})}
  else if(a.due!==undefined){S.due=a.due;S.sel.clear()}
  else if(a.do==='nosel')S.sel.clear();
  else if(a.pop)openPop(a.pop);
  else if(a.add){S.draft[a.add].push(a.add==='sorts'?{f:'sla',dir:'asc'}:{f:'title',op:'has',v:'',color:'amb'})}
  else if(a.del){const [k,i]=a.del.split(':');S.draft[k].splice(+i,1)}
  else if(a.eye){const h=new Set(hidden());h.has(a.eye)?h.delete(a.eye):h.add(a.eye);S.hide=[...h].join(' ');S.viewName=''}
  else if(a.g!==undefined){S.shut||=new Set();S.opened||=new Set();const open=b.getAttribute('aria-expanded')==='true';open?(S.shut.add(a.g),S.opened.delete(a.g)):(S.shut.delete(a.g),S.opened.add(a.g))}
  else if(a.do==='fapply'){S.conds=S.draft.conds;S.match=S.draft.match;S.pop=null;S.viewName='';S.sel.clear()}
  else if(a.do==='freset'){S.conds=[];S.draft.conds=[];S.viewName='';S.sel.clear()}
  else if(a.do==='sapply'){S.sorts=S.draft.sorts;S.pop=null;S.viewName=''}
  else if(a.do==='sreset'){S.sorts=[];S.draft.sorts=[];S.viewName=''}
  else if(a.do==='gapply'){S.g1=S.draft.g1;S.g2=S.draft.g2;S.pop=null;S.viewName=''}
  else if(a.do==='gopen'||a.do==='gclose'){S.g1=S.draft.g1;S.g2=S.draft.g2;S.shut=new Set();S.opened=new Set();S.allShut=a.do==='gclose'}
  else if(a.do==='colall'){S.hide='';S.viewName=''}
  else if(a.do==='exrun')runExport();
  else if(a.do==='capply'){S.colors=S.draft.colors;S.pop=null}
  else if(a.do==='treset'){Object.assign(S,{conds:[],sorts:[],g1:'',g2:'',hide:'',colors:[],viewName:'',pop:null});showToast('Đã khôi phục cấu hình bảng')}
  else if(a.do==='qclear'){S.q='';S.multi=null;S.pop=null;pg.page=0}
  else if(a.do==='mapply'){S.multi=document.getElementById('hp-multi').value.split('\n').map(x=>x.trim()).filter(Boolean);S.pop=null;pg.page=0;S.sel.clear()}
  else if(a.do==='refresh'){showToast('Đã làm mới danh sách')}
  else if(a.do==='vsave'){addView();return}
  else if(a.view){const v=views[+a.view];Object.assign(S,structuredClone(VF),structuredClone(v||{}),{pop:null,open:null,viewName:v?.name||''});delete S.name;S.sel.clear();pg.page=0}
  else if(a.vdel){views.splice(+a.vdel,1);saveViews()}
  else if(a.do==='clear'){Object.assign(S,{q:'',multi:null,due:'',conds:[],viewName:''})}
  else if(a.do==='auto')S.autoOpen=!S.autoOpen;

  else if(a.do==='batch'){
    const list=visible().filter(x=>canBatch(x)&&S.sel.has(x.id));
    wsNotice('Duyệt '+list.length+' phiếu','<ul>'+uniq(list,'tpl').map(x=>'<li>'+esc(x[1])+'</li>').join('')+'</ul><p>Duyệt xong có 8 giây để hoàn tác.</p>',()=>{act(list,'ok')},'Duyệt '+list.length+' phiếu');return}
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
  else if(a.do==='watch'){showToast('Đã theo dõi phiếu');return}
  else if(a.do==='readall'){tabRows().forEach(t=>t.seen=true);S.pop=null;showToast('Đã đánh dấu đọc tất cả')}
  else return;
  render();
});
document.addEventListener('change',e=>{const k=e.target.closest('#hp [data-s]');if(k){S[k.dataset.s]=k.value;S.sel.clear();render()}
  const c=e.target.closest('#hp [data-sel]');if(c){const ids=c.dataset.sel==='all'?visible().filter(canBatch).map(t=>t.id):[c.dataset.sel];ids.forEach(id=>c.checked?S.sel.add(id):S.sel.delete(id));render()}});
document.addEventListener('input',e=>{if(e.target.id!=='hp-q')return;S.q=e.target.value;pg.page=0;S.sel.clear();const d=document.createElement('div');d.innerHTML=listHtml();document.getElementById('hp-list').replaceWith(d.querySelector('#hp-list'))});
const draftSet=el=>{const [k,i,key]=el.dataset.d.split(':');if(i===undefined)S.draft[k]=el.value;else S.draft[k][+i][key]=el.value};
document.addEventListener('input',e=>{if(e.target.id==='hp-colq'){S.colq=e.target.value;document.getElementById('hp-cols').innerHTML=colRows();return}
  const d=e.target.closest('#hp input.fl-in[data-d]');if(!d)return;draftSet(d);const btn=d.closest('.hp-pop').querySelector('[data-do$="apply"]');if(btn)btn.disabled=!S.draft[d.dataset.d.split(':')[0]].every(ready)});
document.addEventListener('change',e=>{const d=e.target.closest('#hp [data-d]');if(d){if(!d.matches('input.fl-in')){draftSet(d);render()}return}const o=e.target.closest('#hp [data-opt]');if(o){S[o.dataset.opt]=o.value;pg.page=0;S.sel.clear();render();return}});
document.addEventListener('submit',e=>{if(!e.target.closest('#hp'))return;e.preventDefault();const v=document.getElementById('hp-cmt').value.trim();if(v){DATA.find(x=>x.id===S.open).data.talk.push([ME,'Vừa xong',v]);render()}});
document.addEventListener('keydown',e=>{
  if(!document.getElementById('hp')||e.isComposing||e.repeat)return;
  const why=document.getElementById('hp-why');
  if(e.key==='Enter'&&e.target.id==='hp-vname'){e.preventDefault();addView();return}
  if(e.key==='F8'){if(why){e.preventDefault();document.getElementById('hp-why-ok').click()}return}
  if(e.key!=='Escape'||why||document.getElementById('ws-ok'))return;
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&e.target.type!=='checkbox'){e.target.blur();return}
  if(S.pop)S.pop=null;else if(S.noti)S.noti=null;else if(S.open)S.open=null;else return;
  render();
});
addEventListener('hashchange',()=>{hideUndo();if(S.noti){S.noti=null;render()}});

window.hsPage=()=>`<div class="ws-shell" id="hp"><style>${CSS}</style>
  <div class="hp-bar"><h1>Hộp Phiếu</h1><span class="sp"></span><button class="btn btn-primary" data-do="new">＋ Tạo Phiếu</button></div>
  <div id="hp-body"></div></div>`;
window.hsInit=()=>{S.open=null;render()};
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
})();
