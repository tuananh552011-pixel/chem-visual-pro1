// File mẫu để bạn (hoặc Anti Gravity) điền nội dung bài học mới vào đây.
// Sau khi điền, bạn có thể copy nội dung này dán vào 'noi_dung_chi_tiet.js'.

const bai_hoc_moi = {
    title: "[Tên bài học]",
    chapterInfo: "[Thông tin chương]",
    noidung: `
<div class="prose dark:prose-invert max-w-none">
    <!-- Anti Gravity chèn mã HTML nội dung bài học vào đây -->
</div>
`,
    baitap: generateQuiz('ma_bai_hoc', [
        {q: "[Câu hỏi 1]", opts: ["[A]", "[B]", "[C]", "[D]"], ans: "A", exp: "[Giải thích]"},
        // Thêm các câu hỏi khác
    ])
};
