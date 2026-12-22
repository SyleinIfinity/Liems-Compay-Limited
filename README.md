# Liems Company Limited · liems.io.vn

Website giới thiệu Công ty TNHH Liems, giải pháp hạ tầng đám mây, phát triển ứng dụng và sản phẩm AI Story Studio đang phát triển. Trang tiếng Việt ở `/`, tiếng Anh ở `/en/`. Nội dung được tạo thành HTML tĩnh để công cụ tìm kiếm và người xem có thể đọc ngay.

## Chạy thử

Dùng Node.js 22 hoặc 24. Dự án không có thư viện phải cài từ npm.

- Chạy `npm run build` để xuất website vào `dist/`.
- Chạy `npm run dev` nếu có Python 3 để dựng trang và chạy máy chủ thử nghiệm trên cổng 8000. Dựng lại sau khi sửa tệp.
- Chỉnh nội dung hai ngôn ngữ và email tại `build.mjs`. Chỉnh giao diện tại `public/style.css`, tương tác tại `public/site.js` và hình ảnh tại `public/assets/`. Không sửa trực tiếp thư mục `dist/`.
- Chữ Manrope được lưu kèm giấy phép trong thư mục tài nguyên. Biểu tượng công nghệ từ [Simple Icons](https://simpleicons.org/). Nhãn hiệu thuộc về chủ sở hữu tương ứng. Việc liệt kê công nghệ không thể hiện quan hệ đối tác.

## Trước khi công khai

Xác nhận tên pháp lý, các công nghệ và dịch vụ Liems thực sự cung cấp. Phần hỗ trợ xây dựng nhân vật, dàn ý và theo dõi tính nhất quán là mô tả đề xuất cho AI Story Studio. Hãy đối chiếu cả hai bản ngôn ngữ với kế hoạch thực tế. Hộp thư `admin@liems.io.vn` cần được tạo ở nhà cung cấp email và thử nhận thư từ địa chỉ ngoài công ty. Các nút email mở ứng dụng thư trên thiết bị.

## Triển khai Vercel từ GitHub

1. Đưa mã nguồn trong thư mục dự án lên kho `SyleinIfinity/Liems-Compay-Limited`. Nếu làm trên nhánh làm việc, tạo pull request rồi hợp nhất vào `main` sau khi duyệt. Kiểm tra có `build.mjs`, `public/`, `package.json` và `vercel.json` ở thư mục gốc của kho.
2. Đăng nhập [Vercel](https://vercel.com/new), chọn đội và gói cho phép sử dụng thương mại, chẳng hạn Pro. Chọn **Add New → Project**, kết nối GitHub và **Import** kho trên. Nếu chưa thấy kho, cấp quyền đọc kho cho ứng dụng Vercel trên GitHub.
3. Đặt **Root Directory** là thư mục gốc, **Framework Preset** là **Other**, **Build Command** là `npm run build`, **Output Directory** là `dist`. Cấu hình đã có trong `vercel.json`. Không cần biến môi trường hoặc khóa AWS. Kiểm tra nhánh production là `main`.
4. Chọn **Deploy**. Khi trạng thái là **Ready**, mở URL production do Vercel cấp, kiểm tra cả hai ngôn ngữ và mục sản phẩm. Nếu Vercel báo lỗi, xem **Deployments → Build Logs** trước khi sửa DNS.
5. Các lần đẩy mã tiếp theo lên nhánh production sẽ tạo bản triển khai mới khi tích hợp GitHub đang bật.

## Trỏ liems.io.vn mà vẫn giữ email

1. Trong dự án Vercel mở **Settings → Domains**, thêm `liems.io.vn` vào Production. Nếu muốn dùng cả `www.liems.io.vn`, thêm tên đó và chọn chuyển hướng vĩnh viễn về `https://liems.io.vn`. Chỉ đặt một chiều chuyển hướng.
2. Ở nhà cung cấp đang quản lý DNS có thẩm quyền của `liems.io.vn`, sao lưu danh sách bản ghi. Nếu đang dùng Cloudflare, chỉnh DNS tại Cloudflare. Không cần chuyển nameserver chỉ để trỏ web.
3. Sao chép **đúng** loại, tên và giá trị do Vercel hiển thị cho từng tên miền. Mẫu bên dưới giả định vùng DNS là `liems.io.vn`. Nếu bảng điều khiển yêu cầu tên đầy đủ, nhập tên theo quy ước của nhà cung cấp, tránh lặp đuôi tên miền.

| Tên miền | Loại thường gặp | Tên bản ghi | Giá trị |
| --- | --- | --- | --- |
| liems.io.vn | A | @ hoặc để trống | IP Vercel đề xuất cho tên miền gốc |
| www.liems.io.vn | CNAME | www | Đích CNAME Vercel cấp cho www |
| Xác minh sở hữu nếu được yêu cầu | TXT | Theo Vercel | Chuỗi xác minh Vercel cấp |

4. Chỉ thay bản ghi web A, AAAA hoặc CNAME cũ xung đột tại đúng tên cần trỏ. Giữ nguyên MX, SPF, DKIM, DMARC và bản ghi xác minh khác. Nếu MX đang trỏ chính tên miền gốc, xử lý đích máy chủ email với nhà cung cấp thư trước khi thay IP gốc. Với Cloudflare, có thể để bản ghi web ở chế độ **DNS only** trong lúc xác minh.
5. Chờ cập nhật theo TTL, sau đó kiểm tra **Valid Configuration** ở Vercel và chứng chỉ HTTPS được cấp. Thử mở trang trong cửa sổ riêng tư, không yêu cầu đăng nhập. Nếu gặp lỗi, đối chiếu DNS thực tế với giá trị trong Vercel và kiểm tra chuyển hướng, CAA hoặc bảo vệ truy cập Production.

```sh
dig +short A liems.io.vn
dig +short CNAME www.liems.io.vn
dig +short MX liems.io.vn
curl -IL https://liems.io.vn/
curl -IL https://liems.io.vn/en/
curl -IL https://www.liems.io.vn/
```

Hai đường dẫn chính cần trả về HTTP 200 ở cuối chuỗi. Chỉ kiểm tra www nếu đã cấu hình. Thử gửi và nhận thư lần nữa. Tham khảo [tài liệu tên miền của Vercel](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## Chuẩn bị AWS Activate

- Đối chiếu tiêu chí đang áp dụng tại [AWS Activate Credits](https://aws.amazon.com/startups/credits) và [AWS Startups FAQ](https://aws.amazon.com/startups/faq). Trang web chỉ là một phần của hồ sơ. AWS quyết định cấp tín dụng.
- Dùng thông tin nhất quán trên website, hồ sơ doanh nghiệp, email tên miền và tài khoản AWS. Kiểm tra tuổi công ty, giai đoạn gọi vốn, lịch sử nhận tín dụng, loại tài khoản và điều kiện của gói đang nộp. Với gói qua Activate Provider, kiểm tra yêu cầu mã tổ chức từ đơn vị hỗ trợ.
- Cung cấp trang công khai `https://liems.io.vn/en/` và mục `https://liems.io.vn/en/#product` khi cần mô tả sản phẩm. Nêu đúng tình trạng đang phát triển, khách hàng mục tiêu, vấn đề của họ, tính năng thực tế và kế hoạch dùng AWS. Nêu rõ đâu là phần mềm do Liems sở hữu, đâu là dịch vụ làm cho khách hàng. Đối chiếu các giới hạn của AWS với mô hình kinh doanh thực tế nếu hoạt động chủ yếu là tư vấn hoặc gia công.
- Không tự nhận là đối tác AWS, đã được duyệt, có khách hàng hoặc đã ra mắt nếu chưa đúng. Không lưu thông tin thanh toán, khóa truy cập hay mã xác minh trong kho mã.
