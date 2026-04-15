# Fashion Shop - Run Flow Review

## 1) Chay du an de review

1. Mo terminal tai thu muc goc project.
2. Chay lenh: npm install
3. Chay lenh: npm run dev
4. Mo trinh duyet theo link Vite (thuong la http://localhost:5173)

## 2) Luong tong quat khi app khoi dong

1. Entry app: src/main.jsx
2. Nap cac provider theo thu tu:
   - ThemeProvider
   - AuthProvider
   - ProductProvider
   - CartProvider
3. Router chay o: src/App.jsx
4. Navbar hien thi va dieu huong o: src/components/Navbar/AppNavbar.jsx

## 3) Luong Home -> View Detail -> Add to Cart

1. Route Home truyen vao ProductContainer:
   - src/App.jsx
   - src/components/Products/ProductContainer.jsx
2. Danh sach card san pham:
   - src/components/Products/ProductList.jsx
   - src/components/Products/ProductItem.jsx
3. Modal xem chi tiet san pham:
   - src/components/Products/ProductDetailModal.jsx
4. Hanh dong add to cart:
   - Goi addToCart tu context tai src/context/CartContext.jsx
   - Hook su dung o UI: src/hooks/useCart.js

## 4) Luong Cart + Checkout

1. Trang checkout:
   - src/components/Checkout/CheckoutPage.jsx
2. Bang gio hang, tang giam so luong, xoa item, tinh tong:
   - src/components/Cart/CartSummary.jsx
   - src/context/CartContext.jsx
3. Validate form checkout bang Formik + Yup:
   - src/components/Checkout/CheckoutPage.jsx
4. Submit thanh cong -> route xac nhan:
   - src/components/Checkout/OrderSuccessPage.jsx

## 5) Luong Login / Logout / Bao ve Dashboard

1. Login page:
   - src/components/Auth/LoginPage.jsx
2. Auth logic tai khoan cung admin/admin123 + localStorage:
   - src/context/AuthContext.jsx
3. Route bao ve dashboard:
   - src/components/Auth/ProtectedRoute.jsx
   - src/App.jsx
4. Logout o Navbar:
   - src/components/Navbar/AppNavbar.jsx

## 6) Luong Dashboard CRUD san pham (khong API)

1. Giao dien dashboard:
   - src/components/Dashboard/DashboardPage.jsx
2. CRUD du lieu san pham qua ProductContext:
   - src/context/ProductContext.jsx
3. Du lieu goc local:
   - src/data/ListOfClothes.js
4. Luu state san pham o localStorage:
   - src/context/ProductContext.jsx

## 7) Luong About + Contact

1. About page:
   - src/components/About/AboutPage.jsx
2. Contact page + Formik/Yup validate + submit JSON:
   - src/components/Contact/ContactPage.jsx

## 8) Theme Light / Dark

1. Toggle button tren navbar:
   - src/components/Navbar/AppNavbar.jsx
2. Quan ly theme + localStorage:
   - src/context/ThemeContext.jsx
3. Bien giao dien va responsive:
   - src/index.css
   - src/App.css

## 9) Checklist review nhanh

1. Route co chay dung Home/About/Contact/Checkout/Login/Dashboard khong.
2. Login sai thi bao loi, login dung vao duoc Dashboard.
3. Them/Sua/Xoa san pham tren Dashboard va reload van con du lieu.
4. Add to Cart tren Home, sang Checkout thay dung tong tien.
5. Checkout validate email, phone 10 so, cac field bat buoc.
6. Contact validate va hien JSON sau submit.
7. Theme Light/Dark doi duoc va reload van giu trang thai.
