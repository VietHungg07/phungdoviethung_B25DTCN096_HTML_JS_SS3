let bookLost =0; // sách mất
let bookOut =0; // hết hàng
let bookTotal =0; // tổng sách
let bookStill =0; // sách tồn kho
let bookStillnormal =0; //sách tông kho bth


while (true) {
    let option = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)").trim().toUpperCase();
    if (option == "KHÔNG" ) {
        bookTotal = bookLost + bookOut + bookStill + bookStillnormal;
        console.log(`Tổng sách kiểm kê:${bookTotal} cuốn`);
        console.log(`Số sách mất:${bookLost} cuốn`);
        console.log(`Số sách hết hàng:${bookOut} cuốn`);
        break;
    } else {
        let bookId = prompt("Mã sách");
        while(bookId.trim() === ""){
            bookId = prompt(" Mã không được để trống ! Mời nhập lại mã");
        }
        let bookName = prompt("Nhập tên sách");
        let bookNumber = +prompt("Số sách có trong kho(số nguyên ≥ 0)");
        while(bookNumber < 0) {
            bookNumber = +prompt("Không hợp lệ hãy nhập lại");
        }
        let bookStatus = +prompt("Tình trạng sách ( 1.Bình thường | 2.Mất)");
        while (bookStatus !== 1 && bookStatus !== 2){
                bookStatus = +prompt("Không hợp lệ!!! Hãy nhập lại:");
            }
        if(bookStatus == 2) {
            bookLost++;
        } else if ( bookStatus == 1 && bookNumber == 0) {
            bookOut++;
        } else if ( bookStatus == 1 && bookNumber >= 10) {
            bookStill++;
        } else {
           bookStillnormal++;
        }
    }
}
