# 🏛️ PATINA LEATHER ARCHIVE — EDITORIAL DESIGN SYSTEM
> **Phiên bản:** 2.0.0 (Standardized Token Architecture)  
> **Phong cách:** Saint Laurent Runway & Swiss Grid (Monochrome · Zero Border-Radius · Centralized Tokens)  
> **Lĩnh vực:** Thời trang áo khoác da cao cấp (Leather Outerwear, Trucker, Biker, Shearling, Suede)

---

## 1. Triết lý Thiết kế Cốt lõi (Core Philosophy)

1. **Hiệu ứng Triển lãm Tranh (Art Gallery Effect):**
   * Nền tảng giao diện chỉ dùng duy nhất **2 màu Đen & Trắng** cùng các đường kẻ lưới sắc sảo.
   * Giao diện đóng vai trò là một "phòng trưng bày" tĩnh lặng, để **màu sắc thật, chất da dầu sáp, vân da tự nhiên và ánh kim loại của cúc áo** trở thành ngôi sao thu hút trọn vẹn thị giác.
2. **Kỷ luật Góc vuông Tuyệt đối (Strict Zero Border-Radius):**
   * Nói **KHÔNG** với mọi kiểu bo góc (`rounded-none` = 0px xuyên suốt 100% dự án).
   * Tôn vinh hình học kiến trúc may đo: Các ve áo nhọn, đường chỉ trần thẳng tắp và miếng da cắt vát dứt khoát.
3. **Typography là Kiến trúc (Typography as Architecture):**
   * Tiêu đề và Logo sử dụng chữ in hoa với khoảng dãn cách chữ rộng (*wide tracking*), đem lại cảm giác đắt tiền, xa xỉ và trường tồn.
   * Toàn bộ website sử dụng cặp font song hành:
     - **Font Serif:** `Cormorant Garamond` (Tiêu đề, tên sản phẩm, narrative nghệ thuật).
     - **Font Sans:** `Plus Jakarta Sans` (Nội dung, nút bấm, thông số kỹ thuật, metadata, giá tiền).

---

## 2. Hệ thống Design Tokens Tập trung (Single Source of Truth)

### 🎨 Bảng Màu (Color Tokens)
Quản lý tập trung tại `tailwind.config.js`, `src/index.css` và `src/styles/tokens.js`:

| Token Name | Tailwind Class | Mã HEX | Công dụng |
| :--- | :--- | :--- | :--- |
| `pure-white` | `bg-pure-white` / `text-pure-white` | `#FFFFFF` | Nền canvas chính, nền card, icon |
| `pure-black` | `bg-pure-black` / `text-pure-black` | `#000000` | Màu chữ chính, khối nút Monolith, viền |
| `off-white` | `bg-off-white` | `#F9F9F9` | Nền phụ cho Section 03 |
| `studio-gray` | `bg-studio-gray` | `#F7F7F7` | Nền frame studio lookbook cho áo da |
| `hairline` | `border-hairline` | `#E5E5E5` | Viền tóc 1px phân tách section |
| `dark-border` | `border-dark-border` | `#1A1A1A` | Viền tối trên nền đen |
| `muted-text` | `text-muted-text` | `#737373` | Màu chữ phụ, chú thích chất liệu |

---

### 📏 Khoảng cách & Kích thước (Layout & Spacing Tokens)

| Token Name | Tailwind Class / Variable | Giá trị | Ứng dụng |
| :--- | :--- | :--- | :--- |
| `max-w-luxury` | `.container-luxury` | `1750px` | Khung hiển thị rộng chuẩn luxury cho Header, Hero, Section 03 |
| `max-w-editorial` | `.container-editorial` | `56rem` (896px) | Khung đọc trung tâm cho phần Atelier (Section 04) |
| `section-padding` | `.section-padding` | `py-28 sm:py-36` | Khoảng đệm dọc chuẩn cho các section toàn trang |

---

### 🔤 Dãn cách chữ (Letter Spacing Tokens)

