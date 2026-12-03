# Ứng dụng Ôn thi Tiếng Anh 1 (ENG0001) - Đại học Tây Bắc

Hệ thống web tĩnh (HTML/CSS/JS thuần, chạy trực tiếp không cần cài đặt server) giúp ôn tập học phần **Tiếng Anh 1 (ENG0001)** bám sát đề cương chuẩn đầu ra và đề minh họa.

## 1. Cấu trúc thư mục

```text
├── index.html          # Giao diện chính & logic xử lý (Lý thuyết, Bài tập, Kiểm tra)
├── style.css           # Định dạng giao diện, tối ưu hiển thị trên máy tính & điện thoại
├── data-lythuyet.js    # Dữ liệu lý thuyết tóm tắt, ví dụ thực tế & câu hỏi Active Recall
├── data-cauhoi.js      # Ngân hàng câu hỏi trắc nghiệm & điền từ (đã lọc trùng)
└── README.md           # Tài liệu hướng dẫn sử dụng và cập nhật dữ liệu
```

## 2. Tính năng nổi bật

1. **Lý thuyết & Active Recall (`data-lythuyet.js`):**
   - Tóm tắt công thức trọng tâm: Cấu trúc đề thi, Quy tắc phát âm đuôi `-s/-es`, Cụm động từ cố định, 7 chuyên đề ngữ pháp cơ bản, 3 bẫy tìm lỗi sai kinh điển, Trật tự sắp xếp câu và Giao tiếp.
   - Tích hợp ô nhập kiểm tra trí nhớ chủ động (**Active Recall**) ngay dưới mỗi bài học.
2. **Luyện tập Trắc nghiệm & Câu hỏi Điền từ (`data-cauhoi.js`):**
   - Hỗ trợ đồng thời **2 định dạng câu hỏi**:
     - `type: "mcq"`: Trắc nghiệm 3-4 lựa chọn, chấm điểm và giải thích ngay lập tức.
     - `type: "fill"`: Câu hỏi điền từ vào chỗ trống, sửa lỗi sai bằng cách gõ từ đúng, sắp xếp câu hoàn chỉnh và hoàn thành hội thoại.
   - Có bộ lọc theo **Chuyên đề** và theo **Dạng câu hỏi** (Tất cả / Chỉ trắc nghiệm / Chỉ điền từ), kèm nút trộn ngẫu nhiên.
3. **Thi thử tính giờ (Mock Exam):**
   - Rút ngẫu nhiên đề thi tổng hợp cả trắc nghiệm và điền từ, đếm ngược thời gian, tự động chấm thang điểm 10 và hiển thị giải thích chi tiết từng câu.

## 3. Hướng dẫn cách cập nhật thêm câu hỏi mới

Mở file `data-cauhoi.js` và thêm đối tượng mới vào mảng `QUESTION_BANK`:

### Mẫu 1: Thêm câu hỏi Trắc nghiệm (`type: "mcq"`)
```javascript
{
    id: "gram-new-1",
    type: "mcq",
    category: "grammar", // pronunciation | vocabulary | grammar | reading | writing | communication
    subType: "Hoàn thành câu",
    prompt: "She ______ to school every day.",
    options: ["A. go", "B. goes", "C. going", "D. is go"],
    answer: 1, // Chỉ số đáp án đúng bắt đầu từ 0 (0=A, 1=B, 2=C, 3=D)
    explanation: "Chủ ngữ số ít 'She' ở hiện tại đơn chia động từ thêm -es -> goes."
}
```

### Mẫu 2: Thêm câu hỏi Điền từ (`type: "fill"`)
```javascript
{
    id: "fill-new-1",
    type: "fill",
    category: "vocabulary",
    subType: "Điền từ vào chỗ trống",
    prompt: "I usually ______ breakfast at 7 o'clock. (Điền 1 động từ)",
    acceptedAnswers: ["have"], // Mảng các đáp án chấp nhận (không phân biệt hoa/thường)
    hint: "Đi với bữa ăn sáng/trưa/tối.",
    explanation: "Cụm từ cố định: have breakfast (ăn sáng)."
}
```

## 4. Cách chạy ứng dụng
- Mở trực tiếp file `index.html` bằng bất kỳ trình duyệt nào (Chrome, Edge, Safari trên máy tính hoặc điện thoại).
- Có thể đẩy trực tiếp 5 file này lên **GitHub Pages** để học mọi lúc mọi nơi trên điện thoại.
