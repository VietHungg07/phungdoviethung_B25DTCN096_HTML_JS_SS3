let totalBorrow =0;
let borrow_oke = 0;
let borrow_no =0;


while(true){
    let option = prompt("Có yêu cầu gia hạn mới không ? (Có | Không)").trim().toUpperCase();
if (option == "KHÔNG"){
    console.log("Thống kê ca làm việc");
    console.log(` Số lần gia hạn thành công: ${borrow_oke}`);
    console.log(` Số lần gia hạn không thành công: ${borrow_no}`);
    break;
}else{
    let user = prompt("Nhập tên");
    let bookName = prompt("Nhập tên sách");
    let dayBorrow = +prompt("Số ngày đã mượn hiện tại (Số nguyên >= 1)");
    while (dayBorrow < 1) {
        dayBorrow = +prompt("Số ngày mượn không hợp lệ !");
    }
    let borrowMore = +prompt ("Số ngày muốn gia hạn thêm (Số nguyên >= 1)");
    while (borrowMore < 1) {
        borrowMore = +prompt("Gia hạn không hợp lệ!");
    }
    totalBorrow = dayBorrow + borrowMore;
    if (totalBorrow > 45){
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        borrow_no++;
    }else{
        console.log("Gia hạn thành công");
        borrow_oke++;      
    }
}
}
