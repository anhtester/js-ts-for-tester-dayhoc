# JavaScript & TypeScript cơ bản cho Tester

Code mẫu cho khóa học **JS/TS cho Tester** của Anh Tester. Mỗi thư mục `bai-xx-...` là một bài học, các file đánh số theo thứ tự học, ví dụ gắn với công việc kiểm thử hằng ngày (dữ liệu test, retry, báo cáo login, Page Object...).

## Yêu cầu

- [Node.js](https://nodejs.org/) bản LTS (18 trở lên)
- VS Code (khuyến nghị)
- Git

Kiểm tra cài đặt:

```powershell
node -v
```

## Bắt đầu

```powershell
git clone https://github.com/anhtester/js-ts-for-tester-dayhoc.git
```

```powershell
cd js-ts-for-tester-dayhoc
```

Chạy một file bất kỳ từ thư mục gốc:

```powershell
node bai-02-bien-kieudulieu-toantu/01-khai-bao-bien.js
```

## Nội dung các bài

| Bài | Thư mục | Nội dung chính |
|---|---|---|
| 1 | [`bai-01-cai-dat`](bai-01-cai-dat) | Cài đặt môi trường, chạy file JS đầu tiên |
| 2 | [`bai-02-bien-kieudulieu-toantu`](bai-02-bien-kieudulieu-toantu) | `let` / `const`, kiểu dữ liệu, xử lý chuỗi, ép kiểu, toán tử số học / so sánh / logic, ví dụ TypeScript (`retry.ts`) |
| 3 | [`bai-03-dieu-kien`](bai-03-dieu-kien) | `if...else`, toán tử 3 ngôi, giá trị mặc định, `switch...case` |
| 4 | [`bai-04-vong-lap-mang`](bai-04-vong-lap-mang) | `for`, `while`, `break` / `continue`, mảng, `for...of`, `forEach`, `for...in`, `map` / `filter` / `find`... Có bài tập và đáp án (xem [README riêng](bai-04-vong-lap-mang/README.md)) |
| 5 | [`bai-05-object-json`](bai-05-object-json) | Object, thêm / sửa / xóa thuộc tính, object lồng nhau, mảng object, JSON và đọc file JSON |
| 6 | [`bai-06-ham-phuong-thuc`](bai-06-ham-phuong-thuc) | Khai báo hàm, tham số, `return`, tham số mặc định, callback |
| 7 | [`bai-07-hoc-git`](bai-07-hoc-git) | Thực hành Git với dữ liệu test mẫu |
| 8 | [`bai-08-class-kethua`](bai-08-class-kethua) | `class`, `constructor`, kế thừa, `import` / `export`, mô hình Page Object (`pom/`) |

## Ghi chú

- **Bài 8** dùng ES Module (`import` / `export`) nhờ file `bai-08-class-kethua/package.json` có `"type": "module"`. Các bài còn lại chạy theo CommonJS mặc định.
- **File TypeScript** (`.ts`) dùng để minh họa khai báo kiểu. Node.js 22.6 trở lên chạy được trực tiếp:

  ```powershell
  node bai-02-bien-kieudulieu-toantu/retry.ts
  ```

  Bản Node cũ hơn thì dùng `npx tsx <file>.ts`.
- Một số file **cố ý có lỗi** để học viên tìm và sửa (ví dụ `bai-04-vong-lap-mang/bt3-duyet-code.js`), đáp án nằm trong thư mục `dap-an/`.

## Tác giả

**Anh Tester** – [anhtester.com](https://anhtester.com)
