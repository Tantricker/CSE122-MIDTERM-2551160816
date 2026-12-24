// Bài thi CSE122

// Giỏ hàng: mỗi phần tử là { id, name, price, img, qty }
let cart = [];

const cartBody = document.getElementById('cartBody');
const form = document.getElementById('checkoutForm');
const message = document.getElementById('formMessage');

// 699000 -> "699.000 đ"
function formatMoney(value) {
    return value.toLocaleString('vi-VN') + ' đ';
}

// Vẽ lại bảng, tổng tiền và số lượng trên header từ mảng cart
function renderCart() {
    if (cart.length === 0) {
        cartBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Giỏ hàng đang trống.</td></tr>';
    } else {
        cartBody.innerHTML = cart.map(item => `
            <tr>
                <td><div class="item-name"><img src="${item.img}" alt="${item.name}">${item.name}</div></td>
                <td>${formatMoney(item.price)}</td>
                <td>
                    <div class="qty">
                        <button type="button" data-action="minus" data-id="${item.id}" aria-label="Giảm số tháng">−</button>
                        <span>${item.qty}</span>
                        <button type="button" data-action="plus" data-id="${item.id}" aria-label="Tăng số tháng">+</button>
                    </div>
                </td>
                <td class="subtotal">${formatMoney(item.price * item.qty)}</td>
                <td><button type="button" class="remove-btn" data-action="remove" data-id="${item.id}">Xóa</button></td>
            </tr>`).join('');
    }

    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    document.getElementById('cartCount').textContent = count;
    document.getElementById('grandTotal').textContent = formatMoney(total);
}

// Thêm vào giỏ: đã có thì tăng số tháng
document.querySelectorAll('.add-btn').forEach(button => {
    button.addEventListener('click', () => {
        const { id, name, price, img } = button.dataset;
        const found = cart.find(item => item.id === id);
        if (found) {
            found.qty++;
        } else {
            cart.push({ id, name, price: Number(price), img, qty: 1 });
        }
        message.innerHTML = '';
        renderCart();
    });
});

// Nút + / − / Xóa (ủy quyền sự kiện vì các dòng được tạo động)
cartBody.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const { action, id } = button.dataset;
    const item = cart.find(product => product.id === id);

    if (action === 'plus') item.qty++;
    if (action === 'minus' && item.qty > 1) item.qty--;
    if (action === 'remove') cart = cart.filter(product => product.id !== id);
    message.innerHTML = '';
    renderCart();
});

document.getElementById('clearCart').addEventListener('click', () => {
    cart = [];
    message.innerHTML = '';
    renderCart();
});

// Kiểm tra form
function setValid(input, isValid) {
    input.classList.toggle('is-invalid', !isValid);
    return isValid;
}

form.addEventListener('submit', event => {
    event.preventDefault(); // không gửi dữ liệu ra ngoài

    const nameOk = setValid(form.fullName, form.fullName.value.trim() !== '');
    const emailOk = setValid(form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()));
    const phoneOk = setValid(form.phone, /^\d{10}$/.test(form.phone.value.trim()));

    if (!nameOk || !emailOk || !phoneOk) {
        message.innerHTML = '';
    } else if (cart.length === 0) {
        message.innerHTML = '<div class="alert alert-warning mb-0">Giỏ hàng đang trống. Hãy chọn ít nhất một gói tập.</div>';
    } else {
        message.innerHTML = '<div class="alert alert-success mb-0">Đăng ký thành công! FitLife sẽ liên hệ với bạn.</div>';
        form.reset();
    }
});

// Xóa báo lỗi khi người dùng nhập lại
form.addEventListener('input', event => event.target.classList.remove('is-invalid'));

// Tô đậm mục menu đang chọn
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(other => other.classList.toggle('active', other === link));
    });
});

renderCart();
