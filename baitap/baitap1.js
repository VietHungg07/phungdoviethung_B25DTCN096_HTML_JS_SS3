let n = prompt("Hôm nay có bao nhiêu lượt mượn sách? (Số nguyên dương)");


for (let i = 0; i < n; i++){
    let user = prompt("Tên người mượn");
    let bookName = prompt("Tên sách");
    let date = +prompt("số ngày mượn(từ 1 đến 30 ngày)");
    if( date > 14){
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    }
    else{
        console.log("Mượn thành công !");
    }
}
console.log(`Tổng số lượt mượn hôm nay là: ${n}`);