# Portfolio — Lê Minh Thuận

Trang giới thiệu dự án để gửi nhà tuyển dụng: **https://thuanlebs.github.io**

Trang tĩnh thuần HTML/CSS/JS, không cần build. Sửa file, commit lên nhánh `main`, khoảng 1 phút sau GitHub Pages tự cập nhật.

## Sửa nội dung ở đâu

| Muốn đổi                                                      | Sửa file                     | Tìm                                                     |
| ------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------- |
| Dự án (tên, mô tả, gạch đầu dòng, công nghệ, link repo)       | `data.js`                    | `const P=[`                                             |
| 4 con số ở đầu trang                                          | `data.js`                    | `const specs=`                                          |
| Biểu đồ nghiên cứu                                            | `data.js`                    | `const meters=`                                         |
| Kinh nghiệm, học vấn                                          | `data.js`                    | `const tl=`                                             |
| Kỹ năng                                                       | `data.js`                    | `const skills=`                                         |
| Chứng chỉ (ảnh + PDF)                                         | `data.js` + thư mục `certs/` | `const certs`                                           |
| Các vai trò chạy chữ "Tôi là …"                               | `data.js`                    | `const roles=`                                          |
| Lời giới thiệu, dòng trạng thái, tiêu đề các phần, chân trang | `index.html`                 | tìm theo chữ đang hiện trên trang                       |
| Con số 90% to ở phần nghiên cứu                               | `index.html`                 | `id="drop"` và `countUp($('drop'),90)`                  |
| Màu sắc                                                       | `index.html`                 | `:root{` ở đầu thẻ `<style>` (`--acc` là màu cam chính) |

### Thêm một dự án

Chép một khối `{ ... },` trong `const P=[` rồi sửa:

```js
{cat:'web', ic:'code', feat:0, name:'Tên dự án', year:'2026', st:'Trạng thái', priv:0, repo:'ten-repo',
 sum:'Một câu mô tả dự án.',
 pts:['Điểm nổi bật 1','Điểm nổi bật 2'],
 tags:['React','Node.js']},
```

- `cat`: `'ai'`, `'web'` hoặc `'data'` (quyết định nằm ở nút lọc nào)
- `ic`: biểu tượng: `search`, `box`, `chart`, `car`, `grid`, `db`, `bed`, `cart`, `code`
- `feat:1` gắn nhãn **Nổi bật**
<!-- - `priv:1` ẩn link và ghi "Riêng tư · demo khi phỏng vấn"; khi chuyển repo sang Public thì đổi thành `priv:0` -->

> Giữ đúng dấu phẩy giữa các khối và nháy đơn `'...'` quanh chữ. Nếu trang bị trắng sau khi sửa, thường là thiếu dấu phẩy hoặc nháy.

## Sửa nhanh trên web

Mở file trên github.com → bấm biểu tượng bút chì → sửa → **Commit changes**.

## Xem thử trên máy

Mở `index.html` bằng trình duyệt, hoặc chạy:

```bash
python -m http.server 8000
# mở http://localhost:8000
```

## Tính năng

- Mạng nút dữ liệu chuyển động ở phần đầu, phản ứng theo chuột
- Chữ tự gõ, số đếm dần, thanh đo chạy khi cuộn tới
- Thẻ dự án nghiêng 3D và có vệt sáng theo chuột, lọc theo nhóm
- Chế độ **Trình chiếu** toàn màn hình (phím ← → để chuyển, Esc để thoát), dùng khi phỏng vấn
- Hiển thị tốt trên điện thoại; tự tắt hiệu ứng nếu máy bật "giảm chuyển động"
