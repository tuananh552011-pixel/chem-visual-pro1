const lessonContents = {

    "c-tichhop-1": {
        title: "Sự Biến Đổi Tuần Hoàn: Bán Kính, Oxit & Hiđroxit",
        chapterInfo: "Chuyên Đề Tích Hợp (Kết nối Bài 6 & Bài 7 SGK)",
        noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="bg-indigo-50 dark:bg-indigo-900/20 p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800 mb-6 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 text-lg mb-2"><i class="fa-solid fa-code-merge mr-2"></i> Chú thích cấu trúc bài học: Tại sao lại gộp chung?</h4>
        <p class="text-sm">Trong Sách Giáo Khoa, kiến thức được tách thành hai bài riêng biệt: <strong>Bài 6 (Bán kính nguyên tử & Độ âm điện)</strong> và <strong>Bài 7 (Oxit & Hiđroxit)</strong>. Tuy nhiên, bản chất của chúng là một chuỗi nhân quả liên kết chặt chẽ với nhau.</p>
        <p class="text-sm mt-2 font-semibold">Sự thay đổi về <strong>Bán kính nguyên tử</strong> chính là nguyên nhân gốc rễ dẫn đến sự thay đổi <strong>lực hút electron (độ âm điện)</strong>, từ đó làm biến đổi cấu trúc phân tử và quyết định hợp chất đó có tính <strong>Acid</strong> hay <strong>Base (Oxit & Hiđroxit)</strong>. Do đó, Chem Visual Pro gộp chung vào một bài để bạn nhìn thấy bức tranh tổng thể một cách rõ ràng nhất!</p>
    </div>

    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">1. Nguyên Nhân Gốc: Bán Kính Nguyên Tử & Lớp Electron</h3>
    
    <div class="my-6 p-6 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 flex flex-col items-center">
        <h4 class="font-bold mb-6 text-slate-800 dark:text-white uppercase tracking-wider text-sm">Mô hình khoảng cách các lớp vỏ (Lớp 1 ➔ Lớp 4)</h4>
        
        <div class="relative w-full max-w-md h-64 flex items-center justify-start ml-12">
            <!-- Hạt nhân -->
            <div class="absolute w-8 h-8 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] z-10 flex items-center justify-center text-white font-bold text-xs">+</div>
            
            <!-- Các lớp vỏ & Đường nối chỉ dẫn (Tránh chữ chồng lên lớp) -->
            <!-- Lớp 1 -->
            <div class="absolute w-20 h-20 rounded-full border-2 border-blue-400/50" style="left: -24px;"></div>
            <div class="absolute w-2 h-2 rounded-full bg-blue-500" style="left: 64px; top: 124px;"></div>
            <div class="absolute h-px bg-blue-500" style="left: 66px; top: 128px; width: 120px;"></div>
            <div class="absolute font-mono font-bold text-xs text-blue-600 dark:text-blue-400" style="left: 190px; top: 120px; background: var(--al-tile); padding: 2px 8px; border-radius: 4px;">Lớp 1 (K)</div>

            <!-- Lớp 2 -->
            <div class="absolute w-40 h-40 rounded-full border-2 border-emerald-400/50" style="left: -64px;"></div>
            <div class="absolute w-2 h-2 rounded-full bg-emerald-500" style="left: 94px; top: 104px;"></div>
            <div class="absolute h-px bg-emerald-500" style="left: 96px; top: 108px; width: 130px;"></div>
            <div class="absolute font-mono font-bold text-xs text-emerald-600 dark:text-emerald-400" style="left: 230px; top: 100px; background: var(--al-tile); padding: 2px 8px; border-radius: 4px;">Lớp 2 (L)</div>

            <!-- Lớp 3 -->
            <div class="absolute w-64 h-64 rounded-full border-2 border-purple-400/50" style="left: -112px;"></div>
            <div class="absolute w-2 h-2 rounded-full bg-purple-500" style="left: 142px; top: 84px;"></div>
            <div class="absolute h-px bg-purple-500" style="left: 144px; top: 88px; width: 126px;"></div>
            <div class="absolute font-mono font-bold text-xs text-purple-600 dark:text-purple-400" style="left: 275px; top: 80px; background: var(--al-tile); padding: 2px 8px; border-radius: 4px;">Lớp 3 (M)</div>
            
            <!-- Lớp 4 -->
            <div class="absolute w-[340px] h-[340px] rounded-full border-2 border-rose-400/50" style="left: -154px;"></div>
            <div class="absolute w-2 h-2 rounded-full bg-rose-500" style="left: 184px; top: 64px;"></div>
            <div class="absolute h-px bg-rose-500" style="left: 186px; top: 68px; width: 130px;"></div>
            <div class="absolute font-mono font-bold text-xs text-rose-600 dark:text-rose-400" style="left: 320px; top: 60px; background: var(--al-tile); padding: 2px 8px; border-radius: 4px;">Lớp 4 (N)</div>
        </div>
        <p class="text-xs text-center mt-8 text-slate-500">Mô phỏng sử dụng các đường chỉ dẫn kéo dài để tên lớp không bị che lấp khi cấu trúc nguyên tử quá dày đặc.</p>
    </div>

    <h3 class="text-xl font-bold mt-8 mb-4 text-blue-600 dark:text-blue-400">2. Kết Quả: Sự Chuyển Hóa Tính Chất (Oxit & Hiđroxit)</h3>
    <p>Bán kính nguyên tử thu nhỏ làm tăng độ âm điện, dẫn tới sự dịch chuyển vị trí đứt gãy liên kết trong phân tử R-O-H khi hòa vào nước:</p>
    
    <div class="lesson-point-box conclusion-highlight-box mt-4" style="border: 2px solid #10b981; background: rgba(16, 185, 129, 0.1); padding: 16px; border-radius: 12px;">
      <div style="color: #10b981; font-weight: 800; text-transform: uppercase; margin-bottom: 12px; font-size: 15px;">
        🎯 KẾT LUẬN BẢN CHẤT CHUỖI NHÂN QUẢ
      </div>
      <p style="margin-bottom: 12px;">
        • <strong class="text-emerald-700 dark:text-emerald-300">Chiều Tăng Tính Acid (Đi từ trái sang phải chu kì):</strong> Bán kính nhỏ lại ➔ Độ âm điện tăng vọt ➔ Nguyên tử hút mạnh cặp e về phía mình ➔ Phân tử bị đứt ở vị trí <strong class="text-rose-500">R–O | H</strong> ➔ Giải phóng ion <strong>H⁺</strong> ➔ Thể hiện tính Phi kim và tính Acid mạnh.
      </p>
      <p style="margin-bottom: 0;">
        • <strong class="text-emerald-700 dark:text-emerald-300">Chiều Tăng Tính Base (Đi từ trên xuống dưới nhóm):</strong> Số lớp e tăng ➔ Bán kính lớn ra ➔ Lực hút yếu đi ➔ Phân tử dễ đứt ở vị trí <strong class="text-cyan-500">Na | OH</strong> ➔ Giải phóng ion <strong>OH⁻</strong> ➔ Thể hiện tính Kim loại và tính Base mạnh.
      </p>
    </div>
</div>
`,
        baitap: generateQuiz('ctichhop1', [
            {q: "Tại sao Sách giáo khoa lại tách Bán kính nguyên tử và Oxit/Hiđroxit thành 2 bài, nhưng thực chất chúng lại liên kết chặt chẽ?", opts: ["Vì chúng không có điểm chung", "Bán kính là nguyên nhân gây ra sự thay đổi lực hút, từ đó quyết định tính Acid/Base", "Vì bán kính chỉ áp dụng cho kim loại", "Vì tính Acid không phụ thuộc vào độ âm điện"], ans: "B", exp: "Bán kính quyết định độ âm điện (lực hút electron). Lực hút này quyết định vị trí đứt liên kết trong phân tử R-O-H để sinh ra H+ (Acid) hay OH- (Base)."},
            {q: "Để giải quyết vấn đề chữ bị đè lên nhau khi mô hình nguyên tử có quá nhiều lớp, ta nên dùng phương pháp thiết kế nào?", opts: ["Xóa tên lớp", "In chữ nhỏ hơn", "Dùng các đường chỉ dẫn mảnh kéo ra ngoài và ghi tên ở không gian trống", "Đổi màu nền tối"], ans: "C", exp: "Đường chỉ dẫn (leader lines) giúp đưa nhãn dán ra xa khu vực dày đặc, đảm bảo tính dễ đọc mà không làm mất thông tin."}
        ])
    },

    "c0-l0": {
        title: "Hóa học ở quanh ta",
        chapterInfo: "Bài mở đầu: Môn Hóa học",
        noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Đối tượng nghiên cứu của hoá học: Thành phần, cấu trúc, tính chất, sự biến đổi của các chất và các hiện tượng kèm theo.</li>
            <li>Vai trò của hoá học: Phục vụ đời sống, sản xuất (phân bón, vật liệu, thuốc chữa bệnh, năng lượng mặt trời).</li>
            <li>Phương pháp học tập và quy trình nghiên cứu (7 bước): Quan sát/đặt câu hỏi → Đặt giả thuyết → Lập kế hoạch → Tiến hành → Phân tích kết quả → So sánh với giả thuyết → Báo cáo.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <p class="font-light text-sm italic">Hình 1 (Sơ đồ liên hệ hoá học với vật lí, sinh học, địa chất); Hình 3 (Phân bón); Hình 4 (Thuốc hoá dược); Hình 6 (Phòng thí nghiệm hoá học); Sơ đồ 7 bước nghiên cứu.</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Ghi nhớ 7 bước nghiên cứu bằng chuỗi từ khoá: Nhìn (Quan sát) → Đoán (Giả thuyết) → Lập mưu (Kế hoạch) → Làm (Tiến hành) → Soi (Phân tích) → Chốt (So sánh) → Báo (Báo cáo).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
        baitap: generateQuiz('c0_l0', [
    {q: "Hiện tượng nào sau đây là biến đổi hóa học?", opts: ["Nước đá tan", "Đinh sắt bị gỉ", "Muối tan trong nước", "Hòa tan đường"], ans: "B", exp: "Sắt bị gỉ tạo ra các hợp chất mới của sắt, do đó là biến đổi hóa học."},
    {q: "Bọt khí xuất hiện có luôn luôn là dấu hiệu của phản ứng hóa học không?", opts: ["Có, luôn luôn", "Không, ví dụ như nước sôi", "Có, vì sinh ra chất khí", "Chỉ xảy ra khi đun nóng"], ans: "B", exp: "Nước sôi sủi bọt khí là quá trình chuyển thể (vật lí), không tạo ra chất mới."},
    {q: "Phương pháp CHEM 5 bao gồm bao nhiêu bước?", opts: ["3", "4", "5", "7"], ans: "C", exp: "Phương pháp học hóa hiệu quả CHEM 5 bao gồm 5 bước từ tìm kiếm thông tin đến vận dụng kiến thức."},
    {q: "Bước thứ 2 trong quy trình 7 bước nghiên cứu khoa học là gì?", opts: ["Lập kế hoạch thí nghiệm", "Tiến hành thí nghiệm", "Đặt ra giả thuyết khoa học", "Phân tích kết quả"], ans: "C", exp: "Sau khi quan sát và đặt câu hỏi (bước 1), nhà khoa học sẽ đặt ra giả thuyết (bước 2) để kiểm chứng."},
    {q: "Trong thí nghiệm Cuộc đua hòa tan (đường trong nước ở 25°C và 45°C), yếu tố nào bị thay đổi?", opts: ["Lượng nước", "Lượng đường", "Nhiệt độ", "Cách khuấy"], ans: "C", exp: "Để so sánh công bằng, chỉ được thay đổi 1 yếu tố là Nhiệt độ, các yếu tố khác phải giữ nguyên."}
])
    },
            "c1-l1": {
                title: "Thành phần của nguyên tử",
                chapterInfo: "Chương 1: Cấu tạo nguyên tử",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Nguyên tử gồm: Hạt nhân chứa proton (p, điện dương, khối lượng ~1 amu) và neutron (n, không mang điện, ~1 amu); Vỏ nguyên tử chứa electron (e, điện âm, khối lượng rất nhỏ ~0,00055 amu).</li>
            <li>Nguyên tử trung hoà điện (p = e). Kích thước hạt nhân cực nhỏ (đường kính ~10^-2 pm) so với nguyên tử (10^2 pm). Điện tích hạt nhân Z, số khối A = Z + N.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-1-2.png" alt="Hình 1.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
            <img src="./images/hinh-1-1.png" alt="Hình 1.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Hình 1.1 (Thí nghiệm tia âm cực của J.J. Thomson); Hình 1.2 & 1.3 (Thí nghiệm bắn phá lá vàng bằng tia alpha của Rutherford); Bảng 1.1 (Khối lượng, điện tích các hạt).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Hãy tưởng tượng nguyên tử lớn bằng một sân vận động thì hạt nhân chỉ bằng một hạt cát nằm ở giữa, nhưng hạt cát đó lại nặng bằng toàn bộ sân vận động cộng lại.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c1_l1', [
                    {q: "Nguyên tử chứa những hạt mang điện là:", opts: ["proton và hạt α", "proton và neutron", "proton và electron", "electron và neutron"], ans: "C", exp: "Proton mang điện dương (+1), electron mang điện âm (-1). Neutron không mang điện."},
                    {q: "Tổng số hạt trong nguyên tử X là 58. Số hạt mang điện nhiều hơn không mang điện là 18. X là:", opts: ["Cl (Z=17)", "Ca (Z=20)", "K (Z=19)", "S (Z=16)"], ans: "C", exp: "Hệ phương trình: 2P + N = 58 và 2P - N = 18. Giải ra được P = 19, N = 20. X là Potassium (K)."},
                    {q: "Hạt nhân nguyên tử cấu tạo bởi các hạt:", opts: ["Proton và Electron", "Neutron và Electron", "Proton và Neutron", "Chỉ có Proton"], ans: "C", exp: "Hạt nhân (nucleus) nằm ở tâm nguyên tử gồm proton và neutron."},
                    {q: "Khối lượng của nguyên tử chủ yếu tập trung ở đâu?", opts: ["Lớp vỏ electron", "Hạt nhân nguyên tử", "Phân bố đều", "Đám mây electron"], ans: "B", exp: "Khối lượng electron rất nhỏ ($9,109 \\times 10^{-31}$ kg) nên khối lượng nguyên tử tập trung ở hạt nhân."},
                    {q: "Nguyên tử trung hoà về điện vì:", opts: ["Số proton = số neutron", "Số neutron = số electron", "Số proton = số electron", "Tổng số p và n = số e"], ans: "C", exp: "Trong một nguyên tử trung hòa, tổng điện tích dương của proton bằng tổng điện tích âm của electron."}
                ])
            },
            "c1-l2": {
                title: "Nguyên tố hoá học",
                chapterInfo: "Chương 1: Cấu tạo nguyên tử",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Khái niệm nguyên tố (cùng Z). Kí hiệu nguyên tử: Z A X.</li>
            <li>Đồng vị: Cùng Z (cùng vị trí trong bảng tuần hoàn), khác số neutron (N) nên khác số khối (A).</li>
            <li>Nguyên tử khối trung bình (A_bar): Dựa trên tỉ lệ phần trăm số nguyên tử của các đồng vị trong tự nhiên (đo bằng phổ khối lượng).</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-2-2.png" alt="Mô hình 3 đồng vị của Hydrogen" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Mô hình 3 đồng vị của Hydrogen (Protium, Deuterium, Tritium); Hình 2.3 & 2.4 (Phổ khối lượng của Chlorine và Neon).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Kí hiệu giống như thẻ căn cước: Z ở dưới là "số định danh" (quyết định nguyên tố), A ở trên là "cân nặng" (số khối).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c1_l2', [
                    {q: "Đồng vị là những nguyên tử có cùng:", opts: ["Số neutron", "Số khối", "Số proton", "Số electron hóa trị"], ans: "C", exp: "Đồng vị là những nguyên tử cùng Z (số proton) nhưng khác A (do khác số nơtron)."},
                    {q: "Kí hiệu nguyên tử <sup>27</sup><sub>13</sub>Al cho biết số neutron là bao nhiêu?", opts: ["13", "14", "27", "40"], ans: "B", exp: "Số neutron N = A - Z = 27 - 13 = 14."},
                    {q: "Nguyên tố hóa học là tập hợp các nguyên tử có cùng:", opts: ["Số khối", "Số n", "Số điện tích hạt nhân", "Số lớp electron"], ans: "C", exp: "Định nghĩa: Nguyên tố hóa học gồm các nguyên tử có cùng điện tích hạt nhân (Z)."},
                    {q: "Nguyên tử khối trung bình của Cl là 35,5. Cl có 2 đồng vị là 35Cl và 37Cl. Phần trăm 35Cl là:", opts: ["75%", "25%", "50%", "80%"], ans: "A", exp: "Công thức: (35.x + 37.(100-x))/100 = 35,5. Giải ra x = 75%."},
                    {q: "Đặc trưng cơ bản của nguyên tử là gì?", opts: ["Số proton và số neutron", "Số khối và số điện tích hạt nhân", "Khối lượng và thể tích", "Số electron"], ans: "B", exp: "Số khối (A) và điện tích hạt nhân (Z) là đặc trưng cơ bản vì từ đó ta biết được P, N, E."}
                ])
            },
            "c1-l3": {
                title: "Cấu trúc lớp vỏ electron nguyên tử",
                chapterInfo: "Chương 1: Cấu tạo nguyên tử",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Orbital nguyên tử (AO): Đám mây electron, nơi xác suất tìm thấy e cao nhất (~90%). AO s hình cầu, AO p hình số 8 nổi.</li>
            <li>Lớp và phân lớp: Các lớp K, L, M, N (n=1, 2, 3, 4). Số orbital trong một lớp là n^2.</li>
            <li>Cấu hình electron: Tuân theo Nguyên lí vững bền (từ mức năng lượng thấp đến cao), Nguyên lí Pauli (tối đa 2 e ngược chiều tự quay trên 1 AO), Quy tắc Hund (phân bố tối đa e độc thân).</li>
            <li>Dự đoán tính chất: Lớp ngoài cùng có 1, 2, 3 e (Kim loại); 5, 6, 7 e (Phi kim); 8 e (Khí hiếm).</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-3-3.png" alt="Hình 3.3" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Hình 3.3 (Hình dạng AO s và p theo các trục x, y, z); Hình 3.4 (Cấu hình electron của hydrogen); Bảng 3.1 (Cấu hình 20 nguyên tố đầu).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Ghi nhớ thứ tự phân mức năng lượng bằng câu: "Sáng Sớm Pha Sữa, Phải Sáng..." (1s → 2s → 2p → 3s → 3p → 4s).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c1_l3', [
                    {q: "Mô hình hiện đại mô tả chuyển động của electron như thế nào?", opts: ["Theo quỹ đạo tròn", "Theo quỹ đạo bầu dục", "Như đám mây electron không theo quỹ đạo xác định", "Đứng yên quanh hạt nhân"], ans: "C", exp: "Theo cơ học lượng tử, e chuyển động rất nhanh tạo đám mây xác suất."},
                    {q: "Orbital s có hình dạng gì?", opts: ["Hình tròn", "Hình số 8 nổi", "Hình cầu", "Hình bầu dục"], ans: "C", exp: "AO s có dạng hình cầu đối xứng, AO p có dạng số 8 nổi."},
                    {q: "Lớp electron thứ n chứa tối đa bao nhiêu orbital?", opts: ["n", "2n", "n^2", "2n^2"], ans: "C", exp: "Lớp n có n^2 orbital (VD lớp 2 có 2^2 = 4 orbital gồm 1 orbital s và 3 orbital p)."},
                    {q: "Nguyên lý Pauli khẳng định 1 orbital chứa tối đa mấy electron?", opts: ["1", "2", "6", "10"], ans: "B", exp: "Tối đa 2e có chiều tự quay ngược nhau, kí hiệu ↑↓."},
                    {q: "Nguyên tố có 2 electron lớp ngoài cùng thường là:", opts: ["Kim loại", "Phi kim", "Khí hiếm", "Halogen"], ans: "A", exp: "Nguyên tử có 1, 2, 3 e ngoài cùng thường là kim loại, dễ nhường electron."}
                ])
            },
            "c1-l4": {
                title: "Ôn tập chương 1",
                chapterInfo: "Chương 1: Cấu tạo nguyên tử",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>## CHƯƠNG 2. BẢNG TUẦN HOÀN CÁC NGUYÊN TỐ HOÁ HỌC VÀ ĐỊNH LUẬT TUẦN HOÀN</li>
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c1_l4', [
                    {q: "Nguyên tử của nguyên tố nào sau đây có 3 electron ở lớp ngoài cùng?", opts: ["Na (Z=11)", "N (Z=7)", "Al (Z=13)", "C (Z=6)"], ans: "C", exp: "Al: [Ne]3s2 3p1 -> Lớp 3 có 2+1=3 electron."},
                    {q: "Kí hiệu nguyên tử <sup>39</sup><sub>19</sub>K có số hạt nơtron là:", opts: ["19", "20", "39", "58"], ans: "B", exp: "Số Nơtron = Số khối A - Số hiệu Z = 39 - 19 = 20."},
                    {q: "Nguyên tử Sodium (Z=11) có cấu hình electron là:", opts: ["1s2 2s2 2p6 3s2", "1s2 2s2 2p6", "1s2 2s2 2p6 3s1", "1s2 2s2 2p5 3s2"], ans: "C", exp: "Theo nguyên lý vững bền, điền lần lượt 1s, 2s, 2p, 3s cho đủ 11 e."},
                    {q: "Theo quy tắc Hund, phân lớp 2p<sup>3</sup> có tối đa bao nhiêu electron độc thân?", opts: ["1", "2", "3", "6"], ans: "C", exp: "Phân lớp p có 3 AO, 3 electron sẽ điền mỗi e vào 1 ô với chiều đi lên (↑) -> 3e độc thân."},
                    {q: "Tính chất hóa học của một nguyên tố chủ yếu phụ thuộc vào:", opts: ["Số neutron", "Số khối", "Số electron hóa trị", "Khối lượng nguyên tử"], ans: "C", exp: "Electron hóa trị (lớp ngoài cùng) là các electron tham gia hình thành liên kết, quyết định tính chất hóa học."}
                ])
            },
            "c2-l5": {
                title: "Cấu tạo của bảng tuần hoàn các nguyên tố hoá học",
                chapterInfo: "Chương 2: Bảng tuần hoàn",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Nguyên tắc sắp xếp: Theo chiều tăng điện tích hạt nhân (Z); Cùng số lớp e → Cùng chu kì (hàng); Cùng số e hoá trị → Cùng nhóm (cột).</li>
            <li>Cấu tạo: Ô nguyên tố, 7 Chu kì, 18 cột (8 nhóm A, 8 nhóm B). Phân loại nguyên tố s, p, d, f và kim loại/phi kim/khí hiếm.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-5-1.png" alt="Hình 5.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Hình 5.1 (Bảng tuần hoàn của Mendeleev 1869); Hình 5.2 (Ô nguyên tố Aluminium).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">"Hàng = Lớp, Cột = Hoá trị". Nhóm A là các block s, p (chính), Nhóm B là block d, f (chuyển tiếp).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c2_l5', [
                    {q: "Trong bảng tuần hoàn, các nguyên tố hoá học được sắp xếp theo nguyên tắc số 1 nào sau đây?", opts: ["Nguyên tử khối tăng dần.", "Cùng số lớp electron xếp cùng cột.", "Điện tích hạt nhân tăng dần.", "Cùng số electron hoá trị xếp cùng hàng."], ans: "C", exp: "Nguyên tắc cơ bản nhất của BTH hiện đại là xếp theo chiều tăng của điện tích hạt nhân (Z)."},
                    {q: "Các nguyên tố cùng chu kì có chung đặc điểm gì?", opts: ["Số electron", "Số electron lớp ngoài cùng", "Số lớp electron", "Số proton"], ans: "C", exp: "Chu kì được định nghĩa là tập hợp các nguyên tố có cùng số lớp electron."},
                    {q: "Bảng tuần hoàn hiện nay có bao nhiêu chu kì?", opts: ["6", "7", "8", "9"], ans: "B", exp: "Bảng tuần hoàn có 7 chu kì."},
                    {q: "Các nguyên tố thuộc nhóm IA có tính chất gì nổi bật?", opts: ["Là phi kim điển hình", "Là kim loại kiềm", "Là khí hiếm", "Là kim loại chuyển tiếp"], ans: "B", exp: "Nhóm IA (trừ H) là các kim loại kiềm, rất dễ nhường 1e."},
                    {q: "Ô nguyên tố thông thường KHÔNG cung cấp thông tin nào?", opts: ["Kí hiệu hóa học", "Tên nguyên tố", "Số nơtron trung bình", "Nguyên tử khối trung bình"], ans: "C", exp: "Ô nguyên tố cho biết Z, Ký hiệu, Tên, NTK. Không trực tiếp ghi số nơtron."}
                ])
            },
            "c2-l6": {
                title: "Xu hướng biến đổi một số tính chất",
                chapterInfo: "Chương 2: Bảng tuần hoàn",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Bán kính nguyên tử: Chu kì (trái → phải): giảm dần (do Z tăng hút e mạnh). Nhóm A (trên → xuống): tăng dần (do số lớp e tăng).</li>
            <li>Độ âm điện & Năng lượng ion hoá: Chu kì: tăng dần; Nhóm A: giảm dần (tỉ lệ nghịch với bán kính).</li>
            <li>Tính kim loại/phi kim: Chu kì: kim loại giảm, phi kim tăng. Nhóm A: kim loại tăng, phi kim giảm.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-6-4.png" alt="Bảng 6.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
            <img src="./images/hinh-6-2.png" alt="Bảng 6.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Bảng 6.1 (Cấu hình e lớp ngoài cùng); Hình 6.1 & 6.2 (Đồ thị và bảng bán kính nguyên tử dạng quả cầu); Hình 6.3 (Đồ thị năng lượng ion hoá); Hình 6.4 (Sơ đồ độ âm điện Pauling).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Nguyên tố Fluorine (F) nằm ở góc trên cùng bên phải là "trùm" phi kim: Độ âm điện lớn nhất, bán kính nhỏ nhất. Cứ càng gần F thì tính phi kim càng mạnh, bán kính càng nhỏ.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c2_l6', [
                    {q: "Trong một chu kì, đi từ trái sang phải, bán kính nguyên tử biến đổi như thế nào?", opts: ["Tăng dần", "Giảm dần", "Không đổi", "Tăng rồi giảm"], ans: "B", exp: "Z tăng làm lực hút hạt nhân mạnh lên, kéo vỏ electron lại gần -> bán kính giảm."},
                    {q: "Dãy nào sau đây sắp xếp độ âm điện theo chiều TĂNG DẦN đúng?", opts: ["Ca, Mg, P, S", "S, P, Mg, Ca", "Mg, Ca, S, P", "P, S, Ca, Mg"], ans: "A", exp: "Cùng nhóm IIA: Ca < Mg. Cùng chu kì 3: Mg < P < S. Kết hợp lại: Ca < Mg < P < S."},
                    {q: "Trong các nguyên tố O, F, Cl, Se, nguyên tố có tính phi kim mạnh nhất là?", opts: ["O", "F", "Se", "Cl"], ans: "B", exp: "Fluorine (F) nằm ở góc trên cùng bên phải bảng tuần hoàn, có tính phi kim và độ âm điện lớn nhất."},
                    {q: "Sắp xếp Ba, Mg, Ca, Sr theo thứ tự GIẢM DẦN tính kim loại:", opts: ["Mg, Ca, Sr, Ba", "Ba, Sr, Ca, Mg", "Ba, Ca, Sr, Mg", "Mg, Sr, Ca, Ba"], ans: "B", exp: "Các nguyên tố nhóm IIA, tính kim loại tăng dần từ trên xuống dưới -> Ba > Sr > Ca > Mg."},
                    {q: "Vì sao tính phi kim TĂNG khi đi từ trái sang phải trong một chu kì?", opts: ["Vì bán kính tăng", "Vì dễ nhường e hơn", "Vì dễ nhận e hơn do Z tăng, R giảm", "Vì nó chuyển thành khí"], ans: "C", exp: "Bán kính giảm, điện tích hạt nhân tăng làm lực hút điện tử ngoài cùng mạnh lên -> khả năng nhận e tăng -> tính phi kim tăng."}
                ])
            },
            "c2-l7": {
                title: "Xu hướng biến đổi thành phần hợp chất",
                chapterInfo: "Chương 2: Bảng tuần hoàn",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Hoá trị cao nhất với Oxygen bằng số thứ tự nhóm A (từ I đến VII).</li>
            <li>Tính acid - base của Oxide và Hydroxide: Trong một chu kì, tính base giảm dần, tính acid tăng dần.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <p class="font-light text-sm italic">Bảng 7.1 (Công thức Oxide, Hydroxide chu kì 2, 3); Bảng 7.2 (Sự chuyển đổi từ tính base mạnh → lưỡng tính → acid rất mạnh của chu kì 3).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Lấy chu kì 3 làm mốc chuẩn: NaOH (Base mạnh) → Mg(OH)₂ (Base yếu) → Al(OH)₃ (Lưỡng tính) → H₂SiO₃ (Acid yếu) → H₃PO₄ (Acid TB) → H₂SO₄ (Acid mạnh) → HClO₄ (Acid rất mạnh).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c2_l7', [
                    {q: "Chất nào dưới đây có tính acid yếu nhất trong chu kì 3?", opts: ["H2SO4", "HClO4", "H3PO4", "H2SiO3"], ans: "D", exp: "Silic (Si) nằm bên trái nhất trong số các phi kim tạo acid trên, do tính acid tăng dần nên H2SiO3 yếu nhất."},
                    {q: "Dãy gồm các chất có tính base TĂNG DẦN là:", opts: ["Al(OH)3, Mg(OH)2, NaOH", "NaOH, Mg(OH)2, Al(OH)3", "Mg(OH)2, Al(OH)3, NaOH", "Al(OH)3, NaOH, Mg(OH)2"], ans: "A", exp: "Theo chu kì 3, tính base giảm dần: NaOH > Mg(OH)2 > Al(OH)3. Vậy xếp tăng dần là ngược lại."},
                    {q: "Hóa trị cao nhất với Oxygen của P (nhóm VA) là:", opts: ["3", "4", "5", "7"], ans: "C", exp: "Hóa trị cao nhất với O = số thứ tự nhóm A = V (5)."},
                    {q: "Oxit nào sau đây là oxit lưỡng tính?", opts: ["Na2O", "MgO", "Al2O3", "SO3"], ans: "C", exp: "Al2O3 là oxide lưỡng tính điển hình chuyển tiếp giữa kim loại và phi kim ở chu kì 3."},
                    {q: "Tính chất nào KHÔNG biến đổi tuần hoàn theo chiều tăng Z?", opts: ["Tính kim loại/phi kim", "Tính acid-base", "Khối lượng nguyên tử", "Cấu hình electron ngoài cùng"], ans: "C", exp: "Khối lượng nguyên tử (nguyên tử khối) tăng liên tục chứ không lặp lại tuần hoàn."}
                ])
            },
            "c2-l8": {
                title: "Định luật tuần hoàn & Ý nghĩa",
                chapterInfo: "Chương 2: Bảng tuần hoàn",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <p class="font-light text-sm italic">Sơ đồ 3 tam giác liên hệ (Vị trí - Cấu hình - Tính chất).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c2_l8', [
                    {q: "Nội dung định luật tuần hoàn hiện đại liên kết tính chất tuần hoàn với đại lượng nào?", opts: ["Nguyên tử khối", "Điện tích hạt nhân", "Số lượng nơtron", "Mật độ khối"], ans: "B", exp: "Sự phát hiện ra hạt nhân cho thấy Z (điện tích hạt nhân) là bản chất thực sự của sự tuần hoàn."},
                    {q: "Biết vị trí một nguyên tố, ta KHÔNG thể suy ra đại lượng nào sau đây?", opts: ["Số electron hóa trị", "Cấu hình electron", "Tính kim loại/phi kim", "Tỉ lệ phần trăm các đồng vị"], ans: "D", exp: "Tỉ lệ đồng vị là yếu tố ngẫu nhiên trong tự nhiên, không thể suy từ vị trí BTH."},
                    {q: "Mendeleev để trống một số vị trí trong bảng tuần hoàn đầu tiên vì:", opts: ["Không đủ giấy vẽ", "Dự đoán các nguyên tố đó chưa được tìm ra", "Các nguyên tố đó là chất khí không quan trọng", "Vì khối lượng nguyên tử bị trùng"], ans: "B", exp: "Thiên tài của Mendeleev là dự đoán chính xác cả sự tồn tại và tính chất của các nguyên tố chưa được khám phá (VD: Gallium, Germanium)."},
                    {q: "Nguyên tố S (Z=16). Từ vị trí, dự đoán S là:", opts: ["Kim loại", "Phi kim", "Khí hiếm", "Nguyên tố chuyển tiếp"], ans: "B", exp: "S ở chu kì 3, nhóm VIA -> Có 6e lớp ngoài cùng -> Là phi kim."},
                    {q: "So sánh tính phi kim của P(Z=15), N(Z=7) và S(Z=16):", opts: ["N > S > P", "S > N > P", "P > S > N", "N > P > S"], ans: "A", exp: "N > P (vì tính PK giảm dần xuống dưới nhóm VA). S > P (vì tính PK tăng dần sang phải chu kì 3). N là phi kim rất mạnh (độ âm điện > S). Do đó N > S > P."}
                ])
            },
            "c2-l9": {
                title: "Ôn tập chương 2",
                chapterInfo: "Chương 2: Bảng tuần hoàn",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>## CHƯƠNG 3. LIÊN KẾT HOÁ HỌC</li>
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c2_l9', [
                    {q: "Thứ tự giảm dần bán kính nguyên tử là:", opts: ["Na, Mg, Al, Si", "Si, Al, Mg, Na", "Na, Si, Mg, Al", "Al, Mg, Si, Na"], ans: "A", exp: "Cùng chu kì 3, R giảm dần từ trái sang phải."},
                    {q: "Theo định luật tuần hoàn, tính chất nào biến đổi tuần hoàn?", opts: ["Số thứ tự nguyên tử", "Khối lượng hạt nhân", "Tính kim loại, phi kim", "Tổng số đồng vị tự nhiên"], ans: "C", exp: "Tính kim loại/phi kim, độ âm điện, tính acid/base là những tính chất biến đổi tuần hoàn."},
                    {q: "Nguyên tố M thuộc nhóm IIA, công thức oxit cao nhất là:", opts: ["MO", "M2O", "MO2", "M2O3"], ans: "A", exp: "Nhóm IIA có hóa trị cao nhất với O là II. Lập công thức M(II)O(II) -> MO."},
                    {q: "Đại lượng nào TĂNG DẦN trong 1 chu kì từ trái qua phải?", opts: ["Bán kính nguyên tử", "Tính kim loại", "Tính base", "Độ âm điện"], ans: "D", exp: "Độ âm điện tăng (do lực hút hạt nhân mạnh lên). Các đại lượng kia đều giảm."},
                    {q: "Hợp chất khí với Hydrogen của nhóm VA có dạng:", opts: ["RH3", "RH4", "RH2", "RH"], ans: "A", exp: "Hóa trị với H = 8 - số thứ tự Nhóm = 8 - 5 = 3. Vậy là RH3 (VD: NH3)."}
                ])
            },
            "c3-l10": {
                title: "Quy tắc Octet",
                chapterInfo: "Chương 3: Liên kết hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <p class="font-light text-sm italic">Bảng 10.1 (Biểu diễn electron hoá trị bằng dấu chấm - Công thức Lewis sơ bộ); Sơ đồ minh hoạ phân tử Cl₂, H₂O, NaF.</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Quy tắc này giống như "Làm giàu để nghỉ hưu": Ai cũng muốn đạt đủ 8 electron để được "thảnh thơi" không phản ứng nữa giống như các đại gia Khí hiếm.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c3_l10', [
                    {q: "Khi nguyên tử fluorine (F) nhận thêm 1 electron thì ion tạo thành có cấu hình electron của nguyên tử nguyên tố nào?", opts: ["Helium (He)", "Neon (Ne)", "Argon (Ar)", "Oxygen (O)"], ans: "B", exp: "F (Z=9) có 7e lớp ngoài cùng. Nhận 1e thành F- (10e), giống Ne."},
                    {q: "Để giảm năng lượng, các nguyên tử kết hợp lại thành phân tử theo xu hướng nào?", opts: ["Mất đi toàn bộ electron.", "Đạt cấu hình electron bền vững của khí hiếm.", "Nhường toàn bộ electron cho nguyên tử khác.", "Biến đổi thành kim loại."], ans: "B", exp: "Đạt cấu hình bền (octet) giúp phân tử có mức năng lượng thấp hơn."},
                    {q: "Nguyên tử Sodium (Na, Z=11) cần nhường hay nhận bao nhiêu electron để đạt cấu hình octet?", opts: ["Nhường 2 electron.", "Nhận 1 electron.", "Nhường 1 electron.", "Nhận 7 electron."], ans: "C", exp: "Cấu hình Na là [Ne]3s1. Nhường đi 1e lớp ngoài cùng sẽ đạt cấu hình bền của Ne."},
                    {q: "Vận dụng quy tắc octet, trong phân tử CH4 nguyên tử Carbon đã góp chung tổng cộng bao nhiêu electron?", opts: ["2 electron.", "4 electron.", "6 electron.", "8 electron."], ans: "B", exp: "C (nhóm IVA) góp 4e của nó với 4 nguyên tử H để có 8e xung quanh."},
                    {q: "Phân tử nào sau đây là ngoại lệ, không tuân theo đúng quy tắc octet?", opts: ["H2O", "CH4", "PCl5", "CO2"], ans: "C", exp: "Trong PCl5, xung quanh P có 10 electron tham gia liên kết, vượt quá 8."}
                ])
            },
            "c3-l11": {
                title: "Liên kết ion",
                chapterInfo: "Chương 3: Liên kết hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Bản chất: Lực hút tĩnh điện giữa các ion mang điện tích trái dấu (Cation kim loại + Anion phi kim).</li>
            <li>Tinh thể ion: Mạng lưới không gian 3 chiều luân phiên các ion dương và âm.</li>
            <li>Đặc tính: Thường là chất rắn, nhiệt độ nóng chảy/sôi cao, tan tốt trong nước, dẫn điện khi tan trong nước hoặc nóng chảy.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-11-1.png" alt="Sơ đồ tạo thành Na+, Cl-, Mg2+; Hình 11.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Sơ đồ tạo thành Na+, Cl-, Mg2+; Hình 11.1 (Tinh thể NaCl mô hình đặc và rỗng); Hình 11.3 (Thử tính dẫn điện của dung dịch muối ăn).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Liên kết ion là "Mua đứt bán đoạn": Kim loại cho hẳn electron, phi kim nhận hẳn. Điện trái dấu thì dính chặt vào nhau.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c3_l11', [
                    {q: "Hoàn thành sơ đồ tạo thành ion sau: Mg &rarr; ? + 2e", opts: ["Mg+", "Mg2-", "Mg2+", "Mg3+"], ans: "C", exp: "Nhường 2e tạo thành cation mang điện tích dương +2."},
                    {q: "Cấu hình electron của ion K+ (Z=19) giống với khí hiếm nào?", opts: ["Neon (Ne)", "Argon (Ar)", "Krypton (Kr)", "Helium (He)"], ans: "B", exp: "K (Z=19) nhường 1e nên K+ có 18e, giống hệt Argon."},
                    {q: "Tại sao hợp chất ion lại có nhiệt độ nóng chảy và nhiệt độ sôi rất cao?", opts: ["Vì chúng có khối lượng phân tử lớn.", "Vì lực hút tĩnh điện trong tinh thể ion rất mạnh.", "Vì có liên kết cộng hóa trị bền vững.", "Vì chúng không tan trong nước."], ans: "B", exp: "Lực tĩnh điện trong mạng tinh thể rất lớn, cần nhiều năng lượng nhiệt để cắt đứt."},
                    {q: "Ở trạng thái rắn, muối ăn (NaCl) có dẫn điện không? Tại sao?", opts: ["Có, vì nó là hợp chất ion.", "Có, vì muối ăn hút ẩm.", "Không, vì ở trạng thái rắn các ion bị cố định không di chuyển được.", "Không, vì không có các electron tự do như kim loại."], ans: "C", exp: "Ở trạng thái rắn, ion bị neo chặt ở nút mạng nên không có hạt mang điện tự do di chuyển."},
                    {q: "Ion Ca2+ và ion Cl- kết hợp với nhau tạo thành công thức hóa học nào?", opts: ["CaCl", "CaCl2", "Ca2Cl", "Ca2Cl2"], ans: "B", exp: "Hợp chất ion trung hòa về điện: 1 Ca(2+) cần 2 Cl(-)."}
                ])
            },
            "c3-l12": {
                title: "Liên kết cộng hoá trị",
                chapterInfo: "Chương 3: Liên kết hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Bản chất: Sự góp chung một hay nhiều cặp electron. Phân loại theo độ âm điện: Không phân cực (< 0,4) và Phân cực (0,4 <= do_am_dien < 1,7).</li>
            <li>Xen phủ AO: Xen phủ trục → liên kết sigma (bền chặt); Xen phủ bên → liên kết pi (kém bền). Liên kết đôi gồm 1 sigma + 1 pi, liên kết ba gồm 1 sigma + 2 pi.</li>
            <li>Năng lượng liên kết (Eb): Phá vỡ liên kết cần cung cấp năng lượng. Eb càng lớn, phân tử càng bền.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-12-9.png" alt="Các công thức electron, Lewis, cấu tạo của Cl₂, HCl, O₂, CO₂, N₂; Hình 12.8" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Các công thức electron, Lewis, cấu tạo của Cl₂, HCl, O₂, CO₂, N₂; Hình 12.8 (Mô hình khối cầu 3D các phân tử hữu cơ); Hình 12.9 - 12.12 (Sự xen phủ s-s, s-p, p-p).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Liên kết cộng hoá trị là "Góp gạo thổi cơm chung". Phân cực hay không tuỳ xem ai khoẻ hơn (độ âm điện). Liên kết sigma là móng nhà kiên cố, liên kết pi chỉ là mái che dễ bị phá vỡ khi có phản ứng.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c3_l12', [
                    {q: "Dựa vào độ âm điện, liên kết trong phân tử HBr thuộc loại liên kết gì? (Biết χH = 2,20 và χBr = 2,96)", opts: ["Liên kết ion", "Cộng hoá trị không phân cực", "Cộng hoá trị phân cực", "Liên kết kim loại"], ans: "C", exp: "Hiệu ĐÂĐ = 0,76. Nằm trong khoảng (0,4 - 1,7) -> CHT phân cực."},
                    {q: "Năng lượng liên kết của phân tử Cl2 là 243 kJ/mol cho biết điều gì?", opts: ["Nhiệt độ cần để đun sôi Cl2", "Cần 243 kJ năng lượng để bẻ gãy 1 mol liên kết Cl-Cl thành các nguyên tử.", "Là năng lượng tỏa ra khi đun nóng Cl2.", "Là động năng của phân tử Cl2."], ans: "B", exp: "Năng lượng liên kết đặc trưng cho độ bền, là năng lượng để phá vỡ lk."},
                    {q: "Liên kết 3 trong phân tử Nitrogen (N2) bao gồm những loại liên kết nào xét theo sự xen phủ orbital?", opts: ["3 liên kết &sigma;", "3 liên kết &pi;", "1 liên kết &sigma; và 2 liên kết &pi;", "2 liên kết &sigma; và 1 liên kết &pi;"], ans: "C", exp: "Lk ba gồm 1 lk sigma (xen phủ trục) và 2 lk pi (xen phủ bên)."},
                    {q: "Phân tử CO2 có bao nhiêu cặp electron chưa tham gia liên kết?", opts: ["0", "2", "4", "6"], ans: "C", exp: "O=C=O. Mỗi Oxygen còn 2 cặp (tổng 4 cặp). C không còn."},
                    {q: "Tại sao tổng thể phân tử CO2 lại KHÔNG phân cực mặc dù liên kết C=O là phân cực?", opts: ["Do liên kết C=O là liên kết đôi.", "Vì C và O có độ âm điện bằng nhau.", "Vì CO2 có cấu tạo đường thẳng, hai momen lưỡng cực tự triệt tiêu.", "Do Carbon mất hết electron."], ans: "C", exp: "Do cấu trúc phân tử đường thẳng đối xứng (góc 180 độ)."}
                ])
            },
            "c3-l13": {
                title: "Liên kết hydrogen và tương tác van der Waals",
                chapterInfo: "Chương 3: Liên kết hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Liên kết hydrogen: Lực hút tĩnh điện yếu giữa nguyên tử H linh động (gắn với F, O, N) và cặp e tự do của nguyên tử F, O, N lân cận. Làm tăng đột biến nhiệt độ sôi, nhiệt độ nóng chảy (đặc biệt của H₂O).</li>
            <li>Tương tác van der Waals: Tương tác lưỡng cực - lưỡng cực rất yếu giữa các phân tử. Phụ thuộc vào khối lượng và kích thước phân tử (kích thước tăng → tương tác tăng → nhiệt độ sôi tăng).</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-13-3.png" alt="Hình 13.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Hình 13.1 (Liên kết H giữa các phân tử NH₃); Hình 13.3 (Cấu trúc tinh thể nước đá rỗng); Hình 13.4 & 13.5 (Tương tác vdW ở pentane và neopentane).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Nhớ quy tắc "F⁻O-N": Chỉ có 3 nguyên tố "sang chảnh" Fluorine, Oxygen, Nitrogen mới đủ sức tạo ra liên kết Hydrogen mạnh mẽ làm nước sôi tận 100 độ C.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c3_l13', [
                    {q: "Những nguyên tử hydrogen nào trong phân tử ethanol (CH3-CH2-OH) KHÔNG tham gia vào liên kết hydrogen?", opts: ["Nguyên tử H trong nhóm -OH", "Các nguyên tử H liên kết với Carbon", "Cả phân tử đều có thể tạo liên kết.", "Không có H nào tham gia được."], ans: "B", exp: "H liên kết với C không đủ độ phân cực để mang điện tích dương $\\delta+$ lớn tạo lk Hydrogen."},
                    {q: "Hãy giải thích sự khác nhau về nhiệt độ sôi của butane (mạch thẳng) và isobutane (mạch nhánh).", opts: ["Mạch nhánh nặng hơn.", "Mạch thẳng có diện tích tiếp xúc lớn hơn &rarr; vdW mạnh hơn.", "Mạch thẳng tạo được liên kết ion.", "Mạch nhánh có liên kết hydrogen."], ans: "B", exp: "Phân tử mạch thẳng áp sát nhau diện tích lớn hơn phân tử nhánh dạng cầu."},
                    {q: "Tại sao ở nhiệt độ phòng, H2O tồn tại ở thể lỏng trong khi H2S lại ở thể khí?", opts: ["Vì S nặng hơn O.", "Vì H2S là acid yếu.", "Vì H2O có liên kết hydrogen liên phân tử mạnh mẽ.", "Vì H2O không phân cực."], ans: "C", exp: "Liên kết H liên phân tử rất bền chặt giữ các phân tử H2O thành cụm lỏng."},
                    {q: "Khí hiếm như Argon ở nhiệt độ rất thấp có thể hóa lỏng được là nhờ loại tương tác nào?", opts: ["Liên kết ion.", "Liên kết cộng hóa trị.", "Tương tác van der Waals.", "Lực hấp dẫn."], ans: "C", exp: "Tương tác lưỡng cực tạm thời - cảm ứng (lực phân tán London)."},
                    {q: "Yêu cầu bắt buộc để một phân tử có thể tạo liên kết hydrogen là gì?", opts: ["Phải có ít nhất một nguyên tử Hydrogen.", "H liên kết với F, O, N và lân cận phải có F, O, N mang cặp e tự do.", "Phân tử phải tan được trong nước.", "Phân tử phải có nhiệt độ sôi cao."], ans: "B", exp: "Điều kiện cần và đủ để hình thành liên kết Hydrogen."}
                ])
            },
            "c3-l14": {
                title: "Ôn tập chương 3",
                chapterInfo: "Chương 3: Liên kết hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>## CHƯƠNG 4. PHẢN ỨNG OXI HOÁ - KHỬ</li>
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c3_l14', [
                    {q: "Dãy chất nào chỉ chứa liên kết ion?", opts: ["Cl2, Br2, I2", "Na2O, KCl, BaCl2", "HCl, H2S, NaCl", "MgO, H2SO4, H3PO4"], ans: "B", exp: "Tất cả đều được tạo từ KL điển hình (Na, K, Ba) và PK điển hình (O, Cl)."},
                    {q: "Dãy chất nào chỉ có liên kết cộng hóa trị không phân cực?", opts: ["N2, CO2, Cl2, H2", "N2, Cl2, H2, HCl", "N2, HI, Cl2, CH4", "Cl2, O2, N2, F2"], ans: "D", exp: "Phân tử tạo bởi 2 nguyên tử của cùng 1 nguyên tố thì $\\Delta\\chi = 0$ (ko phân cực)."},
                    {q: "Xác định loại liên kết trong CH4 (χ_C=2.55, χ_H=2.20).", opts: ["Ion", "CHT Không phân cực", "CHT Phân cực", "Cho nhận"], ans: "B", exp: "Hiệu là 0.35 < 0.4 nên được xếp vào loại không phân cực."},
                    {q: "Khẳng định nào đúng về liên kết H?", opts: ["Mạnh hơn lk ion", "Làm giảm điểm sôi", "Xảy ra giữa mọi phân tử chứa H", "Làm nước có cấu trúc rỗng khi đóng băng"], ans: "D", exp: "Nước đá có cấu trúc mạng tứ diện rỗng do lk hydrogen, nên nhẹ hơn nước lỏng."},
                    {q: "Liên kết trong phân tử NH3 thuộc loại:", opts: ["Liên kết ion", "CHT Không phân cực", "CHT Phân cực", "Tương tác vdW"], ans: "C", exp: "Khác biệt độ âm điện N và H tạo liên kết cộng hóa trị phân cực về phía N."}
                ])
            },
            "c4-l15": {
                title: "Phản ứng oxi hoá - khử",
                chapterInfo: "Chương 4: Phản ứng oxi hoá - khử",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Số oxi hoá: Điện tích quy ước khi coi mọi liên kết đều là liên kết ion. Các quy tắc xác định: Đơn chất = 0, H hợp chất = +1, O hợp chất = -2, Kim loại nhóm IA/IIA = +1/+2, Tổng số oxi hoá = 0 hoặc bằng điện tích ion.</li>
            <li>Chất oxi hoá / Chất khử: Chất khử nhường e (số oxi hoá tăng); Chất oxi hoá nhận e (số oxi hoá giảm). Quá trình oxi hoá là sự nhường e, quá trình khử là sự nhận e.</li>
            <li>Cân bằng phản ứng: Phương pháp thăng bằng electron (Tổng e nhường = Tổng e nhận).</li>
            <li>Thực tiễn: Sự cháy, sự han gỉ kim loại, chuyển hoá chất tự nhiên (sấm sét tạo phân đạm).</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-15-1.png" alt="Bảng 15.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Bảng 15.1 (Số oxi hoá thường gặp); Quá trình đốt cháy carbon, sản xuất gang thép; Hình 15.1 (Đèn xì oxygen-acetylene).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Câu thần chú muôn thuở: "Khử Cho - O Nhận" (Chất khử cho electron, Chất oxi hoá nhận electron) và "Khử Tăng - O Giảm" (Số oxi hoá). Quá trình thì ngược lại tên chất (Chất khử tham gia quá trình oxi hoá).</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c4_l15', [
                    {q: "Số oxi hóa của Fe trong Fe2O3 là:", opts: ["+2", "+3", "+8/3", "-3"], ans: "B", exp: "Tổng OXH = 0. Gọi x là của Fe -> 2x + 3(-2) = 0 -> x = +3."},
                    {q: "Trong phản ứng: C + O2 &rarr; CO2, chất oxi hóa là:", opts: ["C", "O2", "CO2", "Không có"], ans: "B", exp: "Số OXH của O giảm từ 0 xuống -2. Nhận e là chất oxi hóa."},
                    {q: "Quá trình chất khử nhường electron được gọi là:", opts: ["Quá trình oxi hóa", "Quá trình khử", "Sự thăng bằng", "Sự điện ly"], ans: "A", exp: "Chất khử thì tham gia quá trình oxi hóa (bị oxi hóa)."},
                    {q: "Phản ứng nào sau đây KHÔNG phải phản ứng oxi hóa - khử?", opts: ["CaCO3 + 2HCl &rarr; CaCl2 + H2O + CO2", "2Na + 2H2O &rarr; 2NaOH + H2", "C + O2 &rarr; CO2", "2Al + Fe2O3 &rarr; Al2O3 + 2Fe"], ans: "A", exp: "Phản ứng trao đổi không có nguyên tố nào thay đổi số oxi hóa."},
                    {q: "Trong phản ứng tạo gỉ sắt: 4Fe + 3O2 &rarr; 2Fe2O3. Phương trình quá trình oxi hóa là:", opts: ["O2 + 4e -> 2O(2-)", "Fe -> Fe(3+) + 3e", "Fe(3+) + 3e -> Fe", "2O(2-) -> O2 + 4e"], ans: "B", exp: "Fe (chất khử) nhường 3e (quá trình oxi hóa)."}
                ])
            },
            "c4-l16": {
                title: "Ôn tập chương 4",
                chapterInfo: "Chương 4: Phản ứng oxi hoá - khử",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>## CHƯƠNG 5. NĂNG LƯỢNG HOÁ HỌC</li>
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c4_l16', [
                    {q: "Chất oxi hoá là chất:", opts: ["Nhận electron", "Nhường proton", "Nhường electron", "Nhận proton"], ans: "A", exp: "Chất oxi hóa kéo e về phía mình (nhận electron)."},
                    {q: "Trong phản ứng Fe + H2SO4 &rarr; FeSO4 + H2, mỗi nguyên tử Fe đã:", opts: ["Nhường 2 electron", "Nhận 2 electron", "Nhường 1 electron", "Nhận 1 electron"], ans: "A", exp: "Fe(0) chuyển thành Fe(+2), nhường 2e."},
                    {q: "Cho Cl2 + 2NaBr &rarr; 2NaCl + Br2. Xảy ra quá trình oxi hóa đối với ion nào?", opts: ["Na+", "Br-", "Cl-", "Không có"], ans: "B", exp: "Br- nhường 1e thành Br(0) trong Br2 -> bị oxi hóa."},
                    {q: "Xác định hệ số của H2O trong phản ứng cháy ethanol: C2H5OH + 3O2 &rarr; 2CO2 + ?H2O", opts: ["1", "2", "3", "4"], ans: "C", exp: "Bên trái có 6 nguyên tử H -> Bên phải cần 3 phân tử H2O (6H)."},
                    {q: "Nguyên tắc thăng bằng electron là:", opts: ["Tổng e nhường > nhận", "Tổng e nhường < nhận", "Tổng e nhường = Tổng e nhận", "Không có quy luật"], ans: "C", exp: "Bảo toàn electron: e không tự sinh ra hay mất đi."}
                ])
            },
            "c5-l17": {
                title: "Biến thiên enthalpy trong các phản ứng hoá học",
                chapterInfo: "Chương 5: Năng lượng hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Phản ứng toả nhiệt (Delta_r H < 0): Giải phóng nhiệt ra môi trường. Phản ứng thu nhiệt (Delta_r H > 0): Hấp thụ nhiệt từ môi trường.</li>
            <li>Điều kiện chuẩn (298K, 1 bar, 1 mol/L).</li>
            <li>Tính Delta_r H theo nhiệt tạo thành (Delta_f H): Bằng Tổng Delta_f H(Sản phẩm) - Tổng Delta_f H(Chất đầu).</li>
            <li>Tính Delta_r H theo năng lượng liên kết (Eb): Bằng Tổng Eb(Chất đầu, để đứt liên kết) - Tổng Eb(Sản phẩm, toả ra khi hình thành liên kết). Chỉ áp dụng cho chất khí.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-17-2.png" alt="Sơ đồ truyền nhiệt; Hình 17.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Sơ đồ truyền nhiệt; Hình 17.1 (Thí nghiệm trung hoà HCl + NaOH); Bảng 17.1 (Nhiệt tạo thành chuẩn); Hình 17.2 (Nhiệt lượng kế).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Tưởng tượng hệ phản ứng là cái ví tiền. Phản ứng TOẢ nhiệt ra môi trường tức là "cho đi" năng lượng → Ví bị âm. THU nhiệt là "nhận vào" → Ví dương tiền.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c5_l17', [
                    {q: "Phản ứng nung vôi (CaCO3 &rarr; CaO + CO2) là phản ứng gì?", opts: ["Tỏa nhiệt", "Thu nhiệt", "Không đổi nhiệt", "Trao đổi"], ans: "B", exp: "Phải cấp nhiệt liên tục (nung) thì phản ứng mới xảy ra, tức nó thu nhiệt từ môi trường."},
                    {q: "Biến thiên enthalpy ΔrH = -571,6 kJ. Dấu âm cho biết:", opts: ["Thu nhiệt", "Tỏa nhiệt", "Phản ứng lạnh đi", "Chất khí bị thu nhỏ"], ans: "B", exp: "Dấu âm chỉ sự thất thoát năng lượng của hệ hóa học ra môi trường (tỏa nhiệt)."},
                    {q: "Tính ΔrH của phản ứng H2(g) + Cl2(g) &rarr; 2HCl(g). Biết Eb(H-H)=436, Eb(Cl-Cl)=243, Eb(H-Cl)=432 kJ/mol.", opts: ["+185 kJ", "-185 kJ", "-247 kJ", "+247 kJ"], ans: "B", exp: "Lấy năng lượng phá vỡ lk trừ đi nl hình thành: (436+243) - (2x432) = -185 kJ."},
                    {q: "Nhiệt tạo thành chuẩn của O2(g) là:", opts: ["100 kJ/mol", "-100 kJ/mol", "0 kJ/mol", "393.5 kJ/mol"], ans: "C", exp: "Nhiệt tạo thành của đơn chất bền vững nhất luôn quy ước là 0."},
                    {q: "Vì sao khí Methane hay được dùng làm nhiên liệu?", opts: ["Dễ bay hơi", "Tỏa ra rất nhiều nhiệt (ΔH < 0, giá trị tuyệt đối lớn)", "Thu nhiệt", "Có mùi thơm"], ans: "B", exp: "Phản ứng cháy methane tỏa lượng nhiệt rất lớn (-890,3 kJ/mol) dùng để đun nấu, chạy máy."}
                ])
            },
            "c5-l18": {
                title: "Ôn tập chương 5",
                chapterInfo: "Chương 5: Năng lượng hoá học",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>## CHƯƠNG 6. TỐC ĐỘ PHẢN ỨNG</li>
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c5_l18', [
                    {q: "Phản ứng: P(đỏ) &rarr; P(trắng) có &Delta;H = +17,6 kJ. Kết luận:", opts: ["Thu nhiệt, P đỏ bền hơn", "Thu nhiệt, P trắng bền hơn", "Tỏa nhiệt, P đỏ bền hơn", "Tỏa nhiệt, P trắng bền hơn"], ans: "A", exp: "ΔH > 0 là thu nhiệt. P đỏ có năng lượng thấp hơn P trắng nên nó bền hơn."},
                    {q: "Biết CO(g) + 1/2 O2(g) -> CO2(g) có ΔH = -283 kJ. Và ΔfH(CO2) = -393,5 kJ. Tính ΔfH(CO) = ?", opts: ["-110,5 kJ", "+110,5 kJ", "-141,5 kJ", "-221,0 kJ"], ans: "A", exp: "ΔH = ΔfH(CO2) - ΔfH(CO). => -283 = -393,5 - x => x = -110,5."},
                    {q: "Để phá vỡ các liên kết trong chất đầu, quá trình này cần:", opts: ["Tỏa năng lượng", "Thu năng lượng", "Xúc tác", "Áp suất cực cao"], ans: "B", exp: "Bẻ gãy bất kỳ liên kết hóa học nào cũng cần phải cung cấp năng lượng."},
                    {q: "Nhiệt phản ứng (Biến thiên enthalpy) được đo thực nghiệm bằng thiết bị gì?", opts: ["Áp kế", "Nhiệt kế", "Nhiệt lượng kế", "Cân phân tích"], ans: "C", exp: "Nhiệt lượng kế được bọc cách nhiệt, dùng để đo chính xác nhiệt tỏa ra/thu vào."},
                    {q: "Phản ứng cháy của than (C + O2 -> CO2) là phản ứng:", opts: ["Thu nhiệt", "Tỏa nhiệt", "Không trao đổi nhiệt", "Thuận nghịch"], ans: "B", exp: "Phản ứng cháy luôn giải phóng nhiệt ra môi trường."}
                ])
            },
            "c6-l19": {
                title: "Tốc độ phản ứng",
                chapterInfo: "Chương 6: Tốc độ phản ứng",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Đại lượng đặc trưng cho sự biến thiên nồng độ trong một đơn vị thời gian. Tốc độ trung bình v = - Delta C / Delta t (đối với chất đầu).</li>
            <li>Hằng số tốc độ phản ứng k (Định luật tác dụng khối lượng cho phản ứng đơn giản).</li>
            <li>5 yếu tố ảnh hưởng: Nồng độ, Áp suất (chỉ khí), Diện tích bề mặt, Nhiệt độ (Hệ số nhiệt độ Van't Hoff gamma), Chất xúc tác (làm giảm năng lượng hoạt hoá).</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-19-5.png" alt="Hình 19.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Hình 19.1 (Đồ thị lượng chất giảm/tăng); Hình 19.3 (Thí nghiệm dấu X với dung dịch Na₂S₂O₃); Hình 19.4 (Mô hình pittong áp suất); Hình 19.5 (Sơ đồ năng lượng hoạt hoá khi có/không có xúc tác).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Tốc độ phản ứng giống như tốc độ kẹt xe: Càng đông xe (tăng nồng độ/áp suất), chẻ nhỏ đường (tăng diện tích), xe chạy tốc độ cao (tăng nhiệt độ), và có cảnh sát dọn đường (thêm xúc tác làm giảm rào cản) → số "va chạm hiệu quả" càng lớn.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c6_l19', [
                    {q: "Tại sao khi chẻ nhỏ củi thì củi sẽ dễ cháy và cháy mạnh hơn so với một khúc gỗ to?", opts: ["Tăng áp suất", "Tăng diện tích bề mặt tiếp xúc", "Tăng nồng độ gỗ", "Do có xúc tác"], ans: "B", exp: "Chẻ củi tạo ra nhiều bề mặt gỗ tiếp xúc với khí Oxygen hơn, giúp phản ứng cháy nhanh hơn."},
                    {q: "Áp suất ảnh hưởng đến tốc độ của phản ứng nào?", opts: ["SiO2(s) + CaO(s) -> CaSiO3(s)", "N2(g) + 3H2(g) -> 2NH3(g)", "NaOH(aq) + HCl(aq) -> NaCl(aq)", "Phản ứng tạo kết tủa"], ans: "B", exp: "Áp suất chỉ tác động mạnh tới phản ứng có chất tham gia là thể khí."},
                    {q: "Chất xúc tác làm tăng tốc độ phản ứng dựa trên cơ chế nào?", opts: ["Tăng diện tích bề mặt", "Cung cấp thêm nhiệt", "Làm giảm năng lượng hoạt hóa", "Tăng nồng độ"], ans: "C", exp: "Xúc tác tạo ra một con đường phản ứng khác có 'bức tường' năng lượng hoạt hóa thấp hơn."},
                    {q: "Biểu thức tốc độ trung bình cho phản ứng A &rarr; B là:", opts: ["v = ΔCA / Δt", "v = - (C2-C1)/(t2-t1)", "v = C1/t1", "v = C2/t2"], ans: "B", exp: "Vì nồng độ chất phản ứng (A) giảm, (C2-C1) bị âm, nên phải đặt dấu trừ để tốc độ v ra số dương."},
                    {q: "Ở 20°C, v = 0,05. Ở 30°C, v = 0,15. Hệ số Van't Hoff (γ) là:", opts: ["2", "3", "4", "5"], ans: "B", exp: "Nhiệt độ tăng 10 độ, tốc độ tăng gấp 3 (0,15 / 0,05). Vậy hệ số là 3."}
                ])
            },
            "c6-l20": {
                title: "Ôn tập chương 6",
                chapterInfo: "Chương 6: Tốc độ phản ứng",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>## CHƯƠNG 7. NGUYÊN TỐ NHÓM HALOGEN</li>
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c6_l20', [
                    {q: "Việc bảo quản thực phẩm trong tủ lạnh ứng dụng yếu tố nào làm giảm tốc độ phản ứng phân huỷ?", opts: ["Nồng độ", "Áp suất", "Nhiệt độ", "Chất xúc tác"], ans: "C", exp: "Nhiệt độ lạnh làm giảm động năng, phản ứng ôi thiu của vi khuẩn xảy ra chậm lại."},
                    {q: "Khi thay kẽm dạng hạt bằng bột kẽm vào dung dịch H2SO4, tốc độ phản ứng sẽ:", opts: ["Tăng lên", "Giảm đi", "Không đổi", "Dừng lại"], ans: "A", exp: "Dạng bột có diện tích bề mặt lớn hơn nhiều so với dạng khối hạt."},
                    {q: "Enzyme trong cơ thể sinh vật đóng vai trò gì trong các phản ứng sinh hóa?", opts: ["Chất phản ứng", "Chất xúc tác sinh học", "Chất ức chế", "Sản phẩm"], ans: "B", exp: "Enzyme là các chất xúc tác sinh học siêu việt giúp chuyển hóa vật chất tức thời."},
                    {q: "Vì sao nồng độ O2 cao làm than cháy sáng rực rỡ hơn trong không khí?", opts: ["Vì áp suất thấp", "Vì nồng độ O2 lớn làm số va chạm hiệu quả tăng mạnh", "Do có xúc tác", "Do O2 tinh khiết nóng hơn"], ans: "B", exp: "Tăng nồng độ chất phản ứng làm tăng số lượng va chạm hiệu quả mỗi giây."},
                    {q: "Sự phụ thuộc của tốc độ vào nồng độ được thể hiện qua định luật nào?", opts: ["Định luật bảo toàn khối lượng", "Định luật tác dụng khối lượng", "Định luật tuần hoàn", "Định luật Hess"], ans: "B", exp: "Đó là Định luật tác dụng khối lượng: v = k * [A]^a * [B]^b."}
                ])
            },
            "c7-l21": {
                title: "Nhóm halogen",
                chapterInfo: "Chương 7: Nguyên tố nhóm halogen",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Gồm F, Cl, Br, I (nhóm VIIA). Cấu hình e: ns2 np5. Tồn tại trong tự nhiên chủ yếu ở dạng hợp chất (muối).</li>
            <li>Tính chất vật lí: Từ F đến I màu sắc đậm dần, trạng thái Khí → Lỏng → Rắn, nhiệt độ nóng chảy/sôi tăng dần.</li>
            <li>Tính chất hoá học: Tính phi kim và tính oxi hoá rất mạnh (giảm dần từ F → I).</li>
            <li>Phản ứng: Tác dụng với kim loại, H₂, H₂O (Cl₂ phản ứng thuận nghịch tạo HCl + HClO có tính tẩy màu), Kiềm (tạo nước Javel ở nhiệt độ thường, tạo muối chlorate ở nhiệt độ cao), Halogen mạnh đẩy Halogen yếu ra khỏi muối.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <div class="flex flex-wrap gap-4 mb-3 justify-center">
            <img src="./images/hinh-21-4.png" alt="Hình 21.1" class="max-w-full h-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        </div>
        <p class="font-light text-sm italic">Hình 21.1 (Đá muối Himalaya); Hình 21.3 (Sự thăng hoa của Iodine); Hình 21.4 (Tính tẩy màu của khí Chlorine ẩm); Phương trình điều chế Chlorine bằng MnO₂/KMnO₄.</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">Chlorine chỉ tẩy màu được khi "ẩm", vì nước kết hợp với Cl₂ sinh ra Hypochlorous acid (HClO) - tác nhân oxi hoá thực sự diệt vi khuẩn.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c7_l21', [
                    {q: "Cấu hình electron lớp ngoài cùng của các nguyên tử halogen là:", opts: ["ns2 np4", "ns2 np5", "ns2 np6", "ns1 np6"], ans: "B", exp: "Halogen ở nhóm VIIA, có 7 electron hóa trị ngoài cùng."},
                    {q: "Tại sao Fluorine không bao giờ thể hiện số oxi hóa dương?", opts: ["Vì F là kim loại", "Vì F có bán kính lớn nhất", "Vì F có độ âm điện lớn nhất", "Vì F nằm ở chu kì 3"], ans: "C", exp: "F có độ âm điện 3,98 (cao nhất BTH), chỉ có thể hút e (số OXH -1)."},
                    {q: "Halogen tồn tại chủ yếu ở trạng thái nào trong tự nhiên?", opts: ["Đơn chất", "Hợp chất muối halide", "Khí hòa tan", "Dạng plasma"], ans: "B", exp: "Halogen có tính oxi hóa quá mạnh, dễ dàng tạo muối với KL (Halogen = sinh ra muối)."},
                    {q: "Từ F đến I, bán kính nguyên tử biến đổi theo chiều nào?", opts: ["Tăng dần", "Giảm dần", "Không đổi", "Tăng rồi giảm"], ans: "A", exp: "Số lớp electron tăng dần (từ 2 đến 5) nên kích thước to lên."},
                    {q: "Hiện tượng xảy ra khi cho dây sắt nung đỏ vào bình khí chlorine là:", opts: ["Không có hiện tượng", "Cháy tạo khói trắng", "Bốc cháy tạo khói nâu đỏ", "Sắt chuyển màu đen"], ans: "C", exp: "Phản ứng mãnh liệt tạo Iron(III) chloride có dạng khói nâu đỏ."}
                ])
            },
            "c7-l22": {
                title: "Hydrogen halide và Muối halide",
                chapterInfo: "Chương 7: Nguyên tố nhóm halogen",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
            <li>Hydrogen halide (HX): Nhiệt độ sôi tăng từ HCl → HBr → HI, nhưng HF sôi cao bất thường do có liên kết hydrogen mạnh.</li>
            <li>Tính acid (Dung dịch Hydrohalic acid): Tăng dần từ HF (rất yếu) đến HI (rất mạnh) do chiều dài liên kết tăng, dễ đứt gãy.</li>
            <li>Muối halide: Dùng dung dịch AgNO3 để nhận biết. AgF (tan), AgCl (kết tủa trắng), AgBr (kết tủa vàng nhạt), AgI (kết tủa vàng đậm).</li>
            <li>Tính khử: Tăng dần Cl- < Br- < I-. Khi phản ứng với H₂SO₄ đặc: Br- tạo SO₂, còn I- khử sâu xuống H2S.</li>
        </ul>
    </div>
    <div class="mb-6 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h4 class="font-semibold text-lg text-emerald-600 dark:text-emerald-400 mb-3"><i class="fa-solid fa-image mr-2"></i>Ví dụ & Hình ảnh</h4>
        <p class="font-light text-sm italic">Bảng 22.1 (Đặc điểm HX); Hình 22.2 (Màu sắc kết tủa AgCl, AgBr, AgI); Phản ứng ăn mòn thuỷ tinh của HF (SiO₂ + 4HF).</p>
    </div>
    <div class="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl shadow-sm border border-amber-200 dark:border-amber-800">
        <h4 class="font-semibold text-lg text-amber-600 dark:text-amber-400 mb-2"><i class="fa-regular fa-lightbulb mr-2"></i>Mẹo học tập</h4>
        <p class="font-light">HF dù là acid yếu nhất nhưng lại có một "siêu năng lực" mà các acid mạnh khác không có: Ăn mòn thuỷ tinh. Tuyệt đối không đựng dung dịch HF trong bình thuỷ tinh.</p>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c7_l22', [
                    {q: "Dùng chất nào làm thuốc thử để nhận biết các ion F-, Cl-, Br-, I- trong dung dịch?", opts: ["NaOH", "BaCl2", "AgNO3", "Quỳ tím"], ans: "C", exp: "AgNO3 cho ra 3 loại kết tủa với màu sắc đặc trưng để nhận diện."},
                    {q: "Tính acid của dãy hydrohalic acid biến đổi như thế nào?", opts: ["Tăng dần từ HF đến HI", "Giảm dần từ HF đến HI", "Tăng rồi giảm", "Bằng nhau"], ans: "A", exp: "Từ HF tới HI, bán kính nguyên tử X tăng, liên kết H-X dài và yếu, dễ phân li H+ hơn."},
                    {q: "Phương trình chứng minh Chlorine có tính oxi hóa mạnh hơn Bromine?", opts: ["Cl2 + H2 -> 2HCl", "Cl2 + 2NaBr -> 2NaCl + Br2", "Br2 + 2NaCl -> 2NaBr + Cl2", "Cl2 + H2O -> HCl + HClO"], ans: "B", exp: "Cl2 có thể đẩy Br2 ra khỏi muối vì tính oxi hóa mạnh hơn."},
                    {q: "Kết tủa AgCl có màu gì?", opts: ["Vàng nhạt", "Vàng đậm", "Đen", "Trắng"], ans: "D", exp: "Bạc clorua là kết tủa trắng đặc trưng."},
                    {q: "Tính khử của các ion halide biến đổi thế nào từ Cl- đến I-?", opts: ["Tăng dần", "Giảm dần", "Giữ nguyên", "Chỉ Cl- có tính khử"], ans: "A", exp: "Kích thước ion I- lớn nhất, giữ e ngoài cùng kém nhất nên dễ nhường e (tính khử mạnh nhất)."}
                ])
            },
            "c7-l23": {
                title: "Ôn tập chương 7",
                chapterInfo: "Chương 7: Nguyên tố nhóm halogen",
                noidung: `
<div class="prose dark:prose-invert max-w-none">
    <div class="mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 class="font-semibold text-lg text-blue-600 dark:text-blue-400 mb-3"><i class="fa-solid fa-book-open mr-2"></i>Nội dung cốt lõi</h4>
        <ul class="list-disc pl-5 space-y-2 font-light">
        </ul>
    </div>
    <div class="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl border-l-4 border-indigo-500 shadow-sm">
        <h4 class="font-bold text-indigo-700 dark:text-indigo-300 mb-2"><i class="fa-solid fa-link mr-2"></i>Kết luận bản chất</h4>
        <p class="font-light text-sm">Các hiện tượng hoá học, sự biến đổi tính chất, hay cấu trúc vi mô đều tuân theo các quy luật bảo toàn và xu hướng đạt đến trạng thái năng lượng thấp nhất, bền vững nhất.</p>
    </div>
</div>
        `,
                baitap: generateQuiz('c7_l23', [
                    {q: "Khí Halogen nào có màu vàng lục?", opts: ["F2", "Cl2", "Br2", "I2"], ans: "B", exp: "Cl2 là chất khí màu vàng lục, xốc và độc."},
                    {q: "Trong các HX, chất nào có nhiệt độ sôi cao nhất?", opts: ["HF", "HCl", "HBr", "HI"], ans: "A", exp: "Do HF tạo được liên kết Hydrogen liên phân tử, kéo nhiệt độ sôi cao vọt bất thường."},
                    {q: "Sản phẩm khi sục khí Cl2 vào dung dịch NaOH loãng, nguội (nước Javel) là:", opts: ["NaCl, NaClO3", "NaCl, NaClO, H2O", "NaClO, H2O", "NaCl, H2O"], ans: "B", exp: "Nước Javel là hỗn hợp của NaCl và Sodium hypochlorite (NaClO)."},
                    {q: "Liên kết trong phân tử Halogen X2 là:", opts: ["Cộng hóa trị phân cực", "Cộng hóa trị không phân cực", "Liên kết ion", "Liên kết Hydrogen"], ans: "B", exp: "Hai nguyên tử X giống hệt nhau, không có sự chênh lệch độ âm điện."},
                    {q: "Dung dịch HF không được chứa trong bình làm bằng chất liệu gì?", opts: ["Nhựa", "Thủy tinh", "Gốm", "Sắt"], ans: "B", exp: "HF ăn mòn thủy tinh (SiO2) nên phải đựng trong chai nhựa."}
                ])
            },
            "c1-g6-l1": {
                title: "Các thể của chất và sự chuyển thể",
                chapterInfo: "Chương 1: Chất (Lớp 6)",
                noidung: `<div class="prose dark:prose-invert max-w-none">
                    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Các thể của chất (Rắn, Lỏng, Khí)</h3>
                    <p>Mọi chất đều được cấu tạo từ các hạt vô cùng nhỏ bé. Cách các hạt này sắp xếp và chuyển động quyết định thể của chất.</p>
                    <div class="my-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <!-- Thể rắn -->
                        <div class="bg-slate-50 dark:bg-gray-800 p-4 rounded-xl border border-slate-200 dark:border-gray-700 flex flex-col items-center">
                            <h4 class="font-bold mb-4 text-slate-800 dark:text-white">Thể Rắn (Solid)</h4>
                            <div class="w-32 h-32 bg-blue-100 dark:bg-blue-900/40 rounded-lg p-2 flex flex-wrap gap-1 justify-center content-center border border-blue-200 dark:border-blue-800">
                                ${Array(16).fill('<div class="w-5 h-5 bg-blue-500 rounded-full shadow-sm"></div>').join('')}
                            </div>
                            <p class="text-xs text-center mt-4 text-slate-600 dark:text-gray-400">Các hạt xếp chặt, dao động tại chỗ. Có hình dạng và thể tích xác định.</p>
                        </div>
                        <!-- Thể lỏng -->
                        <div class="bg-slate-50 dark:bg-gray-800 p-4 rounded-xl border border-slate-200 dark:border-gray-700 flex flex-col items-center">
                            <h4 class="font-bold mb-4 text-slate-800 dark:text-white">Thể Lỏng (Liquid)</h4>
                            <div class="w-32 h-32 bg-teal-100 dark:bg-teal-900/40 rounded-b-xl rounded-t-sm p-2 relative overflow-hidden flex items-end justify-center pb-2 border border-teal-200 dark:border-teal-800 border-t-0">
                                <div class="absolute inset-0 bg-teal-200/50 dark:bg-teal-800/50 animate-[wave_3s_ease-in-out_infinite]"></div>
                                <div class="relative z-10 flex gap-2 flex-wrap justify-center bottom-0 w-full">
                                    ${Array(12).fill('<div class="w-5 h-5 bg-teal-500 rounded-full shadow-sm animate-[bounce_2s_infinite]"></div>').join('')}
                                </div>
                            </div>
                            <p class="text-xs text-center mt-4 text-slate-600 dark:text-gray-400">Các hạt trượt lên nhau. Thể tích xác định, hình dạng theo vật chứa.</p>
                        </div>
                        <!-- Thể khí -->
                        <div class="bg-slate-50 dark:bg-gray-800 p-4 rounded-xl border border-slate-200 dark:border-gray-700 flex flex-col items-center">
                            <h4 class="font-bold mb-4 text-slate-800 dark:text-white">Thể Khí (Gas)</h4>
                            <div class="w-32 h-32 bg-gray-100 dark:bg-gray-700/40 rounded-xl relative overflow-hidden border border-gray-200 dark:border-gray-600">
                                <div class="absolute top-2 left-2 w-4 h-4 bg-gray-500 dark:bg-gray-400 rounded-full animate-[ping_3s_infinite]"></div>
                                <div class="absolute bottom-4 right-4 w-4 h-4 bg-gray-500 dark:bg-gray-400 rounded-full animate-[ping_2s_infinite_reverse]"></div>
                                <div class="absolute top-1/2 left-1/2 w-4 h-4 bg-gray-500 dark:bg-gray-400 rounded-full animate-[ping_2.5s_infinite]"></div>
                            </div>
                            <p class="text-xs text-center mt-4 text-slate-600 dark:text-gray-400">Các hạt chuyển động hỗn độn, cách xa nhau. Không có hình dạng/thể tích xác định.</p>
                        </div>
                    </div>
                </div>`,
                baitap: generateQuiz('c1_g6', [{q: "Chất khí có đặc điểm nào?", opts: ["Hình dạng xác định", "Thể tích xác định", "Các hạt chuyển động tự do", "Các hạt xếp chặt"], ans: "C", exp: "Các hạt ở thể khí cách xa nhau và chuyển động hỗn độn."}])
            },
            "c1-g7-l1": {
                title: "Sơ lược về Bảng tuần hoàn các nguyên tố hóa học",
                chapterInfo: "Chương 1: Bảng tuần hoàn (Lớp 7)",
                noidung: `<div class="prose dark:prose-invert max-w-none">
                    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Cấu tạo Bảng tuần hoàn</h3>
                    <p>Bảng tuần hoàn được sắp xếp theo chiều tăng dần của điện tích hạt nhân.</p>
                    <div class="my-6 flex justify-center">
                        <div class="w-48 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white shadow-lg text-center transform hover:scale-105 transition-transform">
                            <div class="text-left text-sm font-bold opacity-80">8</div>
                            <div class="text-5xl font-black mt-2 mb-1">O</div>
                            <div class="text-base font-bold">Oxygen</div>
                            <div class="text-sm opacity-80 mt-1">15.999</div>
                        </div>
                    </div>
                </div>`,
                baitap: generateQuiz('c1_g7', [{q: "Bảng tuần hoàn hiện nay được sắp xếp theo nguyên tắc nào?", opts: ["Khối lượng tăng dần", "Điện tích hạt nhân tăng dần", "Số nơtron tăng dần", "Thứ tự bảng chữ cái"], ans: "B", exp: "Nguyên tắc cơ bản là xếp theo Z (điện tích hạt nhân) tăng dần."}])
            },
            "c1-g8-l1": {
                title: "Thang đo pH",
                chapterInfo: "Chương 1: Acid - Base (Lớp 8)",
                noidung: `<div class="prose dark:prose-invert max-w-none">
                    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Thang đo pH</h3>
                    <p>pH là chỉ số đo độ acid hay base của một dung dịch. Thang pH thường từ 0 đến 14.</p>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>pH < 7:</strong> Môi trường Acid (pH càng nhỏ acid càng mạnh).</li>
                        <li><strong>pH = 7:</strong> Môi trường Trung tính (như nước tinh khiết).</li>
                        <li><strong>pH > 7:</strong> Môi trường Base (pH càng lớn base càng mạnh).</li>
                    </ul>
                    
                    <div class="my-8 w-full bg-slate-50 dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-gray-700">
                        <div class="flex w-full h-12 rounded-full overflow-hidden shadow-inner">
                            <div class="flex-1 bg-red-600 flex items-center justify-center text-white text-xs font-bold" title="pH 0-2">0</div>
                            <div class="flex-1 bg-orange-500 flex items-center justify-center text-white text-xs font-bold" title="pH 3-4">3</div>
                            <div class="flex-1 bg-yellow-400 flex items-center justify-center text-slate-800 text-xs font-bold" title="pH 5-6">5</div>
                            <div class="flex-1 bg-green-500 flex items-center justify-center text-white text-xs font-bold shadow-[0_0_10px_rgba(34,197,94,0.8)] z-10 scale-110" title="pH 7 (Trung tính)">7</div>
                            <div class="flex-1 bg-teal-400 flex items-center justify-center text-white text-xs font-bold" title="pH 8-9">9</div>
                            <div class="flex-1 bg-blue-500 flex items-center justify-center text-white text-xs font-bold" title="pH 10-12">11</div>
                            <div class="flex-1 bg-indigo-700 flex items-center justify-center text-white text-xs font-bold" title="pH 13-14">14</div>
                        </div>
                        <div class="flex justify-between mt-4 text-sm font-bold text-slate-600 dark:text-gray-400 px-2">
                            <span><i class="fa-solid fa-lemon text-yellow-500 mr-1"></i> Acid</span>
                            <span>Trung tính</span>
                            <span>Base <i class="fa-solid fa-soap text-blue-400 ml-1"></i></span>
                        </div>
                    </div>
                </div>`,
                baitap: generateQuiz('c1_g8', [{q: "Dung dịch có pH = 2 có môi trường gì?", opts: ["Base mạnh", "Acid mạnh", "Trung tính", "Base yếu"], ans: "B", exp: "pH < 7 là acid, số càng nhỏ (2) thì acid càng mạnh."}])
            },
            "c1-g9-l1": {
                title: "Tính chất của Kim loại",
                chapterInfo: "Chương 1: Kim loại học (Lớp 9)",
                noidung: `<div class="prose dark:prose-invert max-w-none">
                    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">TỔNG HỢP TÍNH CHẤT VẬT LÍ VÀ HOÁ HỌC CHUNG CỦA KIM LOẠI</h3>
                    
                    <h4 class="font-bold mt-4 mb-2 text-slate-800 dark:text-white">1. Tính chất vật lí</h4>
                    <p>Ở điều kiện thường, các kim loại (trừ thuỷ ngân ở thể lỏng) đều ở thể rắn và có những tính chất vật lí chung nổi bật sau:</p>
                    <ul class="list-disc pl-6 mb-4">
                        <li><strong>Tính dẻo:</strong> Kim loại có thể dễ dàng bị rèn, dát mỏng hoặc kéo thành sợi do sự trượt lên nhau của các mạng tinh thể kim loại mà không bị tách rời (nhờ các electron tự do). Các kim loại dẻo nhất có thể kể đến là vàng (Au), bạc (Ag), nhôm (Al), đồng (Cu)...</li>
                        <li><strong>Tính dẫn điện và dẫn nhiệt:</strong> Nhờ sự di chuyển của các electron tự do trong mạng tinh thể, kim loại có khả năng dẫn điện và dẫn nhiệt rất tốt. Bạc là kim loại dẫn điện/nhiệt tốt nhất, tiếp theo là đồng, vàng, nhôm...</li>
                        <li><strong>Có ánh kim:</strong> Bề mặt kim loại có khả năng phản xạ hầu hết các tia sáng nhìn thấy được, tạo ra vẻ sáng lấp lánh đặc trưng gọi là ánh kim.</li>
                    </ul>

                    <!-- Mô phỏng Biển Electron -->
                    <div class="my-8 p-6 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 w-full overflow-hidden flex flex-col items-center">
                        <h5 class="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Mô phỏng "Biển Electron" trong mạng tinh thể Kim loại</h5>
                        <div class="relative w-64 h-48 bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded-lg overflow-hidden border-2 border-slate-400 shadow-inner">
                            <!-- Các ion dương -->
                            <div class="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-2 p-2">
                                ${Array(12).fill('<div class="w-10 h-10 bg-slate-400 dark:bg-slate-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md border-2 border-slate-300 dark:border-slate-400 z-10">+</div>').join('')}
                            </div>
                            <!-- Electron tự do bay lượn -->
                            <div class="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow] z-20 animate-[ping_4s_infinite]"></div>
                            <div class="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow] z-20 animate-[ping_3s_infinite_reverse] top-10 left-10"></div>
                            <div class="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow] z-20 animate-[ping_2s_infinite] top-20 left-40"></div>
                            <div class="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow] z-20 animate-[ping_5s_infinite_reverse] top-30 left-20"></div>
                            <!-- Dòng điện giả lập -->
                            <div class="absolute inset-0 bg-blue-400/20 translate-x-[-100%] animate-[slide_3s_linear_infinite]"></div>
                        </div>
                        <p class="text-xs text-center mt-4 text-slate-500">Các electron tự do (màu vàng) di chuyển qua lại giữa các ion dương (+) giúp kim loại dẫn điện và dẻo dai.</p>
                    </div>

                    <h4 class="font-bold mt-6 mb-2 text-slate-800 dark:text-white">2. Tính chất hoá học</h4>
                    <p>Tính chất hoá học chung đặc trưng của kim loại là <strong>tính khử</strong> (dễ nhường electron hoá trị để trở thành ion dương).</p>
                    <ul class="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Tác dụng với phi kim:</strong> Hầu hết kim loại tác dụng với oxygen tạo oxide (trừ Au, Ag, Pt). Tác dụng với phi kim khác tạo muối.</li>
                        <li><strong>Tác dụng với nước:</strong> Kim loại mạnh (K, Na, Ca, Ba) tác dụng mãnh liệt ở điều kiện thường tạo base và khí $H_2$.</li>
                        <li><strong>Tác dụng với dung dịch acid:</strong> Kim loại đứng trước H trong dãy hoạt động đẩy được H ra khỏi HCl, $H_2SO_4$ loãng.</li>
                        <li><strong>Tác dụng với dung dịch muối:</strong> Kim loại mạnh đẩy kim loại yếu ra khỏi dung dịch muối.</li>
                    </ul>
                </div>`,
                baitap: generateQuiz('c1_g9', [
                    {q: "Kim loại nào dẻo nhất, có thể dát mỏng đến mức ánh sáng xuyên qua?", opts: ["Nhôm (Al)", "Đồng (Cu)", "Vàng (Au)", "Bạc (Ag)"], ans: "C", exp: "Vàng (Au) là kim loại có tính dẻo nhất."},
                    {q: "Tính chất vật lí chung của kim loại (dẻo, dẫn điện, dẫn nhiệt, ánh kim) là do yếu tố nào gây ra?", opts: ["Khối lượng riêng lớn", "Các electron tự do trong mạng tinh thể", "Lực hút hạt nhân mạnh", "Độ cứng cao"], ans: "B", exp: "Các electron tự do (biển electron) là nguyên nhân chính gây ra các tính chất vật lý chung của kim loại."},
                    {q: "Kim loại nào sau đây KHÔNG phản ứng với dung dịch HCl loãng?", opts: ["Fe", "Zn", "Mg", "Cu"], ans: "D", exp: "Cu (Đồng) đứng sau Hydrogen trong dãy hoạt động hóa học nên không đẩy được H ra khỏi acid loãng."}
                ])
            },
            "c1-g11-l1": {
                title: "Cân bằng hoá học",
                chapterInfo: "Chương 1: Cân bằng hoá học (Lớp 11)",
                noidung: `<div class="prose dark:prose-invert max-w-none">
                    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Trạng thái Cân bằng</h3>
                    <p>Trong phản ứng thuận nghịch, cân bằng hóa học là trạng thái mà tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch ($v_t = v_n$).</p>
                    
                    <div class="my-8 flex flex-col items-center bg-slate-50 dark:bg-gray-800 p-8 rounded-xl border border-slate-200 dark:border-gray-700">
                        <div class="relative w-64 h-32 flex items-center justify-center">
                            <div class="absolute w-full h-2 bg-slate-300 dark:bg-gray-600 rounded-full origin-center transition-transform duration-1000 ease-in-out" id="scale-beam">
                                <div class="absolute -top-10 -left-6 w-16 h-16 bg-blue-100 border-2 border-blue-500 rounded-xl flex items-center justify-center font-bold text-blue-700 shadow-md">Chất<br>Đầu</div>
                                <div class="absolute -top-10 -right-6 w-16 h-16 bg-green-100 border-2 border-green-500 rounded-xl flex items-center justify-center font-bold text-green-700 shadow-md">Sản<br>Phẩm</div>
                            </div>
                            <div class="absolute bottom-0 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[25px] border-b-slate-700 dark:border-b-gray-400"></div>
                        </div>
                        <p class="text-sm font-semibold text-slate-600 dark:text-gray-400 mt-6 text-center">Trạng thái cân bằng động: Phản ứng vẫn đang xảy ra nhưng nồng độ các chất không đổi.</p>
                    </div>
                </div>`,
                baitap: generateQuiz('c1_g11', [{q: "Ở trạng thái cân bằng hóa học, điều gì xảy ra?", opts: ["Phản ứng dừng lại hoàn toàn", "Nồng độ chất đầu bằng 0", "Tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch", "Tất cả chất đầu biến thành sản phẩm"], ans: "C", exp: "Cân bằng hóa học là cân bằng động, vt = vn."}])
            },
            "c1-g12-l1": {
                title: "Ester",
                chapterInfo: "Chương 1: Ester - Lipid (Lớp 12)",
                noidung: `<div class="prose dark:prose-invert max-w-none">
                    <h3 class="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Phản ứng Ester hóa</h3>
                    <p>Khi thay thế nhóm -OH ở nhóm carboxyl của carboxylic acid bằng nhóm -OR' của alcohol, ta được ester.</p>
                    <div class="my-6 p-6 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 overflow-x-auto text-center font-mono font-bold text-lg">
                        <span class="text-red-500">R-COOH</span> + <span class="text-blue-500">R'-OH</span> 
                        <span class="mx-2 text-slate-400">&harr;</span> 
                        <span class="text-purple-600">R-COO-R'</span> + H<sub>2</sub>O
                    </div>
                    <p class="text-sm italic text-slate-600 dark:text-gray-400">Phản ứng cần xúc tác $H_2SO_4$ đặc và đun nóng. Ester thường có mùi thơm hoa quả đặc trưng (mùi chuối, mùi dứa...).</p>
                </div>`,
                baitap: generateQuiz('c1_g12', [{q: "Phản ứng ester hóa có đặc điểm gì?", opts: ["Là phản ứng một chiều", "Là phản ứng thuận nghịch", "Xảy ra cực kỳ nhanh", "Không cần xúc tác"], ans: "B", exp: "Phản ứng ester hóa giữa acid và alcohol là phản ứng thuận nghịch, cần xúc tác H2SO4 đặc."}])
            }
        };