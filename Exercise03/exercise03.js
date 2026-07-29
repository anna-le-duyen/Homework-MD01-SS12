// Hàm kiểm tra số nguyên tố đạt hiệu năng tối đa (Chỉ chạy đến căn bậc hai của N)//
function isPrimeNumber(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function generatePrimes() {
    let inputVal = document.getElementById("primeCount").value.trim();
    let resultContainer = document.getElementById("primeResult");
    
    // Làm sạch màn hình hiển thị cũ //
    resultContainer.innerHTML = "";

    let numbers = parseInt(inputVal);
    if (isNaN(numbers) || numbers <= 0) {
        resultContainer.innerHTML = `<span class="error-msg">Vui lòng nhập số nguyên dương lớn hơn 0!</span>`;
        return;
    }

    let count = 0;
    let N = 2;
    let htmlContent = "";

    // Thực thi cấu trúc điều khiển phối hợp vòng lặp while & if //
    while (count < numbers) {
        if (isPrimeNumber(N)) {
            // Nhúng thẻ HTML động kèm hiệu ứng delay hiệu năng //
            htmlContent += `<div class="prime-item" style="animation-delay: ${count * 0.02}s">${N}</div>`;
            count++;
        }
        N++;
    }

    // Kết xuất giao diện đồng loạt //
    resultContainer.innerHTML = htmlContent;
}

// Tự động kích hoạt tìm 20 số đầu tiên khi vừa tải trang //
window.addEventListener("DOMContentLoaded", generatePrimes);