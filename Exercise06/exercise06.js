// Map ánh xạ chỉ số tab thực tế sang cấu trúc ID menu sidebar //
const tabIndices =[];

function switchTab(targetIndex) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    // Tìm vị trí button tương ứng trong mảng ánh xạ để bật class active //
    let btnPos = tabIndices.indexOf(targetIndex);
    if(btnPos !== -1) document.querySelectorAll('.tab-btn')[btnPos].classList.add('active');
    document.getElementById(`tab${targetIndex}`).classList.add('active');
}

function renderUI(id, msg, status = true) {
    let box = document.getElementById(id);
    box.style.display = "block";
    box.style.background = status ? "#f0fdf4" : "#fee2e2";
    box.style.color = status ? "#166534" : "#991b1b";
    box.style.backgroundColor = status ? "#22c55e" : "#ef4444";
    box.innerHTML = msg;
}

// --- LOGIC XỬ LÝ 10 LỰA CHỌN --- //

function handleProfile() {
    let name = document.getElementById("username").value.trim();
    let ageRaw = document.getElementById("userage").value.trim();
    let age = parseInt(ageRaw);

    if(name === "" || ageRaw === "" || isNaN(age) || age <= 0) {
        return renderUI("res1", "<b>Lỗi:</b> Vui lòng nhập đầy đủ tên và tuổi hợp lệ!", false);
    }
    renderUI("res1", `<b>Hồ sơ tài khoản cập nhật thành công:</b>\n👤 Tên người dùng: <b>${name}</b>\n🎂 Số tuổi hiện tại: <b>${age} tuổi</b>`);
}

function handleBcc() {
    let num = parseInt(document.getElementById("numBcc").value);
    if(isNaN(num)) return renderUI("res4", "<b>Lỗi:</b> Số không hợp lệ!", false);
    
    let result = `<b>Bảng cửu chương môn số ${num}:</b>\n`;
    for(let i = 1; i <= 10; i++) {
        result += `${num} x ${i} = <b>${num * i}</b>\n`;
    }
    renderUI("res4", result);
}

function handleChanLe() {
    let num = parseInt(document.getElementById("numCl").value);
    if(isNaN(num)) return renderUI("res5", "<b>Lỗi:</b> Vui lòng nhập số nguyên!", false);
    
    let isEven = (num % 2 === 0);
    let color = isEven ? '#e56f0e':'#eab308';
    let text = isEven ? 'SỐ CHẴN' : 'SỐ LẺ';
    renderUI("res5", `Số <b>${num}</b> là: <b style="color:${color};">${text}</b>`);
}

function handleSumN() {
    let n = parseInt(document.getElementById("numN").value);
    if(isNaN(n) || n < 1) return renderUI("res6", "<b>Lỗi:</b> Biên N phải lớn hơn hoặc bằng 1!", false);
    
    // Thuật toán Gauss tối ưu thời gian thực thay cho vòng lặp chậm o(n) //
    let sum = (n * (n + 1)) / 2;
    renderUI("res6", 'Tổng các số liên tục từ 1 đến N (với N = ${n}) là: <b>${sum}</b>');
}

function handleArray() {
    let str = document.getElementById("arrayStr").value.trim();
    if(str === "") return renderUI("res7", "<b>Lỗi:</b> Dãy số không được để trống!", false);
    
    // Tách chuỗi làm sạch phần tử bằng phương thức map cấp cao //
    let processedList = str.split(',').map(item => item.trim()).filter(item => item !== "");
    renderUI("res7", `Cấu trúc mảng dãy số nhận diện động:<br><b>[ ${processedList.join(" , ")} ]</b>`);
}

function handlePrime() {
    let num = parseInt(document.getElementById("numPrime").value);
    if(isNaN(num) || num < 2) return renderUI("res8", `Số <b>${isNaN(num) ? 0 : num}</b> <b>KHÔNG PHẢI</b> là số nguyên tố.`, false);
    
    let isPrime = true;
    for(let i = 2; i <= Math.sqrt(num); i++) {
        if(num % i === 0) { isPrime = false; break; }
    }
    renderUI("res8", isPrime ? `Số <b>${num}</b> <b>LÀ</b> số nguyên tố.` : `Số <b>${num}</b> <b>KHÔNG PHẢI</b> là số nguyên tố.`, isPrime);
}

function handleReverse() {
    let str = document.getElementById("inputString").value;
    if(str.trim() === "") return renderUI("res9", "<b>Lỗi:</b> Vui lòng nhập chuỗi văn bản cần xử lý!", false);
    
    // Kỹ thuật đảo chuỗi nhanh trong 1 dòng lệnh bằng cơ chế Array reverse //
    let reversed = str.split('').reverse().join('');
    renderUI("res9", `Chuỗi kết quả sau đảo ngược đảo:<br><b>"${reversed}"</b>`);
}
function exitApp() {
    // 1. Hiển thị hộp thoại xác nhận thoát giống như ứng dụng thực tế
    let confirmExit = confirm("Bạn có chắc chắn muốn thoát khỏi chương trình và xóa dữ liệu phiên làm việc không?");
    
    if (confirmExit) {
        //2. Reset (xóa sạch) toàn bộ các ô nhập liệu về trống
        document.querySelectorAll("input").forEach(input => input.value = "");
        
        // 3. Ẩn toàn bộ các hộp thông báo kết quả đang hiển thị trên màn hình
        document.querySelectorAll(".result-box").forEach(box => {
            box.style.display = "none";
            box.innerHTML = "";
        });
        
        // 4. Bật thông báo tạm biệt người dùng
        alert("Chương trình đã kết thúc và xóa sạch dữ liệu phiên. Tạm biệt!");
        
        // 5. Đưa giao diện quay trở lại Tab 1 (Profile) làm màn hình mặc định ban đầu
        switchTab(1);
    }
}