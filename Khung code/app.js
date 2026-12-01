// =========================================================
// CHEM VISUAL PRO - CORE APPLICATION LOGIC (app.js)
// =========================================================

// 1. TẠO GIAO DIỆN TRẮC NGHIỆM (QUIZ GENERATOR)
function generateQuiz(prefix, questions) {
    return `<div class="space-y-6" id="quiz-container">
        <h3 class="text-xl font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-gray-700 pb-2">Bài tập củng cố</h3>
        ${questions.map((q, i) => `
        <div class="question-block bg-white dark:bg-gray-800 p-5 rounded-xl border border-slate-200 dark:border-gray-700 shadow-sm transition-shadow" data-correct="${q.ans}">
            <p class="font-semibold mb-4 text-slate-800 dark:text-gray-200"><span class="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded text-xs mr-2 font-bold">Câu ${i+1}</span> ${q.q}</p>
            <div class="space-y-2.5 text-slate-700 dark:text-gray-300 options-container">
                ${q.opts.map((opt, j) => {
                    const val = ['A','B','C','D'][j];
                    return `<label class="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-700/60 cursor-pointer transition-colors option-label relative">
                        <input type="radio" name="${prefix}_q${i}" value="${val}" class="w-4 h-4 text-blue-600 focus:ring-blue-500"> 
                        <span class="font-bold w-6">${val}.</span> <span>${opt}</span>
                    </label>`;
                }).join('')}
            </div>
            <div class="answer-explanation hidden mt-4 p-4 bg-blue-50/70 dark:bg-blue-900/25 rounded-lg text-sm border border-blue-100 dark:border-blue-800/50">
                <strong class="block mb-1.5 text-blue-800 dark:text-blue-300 text-base border-b border-blue-200 dark:border-blue-800 pb-1">Giải thích chi tiết:</strong> 
                <span class="text-slate-700 dark:text-gray-300 leading-relaxed">${q.exp}</span>
            </div>
        </div>`).join('')}
        <div class="mt-6 flex justify-end gap-3 items-center" id="quiz-actions">
            <button onclick="submitQuiz()" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md transition-all flex items-center gap-2">
                <i class="fa-solid fa-check-to-slot"></i> Nộp bài kiểm tra
            </button>
        </div>
    </div>`;
}

// 2. CHẤM ĐIỂM & LÀM LẠI BÀI TRẮC NGHIỆM
function submitQuiz() {
    const qBlocks = document.querySelectorAll('.question-block');
    let score = 0;
    let answered = 0;

    qBlocks.forEach(block => {
        const correctAns = block.getAttribute('data-correct');
        const selectedInput = block.querySelector('input[type="radio"]:checked');
        const allInputs = block.querySelectorAll('input[type="radio"]');
        
        allInputs.forEach(input => input.disabled = true);
        
        if (selectedInput) {
            answered++;
            const selectedLabel = selectedInput.closest('label');
            if (selectedInput.value === correctAns) {
                score++;
                selectedLabel.classList.remove('border-slate-200', 'dark:border-gray-700', 'hover:bg-slate-50', 'dark:hover:bg-gray-700/60');
                selectedLabel.classList.add('bg-green-100', 'border-green-500', 'dark:bg-green-900/40', 'dark:border-green-500', 'text-green-800', 'dark:text-green-300');
                selectedLabel.innerHTML += '<i class="fa-solid fa-circle-check absolute right-4 text-green-600 dark:text-green-400 text-xl"></i>';
            } else {
                selectedLabel.classList.remove('border-slate-200', 'dark:border-gray-700', 'hover:bg-slate-50', 'dark:hover:bg-gray-700/60');
                selectedLabel.classList.add('bg-red-50', 'border-red-400', 'dark:bg-red-900/30', 'dark:border-red-600', 'text-red-700', 'dark:text-red-300');
                selectedLabel.innerHTML += '<i class="fa-solid fa-circle-xmark absolute right-4 text-red-500 dark:text-red-400 text-xl"></i>';
                
                const correctInput = block.querySelector(`input[value="${correctAns}"]`);
                if (correctInput) {
                    const correctLabel = correctInput.closest('label');
                    correctLabel.classList.add('border-green-500', 'border-2');
                }
            }
        } else {
            const correctInput = block.querySelector(`input[value="${correctAns}"]`);
            if (correctInput) {
                const correctLabel = correctInput.closest('label');
                correctLabel.classList.add('border-green-500', 'border-2', 'bg-green-50', 'dark:bg-green-900/20');
            }
        }
        
        const expEl = block.querySelector('.answer-explanation');
        if (expEl) expEl.classList.remove('hidden');
    });

    if (answered < qBlocks.length) {
        showToast(`Bạn chưa chọn đáp án cho ${qBlocks.length - answered} câu. Đã hiển thị đáp án đúng.`, 'info');
    } else {
        showToast(`Hoàn thành! Bạn làm đúng ${score}/${qBlocks.length} câu.`, score >= Math.ceil(qBlocks.length / 2) ? 'success' : 'info');
    }

    const actionsDiv = document.getElementById('quiz-actions');
    if (actionsDiv) {
        actionsDiv.innerHTML = `
            <div class="mr-auto py-2.5 px-4 rounded-lg font-bold text-lg ${score >= Math.ceil(qBlocks.length/2) ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-400'}">
                Kết quả: ${score} / ${qBlocks.length}
            </div>
            <button onclick="redoQuiz()" class="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white font-medium rounded-xl transition-all flex items-center gap-2">
                <i class="fa-solid fa-rotate-right"></i> Làm lại bài
            </button>
        `;
    }
}

function redoQuiz() {
    if (currentLessonId && lessonContents[currentLessonId]) {
        document.getElementById('tab-baitap').innerHTML = lessonContents[currentLessonId].baitap;
        showToast("Đã thiết lập lại bài tập.", "info");
    }
}

