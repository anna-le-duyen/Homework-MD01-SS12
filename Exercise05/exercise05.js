// Hàm chuyển đổi qua lại giữa các Menu Điều Hướng //
function switchTab(index) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.querySelectorAll('.tab-btn')[index - 1].classList.add('active');
    document.getElementById(`tab${index}`).classList.add('active');
}

// Bộ điều khiển render giao diện đồng bộ (Hỗ trợ Clean Code) //
function renderBox(elementId, message, success = true) {
    let box = document.getElementById(elementId);
    box.style.display = "block";
    box.style.background = success ? "#f0fdf4" : "#fef2f2";
    box.style.color = success ? "#166534" : "#991b1b";
    box.style.borderLeftColor = success ? "#22c55e" : "#ef4444";
    box.innerHTML = message;
}

// Hàm bổ trợ phân rã chuỗi chữ sang định dạng số thực an toàn //
function parserNumber(id) {
    let val = document.getElementById(id).value.trim();
    if (val === "") return NaN;
    return parseFloat(val.replace(',', '.'));
}

// --- CORE ALGORITHMS (Thuật toán cốt lõi)--- //

function giaiBai1() {
    let n = parseInt(document.getElementById("b1_n").value);
    if (isNaN(n) || n <= 0) return renderBox("res1", "<b>Lỗi:</b> Vui lòng nhập số nguyên dương!", false);
    
    let f0 = 0, f1 = 1, arr = [];
    if (n >= 1) arr.push(f0);
    if (n >= 2) arr.push(f1);
    
    for (let i = 2; i < n; i++) {
        let fn = f0 + f1;
        arr.push(fn);
        f0 = f1;
        f1 = fn;
    }
    renderBox("res1", `Dãy số Fibonacci gồm ${n} phần tử:<br><b>${arr.join(", ")}</b>`);
}

function giaiBai2() {
    let n = parseInt(document.getElementById("b2_n").value);
    if (isNaN(n) || n < 0) return renderBox("res2", "<b>Lỗi:</b> Số tính giai thừa phải lớn hơn hoặc bằng 0!", false);
    
    let factorial = 1;
    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }
    renderBox("res2", `Kết quả xử lý chu kỳ nhân dồn:<br><b>${n}! = ${factorial}</b>`);
}

function giaiBai3() {
    let h = parseInt(document.getElementById("b3_h").value);
    let style = document.getElementById("b3_style").value;
    if (isNaN(h) || h <= 0) return renderBox("res3", "<b>Lỗi:</b> Chiều cao tam giác phải lớn hơn 0!", false);
    
    let canvas = "";
    // Thuật toán dựng chuỗi hình học dựa trên phương thức lặp .repeat() //
    for (let i = 1; i <= h; i++) {
        if (style === "1") canvas += "*".repeat(i) + "\n";
        if (style === "2") canvas += "*".repeat(h - i + 1) + "\n";
        if (style === "3") canvas += " ".repeat(h - i) + "*".repeat(i) + "\n";
        if (style === "4") canvas += " ".repeat(i - 1) + "*".repeat(h - i + 1) + "\n";
    }
    renderBox("res3", `<pre>${canvas}</pre>`);
}

function giaiBai4() {
    let r = parseInt(document.getElementById("b4_r").value);
    let c = parseInt(document.getElementById("b4_c").value);
    if (isNaN(r) || isNaN(c) || r <= 1 || c <= 1) return renderBox("res4", "<b>Lỗi:</b> Kích thước biên hình học phải lớn hơn 1!", false);
    
    let canvas = "";
    for (let i = 1; i <= r; i++) {
        // Hàng đầu hoặc hàng cuối in đặc dấu sao //
        if (i === 1 || i === r) {
            canvas += "*".repeat(c) + "\n";
        } else {
            // Hàng giữa in 2 đầu dấu sao và rỗng khoảng trắng ở tâm //
            canvas += "*" + " ".repeat(c - 2) + "*" + "\n";
        }
    }
    renderBox("res4", `<pre>${canvas}</pre>`);
}

function giaiBai5() {
    let p = parserNumber("b5_p");
    let m = parseInt(document.getElementById("b5_m").value);
    let rRaw = parserNumber("b5_r");

    if (isNaN(p) || p <= 0 || isNaN(m) || m <= 0 || isNaN(rRaw) || rRaw < 0) {
        return renderBox("res5", "<b>Lỗi:</b> Các thông số tài chính nhập vào không hợp lệ!", false);
    }

    let rate = rRaw / 100;
    let currentBalance = p;
    let formatter = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
    
    // Khởi tạo khung cấu trúc bảng sao kê dữ liệu hàng tháng //
    let tableHTML = `<div class="table-wrapper"><table><tr><th>Tháng</th><th>Số dư đầu</th><th>Tiền lãi sinh</th><th>Số dư cuối</th></tr>`;

    for (let i = 1; i <= m; i++) {
        let startBalance = currentBalance;
        let interestEarned = startBalance * rate;
        currentBalance += interestEarned;

        tableHTML += `
            <tr>
                <td>${i}</td>
                <td>${formatter.format(Math.round(startBalance))}</td>
                <td>${formatter.format(Math.round(interestEarned))}</td>
                <td><b>${formatter.format(Math.round(currentBalance))}</b></td>
            </tr>
        `;
    }
    tableHTML += "</table></div>";

    let textSummary = `
        Gốc ban đầu: <b>${formatter.format(p)}</b><br>
        Tổng tích lũy thu về: <b>${formatter.format(Math.round(currentBalance))}</b><br>
        Lợi nhuận ròng phát sinh: <span style="font-weight:bold;color:#22c55e;">+${formatter.format(Math.round(currentBalance - p))}</span>
        ${tableHTML}
    `;
    renderBox("res5", textSummary);
}