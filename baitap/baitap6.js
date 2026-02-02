let seriousLevel = 0;
let mediumLevel = 0;
let lightLevel = 0;
let propose = 0;
let respon = 0;

while (true) {
    let option = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)").trim().toUpperCase();
    if (option == "KHÔNG") {

        total = seriousLevel + mediumLevel + lightLevel + propose + respon;
        console.log(`Tổng số phản hồi/khiếu nại đã xử lý ${total}`);
        console.log(`Số khiếu nại nghiêm trọng (mức 3) ${seriousLevel}`);
        console.log(`Số khiếu nại trung bình (mức 2) ${mediumLevel}`);
        console.log(`Số khiếu nại nhẹ (mức 1) ${lightLevel}`);
        console.log(`Số đề xuất cải thiện ${propose}`);
        console.log(`Số phản hồi tích cực ${respon}`);
        break;
    } else {
        let user = prompt("Tên bạn đọc (không được để trống)");
        while (true) {
            if (true) {
                break;
            } else {
                user = prompt("Tên bạn đọc (không được để trống)");
            }
        }
        let bookId = +prompt("Mã thẻ bạn đọc (nếu có, có thể để trống)");
        let chat = +prompt("Loại phản hồi (1 = Phàn nàn / Khiếu nại | 2 = Đề xuất cải thiện | 3 = Phản hồi tích cực / Khen ngợi):");
        while (chat !== 1 && chat !== 2 && chat !== 3) {
            chat = +prompt(
                "Loại phản hồi (1 = Phàn nàn | 2 = Đề xuất | 3 = Khen ngợi):"
            );
        }

        let serious = +prompt("Mức độ nghiêm trọng (1–3):");
        while (serious !== 1 && serious !== 2 && serious !== 3) {
            serious = +prompt("Mức độ nghiêm trọng (chỉ nhập 1–3):");
        }
        let note = prompt("Nội dung ngắn gọn");

        if (chat == 1 && serious == 3) {
            console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
            seriousLevel++;
        } else if (chat == 1 && serious == 2) {
            console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
            mediumLevel++;
        } else if (chat == 1 && level == 1) {
            console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
            lightLevel++;
        } else if (chat == 2) {
            console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
            propose++;
        } else if (chat == 3) {
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
            respon++;
        }
    }
}
