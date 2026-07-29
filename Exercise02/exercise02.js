// Hàm chuyển đổi qua lại giữa các Menu Tab //
function switchTab(index) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    document.querySelectorAll('.tab-btn')[index - 1].classList.add('active');
    document.getElementById(`tab${index}`).classList.add('active');
}

// Hàm bổ trợ hiển thị kết quả CSS động (Hỗ trợ Clean Code) //
function hiểnThịUI(elementId, thôngBáo, thànhCông = true) {
    let box = document.getElementById(elementId);
    box.style.display = "block";
    box.style.background = thànhCông ? "#dcfce7" : "#fee2e2";
    box.style.color = thànhCông ? "#15803d" : "#ef4444";
    box.style.borderLeftColor = thànhCông ? "#4ade80" : "#f87171";
    box.innerHTML = thôngBáo;
}

// Hàm bổ trợ ép kiểu và làm sạch khoảng trắng, sửa lỗi dấu phẩy người Việt //
function ĐọcSố(idThẻ) {
    let chuỗiThô = document.getElementById(idThẻ).value.trim();
    if (chuỗiThô === "") return NaN;
    return parseFloat(chuỗiThô.replace(',', '.'));
}

// --- HÀM XỬ LÝ CHÍNH CHO 8 BÀI TẬP --- //

function giaiBài1() {
    let c = ĐọcSố("b1_c");
    if (isNaN(c)) return hiểnThịUI("res1", "<b>Lỗi:</b> Vui lòng nhập số nhiệt độ hợp lệ!", false);
    
    let f = c * 9 / 5 + 32;
    hiểnThịUI("res1", `Kết quả: <b>${c}°C</b> tương ứng với <b>${Number(f.toFixed(2))}°F</b>`);
}

function giaiBài2() {
    let m = ĐọcSố("b2_m");
    if (isNaN(m) || m < 0) return hiểnThịUI("res2", "<b>Lỗi:</b> Số mét nhập vào phải là một số dương!", false);
    
    let ft = m * 3.2808;
    hiểnThịUI("res2", `Kết quả: <b>${m} m</b> tương ứng với <b>${Number(ft.toFixed(4))} feet</b>`);
}

function giaiBài3() {
    let a = ĐọcSố("b3_a");
    if (isNaN(a) || a <= 0) return hiểnThịUI("res3", "<b>Lỗi:</b> Độ dài cạnh hình vuông phải lớn hơn 0!", false);
    
    let s = a * a;
    hiểnThịUI("res3", `Diện tích hình vuông cạnh ${a} là: <b>${Number(s.toFixed(2))}</b>`);
}

function giaiBài4() {
    let a = ĐọcSố("b4_a"), b = ĐọcSố("b4_b");
    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) return hiểnThịUI("res4", "<b>Lỗi:</b> Kích thước hai cạnh phải là số dương!", false);
    
    let s = a * b;
    hiểnThịUI("res4", `Diện tích hình chữ nhật là: <b>${Number(s.toFixed(2))}</b>`);
}

function giaiBài5() {
    let a = ĐọcSố("b5_a"), b = ĐọcSố("b5_b");
    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) return hiểnThịUI("res5", "<b>Lỗi:</b> Độ dài hai cạnh kề phải là số dương!", false);
    
    let s = 0.5 * a * b;
    hiểnThịUI("res5", `Diện tích tam giác vuông là: <b>${Number(s.toFixed(2))}</b>`);
}

function giaiBài6() {
    let a = ĐọcSố("b6_a"), b = ĐọcSố("b6_b");
    if (isNaN(a) || isNaN(b)) return hiểnThịUI("res6", "<b>Lỗi:</b> Các hệ số nhập vào không hợp lệ!", false);
    
    if (a === 0) {
        let kếtLuận = (b === 0) ? "Phương trình có <b>vô số nghiệm</b>." : "Phương trình <b>vô nghiệm</b>.";
        return hiểnThịUI("res6", kếtLuận, b === 0);
    }
    hiểnThịUI("res6", `Phương trình có nghiệm duy nhất: x = <b>${Number((-b / a).toFixed(4))}</b>`);
}

function giaiBài7() {
    let a = ĐọcSố("b7_a"), b = ĐọcSố("b7_b"), c = ĐọcSố("b7_c");
    if (isNaN(a) || isNaN(b) || isNaN(c)) return hiểnThịUI("res7", "<b>Lỗi:</b> Vui lòng nhập đúng định dạng số!", false);

    // Trường hợp hệ số a sập về số 0 (Trở thành PT bậc 1) //
    if (a === 0) {
        if (b === 0) return hiểnThịUI("res7", c === 0 ? "Phương trình có vô số nghiệm." : "Phương trình vô nghiệm.", c === 0);
        return hiểnThịUI("res7", `Phương trình hạ bậc có nghiệm x = <b>${Number((-c / b).toFixed(4))}</b>`);
    }

    let delta = (b * b) - (4 * a * c);
    if (delta < 0) {
        hiểnThịUI("res7", "Phương trình <b>vô nghiệm</b> (do Δ < 0)", false);
    } else if (delta === 0) {
        let x = -b / (2 * a);
        hiểnThịUI("res7", `Phương trình có nghiệm kép:<br>x1 = x2 = <b>${Number(x.toFixed(4))}</b>`);
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        hiểnThịUI("res7", `Phương trình có 2 nghiệm phân biệt:<br>x1 = <b>${Number(x1.toFixed(4))}</b><br>x2 = <b>${Number(x2.toFixed(4))}</b>`);
    }
}

function giaiBài8() {
    let inputTuổi = document.getElementById("b8_age").value.trim();
    let age = parseInt(inputTuổi);
    
    if (inputTuổi === "" || isNaN(age)) return hiểnThịUI("res8", "<b>Lỗi:</b> Định dạng tuổi nhập vào phải là số nguyên!", false);

    // Sử dụng toán tử logic và (&&) kiểm tra mốc điều kiện tuổi đề bài cấp: 0 < tuổi < 120 //
    let checkTuổi = (age > 0 && age < 120);
    
    if (checkTuổi) {
        hiểnThịUI("res8", `Đạt chuẩn: Số <b>${age}</b> là số tuổi hợp lệ của một người.`);
    } else {
        hiểnThịUI("res8", `Báo động: Số <b>${age}</b> <b>KHÔNG PHẢI</b> tuổi người hợp lệ (Yêu cầu: 1 - 119 tuổi).`, false);
    }
}