// Hàm chuyển đổi qua lại giữa các Tab bài tập //
function switchTab(tabIndex) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    document.querySelectorAll('.tab-btn')[tabIndex - 1].classList.add('active');
    document.getElementById(`tab${tabIndex}`).classList.add('active');
}

// Hàm bổ trợ hiển thị hộp thông báo kết quả UI //
function showUIResult(elementId, message, isSuccess = true) {
    let box = document.getElementById(elementId);
    box.style.display = "block";
    box.style.background = isSuccess ? "#dcfce7" : "#fee2e2";
    box.style.color = isSuccess ? "#15803d" : "#ef4444";
    box.style.borderLeftColor = isSuccess ? "#4ade80" : "#f87171";
    box.innerHTML = message;
}

// --- LOGIC XỬ LÝ TỪNG BÀI TẬP --- //

function giaiBai1() {
    let rawA = document.getElementById("b1_a").value.trim();
    let rawB = document.getElementById("b1_b").value.trim();
    let a = parseInt(rawA), b = parseInt(rawB);

    if (rawA === "" || rawB === "" || isNaN(a) || isNaN(b)) return showUIResult("res1", "<b>Lỗi:</b> Vui lòng nhập số nguyên hợp lệ!", false);
    if (b === 0) return showUIResult("res1", "<b>Lỗi:</b> Số chia b phải khác 0!", false);

    let check = (a % b === 0) ? `${a} chia hết cho ${b}` : `${a} không chia hết cho ${b}`;
    showUIResult("res1", `<b>Kết quả:</b> ${check}`);
}

function giaiBai2() {
    let rawAge = document.getElementById("b2_age").value.trim();
    let age = parseInt(rawAge);

    if (rawAge === "" || isNaN(age) || age <= 0) return showUIResult("res2", "<b>Lỗi:</b> Tuổi không hợp lệ!", false);

    let msg = (age >= 15) ? "Học sinh đủ điều kiện học lớp 10" : "Học sinh không đủ điều kiện học lớp 10 (Dưới 15 tuổi)";
    showUIResult("res2", `<b>Kết quả:</b> ${msg}`, age >= 15);
}

function giaiBai3() {
    let rawNum = document.getElementById("b3_num").value.trim();
    let num = parseInt(rawNum);

    if (rawNum === "" || isNaN(num)) return showUIResult("res3", "<b>Lỗi:</b> Vui lòng nhập số nguyên!", false);

    let msg = (num > 0) ? `Số ${num} lớn hơn 0` : (num < 0) ? `Số ${num} nhỏ hơn 0` : "Số bạn nhập là số 0";
    showUIResult("res3", `<b>Kết quả:</b> ${msg}`);
}

function giaiBai4() {
    let n1 = parseInt(document.getElementById("b4_n1").value);
    let n2 = parseInt(document.getElementById("b4_n2").value);
    let n3 = parseInt(document.getElementById("b4_n3").value);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) return showUIResult("res4", "<b>Lỗi:</b> Vui lòng nhập đủ cả 3 số nguyên!", false);

    let maxVal = Math.max(n1, n2, n3);
    showUIResult("res4", `<b>Kết quả:</b> Số lớn nhất trong 3 số là: <b>${maxVal}</b>`);
}

function giaiBai5() {
    let s1 = parseFloat(document.getElementById("b5_1").value);
    let s2 = parseFloat(document.getElementById("b5_2").value);
    let s3 = parseFloat(document.getElementById("b5_3").value);

    if ([s1, s2, s3].some(s => isNaN(s) || s < 0 || s > 10)) return showUIResult("res5", "<b>Lỗi:</b> Điểm số phải là số từ 0 đến 10!", false);

    let finalScore = (s1 * 0.2) + (s2 * 0.3) + (s3 * 0.5);
    let rank = "";

    if (finalScore >= 9.0) rank = "Xuất Sắc";
    else if (finalScore >= 8.0) rank = "Giỏi";
    else if (finalScore >= 6.5) rank = "Khá";
    else if (finalScore >= 5.0) rank = "Trung Bình";
    else rank = "Yếu";

    showUIResult("res5", `Điểm tổng kết: <b>${finalScore.toFixed(2)}</b><br>Học lực: <b>${rank}</b>`);
}