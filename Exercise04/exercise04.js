function switchTab(index) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn')[index - 1].classList.add('active');
    document.getElementById(`tab${index}`).classList.add('active');
}

function renderUI(elementId, msg, status = true) {
    let box = document.getElementById(elementId);
    box.style.display = "block";
    box.style.background = status ? "#f0fdf4" : "#fef2f2";
    box.style.color = status ? "#166534" : "#991b1b";
    box.style.borderLeftColor = status ? "#22c55e" : "#ef4444";
    box.innerHTML = msg;
}

// --- CORE ALGORITHMS: Thuật toán cốt lõi (CLEAN CODE STANDARD) ---//

function runBài1() {
    let output = "";
    for (let i = 1; i <= 100; i++) {
        output += `<span class="badge">${i}</span>`;
        if (i === 99) {
            alert("Thông báo hệ thống: Đã hoàn thành tại mốc số 99!");
        }
    }
    renderUI("res1", `<b>Hệ thống đếm hoàn tất:</b><br><div style="margin-top:10px;">${output}</div>`);
}

function runBài2() {
    let logs = [];
    while (true) {
        let input = prompt("Nhập vào thông số nhiệt độ hiện tại (°C):");
        if (input === null) break; // Người dùng bấm Hủy (Cancel) //
        
        let temp = parseFloat(input);
        if (isNaN(temp)) {
            alert("Lỗi: Vui lòng nhập định dạng số!");
            continue;
        }

        if (temp > 100) {
            alert("Nhiệt độ cảnh báo (>100°C)! Yêu cầu GIẢM nhiệt độ.");
            logs.push(`⚠️ Mức cao: ${temp}°C (Yêu cầu giảm)`);
        } else if (temp < 20) {
            alert("Nhiệt độ cảnh báo (<20°C)! Yêu cầu TĂNG nhiệt độ.");
            logs.push(`❄️ Mức thấp: ${temp}°C (Yêu cầu tăng)`);
        } else {
            alert("Nhiệt độ lý tưởng. Hệ thống vận hành ổn định!");
            logs.push(`✅ Hoàn hảo: ${temp}°C (Ổn định)`);
            break;
        }
    }
    if(logs.length > 0) {
        renderUI("res2", `<b>Nhật ký quét cảm biến:</b><br>${logs.join("<br>")}`);
    }
}

// Hàm bổ trợ sinh mảng chuỗi Fibonacci có độ dài N (Tư duy tái sử dụng mã) //
function generateFibonacciArray(length) {
    if (length <= 0) return [];
    if (length === 1) return;
    let fib = [0,1];
    for (let i = 2; i < length; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib;
}

function runBài3() {
    let fibArr = generateFibonacciArray(20);
    let html = fibArr.map(num => `<span class="badge">${num}</span>`).join("");
    renderUI("res3", `<b>Chuỗi 20 số Fibonacci đầu tiên:</b><br><div style="margin-top:10px;">${html}</div>`);
}

function runBài4() {
    // Chạy tìm kiếm tuần tự tối ưu bộ nhớ thay vì sinh mảng lớn//
    let f0 = 0, f1 = 1, current = 0;
    let found = null;
    
    while (true) {
        current = f0 + f1;
        if (current > 0 && current % 5 === 0) {
            found = current;
            break;
        }
        f0 = f1;
        f1 = current;
    }
    renderUI("res4", `Số Fibonacci đầu tiên lớn hơn 0 và chia hết cho 5 là: <b>${found}</b>`);
}

function runBài5() {
    let fibArr = generateFibonacciArray(20);
    // Sử dụng hàm gom cụm reduce() cao cấp thay cho vòng lặp cộng dồn thủ công //
    let total = fibArr.reduce((sum, val) => sum + val, 0);
    renderUI("res5", `Tổng tích lũy lũy kế của 20 số Fibonacci đầu tiên là: <b>${total}</b>`);
}

function runBài6() {
    let count = 0;
    let currentNumber = 1;
    let sum = 0;
    let numbersList = [];

    // Thực thi điều kiện bọc lọc lấy đúng 30 số đầu dương //
    while (count < 30) {
        if (currentNumber % 7 === 0) {
            sum += currentNumber;
            numbersList.push(currentNumber);
            count++;
        }
        currentNumber++;
    }
    renderUI("res6", `Tổng của 30 số tự nhiên đầu tiên chia hết cho 7 là: <b>${sum}</b><br><span style="font-size:12px;color:#64748b;">Dãy số tích lũy: ${numbersList.join(", ")}</span>`);
}

function runBài7() {
    let html = "";
    for (let i = 1; i <= 100; i++) {
        // Áp dụng biểu thức logic và kiểm tra chia hết đồng thời //
        if (i % 3 === 0 && i % 5 === 0) {
            html += `<span class="badge badge-fizzbuzz">FizzBuzz</span>`;
        } else if (i % 3 === 0) {
            html += `<span class="badge badge-fizz">Fizz</span>`;
        } else if (i % 5 === 0) {
            html += `<span class="badge badge-buzz">Buzz</span>`;
        } else {
            html += `<span class="badge">${i}</span>`;
        }
    }
    renderUI("res7", `<b>Mô phỏng chuỗi kết quả FizzBuzz (1 - 100):</b><br><div style="margin-top:10px;">${html}</div>`);
}