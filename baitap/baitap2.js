let n = prompt("Hôm nay có bao nhiêu lượt trả sách? (Số nguyên dương)");
let count = 0; //đếm số lượt trả muộn =))

for( let i = 0; i < n; i++){
   let user = prompt("Nhập tên");
   let bookName = prompt ("Nhập tên sách");
   let day;
   
   while(true){
    day = prompt("Số ngày mượn thực tế ( day >= 1 )");
    if( day < 1){
         alert("Không hợp lệ! Hãy nhập lại");
    }else{
        break;
    }
   }
   if( day <= 14 ){
    console.log("Trả đúng hạn");
   }else if (day >= 15 && day <= 21){
    console.log("Trả muộn nhẹ - Phạt nhắc nhở");
    count++;
   }else if (day > 21){
    console.log("Quá hạn nghiêm trọng - Ghi biên bản phạt");
    count++;    
   }
}
console.log(` Số lượt trả sách là: ${n}`);
console.log(` Số lượt trả muộn (>= 15 ngaỳ) : ${count}`);

