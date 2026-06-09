/* ===================================================
   SCRIPT.JS - File JavaScript dùng chung cho tất cả các trang
   JavaScript giúp trang web trở nên "sống động" hơn!
   =================================================== */


// --- PHẦN 1: CHÀO MỪNG KHI TRANG TẢI XONG ---
// Sự kiện "DOMContentLoaded" chạy khi trang web tải xong
document.addEventListener("DOMContentLoaded", function () {
  // In ra console (nhấn F12 để xem)
  console.log("🎉 Trang web đã tải xong!");
  console.log("👋 Xin chào! Đây là portfolio của Nguyễn Hoàng Phúc");

  // Gọi các hàm khởi tạo
  highlightCurrentPage();
  addFadeInEffect();

  // Kiểm tra tên khách truy cập sau 500ms để tránh chặn render trang
  if (document.getElementById("visitor-greeting-box")) {
    setTimeout(checkVisitorName, 500);
  }

  // Tự động mở Lightbox sau 1.5 giây (1500 mili-giây)
  // Chỉ chạy nếu trên trang đó có phần tử "welcome-lightbox"
  if (document.getElementById("welcome-lightbox")) {
    setTimeout(showLightbox, 1500);
  }
});


// --- PHẦN 1B: ĐIỀU KHIỂN LIGHTBOX / MODAL ---
// Hàm hiện Lightbox bằng cách thêm class "show"
function showLightbox() {
  var lightbox = document.getElementById("welcome-lightbox");
  if (lightbox) {
    lightbox.classList.add("show");
  }
}

// Hàm ẩn Lightbox bằng cách xóa class "show"
function closeLightbox() {
  var lightbox = document.getElementById("welcome-lightbox");
  if (lightbox) {
    lightbox.classList.remove("show");
  }
}



// --- PHẦN 2: TÔ SÁNG TRANG HIỆN TẠI TRÊN MENU ---
// Hàm này kiểm tra đường dẫn hiện tại và tô sáng liên kết tương ứng
function highlightCurrentPage() {
  // Lấy tên file hiện tại từ URL
  // Ví dụ: "http://localhost/about.html" -> "about.html"
  var currentPage = window.location.pathname.split("/").pop();

  // Nếu không có tên file (trang chủ), mặc định là "index.html"
  if (currentPage === "" || currentPage === "/") {
    currentPage = "index.html";
  }

  // Tìm tất cả liên kết trong menu
  var navLinks = document.querySelectorAll(".nav-links a");

  // Duyệt qua từng liên kết
  for (var i = 0; i < navLinks.length; i++) {
    var link = navLinks[i];
    var linkHref = link.getAttribute("href");

    // Nếu liên kết trùng với trang hiện tại -> thêm class "active"
    if (linkHref === currentPage) {
      link.classList.add("active");
    }
  }
}


// --- PHẦN 3: HIỆU ỨNG HIỆN DẦN CHO CÁC CARD ---
// Thêm class "fade-in" vào các card để tạo hiệu ứng
function addFadeInEffect() {
  // Tìm tất cả phần tử có class "card"
  var cards = document.querySelectorAll(".card");

  // Thêm hiệu ứng cho từng card với thời gian trễ khác nhau
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    // Mỗi card xuất hiện chậm hơn card trước 0.15 giây
    card.style.animationDelay = (i * 0.15) + "s";
    card.classList.add("fade-in");
  }
}