| Token | Tailwind Class | Giá trị | Ứng dụng |
| :--- | :--- | :--- | :--- |
| `editorial` | `tracking-editorial` | `0.15em` | Tiêu đề serif nghệ thuật, tên sản phẩm |
| `luxury` | `tracking-luxury` | `0.20em` | Navigation menu, nút bấm, phụ đề |
| `spacious` | `tracking-spacious` | `0.25em` | Thẻ tag, nút khối đen, nhãn phân loại |
| `monumental` | `tracking-monumental` | `0.35em` | Wordmark logo, tem Atelier, thông số mùa BST |

---

### 🌫️ Đổ bóng (Elevation & Shadows)

| Token | Tailwind Class | Giá trị | Ứng dụng |
| :--- | :--- | :--- | :--- |
| `luxury-dropdown` | `shadow-luxury-dropdown` | `0 16px 36px rgba(0,0,0,0.12)` | Menu dropdown Shop thả lơ lửng |
| `glow-white` | `shadow-glow-white` | `0 0 10px rgba(255,255,255,0.7)` | Tia quét laser trong phần intro |
| `tag-dark` | `shadow-tag-dark` | `0 4px 10px rgba(0,0,0,0.8)` | Thẻ giá da treo trên sào 3D |

---

## 3. Hệ thống Reusable Component Classes (`@layer components`)

Được định nghĩa tại [src/index.css](file:///c:/Users/Admin/Desktop/Patina%20Web/src/index.css) để tránh lặp code:

```css
/* Layout Containers */
.container-luxury    /* max-w-[1750px] mx-auto px-6 sm:px-10 lg:px-14 */
.container-editorial /* max-w-4xl mx-auto px-6 text-center */
.section-padding     /* py-28 sm:py-36 */

/* Nút bấm High-Fashion */
.btn-hairline-light  /* Nút viền 1px đen, hover đảo nền đen chữ trắng */
.btn-hairline-dark   /* Nút viền 1px trắng, hover đảo nền trắng chữ đen */
.btn-monolith-black  /* Khối nút đen đặc sắc lẹm, chữ trắng tracking-spacious */
.btn-monolith-white  /* Khối nút trắng đặc sắc lẹm, chữ đen */

/* Typography Headlines */
.heading-hero        /* Tiêu đề Hero h1 serif */
.heading-editorial-xl/* Tiêu đề h2 cực đại Atelier */
.heading-editorial-lg/* Tiêu đề h2 Section 03 */
.heading-editorial-md/* Tiêu đề tên áo h3 */
.body-editorial      /* Đoạn văn mô tả nghệ nhân */
.label-eyebrow       /* Thẻ tag chữ nhỏ trên cùng */

/* Micro-interactions */
.nav-underline       /* Thanh gạch chân trượt mượt mà khi hover link */
```

---

## 4. Reusable UI React Components

- `<Container variant="luxury | editorial">`: Đóng gói logic container chuẩn responsive.
- `<Button variant="monolith-black | monolith-white | hairline-light | hairline-dark">`: Đóng gói các phom dáng nút bấm chuẩn xác, hỗ trợ cả thẻ `<button>` lẫn thẻ `<a>` (thông qua prop `as="a"`).

---

## 5. Quy tắc Vàng Duy trì (Maintenance Rules)

1. **Tuyệt đối không dùng giá trị arbitrary lặp lại:** Không tự ý viết `px-6 sm:px-10 lg:px-14` hay `max-w-[1750px]`, thay vào đó hãy sử dụng class `.container-luxury` hoặc component `<Container>`.
2. **Không tự ý viết lại style button:** Sử dụng `.btn-monolith-*` hoặc `.btn-hairline-*`.
3. **Khi cần thay đổi khoảng cách hoặc kích thước:** Chỉ cần điều chỉnh token tại `tailwind.config.js` hoặc `src/index.css`, toàn bộ website sẽ tự động cập nhật đồng bộ.
