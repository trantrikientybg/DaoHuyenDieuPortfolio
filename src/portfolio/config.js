// Cấu hình 5 Tab độc lập & 5 cảnh thủy mặc thoáng, thanh tao, tông sáng ấm từ shanshui.
// Cả 5 cảnh (s07, s04, s09, s06, s05) đều đã được kiểm chứng chạy mượt, không lỗi WebGL2 trên GPU tích hợp.

export const PORTFOLIO_TABS = [
  {
    id: 'intro',
    label: 'Mở đầu',
    hanzi: '序章',
    poeticTag: 'DIGITAL PORTFOLIO • 数字化作品集',
    sceneId: 's07',
    sceneTitleVi: 'U Cốc Thúy Trúc',
    sceneTitleZh: '幽谷翠竹',
    sceneTitleEn: 'Bamboo Valley',
    transition: { type: 'bloom', dur: 0.88, ease: 'sine', k: [0.12, 0.82, 185, 0.85], c: [260, 720], c2: [1620, 440] },
    initialTransition: { type: 'bloom', dur: 1.4, c: [185, 330], c2: [1485, 465] },
    placeholderTitle: 'Hành trình học tập & trưởng thành cùng Ngôn ngữ Trung trong thời đại AI',
    placeholderLead:
      'Khung trang mở đầu đã sẵn sàng với nền tranh thủy mặc U Cốc Thúy Trúc (s07) và hiệu ứng chuyển cảnh WebGL2 gốc từ shanshui. Phần giới thiệu mở màn và chân dung chi tiết sẽ được hoàn thiện ở bước tiếp theo.',
    placeholderNote: 'Cảnh nền: s07 (Bamboo Valley) • Hiệu ứng vào: Ink Bloom / Mist Veil',
  },
  {
    id: 'about',
    label: 'Mình là ai',
    hanzi: '自述',
    poeticTag: 'ABOUT ME • 人物小传',
    sceneId: 's04',
    sceneTitleVi: 'Vân Kiều Hạc Ảnh',
    sceneTitleZh: '云桥鹤影',
    sceneTitleEn: 'Rope Bridges',
    transition: { type: 'mist', dur: 0.86, ease: 'sine', k: [0.88, 0.0, 1.15, 2.2], k2: [1, 0, 0, 0] },
    placeholderTitle: 'Đào Huyền Diệu — Sinh viên ngành Ngôn ngữ Trung Quốc',
    placeholderLead:
      'Không gian giới thiệu bản thân dưới bầu trời giấy ấm thoáng đãng với cánh hạc tự do và cầu mây giữa núi non. Thông tin cá nhân, định hướng học tập và câu chuyện nghề nghiệp sẽ được đổ vào ở bước tiếp theo.',
    placeholderNote: 'Cảnh nền: s04 (Rope Bridges) • Hiệu ứng chuyển: Valley Mist',
  },
  {
    id: 'journey',
    label: 'Hành trình',
    hanzi: '行旅',
    poeticTag: 'LEARNING JOURNEY • 求学之路',
    sceneId: 's09',
    sceneTitleVi: 'Vân Hải Phi Phong',
    sceneTitleZh: '云海飞峰',
    sceneTitleEn: 'Floating Peaks',
    transition: { type: 'cloudrise', dur: 0.9, ease: 'smooth', k: [560, 1.0, 0.65, 0] },
    placeholderTitle: 'Chuỗi bài tập, dự án & dấu ấn qua từng tuần học',
    placeholderLead:
      'Biển mây mênh mông nâng những đỉnh núi và cánh hạc vươn cao — ẩn dụ cho hành trình học tập và mở rộng chân trời tri thức số. Toàn bộ các sản phẩm thực hành và báo cáo sẽ được tích hợp ở bước tiếp theo.',
    placeholderNote: 'Cảnh nền: s09 (Floating Peaks) • Hiệu ứng chuyển: Cloud Rise',
  },
  {
    id: 'reflect',
    label: 'Nhìn lại',
    hanzi: '回眸',
    poeticTag: 'REFLECTION • 沉淀与成长',
    sceneId: 's06',
    sceneTitleVi: 'Tuyết Tự Vân Hải',
    sceneTitleZh: '雪寺云海',
    sceneTitleEn: 'Snow Temple',
    transition: { type: 'snow', dur: 0.88, ease: 'sine', k: [1.18, 0.82, 0.72, 0] },
    placeholderTitle: 'Những chiêm nghiệm & bài học trưởng thành',
    placeholderLead:
      'Không gian biển mây sáng trong và ngôi đình thanh tịnh trên đỉnh cao để lắng đọng, nhìn lại những chuyển biến về tư duy phản biện, năng lực số và cách đồng hành chủ động cùng AI.',
    placeholderNote: 'Cảnh nền: s06 (Snow Temple) • Hiệu ứng chuyển: Snow Veil',
  },
  {
    id: 'contact',
    label: 'Liên hệ',
    hanzi: '传书',
    poeticTag: 'CONNECT • 鸿雁传书',
    sceneId: 's05',
    sceneTitleVi: 'Thạch Kiều Hồng Nhật',
    sceneTitleZh: '石桥红日',
    sceneTitleEn: 'Stone Bridge, Red Sun',
    transition: { type: 'scroll', dur: 0.9, ease: 'inOut', k: [290, 0.92, 165, 0] },
    placeholderTitle: 'Kết nối & trao đổi cùng Huyền Diệu',
    placeholderLead:
      'Cây cầu đá cong soi bóng xuống mặt nước tĩnh lặng dưới vầng hồng dương ấm áp — biểu tượng của nhịp cầu kết nối. Thông tin liên hệ và lời nhắn gửi sẽ được hoàn thiện đầy đủ ở bước tiếp theo.',
    placeholderNote: 'Cảnh nền: s05 (Stone Bridge, Red Sun) • Hiệu ứng chuyển: Handscroll Unroll',
  },
];

export const TAB_BY_ID = Object.fromEntries(PORTFOLIO_TABS.map((t) => [t.id, t]));
