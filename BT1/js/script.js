
/* ==============================
   1. MENU ĐIỀU HƯỚNG
================================= */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");
});

// Đóng menu sau khi chọn một mục
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
    });
});


/* ==============================
   2. TĂNG GIẢM SỐ LƯỢNG
================================= */

document.querySelectorAll(".product-card").forEach(card => {

    const minusBtn = card.querySelector(".minus");
    const plusBtn = card.querySelector(".plus");
    const quantityInput = card.querySelector(".quantity-input");

    minusBtn.addEventListener("click", function () {

        let quantity = parseInt(quantityInput.value) || 1;

        if (quantity > 1) {
            quantity--;
        }

        quantityInput.value = quantity;
    });

    plusBtn.addEventListener("click", function () {

        let quantity = parseInt(quantityInput.value) || 1;

        quantityInput.value = quantity + 1;
    });

    quantityInput.addEventListener("change", function () {

        let quantity = parseInt(quantityInput.value);

        if (isNaN(quantity) || quantity < 1) {
            quantityInput.value = 1;
        } else {
            quantityInput.value = Math.floor(quantity);
        }
    });
});


/* ==============================
   3. GIỎ HÀNG
================================= */

let cart = [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// Định dạng tiền Việt Nam
function formatMoney(amount) {

    return amount.toLocaleString("vi-VN") + "đ";
}


// Thêm sản phẩm vào giỏ hàng
document.querySelectorAll(".order-btn").forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.name;
        const productPrice = Number(this.dataset.price);

        const quantityInput = this.closest(".product-card")
            .querySelector(".quantity-input");

        const quantity = Math.max(
            1,
            parseInt(quantityInput.value) || 1
        );

        // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity += quantity;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: quantity
            });

        }

        // Đưa số lượng về 1 sau khi đặt món
        quantityInput.value = 1;

        renderCart();

        alert("Đã thêm " + productName + " vào giỏ hàng!");
    });

});


// Hiển thị giỏ hàng
function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Chưa có sản phẩm nào.</p>';

    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const div = document.createElement("div");

        div.className = "cart-item";

        const name = document.createElement("span");

        name.textContent =
            item.name + " x " + item.quantity;

        const price = document.createElement("strong");

        price.textContent = formatMoney(itemTotal);

        const removeBtn = document.createElement("button");

        removeBtn.textContent = "Xóa";

        removeBtn.addEventListener("click", function () {

            cart.splice(index, 1);

            renderCart();

        });

        div.appendChild(name);
        div.appendChild(price);
        div.appendChild(removeBtn);

        cartItems.appendChild(div);

    });

    cartTotal.textContent = formatMoney(total);

}


// Xác nhận đặt món
document.getElementById("checkoutBtn")
    .addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Giỏ hàng của bạn đang trống!");

            return;
        }

        let message = "ĐẶT MÓN THÀNH CÔNG!\n\n";

        let total = 0;

        cart.forEach(item => {

            const itemTotal = item.price * item.quantity;

            total += itemTotal;

            message +=
                item.name +
                " x " +
                item.quantity +
                " = " +
                formatMoney(itemTotal) +
                "\n";

        });

        message += "\nTổng tiền: " + formatMoney(total);

        alert(message);

        cart = [];

        renderCart();

    });


/* ==============================
   4. CHỨC NĂNG ĐẶT BÀN
================================= */

const bookingForm = document.getElementById("bookingForm");

const bookingDate = document.getElementById("bookingDate");

// Không cho chọn ngày trong quá khứ
const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;


bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Lấy dữ liệu từ form
    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const date = document.getElementById("bookingDate").value;

    const time = document.getElementById("bookingTime").value;

    const guests = document.getElementById("guestNumber").value;

    const note = document.getElementById("bookingNote").value.trim();

    // Kiểm tra dữ liệu
    if (!name || !phone || !date || !time || !guests) {

        alert("Vui lòng nhập đầy đủ thông tin!");

        return;
    }

    if (date < localToday) {

        alert("Ngày đặt bàn không được ở trong quá khứ!");

        return;
    }

    // Hiển thị thông tin đặt bàn
    alert(
        "ĐẶT BÀN THÀNH CÔNG!\n\n" +
        "Họ tên: " + name + "\n" +
        "Số điện thoại: " + phone + "\n" +
        "Ngày đặt: " + date + "\n" +
        "Giờ đặt: " + time + "\n" +
        "Số lượng khách: " + guests + "\n" +
        "Ghi chú: " + (note || "Không có")
    );

    bookingForm.reset();

    bookingDate.min = localToday;

});
