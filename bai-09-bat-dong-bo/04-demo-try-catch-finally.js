try {
    console.log("Bắt đầu chương trình");

    let number = 10;
    let result = number / 0;

    console.log("Kết quả:", result);

} catch (error) {
    console.log("Có lỗi xảy ra:", error.message);
}

console.log("Chương trình tiếp tục chạy!");

console.log("======================")

try {
    console.log("Đang thực hiện xử lý...");

    let number = 10;
    if (number > 5) {
        //console.log("Number lớn hơn 5");
        throw new Error("Number lớn hơn 5"); //Cố tình cho lỗi
    }

} catch (error) {
    console.log("Catch:", error.message);

}


try {
    console.log("Click cái nút Login");

} catch (error) {
    console.log("Catch:", error.message); //Click không được, do bị disable
    //Tắt trình duyệt luôn HOẶC bắn ra trạng thái Fail cho cả test case
} finally {
    console.log("Tắt trình duyệt luôn");
}


try {
    console.log("Request đến API");

} catch (error) {
    console.log("Catch:", error.message); //Thông báo đã Hết giờ
} finally {
    console.log("Trả ra một dấu hiệu đã kết thúc request.");
    console.log("Trả ra một response cụ thể."); //Kết quả result là NULL
}