// 3. TRỢ GIẢNG AI ĐỒNG HÀNH
let selectedCharacter = null;
const charactersInfo = {
    'dino': { name: 'Khủng long Dino', icon: 'fa-dragon', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30' },
    'student': { name: 'Bạn Học Sinh', icon: 'fa-user-graduate', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    'robot': { name: 'Robot AI', icon: 'fa-robot', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/30' },
    'beaker': { name: 'Cốc Hóa Chất', icon: 'fa-flask', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-100 dark:bg-rose-900/30' }
};

function selectCharacter(id, btnEl) {
    selectedCharacter = charactersInfo[id];
    document.querySelectorAll('.char-btn').forEach(btn => btn.classList.remove('ring-4', 'ring-blue-400', 'border-transparent'));
    if (btnEl) btnEl.classList.add('ring-4', 'ring-blue-400', 'border-transparent');
    showToast(`Tuyệt vời! ${selectedCharacter.name} sẽ đồng hành cùng bạn.`, 'success');
    updateCharacterUI();
}

function updateCharacterUI() {
    const guideDiv = document.getElementById('character-guide');
    if (!guideDiv) return;
    if (!selectedCharacter) {
        guideDiv.innerHTML = '';
        guideDiv.classList.add('hidden');
        return;
    }
    guideDiv.classList.remove('hidden');
    guideDiv.innerHTML = `
        <div class="flex items-start gap-4 p-5 ${selectedCharacter.bg} rounded-2xl border border-slate-200/60 dark:border-gray-700 shadow-sm relative overflow-hidden">
            <div class="absolute -right-4 -bottom-4 opacity-10">
                <i class="fa-solid ${selectedCharacter.icon} text-9xl"></i>
            </div>
            <div class="w-14 h-14 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm shrink-0 z-10">
                <i class="fa-solid ${selectedCharacter.icon} text-2xl ${selectedCharacter.color}"></i>
            </div>
            <div class="z-10">
                <h4 class="font-bold text-slate-800 dark:text-gray-100 text-lg">${selectedCharacter.name}</h4>
                <p class="text-sm text-slate-700 dark:text-gray-300 mt-1 italic leading-relaxed">"Chào bạn! Cùng mình khám phá bài học thú vị hôm nay nhé. Chú ý các khung kết luận bản chất để hiểu sâu vấn đề hơn!"</p>
            </div>
        </div>
    `;
}

// 4. GIAO DIỆN SÁNG / TỐI & NGÔN NGỮ
let currentLang = 'vi';

function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById('themeIcon');
    const btn = document.getElementById('themeToggleBtn');
    
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        html.classList.add('light');
        if (icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
        if (btn) btn.classList.remove('active');
    } else {
        html.classList.remove('light');
        html.classList.add('dark');
        if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
        if (btn) btn.classList.add('active');
    }
    // Cập nhật lại màu nền của AnimatedList nếu đang mở
    if (!document.getElementById('view-bookmarks').classList.contains('hidden')) {
        renderBookmarksList();
    }
    if (!document.getElementById('view-history').classList.contains('hidden')) {
        renderHistoryList();
    }
}

function toggleLang() {
    const btn = document.getElementById('langToggle');
    if (currentLang === 'vi') {
        currentLang = 'en';
        if (btn) btn.innerText = 'EN';
        showToast('Switched to English (UI preview)', 'info');
    } else {
        currentLang = 'vi';
        if (btn) btn.innerText = 'VI';
        showToast('Đã chuyển sang Tiếng Việt', 'info');
    }
}

// 5. ASTRYX BANNER THÔNG BÁO
function showBanner(type, title, description = '') {
    const existing = document.getElementById('astryx-dynamic-banner');
    if (existing) existing.remove();

    const icons = {
        'info': 'fa-circle-info',
        'success': 'fa-circle-check',
        'warning': 'fa-triangle-exclamation',
        'error': 'fa-circle-xmark'
    };
    const iconClass = icons[type] || icons['info'];

    const container = document.createElement('div');
    container.id = 'astryx-dynamic-banner';
    container.className = 'astryx-banner-container';
    container.innerHTML = `
        <div class="astryx-banner ${type}">
            <i class="fa-solid ${iconClass} astryx-banner-icon"></i>
            <div class="astryx-banner-content">
                <span class="astryx-banner-title">${title}</span>
                ${description ? `<span class="astryx-banner-desc">${description}</span>` : ''}
            </div>
        </div>
    `;
    document.body.appendChild(container);
    requestAnimationFrame(() => container.classList.add('show'));
    setTimeout(() => {
        container.classList.remove('show');
        setTimeout(() => container.remove(), 400);
    }, 3500);
}

function showToast(message, type = 'info') {
    const bannerType = type === 'success' ? 'success' : (type === 'warning' ? 'warning' : (type === 'error' ? 'error' : 'info'));
    showBanner(bannerType, message);
}

// 6. ĐIỀU HƯỚNG TAB & TRANG
function setActiveTab(element, tabId) {
    if (!document.getElementById('view-lesson').classList.contains('hidden')) {
        document.querySelectorAll('.lesson-tab-content').forEach(el => el.classList.add('hidden'));
        const target = document.getElementById('tab-' + tabId);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('block');
        }
    } else if (tabId !== 'noidung') {
        showToast(`Hãy chọn một bài học để xem ${element.innerText.trim()}!`, 'info');
        const topNav = document.getElementById('top-pill-nav');
        if (topNav && topNav.setActiveTab) topNav.setActiveTab(0);
    }
}

function hideAllViews() {
    ['view-home', 'view-grade-content', 'view-lesson', 'view-comingsoon', 'view-bookmarks', 'view-history'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add('hidden');
            el.classList.remove('flex');
        }
    });
}

function goHome() {
    hideAllViews();
    const home = document.getElementById('view-home');
    if (home) {
        home.classList.remove('hidden');
        home.classList.add('flex');
    }
    const topNav = document.getElementById('top-pill-nav');
    if (topNav && topNav.setActiveTab) topNav.setActiveTab(0);
}

