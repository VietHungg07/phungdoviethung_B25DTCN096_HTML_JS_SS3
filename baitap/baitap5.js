
let bookYes = 0; // ok
let bookNo = 0; // no ok
let bookConsider = 0; // xem xét
let requestAll = 0; //tổng yêu cầu xử lí
while (true) {
    let option = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toUpperCase();
    if (option == "KHÔNG") {
        requestAll = bookYes + bookNo + bookConsider;
        console.log(`Tổng số yêu cầu đã xử lý ${requestAll}`);
        console.log(`Số yêu cầu đặt trước thành công ${bookYes}`);
        console.log(`Số yêu cầu bị từ chối ${bookNo}`);
        console.log(`Số yêu cầu chờ xét duyệt ${bookConsider}`);
        break;
    } else if (option == "CÓ") {
        let user = prompt("Tên bạn đọc");
        let bookId = prompt("Mã sách muốn đặt trước");
        let bookName = prompt("Tên sách");
        let day = +prompt("Số ngày dự kiến chờ");
        while (day < 1) {
            day = +prompt("Mời bạn nhập lại số ngày dự kiến chờ");
        }
        let people = +prompt("Ưu tiên (1 = Sinh viên bình thường  | 2 = Giảng viên/Nghiên cứu sinh | 3 = Nhân viên thư viện / Đặc cách):");
        while (people !== 1 && people !== 2 && people !== 3) {
            people = +prompt("Nhập lại ưu tiên (1 | 2 | 3):");
        }
        if (day > 45) {
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            bookNo++;
        } else if (people == 3) {
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            bookYes++;
        } else if (people == 2 && day <= 30) {
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            bookYes++;
        } else if (people == 1 && day <= 21) {
            console.log("Đặt trước thành công");
            bookYes++;
        } else {
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            bookConsider++;
        }
    }
}