// --- PHẦN 4: XỬ LÝ FORM LIÊN HỆ ---
// Hàm này chạy khi người dùng nhấn nút "Gửi" trong form
function handleSubmit(event) {
  // Ngăn form gửi đi (vì đây chỉ là demo)
  event.preventDefault();

  // Lấy giá trị từ các ô nhập liệu
  var name = document.getElementById("input-name").value;
  var email = document.getElementById("input-email").value;
  var message = document.getElementById("input-message").value;

  // Kiểm tra xem đã nhập đủ chưa
  if (name === "" || email === "" || message === "") {
    alert("⚠️ Vui lòng điền đầy đủ thông tin!");
    return; // Dừng hàm, không chạy tiếp
  }

  // Hiển thị thông báo thành công
  alert("✅ Cảm ơn " + name + "!\nTin nhắn của bạn đã được ghi nhận.");

  // In thông tin ra console
  console.log("📧 Thông tin liên hệ:");
  console.log("   Tên: " + name);
  console.log("   Email: " + email);
  console.log("   Tin nhắn: " + message);

  // Xóa nội dung form sau khi gửi
  document.getElementById("contact-form").reset();
}


// --- PHẦN 5: ĐẾM SỐ - HIỆU ỨNG TĂNG SỐ ---
// Hàm tạo hiệu ứng số tăng dần (ví dụ: 0 -> 100)
function countUp(elementId, targetNumber, duration) {
  var element = document.getElementById(elementId);
  var startNumber = 0;
  var step = targetNumber / (duration / 30); // Tính bước tăng
  var current = startNumber;

  // setInterval: lặp lại mỗi 30 mili-giây
  var timer = setInterval(function () {
    current = current + step;

    // Khi đạt đến số mục tiêu -> dừng
    if (current >= targetNumber) {
      current = targetNumber;
      clearInterval(timer); // Dừng lặp
    }

    // Cập nhật số hiển thị (làm tròn)
    element.textContent = Math.round(current);
  }, 30);
}


// --- PHẦN 6: ĐỔI CHẾ ĐỘ SÁNG/TỐI ---
// Hàm bật/tắt chế độ tối (dark mode)
function toggleDarkMode() {
  // Toggle: nếu chưa có class thì thêm, nếu có rồi thì bỏ
  document.body.classList.toggle("dark-mode");

  // Kiểm tra trạng thái hiện tại
  var isDark = document.body.classList.contains("dark-mode");

  // Lưu trạng thái vào localStorage (nhớ khi tải lại trang)
  localStorage.setItem("darkMode", isDark);

  // In trạng thái ra console
  if (isDark) {
    console.log("🌙 Đã bật chế độ tối");
  } else {
    console.log("☀️ Đã bật chế độ sáng");
  }
}


// --- PHẦN 7: LỜI CHÀO KHÁCH TRUY CẬP CÁ NHÂN HÓA ---
// Hàm hỏi tên người dùng và hiển thị lời chào ở trang chủ
function checkVisitorName() {
  var greetingBox = document.getElementById("visitor-greeting-box");
  var nameSpan = document.getElementById("visitor-name");
  
  if (!greetingBox || !nameSpan) return;

  // Lấy tên từ localStorage
  var savedName = localStorage.getItem("visitorName");

  if (!savedName) {
    // Nếu chưa có tên, hiển thị hộp thoại prompt để nhập
    var inputName = prompt("Nhập tên của bạn để mình chào nhé:");
    
    // Nếu người dùng nhập và không rỗng
    if (inputName && inputName.trim() !== "") {
      savedName = inputName.trim();
      localStorage.setItem("visitorName", savedName);
    } else {
      savedName = "bạn"; // Giá trị mặc định nếu nhấn Cancel hoặc bỏ trống
    }
  }

  // Cập nhật tên vào thẻ HTML
  nameSpan.textContent = savedName;
  
  // Hiển thị khung lời chào lên trang web
  greetingBox.style.display = "inline-block";
}

// Hàm cho phép đổi tên khi click vào tên hiện tại
function changeVisitorName() {
  var newName = prompt("Nhập tên mới của bạn:");
  if (newName && newName.trim() !== "") {
    newName = newName.trim();
    localStorage.setItem("visitorName", newName);
    
    var nameSpan = document.getElementById("visitor-name");
    if (nameSpan) {
      nameSpan.textContent = newName;
    }
  }
}
