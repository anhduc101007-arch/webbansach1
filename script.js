// MUA SÁCH

function buyBook(bookName, price) {
    // Thêm sản phẩm vào mảng dưới dạng đối tượng (gồm tên và giá)
    cart.push({ name: bookName, price: price });

    // Cập nhật số lượng hiển thị trên icon giỏ hàng ở Header
    document.getElementById("cart-count").innerText = cart.length;

    alert("Đã thêm '" + bookName + "' vào giỏ hàng thành công!");
}

// TÌM KIẾM

function searchBook() {
  let input = document.getElementById("searchInput").value.toLowerCase();

  let books = document.querySelectorAll(".card");

  books.forEach(function (book) {
    let title = book.querySelector(".book-name").innerText.toLowerCase();

    if (title.includes(input)) {
      book.style.display = "block";
    } else {
      book.style.display = "none";
    }
  });
}

// AUTO SLIDE BANNER

let colors = [
  "linear-gradient(135deg,#ffb300,#ff7043)",
  "linear-gradient(135deg,#42a5f5,#7e57c2)",
  "linear-gradient(135deg,#66bb6a,#26c6da)",
];

let current = 0;

setInterval(function () {
  current++;

  if (current >= colors.length) {
    current = 0;
  }

  document.querySelector(".banner-left").style.background = colors[current];
}, 3000);

// --- LOGIC GIỎ HÀNG NÂNG CẤP ---
let cart = []; // Mảng lưu trữ các sản phẩm thay vì chỉ đếm số lượng

function buyBook(bookName, price) {
    // Thêm sản phẩm vào mảng dưới dạng đối tượng (gồm tên và giá)
    cart.push({ name: bookName, price: price });

    // Cập nhật số lượng hiển thị trên icon giỏ hàng ở Header
    document.getElementById("cart-count").innerText = cart.length;

    alert("Đã thêm '" + bookName + "' vào giỏ hàng thành công!");
}

function viewCart() {
    renderCart(); // Cập nhật danh sách trước
    document.getElementById("cart-modal").classList.remove("hidden"); // Mở giao diện
}

function closeCart() {
    document.getElementById("cart-modal").classList.add("hidden");
}

function renderCart() {
    let cartContainer = document.getElementById("cart-items-list");
    let totalContainer = document.getElementById("cart-total");
    let html = "";
    let total = 0;

    if (cart.length === 0) {
        html = "<p style='padding: 20px; color: #888;'>Giỏ hàng đang trống</p>";
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            html += `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${item.price.toLocaleString()}đ</div>
          </div>
          <span class="remove-btn" onclick="removeFromCart(${index})">&times;</span>
        </div>
      `;
        });
    }

    cartContainer.innerHTML = html;
    totalContainer.innerText = total.toLocaleString() + "đ";
}

function removeFromCart(index) {
    cart.splice(index, 1); // Xóa sản phẩm khỏi mảng
    document.getElementById("cart-count").innerText = cart.length;
    renderCart(); // Cập nhật lại giao diện giỏ hàng
}

// --- 2. LOGIC THÔNG BÁO ---
function toggleNoti() {
  let notiBox = document.getElementById("noti-box");
  notiBox.classList.toggle("hidden");
}

// --- 3. LOGIC ĐĂNG NHẬP ---
function openLogin() {
  document.getElementById("login-modal").classList.remove("hidden");
}

function closeLogin() {
  document.getElementById("login-modal").classList.add("hidden");
}

// Cập nhật logic đóng modal khi click ra ngoài
window.onclick = function (event) {
    let loginModal = document.getElementById("login-modal");
    let cartModal = document.getElementById("cart-modal");

    if (event.target == loginModal) {
        closeLogin();
    }
    if (event.target == cartModal) {
        closeCart();
    }
};
// LỌC SÁCH THEO DANH MỤC
function filterBooks(category) {
  let books = document.querySelectorAll(".card");

  books.forEach(function (book) {
    // Lấy chuỗi danh mục (ví dụ: "cntt flash-sale")
    let bookCategories = book.getAttribute("data-category");

    if (category === "all" || bookCategories.includes(category)) {
      book.style.display = "block";
    } else {
      book.style.display = "none";
    }
  });
}
