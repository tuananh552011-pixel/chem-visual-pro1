let currentActiveGrade = 10;
        let currentLessonId = null;
        let savedBookmarks = JSON.parse(localStorage.getItem('chemMaster_bookmarks') || '[]');
        let studyHistory = JSON.parse(localStorage.getItem('chemMaster_history') || '[]');
        
        // CÁC BIẾN DỮ LIỆU PHẢI ĐƯỢC KHAI BÁO TRƯỚC KHI ĐƯỢC SỬ DỤNG TRONG gradeDataMap
        const chemistry6Data = [
            {
                chapter: 1, title: "Chất và sự biến đổi của chất",
                lessons: [{ id: "c1-g6-l1", name: "Các thể của chất và sự chuyển thể" }],
                icon: "fa-cubes", color: "from-teal-400 to-teal-600"
            }
        ];
        const chemistry7Data = [
            {
                chapter: 1, title: "Nguyên tử - Bảng tuần hoàn",
                lessons: [{ id: "c1-g7-l1", name: "Sơ lược về bảng tuần hoàn các nguyên tố hóa học" }],
                icon: "fa-table-list", color: "from-indigo-400 to-indigo-600"
            }
        ];
        const chemistry8Data = [
            {
                chapter: 1, title: "Acid - Base - pH - Oxide - Muối",
                lessons: [{ id: "c1-g8-l1", name: "Thang đo pH" }],
                icon: "fa-vial", color: "from-pink-400 to-pink-600"
            }
        ];
        const chemistry9Data = [
            {
                chapter: 1, title: "Kim loại học",
                lessons: [{ id: "c1-g9-l1", name: "Tính chất của Kim loại" }],
                icon: "fa-hammer", color: "from-slate-400 to-slate-600"
            }
        ];
        
        // Data for Grade 10 Chemistry (Extracted from PDF Table of Contents)
        const chemistry10Data = [
            {
                chapter: "Tích hợp",
                title: "Chuyên Đề Tuần Hoàn: Nguyên tử, Bán kính, Oxit & Hiđroxit",
                lessons: [
                    { id: "c-tichhop-1", name: "Sự Biến Đổi Tuần Hoàn (Đầy Đủ)" }
                ],
                icon: "fa-atom-simple",
                color: "from-fuchsia-500 to-pink-600"
            },

    {
        chapter: 0,
        title: "Bài mở đầu",
        lessons: [
            { id: "c0-l0", name: "Hóa học và sự phát triển" }
        ],
        icon: "fa-door-open",
        color: "from-gray-400 to-gray-600"
    },
            {
                chapter: 1,
                title: "Cấu tạo nguyên tử",
                lessons: [
                    { id: "c1-l1", name: "Thành phần của nguyên tử" }, 
                    { id: "c1-l2", name: "Nguyên tố hoá học" }, 
                    { id: "c1-l3", name: "Cấu trúc lớp vỏ electron nguyên tử" }, 
                    { id: "c1-l4", name: "Ôn tập chương 1" }
                ],
                icon: "fa-atom",
                color: "from-blue-400 to-blue-600"
            },
            {
                chapter: 2,
                title: "Bảng tuần hoàn các nguyên tố hoá học và định luật tuần hoàn",
                lessons: [
                    { id: "c2-l5", name: "Cấu tạo của bảng tuần hoàn" }, 
                    { id: "c2-l6", name: "Xu hướng biến đổi một số tính chất" }, 
                    { id: "c2-l7", name: "Xu hướng biến đổi thành phần hợp chất" },
                    { id: "c2-l8", name: "Định luật tuần hoàn" },
                    { id: "c2-l9", name: "Ôn tập chương 2" }
                ],
                icon: "fa-table-cells-large",
                color: "from-emerald-400 to-emerald-600"
            },
            {
                chapter: 3,
                title: "Liên kết hoá học",
                lessons: [
                    { id: "c3-l10", name: "Quy tắc octet" }, 
                    { id: "c3-l11", name: "Liên kết ion" }, 
                    { id: "c3-l12", name: "Liên kết cộng hoá trị" },
                    { id: "c3-l13", name: "Liên kết hydrogen và tương tác van der Waals" },
                    { id: "c3-l14", name: "Ôn tập chương 3" }
                ],
                icon: "fa-link",
                color: "from-purple-400 to-purple-600"
            },
            {
                chapter: 4,
                title: "Phản ứng oxi hoá - khử",
                lessons: [
                    { id: "c4-l15", name: "Phản ứng oxi hoá - khử" }, 
                    { id: "c4-l16", name: "Ôn tập chương 4" }
                ],
                icon: "fa-bolt",
                color: "from-amber-400 to-amber-600"
            },
            {
                chapter: 5,
                title: "Năng lượng hoá học",
                lessons: [
                    { id: "c5-l17", name: "Biến thiên enthalpy trong các phản ứng hoá học" },
                    { id: "c5-l18", name: "Ôn tập chương 5" }
                ],
                icon: "fa-fire",
                color: "from-red-400 to-red-600"
            },
            {
                chapter: 6,
                title: "Tốc độ phản ứng",
                lessons: [
                    { id: "c6-l19", name: "Tốc độ phản ứng" },
                    { id: "c6-l20", name: "Ôn tập chương 6" }
                ],
                icon: "fa-gauge-high",
                color: "from-orange-400 to-orange-600"
            },
            {
                chapter: 7,
                title: "Nguyên tố nhóm halogen",
                lessons: [
                    { id: "c7-l21", name: "Nhóm halogen" },
                    { id: "c7-l22", name: "Hydrogen halide và Muối halide" },
                    { id: "c7-l23", name: "Ôn tập chương 7" }
                ],
                icon: "fa-flask-vial",
                color: "from-teal-400 to-teal-600"
            }
        ];

        const chemistry11Data = [
            {
                chapter: 1, title: "Cân bằng hoá học",
                lessons: [{ id: "c1-g11-l1", name: "Cân bằng hoá học" }],
                icon: "fa-scale-balanced", color: "from-cyan-400 to-cyan-600"
            }
        ];
        
        const chemistry12Data = [
            {
                chapter: 1, title: "Ester - Lipid",
                lessons: [{ id: "c1-g12-l1", name: "Ester" }],
                icon: "fa-droplet", color: "from-amber-400 to-amber-600"
            }
        ];

        // KHAI BÁO BẢN ĐỒ DỮ LIỆU SAU KHI ĐÃ CÓ ĐỦ DỮ LIỆU CÁC LỚP
        const gradeInfoMap = {
            6: { title: "Khoa học Tự nhiên 6", subtitle: "Chất và sự biến đổi • KNTT" },
            7: { title: "Khoa học Tự nhiên 7", subtitle: "Nguyên tử - BTH • KNTT" },
            8: { title: "Khoa học Tự nhiên 8", subtitle: "Acid - Base - Muối • KNTT" },
            9: { title: "Khoa học Tự nhiên 9", subtitle: "Kim loại học • KNTT" },
            10: { title: "Hóa học 10", subtitle: "Kết nối tri thức với cuộc sống • 7 Chương" },
            11: { title: "Hóa học 11", subtitle: "Cân bằng hóa học - Nitrogen • KNTT" },
            12: { title: "Hóa học 12", subtitle: "Hóa Hữu cơ - Vô cơ • KNTT" }
        };

        const gradeDataMap = {
            6: chemistry6Data, 
            7: chemistry7Data, 
            8: chemistry8Data, 
            9: chemistry9Data,
            10: chemistry10Data, 
            11: chemistry11Data, 
            12: chemistry12Data
        };