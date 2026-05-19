# Dự Án Kiểm Thử Tự Động Giao Diện

## Giới thiệu

Đây là dự án kiểm thử tự động được thực hiện cho môn **Kiểm định phần mềm** với đề tài:

> **"Kiểm thử Tự động hóa giao diện thế hệ mới"**

Dự án sử dụng:
- Playwright
- JavaScript
- Node.js

để thực hiện kiểm thử tự động cho website.

---

# Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| Playwright | Framework kiểm thử tự động |
| JavaScript | Ngôn ngữ viết testcase |
| Node.js | Môi trường chạy JavaScript |
| VS Code | Trình soạn thảo code |

---

# Cấu trúc project

```text
automation-testing/
│
├── tests/
│   ├── login.spec.js
│   ├── search.spec.js
│   └── cart.spec.js
│
├── playwright-report/
├── test-results/
├── package.json
├── playwright.config.js
└── README.md
```

---

# Các chức năng kiểm thử

## 1. Login Test

### Mục tiêu
Kiểm tra chức năng đăng nhập hệ thống.

### Các bước thực hiện
1. Mở website
2. Nhập username
3. Nhập password
4. Nhấn nút Login
5. Kiểm tra đăng nhập thành công

### Kết quả mong đợi
Người dùng được chuyển sang trang sản phẩm.

---

## 2. Search / Filter Test

### Mục tiêu
Kiểm tra chức năng tìm kiếm / lọc sản phẩm.

### Các bước thực hiện
1. Đăng nhập hệ thống
2. Chọn bộ lọc sản phẩm
3. Kiểm tra danh sách sản phẩm hiển thị

### Kết quả mong đợi
Sản phẩm được hiển thị đúng theo bộ lọc.

---

## 3. Add To Cart Test

### Mục tiêu
Kiểm tra chức năng thêm sản phẩm vào giỏ hàng.

### Các bước thực hiện
1. Đăng nhập hệ thống
2. Thêm sản phẩm vào giỏ hàng
3. Mở giỏ hàng
4. Kiểm tra sản phẩm tồn tại trong giỏ

### Kết quả mong đợi
Sản phẩm được thêm thành công vào giỏ hàng.

---

# Website kiểm thử

Website sử dụng để kiểm thử:

https://www.saucedemo.com

## Tài khoản kiểm thử

```text
Username: standard_user
Password: secret_sauce
```

---

# Hướng dẫn cài đặt

## Bước 1: Cài Node.js

Tải và cài đặt Node.js tại:

https://nodejs.org

---

## Bước 2: Cài thư viện cho project

Mở terminal trong thư mục project và chạy:

```bash
npm install
```

---

# Hướng dẫn chạy kiểm thử

## Chạy toàn bộ testcase

```bash
npx playwright test
```

---

# Chạy từng testcase riêng lẻ

## Login Test

```bash
npx playwright test login.spec.js
```

## Search Test

```bash
npx playwright test search.spec.js
```

## Add Cart Test

```bash
npx playwright test cart.spec.js
```

---

# Xem báo cáo kiểm thử

Sau khi chạy testcase:

```bash
npx playwright show-report
```

Báo cáo HTML sẽ hiển thị:
- Trạng thái Passed / Failed
- Thời gian chạy
- Browser sử dụng
- Screenshot lỗi (nếu có)

---

# Assertions sử dụng

Project sử dụng các assertions của Playwright như:

```javascript
await expect(page).toHaveURL(/inventory/);
```

```javascript
await expect(locator).toBeVisible();
```

```javascript
await expect(locator).toContainText();
```

---

# Kết quả đạt được

Dự án đã thực hiện thành công:
- Setup môi trường automation testing
- Viết testcase tự động
- Kiểm tra Login
- Kiểm tra Search / Filter
- Kiểm tra Add To Cart
- Sinh báo cáo HTML
- Upload source code lên GitHub

---

# Tác giả

- Sinh viên thực hiện: Lê Minh Long
- Môn học: Kiểm định phần mềm
- Đề tài: Kiểm thử Tự động hóa giao diện thế hệ mới

---

# Kết luận

Dự án đã áp dụng thành công Playwright để thực hiện kiểm thử giao diện tự động.

Automation Testing giúp:
- Tăng tốc độ kiểm thử
- Giảm lỗi thủ công
- Tăng độ chính xác
- Dễ tái sử dụng testcase
- Nâng cao chất lượng phần mềm