function selectGrade(grade) {
    document.querySelectorAll('.grade-toggle-btn').forEach(btn => {
        if (btn.innerText.trim() == grade) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    hideAllViews();
    
    if (gradeDataMap[grade] && gradeDataMap[grade].length > 0) {
        currentActiveGrade = grade;
        document.getElementById('grade-title').innerText = gradeInfoMap[grade].title;
        document.getElementById('grade-subtitle').innerText = gradeInfoMap[grade].subtitle;
        renderGrade(grade);
        document.getElementById('view-grade-content').classList.remove('hidden');
        showToast('Đã tải nội dung ' + gradeInfoMap[grade].title, 'success');
    } else {
        const comingSoonView = document.getElementById('view-comingsoon');
        comingSoonView.classList.remove('hidden');
        comingSoonView.classList.add('flex');
    }
}

function renderGrade(grade) {
    const container = document.getElementById('chapters-container');
    container.innerHTML = '';
    const dataToRender = gradeDataMap[grade];
    
    dataToRender.forEach(chap => {
        const lessonsHtml = chap.lessons.map(lesson => `
            <li onclick="openLesson('${lesson.id}')" class="flex items-start gap-2.5 text-sm text-slate-600 dark:text-gray-300 mb-2 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 group py-1 transition-colors">
                <i class="fa-solid fa-play text-[10px] mt-1.5 text-slate-400 group-hover:text-blue-500 transition-colors"></i>
                <span>${lesson.name}</span>
            </li>
        `).join('');

        const cardHtml = `
            <div class="bg-white dark:bg-gray-800/90 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden group flex flex-col h-full">
                <div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${chap.color}"></div>
                <div class="flex items-center gap-4 mb-4 shrink-0">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${chap.color} flex items-center justify-center text-white shadow-md shrink-0">
                        <i class="fa-solid ${chap.icon} text-xl"></i>
                    </div>
                    <div>
                        <p class="text-xs font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">Chương ${chap.chapter}</p>
                        <h3 class="font-bold text-slate-800 dark:text-gray-100 text-base leading-snug line-clamp-2">${chap.title}</h3>
                    </div>
                </div>
                <div class="mt-auto pt-4 border-t border-slate-100 dark:border-gray-700/80">
                    <ul class="mb-4">
                        ${lessonsHtml}
                    </ul>
                    <button onclick="openLesson('${chap.lessons[0].id}')" class="w-full py-2.5 bg-slate-50 hover:bg-blue-50 dark:bg-gray-700/50 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-xl transition-colors border border-slate-200 dark:border-gray-600">
                        Học chương này
                    </button>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHtml);
    });
}

function openLesson(lessonId) {
    hideAllViews();
    currentLessonId = lessonId;
    const lessonData = lessonContents[lessonId];
    
    if (lessonData) {
        addToHistory(lessonId, lessonData.title, lessonData.chapterInfo);
        updateBookmarkIcon();
        
        document.getElementById('lesson-title').innerText = lessonData.title;
        document.getElementById('lesson-subtitle').innerText = lessonData.chapterInfo;
        document.getElementById('lesson-content-body').innerHTML = lessonData.noidung;
        document.getElementById('tab-baitap').innerHTML = lessonData.baitap;
        
        updateCharacterUI();

        document.getElementById('view-lesson').classList.remove('hidden');
        document.getElementById('view-lesson').classList.add('flex');
        
        const topNav = document.getElementById('top-pill-nav');
        if (topNav && topNav.setActiveTab) topNav.setActiveTab(0);
    } else {
        document.getElementById('view-comingsoon').classList.remove('hidden');
        document.getElementById('view-comingsoon').classList.add('flex');
    }
}

function backToGrade() {
    hideAllViews();
    document.getElementById('view-grade-content').classList.remove('hidden');
}

// 7. ĐÃ LƯU & LỊCH SỬ HỌC TẬP (KÈM ANIMATED LIST)
function toggleBookmark() {
    if (!currentLessonId) return;
    const index = savedBookmarks.indexOf(currentLessonId);
    if (index > -1) {
        savedBookmarks.splice(index, 1);
        showToast('Đã bỏ lưu bài học', 'info');
    } else {
        savedBookmarks.push(currentLessonId);
        showToast('Đã lưu bài học vào danh sách', 'success');
    }
    localStorage.setItem('chemMaster_bookmarks', JSON.stringify(savedBookmarks));
    updateBookmarkIcon();
}

function updateBookmarkIcon() {
    const icon = document.getElementById('icon-bookmark');
    if (!icon || !currentLessonId) return;
    if (savedBookmarks.includes(currentLessonId)) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid', 'text-blue-500');
    } else {
        icon.classList.remove('fa-solid', 'text-blue-500');
        icon.classList.add('fa-regular');
    }
}

function showBookmarks() {
    hideAllViews();
    renderBookmarksList();
    document.getElementById('view-bookmarks').classList.remove('hidden');
    document.getElementById('view-bookmarks').classList.add('flex');
}

function renderBookmarksList() {
    const container = document.getElementById('bookmarks-container');
    if (!container) return;
    if (savedBookmarks.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 text-slate-500 dark:text-gray-400 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-slate-300 dark:border-gray-700">
                <i class="fa-regular fa-bookmark text-5xl mb-4 text-slate-300 dark:text-gray-600"></i>
                <p>Bạn chưa lưu bài học nào.</p>
                <button onclick="selectGrade(10)" class="mt-4 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-blue-400 rounded-lg transition-colors text-sm font-medium">Khám phá bài học</button>
            </div>`;
        return;
    }
    
    let html = '';
    [...savedBookmarks].reverse().forEach(id => {
        const lessonData = lessonContents[id];
        if (lessonData) {
            html += `
                <div class="flex items-center justify-between p-4 w-full cursor-pointer" onclick="openLesson('${id}')">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-bookmark"></i>
                        </div>
                        <div>
                            <h3 class="font-bold text-slate-800 dark:text-gray-100 text-base">${lessonData.title}</h3>
                            <p class="text-xs text-slate-500 dark:text-gray-400">${lessonData.chapterInfo}</p>
                        </div>
                    </div>
                    <span class="text-sm text-blue-600 dark:text-blue-400 font-medium shrink-0">Học lại <i class="fa-solid fa-arrow-right text-xs ml-1"></i></span>
                </div>`;
        }
    });
    container.innerHTML = html;
    initAnimatedList('bookmarks-container');
}

function addToHistory(id, title, chapterInfo) {
    studyHistory = studyHistory.filter(item => item.id !== id);
    studyHistory.unshift({
        id: id,
        title: title,
        chapterInfo: chapterInfo,
        timestamp: new Date().getTime()
    });
    if (studyHistory.length > 50) studyHistory.pop();
    localStorage.setItem('chemMaster_history', JSON.stringify(studyHistory));
}

function showHistory() {
    hideAllViews();
    renderHistoryList();
    document.getElementById('view-history').classList.remove('hidden');
    document.getElementById('view-history').classList.add('flex');
}

function renderHistoryList() {
    const container = document.getElementById('history-container');
    if (!container) return;
    if (studyHistory.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 text-slate-500 dark:text-gray-400 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-slate-300 dark:border-gray-700">
                <i class="fa-solid fa-clock-rotate-left text-5xl mb-4 text-slate-300 dark:text-gray-600"></i>
                <p>Lịch sử học tập của bạn đang trống.</p>
            </div>`;
        return;
    }

    let html = '';
    studyHistory.forEach(item => {
        const date = new Date(item.timestamp);
        const timeStr = date.toLocaleDateString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
        html += `
            <div class="flex items-center justify-between p-4 w-full cursor-pointer" onclick="openLesson('${item.id}')">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                        <i class="fa-solid fa-book-open"></i>
                    </div>
                    <div>
                        <h4 class="font-bold text-slate-800 dark:text-gray-200">${item.title}</h4>
                        <p class="text-xs text-slate-500 dark:text-gray-400">${item.chapterInfo}</p>
                    </div>
                </div>
                <div class="text-xs font-medium text-slate-400 dark:text-gray-500 hidden sm:block shrink-0">
                    <i class="fa-regular fa-clock mr-1"></i> ${timeStr}
                </div>
            </div>`;
    });
    container.innerHTML = html;
    initAnimatedList('history-container');
}

// 8. GIA SƯ AI TỰ HỌC (SELF-LEARNING CHATBOT)
let aiKnowledgeBase = JSON.parse(localStorage.getItem('chemMaster_aiKnowledge')) || {
    "acid": "Acid là những hợp chất khi tan trong nước phân li ra ion H⁺. Bán kính nguyên tử nhỏ và độ âm điện lớn của phi kim trung tâm (như S, Cl) hút mạnh electron, làm đứt liên kết R-O-H ở vị trí O-H, giải phóng H⁺.",
    "base": "Base (Kiềm) là những hợp chất khi tan trong nước phân li ra ion OH⁻. Nguyên tử kim loại có bán kính lớn, độ âm điện nhỏ nên liên kết M-OH dễ đứt ở vị trí M-O, giải phóng OH⁻.",
    "bán kính": "Bán kính nguyên tử phụ thuộc vào điện tích hạt nhân và số lớp vỏ electron. Trong 1 chu kì (trái ➔ phải), Z tăng làm lực hút mạnh hơn nên bán kính giảm. Trong 1 nhóm A (trên ➔ dưới), số lớp tăng làm bán kính tăng.",
    "octet": "Quy tắc Octet (Bát tử): Khi hình thành liên kết hóa học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt cấu hình bền vững của khí hiếm với 8 electron lớp ngoài cùng.",
    "oxit": "Oxit là hợp chất gồm 2 nguyên tố, trong đó có một nguyên tố là Oxygen. Trong một chu kì từ trái sang phải, tính base của oxit giảm dần và tính acid tăng dần."
};

function findAiAnswer(query) {
    const q = query.toLowerCase();
    for (const [key, answer] of Object.entries(aiKnowledgeBase)) {
        if (q.includes(key)) {
            return `🧠 Dựa trên <strong>Bộ nhớ lõi đám mây</strong>, mình giải thích như sau:<br><br>${answer}`;
        }
    }
    return `🤔 Câu hỏi này có chứa thuật ngữ mới chưa có trong dữ liệu của mình!<br><br>
            Bạn có thể <strong>huấn luyện</strong> mình ngay bằng cú pháp:<br>
            <code class="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded">Dạy AI: [Từ khóa] = [Giải thích]</code><br>
            Kiến thức này sẽ được lưu vào bộ nhớ để trả lời cho các lần hỏi sau!`;
}

function toggleChatbot() {
    const win = document.getElementById('chatbot-window');
    if (win.classList.contains('hidden')) {
        win.classList.remove('hidden');
        win.classList.add('flex');
        setTimeout(() => document.getElementById('chat-input').focus(), 100);
    } else {
        win.classList.add('hidden');
        win.classList.remove('flex');
    }
}

function handleChatKeyPress(e) {
    if (e.key === 'Enter') sendChatMessage();
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (!message) return;
    
    const chatContainer = document.getElementById('chatbot-messages');
    
    if (message.toLowerCase().startsWith('dạy ai:')) {
        chatContainer.insertAdjacentHTML('beforeend', `
            <div class="flex gap-2 flex-row-reverse">
                <div class="w-7 h-7 rounded-full bg-emerald-200 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 text-xs mt-1 shadow-sm"><i class="fa-solid fa-graduation-cap"></i></div>
                <div class="bg-emerald-600 text-white p-3 rounded-2xl rounded-tr-none text-sm shadow-sm max-w-[85%]">${escapeHtml(message)}</div>
            </div>`);
        input.value = '';
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        const parts = message.substring(7).split('=');
        if (parts.length >= 2 && parts[0].trim() && parts.slice(1).join('=').trim()) {
            const keyword = parts[0].trim().toLowerCase();
            const explanation = parts.slice(1).join('=').trim();
            aiKnowledgeBase[keyword] = explanation;
            localStorage.setItem('chemMaster_aiKnowledge', JSON.stringify(aiKnowledgeBase));
            
            setTimeout(() => {
                chatContainer.insertAdjacentHTML('beforeend', `
                    <div class="flex gap-2">
                        <div class="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 text-xs mt-1 shadow-sm"><i class="fa-solid fa-robot"></i></div>
                        <div class="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 p-3 rounded-2xl rounded-tl-none text-sm text-slate-700 dark:text-gray-300 shadow-sm max-w-[85%]">
                            Đã ghi nhớ thành công vào <strong>Bộ nhớ chính</strong>! Từ giờ mình đã hiểu về <em>"${escapeHtml(keyword)}"</em>. Cảm ơn bạn đã huấn luyện cho mình! 🚀
                        </div>
                    </div>`);
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }, 600);
        }
        return;
    }

    chatContainer.insertAdjacentHTML('beforeend', `
        <div class="flex gap-2 flex-row-reverse">
            <div class="w-7 h-7 rounded-full bg-slate-200 dark:bg-gray-700 text-slate-600 dark:text-gray-300 flex items-center justify-center shrink-0 text-xs mt-1 shadow-sm"><i class="fa-solid fa-user"></i></div>
            <div class="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none text-sm shadow-sm max-w-[85%]">${escapeHtml(message)}</div>
        </div>`);
    input.value = '';
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    const typingId = 'typing-' + Date.now();
    chatContainer.insertAdjacentHTML('beforeend', `
        <div id="${typingId}" class="flex gap-2">
            <div class="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 text-xs mt-1 shadow-sm"><i class="fa-solid fa-robot"></i></div>
            <div class="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 p-3 rounded-2xl rounded-tl-none flex items-center gap-1 max-w-[85%]">
                <span class="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
                <span class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></span>
            </div>
        </div>`);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    setTimeout(() => {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();
        const reply = findAiAnswer(message);
        chatContainer.insertAdjacentHTML('beforeend', `
            <div class="flex gap-2">
                <div class="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 text-xs mt-1 shadow-sm"><i class="fa-solid fa-robot"></i></div>
                <div class="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 p-3 rounded-2xl rounded-tl-none text-sm text-slate-700 dark:text-gray-300 shadow-sm max-w-[85%]">
                    ${reply}
                </div>
            </div>`);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 800);
}

function escapeHtml(unsafe) {
    return (unsafe || '').replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

// 9. BOTTOM SHEET SWITCHER (WEB LIÊN KẾT)
let bsStartY = 0;
let currentBsY = 0;
let isDraggingBs = false;
const bsThreshold = 100;

function openLinksModal() {
    const overlay = document.getElementById('astryx-bs-overlay');
    const container = document.getElementById('astryx-bs-container');
    if (overlay && container) {
        overlay.classList.add('show');
        container.style.transition = 'transform 0.45s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.35s ease';
        container.style.transform = '';
        container.classList.add('show');
    }
}

function closeLinksModal() {
    const overlay = document.getElementById('astryx-bs-overlay');
    const container = document.getElementById('astryx-bs-container');
    if (overlay && container) {
        overlay.classList.remove('show');
        container.classList.remove('show');
        setTimeout(() => {
            container.style.transform = '';
            container.style.transition = '';
        }, 450);
    }
}

// 10. PILL NAV & METALLIC PAINT LOGO
function initPillNav(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;
    
    const track = root.querySelector('.pill-nav__track');
    const dot = root.querySelector('.pill-nav__dot');
    const slots = Array.from(root.querySelectorAll('.pill-nav__slot'));
    const items = Array.from(root.querySelectorAll('.pill-nav__item'));
    
    let activeIndex = 0;
    let hoverIndex = -1;
    let dotX = 0;
    let dotVelocity = 0;
    let dotAlpha = 0;
    let raf = 0;
    let last = performance.now();
    let rects = [];
    
    const measure = () => {
        rects = slots.map(slot => ({
            left: slot.offsetLeft,
            width: slot.offsetWidth
        }));
        slots.forEach(slot => {
            const reach = Math.ceil(2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2)) + 2;
            slot.style.setProperty('--pn-fill', `${reach}px`);
        });
    };
    
    const sync = () => {
        slots.forEach((slot, i) => {
            if (i === hoverIndex) {
                slot.setAttribute('data-lit', '');
                slot.setAttribute('data-hover', '');
            } else {
                slot.removeAttribute('data-lit');
                slot.removeAttribute('data-hover');
            }
        });
        if (hoverIndex === activeIndex && hoverIndex >= 0) root.setAttribute('data-dot-lit', '');
        else root.removeAttribute('data-dot-lit');
    };
    
    const tick = (now) => {
        raf = 0;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        let busy = false;
        
        const targetRect = rects[activeIndex];
        if (targetRect) {
            const center = targetRect.left + targetRect.width / 2;
            if (dotAlpha < 0.02) {
                dotX = center;
                dotVelocity = 0;
            }
            const k = 360;
            const steps = Math.ceil(dt / (1 / 240));
            const h = dt / steps;
            for (let i = 0; i < steps; i++) {
                dotVelocity += (-k * (dotX - center) - 2 * 0.85 * Math.sqrt(k) * dotVelocity) * h;
                dotX += dotVelocity * h;
            }
            dotAlpha += (1 - dotAlpha) * (1 - Math.exp(-dt / 0.1));
            if (Math.abs(dotX - center) > 0.05 || Math.abs(dotVelocity) > 0.5 || dotAlpha < 0.999) busy = true;
        }
        
        if (dot) {
            const pull = Math.min(Math.abs(dotVelocity) / 700, 2.2);
            dot.style.transform = `translate3d(${dotX}px, 0, 0) scaleX(${1 + pull})`;
            dot.style.opacity = `${dotAlpha}`;
        }
        if (busy) raf = requestAnimationFrame(tick);
    };
    
    const wake = () => {
        if (!raf) {
            last = performance.now();
            raf = requestAnimationFrame(tick);
        }
    };
    
    measure();
    slots.forEach((slot, i) => {
        slot.addEventListener('pointerenter', () => {
            hoverIndex = i;
            sync();
        });
        items[i].addEventListener('click', () => {
            activeIndex = i;
            items.forEach(it => it.removeAttribute('aria-current'));
            items[i].setAttribute('aria-current', 'page');
            sync();
            wake();
        });
    });
    if (track) {
        track.addEventListener('pointerleave', () => {
            hoverIndex = -1;
            sync();
        });
    }
    window.addEventListener('resize', () => {
        measure();
        wake();
    });
    wake();
    
    root.setActiveTab = (index) => {
        if (index >= 0 && index < items.length) {
            activeIndex = index;
            items.forEach(it => it.removeAttribute('aria-current'));
            items[index].setAttribute('aria-current', 'page');
            measure();
            sync();
            wake();
        }
    };
}

function initMetallicPaint(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
        el.style.setProperty('--mp-angle', `${angle}deg`);
    });
    el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mp-angle', `0deg`);
    });
}

// 11. DEPTH CAROUSEL 3D
function initDepthCarousel(containerId, options = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
    const cfg = {
        items: options.items || [],
        cardWidth: options.cardWidth || 240,
        cardHeight: options.cardHeight || 310,
        radius: options.radius || 20,
        tint: options.tint || '#05060a',
        depth: options.depth || 150,
        spread: options.spread || 60,
        tilt: options.tilt || 18,
        tiltDirection: options.tiltDirection || 'right',
        perspective: options.perspective || 1400,
        visibleCards: options.visibleCards || 4,
        falloff: options.falloff || 0.18,
        blur: options.blur || 4,
        duration: options.duration || 650,
        ease: options.ease || 'power3.out',
        autoplay: options.autoplay !== undefined ? options.autoplay : true,
        autoplayDelay: options.autoplayDelay || 3200,
        loop: options.loop !== undefined ? options.loop : true,
        showControls: options.showControls !== undefined ? options.showControls : true,
        showIndicators: options.showIndicators !== undefined ? options.showIndicators : true
    };
    
    const count = cfg.items.length;
    if (!count) return;

    let pos = 0;
    let focusIdx = 0;
    let scale = 1;
    let tween = null;
    let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let autoTimer = null;
    let dragData = null;
    
    root.classList.add('depth-carousel');
    root.style.setProperty('--dc-perspective', `${cfg.perspective}px`);
    root.setAttribute('tabindex', '0');
    
    let stage = root.querySelector('.depth-carousel__stage');
    if (!stage) {
        stage = document.createElement('div');
        stage.className = 'depth-carousel__stage';
        root.appendChild(stage);
    }
    stage.innerHTML = '';
    
    const cardRefs = [];
    const overlayRefs = [];
    const dotRefs = [];

    cfg.items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'depth-carousel__card';
        card.style.width = `${cfg.cardWidth}px`;
        card.style.height = `${cfg.cardHeight}px`;
        card.style.borderRadius = `${cfg.radius}px`;
        card.onclick = () => {
            if (dragData && dragData.moved) return;
            setFocus(i, true);
        };
        
        const img = document.createElement('img');
        img.className = 'depth-carousel__img';
        img.src = typeof item === 'string' ? item : item.image;
        img.alt = typeof item === 'string' ? '' : (item.alt || '');
        img.draggable = false;
        
        const tintLayer = document.createElement('span');
        tintLayer.className = 'depth-carousel__tint';
        tintLayer.style.background = cfg.tint;
        
        card.appendChild(img);
        if (typeof item === 'object' && item.alt) {
            const cap = document.createElement('div');
            cap.className = 'depth-carousel__caption';
            cap.innerText = item.alt;
            card.appendChild(cap);
        }
        card.appendChild(tintLayer);
        stage.appendChild(card);
        
        cardRefs.push(card);
        overlayRefs.push(tintLayer);
    });
    
    if (cfg.showIndicators && count > 1) {
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'depth-carousel__dots';
        cfg.items.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = `depth-carousel__dot${i === 0 ? ' is-active' : ''}`;
            dot.onclick = () => setFocus(i, true);
            dotsContainer.appendChild(dot);
            dotRefs.push(dot);
        });
        root.appendChild(dotsContainer);
    }
    
    if (cfg.showControls && count > 1) {
        const prev = document.createElement('button');
        prev.className = 'depth-carousel__arrow depth-carousel__arrow--prev';
        prev.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        prev.onclick = () => navigateBy(-1);
        
        const next = document.createElement('button');
        next.className = 'depth-carousel__arrow depth-carousel__arrow--next';
        next.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        next.onclick = () => navigateBy(1);
        
        root.appendChild(prev);
        root.appendChild(next);
    }

    const layout = (currentPos) => {
        const dir = cfg.tiltDirection === 'left' ? -1 : 1;
        for (let i = 0; i < count; i++) {
            const el = cardRefs[i];
            if (!el) continue;

            let d = i - currentPos;
            if (cfg.loop && count > 1) {
                d = ((d % count) + count) % count;
                if (d > count / 2) d -= count;
            }

            const back = Math.max(0, d);
            const az = Math.abs(d);
            const shown = az <= cfg.visibleCards + 0.5;

            const tz = -cfg.depth * d;
            const tx = dir * cfg.spread * d;
            const ry = dir * cfg.tilt * clamp(d, 0, 1);

            let opacity = d < 0 ? Math.max(0, 1 + d) : 1;
            if (!shown) opacity = 0;

            const brightness = Math.max(0.2, 1 - back * cfg.falloff);
            const blurPx = cfg.blur > 0 ? Math.min(cfg.blur, (back / Math.max(1, cfg.visibleCards)) * cfg.blur) : 0;
            const zi = Math.round(2000 - d * 20);

            el.style.transform = `translate(-50%, -50%) scale(${scale}) translateX(${tx.toFixed(2)}px) translateZ(${tz.toFixed(2)}px) rotateY(${ry.toFixed(3)}deg)`;
            el.style.opacity = opacity.toFixed(3);
            el.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blurPx.toFixed(2)}px)`;
            el.style.zIndex = String(zi);
            el.style.pointerEvents = shown && opacity > 0.05 ? 'auto' : 'none';

            const ov = overlayRefs[i];
            if (ov) ov.style.opacity = clamp(back * cfg.falloff * 1.15, 0, 0.8).toFixed(3);
        }
    };
    
    const notify = (idx) => {
        focusIdx = idx;
        dotRefs.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    };

    const tweenTo = (targetPos, animate) => {
        if (tween) tween.kill();
        const proxy = { p: pos };
        const dur = animate && !reduced ? cfg.duration / 1000 : 0;
        if (typeof gsap === 'undefined') {
            pos = ((targetPos % count) + count) % count;
            layout(pos);
            return;
        }
        tween = gsap.to(proxy, {
            p: targetPos,
            duration: dur,
            ease: cfg.ease,
            onUpdate: () => {
                pos = proxy.p;
                layout(proxy.p);
            },
            onComplete: () => {
                if (count > 0) pos = ((pos % count) + count) % count;
                layout(pos);
            }
        });
    };

    const setFocus = (rawIndex, animate = true) => {
        const idx = cfg.loop ? ((rawIndex % count) + count) % count : clamp(rawIndex, 0, count - 1);
        let delta = idx - pos;
        if (cfg.loop && count > 1) {
            delta = ((delta % count) + count) % count;
            if (delta > count / 2) delta -= count;
        }
        tweenTo(pos + delta, animate);
        if (idx !== focusIdx) notify(idx);
    };

    const navigateBy = (step) => setFocus(focusIdx + step, true);
    
    const resizeObserver = new ResizeObserver(entries => {
        const w = entries[0].contentRect.width;
        const needed = cfg.cardWidth + Math.abs(cfg.spread) * 2 + 100;
        scale = clamp(w / needed, 0.55, 1);
        layout(pos);
    });
    resizeObserver.observe(root);
    
    let hovered = false, focused = false;
    if (cfg.autoplay && !reduced && count >= 2) {
        autoTimer = setInterval(() => {
            if (!hovered && !focused) navigateBy(1);
        }, Math.max(cfg.autoplayDelay, 800));
    }
    
    root.addEventListener('mouseenter', () => { hovered = true; });
    root.addEventListener('mouseleave', () => { hovered = false; });
    root.addEventListener('focusin', () => { focused = true; });
    root.addEventListener('focusout', () => { focused = false; });

    root.addEventListener('pointerdown', e => {
        if (count < 2) return;
        if (tween) tween.kill();
        dragData = { x: e.clientX, startPos: pos, lastX: e.clientX, lastT: performance.now(), v: 0, moved: false, id: e.pointerId };
    });

    root.addEventListener('pointermove', e => {
        if (!dragData) return;
        const stepPx = Math.max(cfg.cardWidth * 0.55 * scale, 40);
        const dx = e.clientX - dragData.x;
        if (!dragData.moved && Math.abs(dx) > 4) {
            dragData.moved = true;
            try { root.setPointerCapture(dragData.id); } catch(err) {}
        }
        if (!dragData.moved) return;
        const now = performance.now();
        const dt = Math.max(now - dragData.lastT, 1);
        dragData.v = (e.clientX - dragData.lastX) / dt;
        dragData.lastX = e.clientX;
        dragData.lastT = now;
        pos = dragData.startPos - dx / stepPx;
        layout(pos);
    });

    root.addEventListener('pointerup', () => {
        if (!dragData) return;
        const d = dragData;
        dragData = null;
        if (!d.moved) return;
        const stepPx = Math.max(cfg.cardWidth * 0.55 * scale, 40);
        const projected = pos - (d.v * 180) / stepPx;
        setFocus(Math.round(projected), true);
    });
    
    root.addEventListener('pointercancel', () => {
        if (!dragData) return;
        dragData = null;
        setFocus(Math.round(pos), true);
    });

    layout(pos);
}

// 12. LINE SIDEBAR (MENU TỪ TÍNH BÊN TRÁI)
function initLineSidebar(listId) {
    const list = document.getElementById(listId);
    if (!list) return;
    
    const items = Array.from(list.querySelectorAll('.line-sidebar__item'));
    const targets = new Array(items.length).fill(0);
    const current = new Array(items.length).fill(0);
    let raf = null;
    let last = performance.now();
    const proximityRadius = 90;
    const ease = p => p * p * (3 - 2 * p);
    
    const runFrame = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const k = 1 - Math.exp(-dt / 0.1);
        let moving = false;
        
        items.forEach((el, i) => {
            const isActive = el.getAttribute('aria-current') === 'true';
            const target = Math.max(targets[i] || 0, isActive ? 1 : 0);
            const cur = current[i] || 0;
            const next = cur + (target - cur) * k;
            const settled = Math.abs(target - next) < 0.0015;
            const value = settled ? target : next;
            current[i] = value;
            el.style.setProperty('--effect', value.toFixed(4));
            if (!settled) moving = true;
        });
        
        raf = moving ? requestAnimationFrame(runFrame) : null;
    };
    
    const startLoop = () => {
        if (raf) cancelAnimationFrame(raf);
        last = performance.now();
        raf = requestAnimationFrame(runFrame);
    };
    
    list.addEventListener('pointermove', (e) => {
        const rect = list.getBoundingClientRect();
        const pointerY = e.clientY - rect.top;
        items.forEach((el, i) => {
            const center = el.offsetTop + el.offsetHeight / 2;
            const distance = Math.abs(pointerY - center);
            targets[i] = ease(Math.max(0, 1 - distance / proximityRadius));
        });
        startLoop();
    });
    
    list.addEventListener('pointerleave', () => {
        targets.fill(0);
        startLoop();
    });
    
    startLoop();
}

function updateSidebarActive(index) {
    const list = document.getElementById('line-sidebar-list');
    if (list) {
        list.querySelectorAll('.line-sidebar__item').forEach((item, i) => {
            if (i === index) item.setAttribute('aria-current', 'true');
            else item.removeAttribute('aria-current');
        });
        list.dispatchEvent(new Event('pointerleave'));
    }
    const courseList = document.getElementById('course-sidebar-list');
    if (courseList) {
        courseList.querySelectorAll('.line-sidebar__item').forEach(item => item.removeAttribute('aria-current'));
        courseList.dispatchEvent(new Event('pointerleave'));
    }
}

function updateCourseActive(index) {
    const list = document.getElementById('course-sidebar-list');
    if (list) {
        list.querySelectorAll('.line-sidebar__item').forEach((item, i) => {
            if (i === index) item.setAttribute('aria-current', 'true');
            else item.removeAttribute('aria-current');
        });
        list.dispatchEvent(new Event('pointerleave'));
    }
    const mainList = document.getElementById('line-sidebar-list');
    if (mainList) {
        mainList.querySelectorAll('.line-sidebar__item').forEach(item => item.removeAttribute('aria-current'));
        mainList.dispatchEvent(new Event('pointerleave'));
    }
}

// 13. ANIMATED LIST (CHỈ ÁP DỤNG CHO DANH SÁCH ĐÃ LƯU & LỊCH SỬ)
const AL_THEMES = {
    dark: {
        '--al-tile': 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        '--al-tile-edge': 'rgba(255, 255, 255, 0.08)',
        '--al-tile-shadow': '0 4px 12px -4px rgba(0, 0, 0, 0.6)',
        '--al-ink': '#f8fafc',
        '--al-thumb': 'rgba(255, 255, 255, 0.2)',
        '--al-ring': '#60a5fa',
        '--al-ring-fill': 'rgba(59, 130, 246, 0.14)',
        '--al-hover': 'brightness(1.08)'
    },
    light: {
        '--al-tile': 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
        '--al-tile-edge': 'rgba(15, 23, 42, 0.08)',
        '--al-tile-shadow': '0 4px 12px -4px rgba(15, 23, 42, 0.1)',
        '--al-ink': '#0f172a',
        '--al-thumb': 'rgba(15, 23, 42, 0.18)',
        '--al-ring': '#2563eb',
        '--al-ring-fill': 'rgba(37, 99, 235, 0.08)',
        '--al-hover': 'brightness(0.98)'
    }
};

function initAnimatedList(containerId) {
    const root = document.getElementById(containerId);
    if (!root || root.querySelector('.animated-list__viewport')) return;
    
    const children = Array.from(root.children);
    root.innerHTML = '';
    
    const isDark = document.documentElement.classList.contains('dark');
    const theme = isDark ? AL_THEMES.dark : AL_THEMES.light;
    Object.keys(theme).forEach(key => root.style.setProperty(key, theme[key]));
    
    root.classList.add('animated-list');
    root.style.setProperty('--al-radius', '14px');
    root.style.setProperty('--al-gap', '10px');
    
    const viewport = document.createElement('div');
    viewport.className = 'animated-list__viewport';
    viewport.style.maxHeight = '65vh';
    
    const track = document.createElement('div');
    track.className = 'animated-list__track';
    
    const indicator = document.createElement('span');
    indicator.className = 'animated-list__indicator';
    const ring = document.createElement('span');
    ring.className = 'animated-list__ring';
    indicator.appendChild(ring);
    
    let selected = -1;
    const itemEls = [];
    
    children.forEach((child, i) => {
        const itemWrap = document.createElement('div');
        itemWrap.className = 'animated-list__item';
        itemWrap.appendChild(child);
        
        const rim = document.createElement('span');
        rim.className = 'animated-list__rim';
        itemWrap.appendChild(rim);
        
        itemWrap.onpointerenter = () => {
            selected = i;
            syncRing();
        };
        track.appendChild(itemWrap);
        itemEls.push(itemWrap);
    });
    
    track.appendChild(indicator);
    viewport.appendChild(track);
    root.appendChild(viewport);
    
    const syncRing = () => {
        const item = itemEls[selected];
        if (!item) {
            indicator.style.opacity = '0';
            return;
        }
        indicator.style.opacity = '1';
        indicator.style.transform = `translate3d(0, ${item.offsetTop}px, 0)`;
        indicator.style.height = `${item.offsetHeight}px`;
    };
}

// 14. KHỞI TẠO TOÀN BỘ HỆ THỐNG KHI TẢI TRANG
window.addEventListener('DOMContentLoaded', () => {
    initPillNav('top-pill-nav');
    initMetallicPaint('chem-logo');
    initLineSidebar('line-sidebar-list');
    initLineSidebar('course-sidebar-list');

    // Bottom sheet mobile drag
    const handleWrap = document.getElementById('astryx-bs-drag-handle');
    const bsContainer = document.getElementById('astryx-bs-container');
    if (handleWrap && bsContainer) {
        handleWrap.addEventListener('touchstart', (e) => {
            isDraggingBs = true;
            bsStartY = e.touches[0].clientY;
            bsContainer.style.transition = 'none';
        }, { passive: true });

        handleWrap.addEventListener('touchmove', (e) => {
            if (!isDraggingBs) return;
            currentBsY = e.touches[0].clientY;
            const deltaY = currentBsY - bsStartY;
            if (deltaY > 0) bsContainer.style.transform = `translateY(${deltaY}px)`;
        }, { passive: true });

        handleWrap.addEventListener('touchend', () => {
            if (!isDraggingBs) return;
            isDraggingBs = false;
            const deltaY = currentBsY - bsStartY;
            bsContainer.style.transition = 'transform 0.4s cubic-bezier(0.32, 0.72, 0, 1)';
            if (deltaY > bsThreshold) closeLinksModal();
            else bsContainer.style.transform = '';
            currentBsY = 0;
            bsStartY = 0;
        }, { passive: true });
    }

    // Banner chào mừng gọn nhẹ
    setTimeout(() => {
        showBanner('info', 'Chào mừng đến với Chem Visual Pro!', 'Giao diện AppShell & Trợ lý AI tự học đã sẵn sàng.');
    }, 500);

    // Khởi tạo Carousel 3D Hóa Học bên phải màn hình chính
    const sampleImages = [
        { image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800&h=1000', alt: 'Phản ứng dung dịch & Chuẩn độ' },
        { image: 'https://images.unsplash.com/photo-1603126859738-16316dd40809?auto=format&fit=crop&q=80&w=800&h=1000', alt: 'Cấu trúc mạng tinh thể' },
        { image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800&h=1000', alt: 'Thí nghiệm Hóa học trực quan' },
        { image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&q=80&w=800&h=1000', alt: 'Mô hình phân tử & Liên kết' },
        { image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800&h=1000', alt: 'Năng lượng & Tốc độ phản ứng' }
    ];
    initDepthCarousel('chem-depth-carousel', {
        items: sampleImages,
        cardWidth: 235,
        cardHeight: 310,
        depth: 145,
        spread: 58,
        autoplay: true,
        tiltDirection: 'right'
    });
});
