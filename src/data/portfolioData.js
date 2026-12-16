// Dữ liệu Portfolio cá nhân của Đào Huyền Diệu (玄妙) — tổng hợp trực tiếp từ
// portfolio-assets/raw-content.md và 6 báo cáo học phần (.docx) từ Tuần 1 đến Tuần 6.

export const PORTFOLIO_DATA = {
  profile: {
    fullName: 'ĐÀO HUYỀN DIỆU',
    shortName: 'Diệu',
    hanziName: '玄妙',
    sealChar: '妙',
    major: 'Sinh viên ngành Ngôn ngữ Trung',
    university: 'Trường Đại học Ngoại ngữ – ĐHQGHN',
    studentId: '26041391',
    avatar: './images/avatar-dieu.jpg',
    logo: './images/logo-truong.jpg',
    email: 'dieu9589@gmail.com',
    facebook: 'https://web.facebook.com/aodieu.582853',
  },

  /* ========================================================================
     TAB 1: MỞ ĐẦU
     ======================================================================== */
  intro: {
    badgeVi: 'Portfolio số cá nhân',
    badgeZh: '数字化作品集',
    title: 'Hành trình học tập và trưởng thành trong thời đại AI',
    quote:
      '“Hãy để AI làm trợ lý nâng tầm tư duy, đừng biến AI thành bộ não thay thế chính mình.”',
    replayIntroLabel: 'Xem lại Intro',
  },

  /* ========================================================================
     TAB 2: MÌNH LÀ AI
     ======================================================================== */
  about: {
    heading: 'Mình là ai',
    eyebrow: 'ABOUT ME • 人物小传',
    greetingTitle: 'Xin chào!',
    greetingParagraphs: [
      'Mình là Đào Huyền Diệu (MSV: 26041391), sinh viên ngành Ngôn ngữ Trung Quốc tại Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội. Với mình, học một ngoại ngữ không chỉ là ghi nhớ mặt chữ Hán hay cấu trúc câu, mà là hành trình mở cánh cửa bước vào chiều sâu văn hóa, lịch sử và tư duy của một nền văn minh lâu đời.',
      'Bước vào kỷ nguyên chuyển đổi số, mình nhận ra sinh viên ngôn ngữ hôm nay cần nhiều hơn sự chăm chỉ truyền thống: chúng mình cần năng lực số để tìm kiếm – thẩm định tri thức khoa học, phối hợp hiệu quả trên nền tảng trực tuyến và biết cách đối thoại thông minh với Trí tuệ nhân tạo.',
      'Qua học phần Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo, mình đã đi từ những thao tác quản lý tệp tin nền tảng đến việc làm chủ mô hình đánh giá CRAAP, kỹ thuật viết Prompt đa tầng và xây dựng bộ 7 nguyên tắc đạo đức khi đồng hành cùng AI. Portfolio này chính là cuốn học quyển nhỏ lưu giữ những dấu ấn trưởng thành ấy.',
    ],
    beliefsTitle: 'Mình tin vào…',
    beliefs: [
      {
        icon: 'book',
        title: 'Học tập suốt đời',
        desc: 'Công nghệ thay đổi từng ngày, nhưng tinh thần ham học hỏi, chủ động cập nhật kỹ năng số và trau dồi ngoại ngữ sẽ luôn là la bàn vững chắc nhất.',
      },
      {
        icon: 'compass',
        title: 'Tư duy phản biện',
        desc: 'Không mặc định mọi câu trả lời của AI hay nguồn mạng đều chính xác — luôn kiểm chứng bằng DOI, tài liệu chính thống và góc nhìn độc lập.',
      },
      {
        icon: 'shield',
        title: 'Liêm chính học thuật',
        desc: 'Minh bạch trong việc sử dụng AI, tôn trọng quyền sở hữu trí tuệ và luôn chịu trách nhiệm trọn vẹn trước từng sản phẩm học tập mình nộp.',
      },
      {
        icon: 'sprout',
        title: 'Phát triển bền vững',
        desc: 'Kết hợp hài hòa giữa hiệu suất công nghệ với chiều sâu cảm xúc, sức khỏe tinh thần và bản sắc cá nhân của người học ngôn ngữ.',
      },
    ],
    goalsTitle: 'Mình đang hướng tới…',
    goals: [
      'Sử dụng thành thạo tiếng Trung trong học thuật, nghiên cứu tài liệu chuyên ngành và giao tiếp liên văn hóa.',
      'Ứng dụng công nghệ số và AI tạo sinh như người bạn đồng hành giúp nâng cao hiệu quả ghi nhớ từ vựng, viết luận và thiết kế bài thuyết trình.',
      'Phát triển kỹ năng điều phối dự án nhóm trực tuyến (Trello, Google Workspace) một cách khoa học, rõ ràng và đúng tiến độ.',
      'Giữ vững chuẩn mực đạo đức số, bảo mật thông tin cá nhân và lan tỏa văn hóa sử dụng AI có trách nhiệm trong môi trường đại học.',
    ],
    missionTitle: 'Sứ mệnh của Portfolio',
    missionLead:
      'Portfolio số này không chỉ là nơi tổng hợp bài tập học phần, mà là không gian phản ánh cách một sinh viên Ngôn ngữ Trung chủ động thích ứng, sáng tạo và trưởng thành trong thời đại AI:',
    missionPoints: [
      'Lưu giữ trọn vẹn tiến trình học tập 6 chặng từ nền tảng quản lý dữ liệu đến đạo đức trí tuệ nhân tạo.',
      'Minh chứng năng lực thực hành thật qua các báo cáo nghiên cứu CRAAP, nhật ký Prompt và dự án nhóm số.',
      'Thể hiện tư duy phản biện, khả năng tự kiểm chứng thông tin và tinh thần minh bạch học thuật.',
      'Tạo nền tảng hồ sơ năng lực số chuyên nghiệp để kết nối học hỏi và đồng hành trên chặng đường nghề nghiệp tương lai.',
    ],
  },

  /* ========================================================================
     TAB 3: HÀNH TRÌNH (6 CHẶNG + 6 BÁO CÁO CHI TIẾT TRÍCH XUẤT TỪ .DOCX)
     ======================================================================== */
  journey: {
    heading: 'Hành trình 6 chặng học tập',
    eyebrow: 'LEARNING JOURNEY • 求学之路',
    quote:
      '“Mỗi bài tập là một viên gạch nhỏ — ghép lại không chỉ thành điểm số, mà thành tư duy chủ động và bản lĩnh của người học trong thời đại số.”',
    stages: [
      {
        id: 'stage-1',
        shortLabel: 'Chặng 1',
        name: 'Nền tảng dữ liệu',
        weekTag: 'Tuần 1 • Bài tập 1',
        assignmentTitle: 'Thao tác cơ bản với tệp tin và thư mục trên hệ điều hành Windows',
        sourceFile: '26041391_Đào Huyền Diệu tuần 1.docx',
        goal: 'Rèn luyện thành thạo các thao tác tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục tệp tin – thư mục trên Windows, tạo nền nếp sắp xếp dữ liệu học tập khoa học ngay từ đầu.',
        process:
          'Thực hành trực tiếp trên File Explorer (ổ D:): tạo thư mục cá nhân ThucHanh_DaoHuyenDieu, khởi tạo và đổi tên tệp GhiChu.txt thành GhiChuQuanTrong.txt, tạo thư mục con TaiLieu, thực hiện sao chép (Copy & Paste), di chuyển tệp DiChuyen.txt, xóa vào Recycle Bin và khôi phục nguyên vẹn tệp trở lại đúng vị trí kèm 16 ảnh minh chứng từng bước.',
        memorable:
          'Khoảnh khắc tự tay khôi phục thành công tệp GhiChuQuanTrong.txt từ Recycle Bin về đúng đường dẫn D:\\ThucHanh_DaoHuyenDieu\\TaiLieu khiến mình nhận ra việc hiểu đúng cấu trúc lưu trữ giúp tránh hoàn toàn rủi ro mất dữ liệu học tập.',
        value:
          'Thói quen tổ chức cây thư mục mạch lạc và đặt tên tệp rõ ràng — kỹ năng nền tảng tuy nhỏ nhưng theo suốt mọi môn học và dự án nhóm về sau.',
        report: {
          title: 'BÁO CÁO THỰC HÀNH TUẦN 1: THAO TÁC CƠ BẢN VỚI TỆP TIN VÀ THƯ MỤC',
          subtitle: 'Học phần Nhập môn Công nghệ số & Ứng dụng AI • 16 bước minh chứng trực quan trên Windows',
          sections: [
            {
              heading: 'I. Mục tiêu bài tập',
              paragraphs: [
                'Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows, giúp sinh viên hình thành quy trình quản lý dữ liệu cá nhân khoa học ngay từ tuần học đầu tiên.',
              ],
            },
            {
              heading: 'II. Các bước thực hành đã triển khai (minh chứng trong file .docx)',
              list: [
                'Bước 1 – Mở File Explorer & truy cập ổ đĩa: Mở File Explorer (Windows + E), truy cập This PC → Local Disk (D:) để lưu trữ tách biệt khỏi ổ hệ thống (C:).',
                'Bước 2 – Tạo thư mục cá nhân: Khởi tạo thư mục mới đặt tên chuẩn quy tắc là ThucHanh_DaoHuyenDieu tại D:\\ThucHanh_DaoHuyenDieu.',
                'Bước 3 – Tạo và đổi tên tệp văn bản: Tạo tệp văn bản GhiChu.txt, sau đó thực hiện đổi tên (Rename) thành GhiChuQuanTrong.txt.',
                'Bước 4 – Xây dựng thư mục con & sao chép: Tạo thư mục con TaiLieu bên trong ThucHanh_DaoHuyenDieu, sao chép (Copy & Paste) tệp GhiChuQuanTrong.txt vào trong TaiLieu.',
                'Bước 5 – Tạo tệp mới và di chuyển: Khởi tạo tệp DiChuyen.txt và di chuyển (Cut & Paste) vào D:\\ThucHanh_DaoHuyenDieu\\TaiLieu.',
                'Bước 6 – Xóa và khôi phục an toàn: Thực hành xóa tệp GhiChuQuanTrong.txt vào Thùng rác (Recycle Bin), kiểm tra Original Location (D:\\ThucHanh_DaoHuyenDieu\\TaiLieu) và thực hiện Restore để khôi phục tệp nguyên vẹn.',
              ],
            },
            {
              heading: 'III. Kết quả & rút kinh nghiệm',
              paragraphs: [
                'Toàn bộ 16 thao tác từ mở File Explorer, quản lý cây thư mục đến khôi phục tệp từ Recycle Bin đều được thực hiện chính xác và ghi lại ảnh chụp màn hình đầy đủ theo trình tự thời gian (13/10/2026).',
                'Bài tập đặt viên gạch nền tảng giúp sinh viên làm chủ không gian lưu trữ máy tính trước khi bước vào các tác vụ khai thác học liệu và cộng tác trực tuyến phức tạp hơn.',
              ],
            },
          ],
        },
      },
      {
        id: 'stage-2',
        shortLabel: 'Chặng 2',
        name: 'Khai thác thông tin',
        weekTag: 'Tuần 2 • Kỹ năng thông tin',
        assignmentTitle: 'Phân tích và đánh giá nguồn thông tin học thuật theo mô hình CRAAP',
        sourceFile: '26041391_Đào Huyền Diệu tuần 2.docx',
        goal: 'Tìm kiếm, chọn lọc ít nhất 10 tài liệu khoa học có DOI về phương pháp học từ vựng tiếng Trung và thẩm định độ tin cậy theo 5 tiêu chí CRAAP (Currency, Relevance, Authority, Accuracy, Purpose).',
        process:
          'Tra cứu trên Google Scholar và Crossref với chủ đề “Effective Vocabulary Learning Strategies for Learners of Chinese as a Foreign Language”, tổng hợp 10 công trình từ PLOS ONE, Frontiers in Psychology, Journal of Research in Reading… rồi phân tích định tính từng nguồn và lập bảng xếp hạng ưu tiên sử dụng.',
        memorable:
          'Nhận ra rằng ngay cả bài đăng trên tạp chí uy tín có DOI vẫn cần mở toàn văn để đối chiếu cỡ mẫu, phương pháp nghiên cứu và phân biệt mối tương quan thống kê với quan hệ nhân quả — không bao giờ tin mù quáng vào tiêu đề hay tóm tắt.',
        value:
          'Năng lực thẩm định học liệu khoa học một cách khách quan, có hệ thống — hành trang trực tiếp cho các bài tiểu luận và nghiên cứu ngành Ngôn ngữ Trung Quốc.',
        report: {
          title: 'BÀI TẬP RÈN LUYỆN KỸ NĂNG THÔNG TIN: PHÂN TÍCH NGUỒN THEO MÔ HÌNH CRAAP',
          subtitle: 'Đào Huyền Diệu – 26041391 • Chủ đề: Các phương pháp học từ vựng tiếng Trung hiệu quả',
          sections: [
            {
              heading: '1. Chủ đề & cơ sở dữ liệu tìm kiếm',
              paragraphs: [
                'Chủ đề: Các phương pháp học từ vựng tiếng Trung hiệu quả đối với người học tiếng Trung như ngoại ngữ (Effective Vocabulary Learning Strategies for Learners of Chinese as a Foreign Language).',
                'Lý do lựa chọn: Chủ đề liên quan trực tiếp đến ngành Ngôn ngữ Trung Quốc, đặc biệt là việc ghi nhớ từ vựng, nhận diện chữ Hán và phát triển kỹ năng đọc; đồng thời có hệ thống nghiên cứu thực nghiệm và tổng quan học thuật rõ ràng để đối chiếu trên Google Scholar và Crossref.',
              ],
            },
            {
              heading: '2. Danh mục 10 tài liệu học thuật đã thu thập (kèm DOI)',
              list: [
                'Zhou & Goh (2025) – Knowledge building and vocabulary growth (PLOS ONE) — doi:10.1371/journal.pone.0319285',
                'Zhu & Wang (2022) – Vocabulary Learning in Chinese as a Second Language (Frontiers in Psychology) — doi:10.3389/fpsyg.2022.893900',
                'Bai et al. (2013) – Interword spacing effects on the acquisition of new vocabulary (Journal of Research in Reading) — doi:10.1111/j.1467-9817.2013.01554.x',
                'Wu (2015) – A Crowdsourcing Approach to Chinese Vocabulary Learning (IALLT Journal) — doi:10.17161/iallt.v44i2.8543',
                'Cui (2023) – Eye movements of second language learners when reading spaced and unspaced Chinese texts — doi:10.3389/fpsyg.2023.783960',
                'Chan et al. (2022) – Learning and teaching Chinese as a foreign language: A scoping review — doi:10.1002/rev3.3370',
                'Yao, Zhang & Shen (2022) – Research on Anxiety of Learning Chinese as a Second or Foreign Language — doi:10.3389/fpsyg.2022.843858',
                'Takashima & Verhoeven (2019) – Radical repetition effects in beginning learners of Chinese — doi:10.1016/j.jneuroling.2018.03.001',
                'Harrington & Jiang (2013) – Form recognition practice in Chinese vocabulary learning — doi:10.1075/aral.36.2.01har',
                'Reading-Related Skills Associated With Acquisition of Chinese as a Second/Foreign Language (2022) — doi:10.3389/fpsyg.2022.783964',
              ],
            },
            {
              heading: '3. Bảng tổng hợp đánh giá CRAAP & mức độ ưu tiên sử dụng',
              table: {
                headers: ['STT', 'Tài liệu', 'Nhận định CRAAP tổng hợp', 'Mức độ ưu tiên'],
                rows: [
                  ['1', 'Zhou & Goh (2025)', 'Cập nhật cao; liên quan trực tiếp đến phát triển vốn từ.', 'Ưu tiên làm nguồn chính; kiểm tra kỹ phương pháp và giới hạn.'],
                  ['2', 'Zhu & Wang (2022)', 'Liên quan trực tiếp đến tự điều chỉnh học từ vựng tiếng Trung.', 'Nguồn chính; phân biệt mối liên hệ với quan hệ nhân quả.'],
                  ['3', 'Bai et al. (2013)', 'Nghiên cứu thực nghiệm trực tiếp nhưng đã xuất bản lâu.', 'Nguồn nền tảng; cần bổ sung bằng nghiên cứu mới.'],
                  ['4', 'Wu (2015)', 'Ứng dụng công nghệ (Memrise) học từ vựng; cần xác minh phương pháp.', 'Nguồn bổ trợ; kiểm tra cỡ mẫu và cách đo kết quả.'],
                  ['5', 'Cui (2023)', 'Nghiên cứu mới về xử lý văn bản và chuyển động mắt.', 'Nguồn bổ trợ về đọc và nhận diện từ.'],
                  ['6', 'Chan et al. (2022)', 'Tổng quan phạm vi rộng về dạy và học tiếng Trung.', 'Nguồn tổng quan để xây dựng bối cảnh và tìm tài liệu.'],
                  ['7', 'Yao et al. (2022)', 'Tổng quan về lo âu; liên quan gián tiếp đến học từ vựng.', 'Bổ trợ khía cạnh tâm lý người học.'],
                  ['8', 'Takashima & Verhoeven (2019)', 'Nghiên cứu vai trò lặp lại bộ thủ cấu tạo chữ Hán.', 'Nguồn nền tảng về nhận diện và ghi nhớ chữ Hán.'],
                  ['9', 'Harrington & Jiang (2013)', 'Liên quan trực tiếp đến luyện nhận diện hình thức từ.', 'Nguồn nền tảng; cần kết hợp nghiên cứu mới.'],
                  ['10', 'Reading-Related Skills (2022)', 'Phân tích tổng hợp kỹ năng đọc và tiếp thu tiếng Trung.', 'Nguồn bổ trợ cơ sở lý thuyết.'],
                ],
              },
            },
            {
              heading: '4. Nhận xét tổng hợp & lưu ý kiểm chứng',
              paragraphs: [
                'Các nguồn có DOI và đăng trên tạp chí học thuật giúp thuận tiện trong việc xác minh thông tin, nhưng uy tín nơi xuất bản không tự động bảo đảm mọi kết luận đều chính xác. Cần xem xét phương pháp, cỡ mẫu, giới hạn nghiên cứu và xung đột lợi ích.',
                'Các nghiên cứu trực tiếp về từ vựng và chữ Hán nên dùng làm nguồn chính; các bài tổng quan rộng hoặc tâm lý học chỉ dùng bổ trợ bối cảnh; và luôn mở trực tiếp đường dẫn DOI để kiểm chứng thông tin thư mục trước khi trích dẫn.',
              ],
            },
          ],
        },
      },
      {
        id: 'stage-3',
        shortLabel: 'Chặng 3',
        name: 'Giao tiếp với AI',
        weekTag: 'Tuần 3 • Bài 2',
        assignmentTitle: 'Viết Prompt hiệu quả cho các tác vụ học tập (3 cấp độ Prompt)',
        sourceFile: '26041391_Đào Huyền Diệu tuần 3 bài 2.docx',
        goal: 'Thử nghiệm, so sánh và phân tích sự khác biệt giữa 3 cấp độ câu lệnh (Cơ bản → Cải tiến → Nâng cao) trên 3 tác vụ học tập phổ biến để làm chủ tư duy Prompt Engineering.',
        process:
          'Thực nghiệm trực tiếp trên 3 tác vụ: (1) Tóm tắt văn bản báo chí về câu trả lời hòa bình của Nguyễn Yến Trang, (2) Giải thích khái niệm Quantum Entanglement bằng Kỹ thuật Feynman 3 cấp độ, và (3) Xây dựng câu hỏi trắc nghiệm chủ đề “Tâm lí người con trong gia đình” kết hợp Thang tư duy Bloom và Few-shot Learning.',
        memorable:
          'Sự “lột xác” rõ rệt của đầu ra khi thêm vai trò (giáo sư đại học, chuyên gia khảo thí), cấu trúc bắt buộc và kỹ thuật Feynman/Bloom: từ những câu trả lời chung chung vụn vặt trở thành phân tích sắc sảo, có tầng bậc tư duy rõ ràng.',
        value:
          'Hiểu rằng chất lượng câu trả lời của AI phản chiếu trực tiếp độ rõ ràng trong tư duy của chính mình — viết Prompt tốt cũng chính là rèn luyện tư duy logic và đặt câu hỏi sắc bén.',
        report: {
          title: 'BÁO CÁO BÀI TẬP: VIẾT PROMPT HIỆU QUẢ CHO CÁC TÁC VỤ HỌC TẬP',
          subtitle: 'Phân tích đối chiếu 3 cấp độ Prompt (Cơ bản – Cải tiến – Nâng cao) qua 3 tác vụ thực tế',
          sections: [
            {
              heading: 'I. Mở đầu',
              paragraphs: [
                'Trong kỷ nguyên số, các Mô hình Ngôn ngữ Lớn (LLMs) như ChatGPT, Claude hay Gemini đã trở thành trợ lý học tập đắc lực. Tuy nhiên, hiệu quả đầu ra của AI phụ thuộc hoàn toàn vào chất lượng đầu vào (Prompt). Báo cáo thử nghiệm và so sánh 3 cấp độ prompt trên 3 tác vụ học tập phổ biến nhằm rút ra nguyên tắc tối ưu hóa câu lệnh.',
              ],
            },
            {
              heading: 'II. Tác vụ 1: Tóm tắt văn bản mẫu (“Tân Hoa hậu Việt Nam và vẻ đẹp hòa bình”)',
              list: [
                'Prompt Cơ bản (“Hãy tóm tắt văn bản sau đây cho tôi”): Nhanh nhưng thiếu định hướng, không rõ đối tượng/độ dài, dễ cho ra khối văn bản toàn chữ, bỏ sót chiều sâu thông điệp lòng biết ơn và niềm tự hào dân tộc.',
                'Prompt Cải tiến (yêu cầu danh sách 5 bullet points tập trung luận điểm chính): Tối ưu lượng thông tin và dễ đọc hơn, nhưng vẫn thiên về liệt kê từng câu, chưa phân cấp ý chính – ý phụ.',
                'Prompt Nâng cao (đóng vai giáo sư đại học + cấu trúc 1 câu định nghĩa + 3–5 luận điểm cốt lõi + 1 thuật ngữ chuyên ngành, không suy diễn ngoài văn bản): Kiểm soát toàn diện ngôn ngữ học thuật, sắp xếp mạch lạc và nâng chiều sâu phân tích.',
              ],
            },
            {
              heading: 'III. Tác vụ 2: Giải thích khái niệm phức tạp (Quantum Entanglement)',
              list: [
                'Prompt Cơ bản: Thẳng thắn nhưng AI dễ trả lời quá nặng thuật ngữ vật lý, tạo rào cản cho người mới bắt đầu.',
                'Prompt Cải tiến (yêu cầu thêm ví dụ thực tế): Gần gũi hơn nhờ liên hệ đời sống, song ví dụ đôi khi dài dòng và chưa chạm bản chất cốt lõi.',
                'Prompt Nâng cao (Kỹ thuật Feynman + Cấu trúc 3 tầng: trẻ 10 tuổi → sinh viên kinh tế → góc độ kỹ thuật): Giúp tiếp cận kiến thức từ hình ảnh ẩn dụ đơn giản đến bản chất và cơ chế chuyên môn một cách tự nhiên.',
              ],
            },
            {
              heading: 'IV. Tác vụ 3: Tạo câu hỏi ôn tập (“Tâm lí người con trong gia đình”)',
              list: [
                'Prompt Cơ bản: Câu hỏi thiên về ghi nhớ bề mặt, thường thiếu đáp án hoặc thiếu giải thích đúng – sai.',
                'Prompt Cải tiến (5 câu trắc nghiệm A–D kèm đáp án): Định dạng rõ ràng nhưng vẫn dừng ở mức nhận biết cơ bản.',
                'Prompt Nâng cao (đóng vai chuyên gia khảo thí + Thang cấp độ tư duy Bloom: Nhận biết, Thông hiểu, Vận dụng + Few-shot Learning kèm ví dụ mẫu): Tạo bộ câu hỏi có định hướng sư phạm, gắn tình huống giải quyết mâu thuẫn gia đình và thống nhất cấu trúc.',
              ],
            },
            {
              heading: 'V. Kết luận',
              paragraphs: [
                'Nâng cấp từ Prompt cơ bản lên nâng cao không nằm ở việc kéo dài câu chữ, mà ở việc thiết kế hệ thống chỉ dẫn có vai trò, cấu trúc và ràng buộc rõ ràng. Quá trình thiết kế và tinh chỉnh câu lệnh đồng thời giúp người học rèn luyện tư duy logic, khả năng đánh giá vấn đề và khai thác AI hiệu quả trong học tập lẫn nghiên cứu.',
              ],
            },
          ],
        },
      },
      {
        id: 'stage-4',
        shortLabel: 'Chặng 4',
        name: 'Làm việc nhóm số',
        weekTag: 'Tuần 4 • Bài 3',
        assignmentTitle: 'Sử dụng công cụ hợp tác trực tuyến trong dự án nhóm (Trưởng nhóm)',
        sourceFile: '26041391_Đào Huyền Diệu bài 3 tuần 4.docx',
        goal: 'Thành thạo bộ công cụ cộng tác trực tuyến và thể hiện năng lực quản lý, phân công, điều phối cá nhân trong vai trò Trưởng nhóm của dự án “AI và Công nghệ số trong Ngoại ngữ và Giáo dục”.',
        process:
          'Thiết lập bảng Trello gồm 3 cột (Cần làm – Đang làm – Đã xong) có checklist và bình luận tiến độ; tổ chức soạn thảo chung trên Google Docs bằng Comment, Suggesting và kiểm soát lịch sử phiên bản; quy hoạch thư mục “video” trên Google Drive với quy ước đặt tên rõ ràng (Giáo viên 1.mov, Học sinh.mov, speaking.mov…).',
        memorable:
          'Từ những tình huống thực tế như thành viên quên kéo thẻ Trello hay nguy cơ chỉnh sửa chồng chéo trên Docs, cả nhóm đã cùng thiết lập quy ước thời gian cập nhật và cách dùng chế độ Suggesting — mọi thứ lập tức trôi chảy và minh bạch hơn hẳn.',
        value:
          'Bản lĩnh điều phối dự án nhóm trong môi trường số: công cụ chỉ phát huy sức mạnh khi đi cùng quy trình rõ ràng, tinh thần trách nhiệm và sự giao tiếp kịp thời giữa các thành viên.',
        report: {
          title: 'BÁO CÁO CÁ NHÂN: SỬ DỤNG CÔNG CỤ HỢP TÁC TRỰC TUYẾN TRONG DỰ ÁN NHÓM',
          subtitle: 'Dự án “AI và Công nghệ số trong Ngoại ngữ và Giáo dục” • Vai trò: Trưởng nhóm',
          sections: [
            {
              heading: 'I. Bộ công cụ cộng tác nhóm đã triển khai',
              table: {
                headers: ['Loại công cụ', 'Công cụ sử dụng', 'Nhiệm vụ triển khai'],
                rows: [
                  ['Quản lý dự án', 'Trello', 'Tạo bảng gồm 3 cột: Cần làm – Đang làm – Đã xong, cập nhật checklist và trao đổi ngay trong thẻ.'],
                  ['Soạn thảo cộng tác', 'Google Docs', 'Tạo tài liệu chung, phân chia phần phụ trách, bình luận (Comment), đề xuất sửa (Suggesting) và theo dõi lịch sử chỉnh sửa.'],
                  ['Lưu trữ & chia sẻ tệp', 'Google Drive', 'Xây dựng thư mục nhóm lưu trữ tài liệu tham khảo và thư mục “video” chuẩn hóa tên tệp dung lượng lớn.'],
                ],
              },
            },
            {
              heading: 'II. Quá trình vận hành thực tế',
              list: [
                'Trello: Mỗi thành viên tự tick checklist trong thẻ, kéo thẻ xuyên suốt Cần làm → Đang làm → Đã xong và dùng bình luận góp ý trực tiếp giúp đảm bảo đúng tiến độ chung.',
                'Google Docs: Mọi thành viên đồng thời phát triển nội dung trên cùng một tài liệu, kết hợp Comment để phản biện chéo và khôi phục phiên bản khi cần thiết.',
                'Google Drive: Tạo thư mục chung “video” và đặt tên tệp rõ ràng theo nội dung (“Giáo viên 1.mov”, “Giáo viên 2.mov”, “Học sinh.mov”, “Học sinh 2.mov”, “speaking.mov”) nhằm tránh nhầm lẫn và mất mát dữ liệu.',
              ],
            },
            {
              heading: 'III. Thách thức thực tế & giải pháp khắc phục',
              table: {
                headers: ['Thách thức', 'Phân tích nguyên nhân', 'Giải pháp nhóm áp dụng'],
                rows: [
                  [
                    '1. Theo dõi tiến độ trên Trello',
                    'Một số thành viên quên cập nhật trạng thái nhiệm vụ khiến tiến độ chung khó nắm bắt, dễ chồng chéo.',
                    'Quy định khung giờ cập nhật định kỳ; cử người theo dõi – nhắc nhở; bật deadline và thông báo tự động.',
                  ],
                  [
                    '2. Xung đột chỉnh sửa trên Google Docs',
                    'Nhiều người sửa cùng lúc dễ trùng lặp ý hoặc vô tình xóa mất phần việc của thành viên khác.',
                    'Phân vùng nội dung rõ ràng; ưu tiên Comment & Suggesting khi góp ý; rà soát lịch sử phiên bản thường xuyên.',
                  ],
                  [
                    '3. Lưu trữ tài liệu trên Google Drive',
                    'Nhiều video, ảnh, kịch bản nếu không phân nhóm sẽ khó tìm và dễ dùng nhầm bản cũ.',
                    'Tạo cây thư mục theo loại (Kịch bản, Hình ảnh, Video, Báo cáo); chuẩn hóa đặt tên tệp; rà soát xóa bản thừa.',
                  ],
                ],
              },
            },
            {
              heading: 'IV. Kết luận',
              paragraphs: [
                'Qua dự án, mình nhận thấy công nghệ số và trí tuệ nhân tạo chỉ thực sự phát huy giá trị khi được kết hợp hài hòa với tư duy, khả năng tổ chức và sự chủ động của con người. Đây là nền tảng thiết yếu để phối hợp hiệu quả trong môi trường học tập và làm việc chuyển đổi số.',
              ],
            },
          ],
        },
      },
      {
        id: 'stage-5',
        shortLabel: 'Chặng 5',
        name: 'Sáng tạo cùng AI',
        weekTag: 'Tuần 5 • Bài tập lớn',
        assignmentTitle: 'Thiết kế cẩm nang điện tử & bài thuyết trình “Sức khỏe tinh thần của sinh viên trong thời đại số”',
        sourceFile: '26041391_Đào Huyền Diệu tuần 5 bài 2.docx',
        goal: 'Kết hợp đa công cụ AI tạo sinh (văn bản, hình ảnh, thiết kế) để xây dựng cẩm nang điện tử và bộ slide thuyết trình có chiều sâu, thẩm mỹ và giàu tính nhân văn.',
        process:
          'So sánh kết quả 2 vòng prompt giữa ChatGPT và Claude để kết hợp chiều sâu tâm lý học của Claude với lối diễn đạt cô đọng của ChatGPT thành dàn ý 7 slide (có 2 Case Study thực tế); đối chiếu DALL-E 3 và Midjourney chọn minh họa pastel ấm áp; đưa vào Canva AI (Magic Design) rồi trực tiếp biên tập lại bố cục, cỡ chữ, hiệu ứng (Human Intervention).',
        memorable:
          'Nhận ra bước chuyển vai trò thú vị từ “người làm thủ công mọi công đoạn” sang “Director & Refiner” — người điều phối ý tưởng, kiểm chứng ảo giác thông tin (Hallucination) và thổi sự đồng cảm thật của con người vào một chủ đề nhạy cảm như sức khỏe tinh thần.',
        value:
          'Tư duy phối hợp liên công cụ AI một cách có chọn lọc, biết tận dụng tốc độ của máy móc nhưng luôn giữ quyền kiểm soát thẩm mỹ, tính chính xác và đạo đức bảo mật dữ liệu tâm lý.',
        report: {
          title: 'BÁO CÁO BÀI TẬP LỚN: SỬ DỤNG AI TẠO SINH HỖ TRỢ SÁNG TẠO NỘI DUNG',
          subtitle: 'Dự án: Cẩm nang điện tử & bài thuyết trình “Sức khỏe tinh thần của sinh viên trong thời đại số”',
          sections: [
            {
              heading: '1. Chuỗi công cụ AI tạo sinh đã kết hợp',
              list: [
                'AI tạo văn bản (ChatGPT & Claude): Thử nghiệm 2 cấp độ prompt (từ cơ bản chung chung đến chuyên sâu 7 phần kèm bảng Markdown, 2 Case Study về Burnout – FOMO/so sánh xã hội và 1 phần thảo luận đạo đức – quyền riêng tư). Chọn khung phân tích tâm lý hệ thống của Claude kết hợp cách diễn đạt súc tích của ChatGPT.',
                'AI tạo hình ảnh (DALL-E 3 vs Midjourney): Dùng cùng một prompt tiếng Anh miêu tả sinh viên Việt Nam bên khung cửa sổ ánh nắng dịu, bảng màu pastel tối giản. Chọn hình ảnh từ Midjourney làm hình chủ đạo vì giàu cảm xúc và tính thẩm mỹ hơn.',
                'AI hỗ trợ thiết kế (Canva AI – Magic Design + Human Intervention): Tận dụng bố cục xanh pastel – trắng – tím nhạt do Canva gợi ý, sau đó chủ động điều chỉnh cỡ chữ, font dễ đọc, rút gọn văn bản dài, bổ sung biểu tượng cảm xúc và chuyển động nhẹ nhàng.',
              ],
            },
            {
              heading: '2. Bảng đối chiếu dàn ý 7 slide nâng cao (ChatGPT vs Claude)',
              table: {
                headers: ['Slide', 'Chủ đề', 'Điểm nổi bật ChatGPT', 'Điểm nổi bật Claude'],
                rows: [
                  ['1', 'Bối cảnh & Tầm nhìn', 'Ngắn gọn về khái niệm, thực trạng căng thẳng và tầm quan trọng.', 'Phân tích giai đoạn chuyển tiếp từ phổ thông lên đại học.'],
                  ['2', '“Áp lực vô hình”', 'Áp lực điểm số, tài chính, việc làm thêm và mạng xã hội.', 'Dùng thuật ngữ chuẩn: Performance Anxiety, Peer Pressure, FOMO.'],
                  ['3', 'Giải pháp nhận thức → hành động', 'Cân bằng nghỉ ngơi, quản lý cảm xúc, tìm hỗ trợ gia đình – chuyên gia.', 'Đề xuất Mindfulness, Cognitive Restructuring và mạng lưới hỗ trợ.'],
                  ['4', 'Case Study 1: Kiệt sức (Burnout)', 'Áp lực thi cử – bài tập lớn dẫn đến mệt mỏi, giảm tập trung.', 'Tình huống vừa học vừa làm; 3 chiều của Burnout & mô hình phục hồi.'],
                  ['5', 'Case Study 2: Mạng xã hội', 'So sánh bản thân gây tự ti, lo âu; dùng mạng xã hội có kiểm soát.', 'Phân tích Social Comparison, FOMO và giải pháp Digital Detox.'],
                  ['6', 'Rào cản tâm lý, đạo đức & AI', 'Định kiến xã hội, bảo mật dữ liệu và giới hạn của AI tâm lý.', 'Mental Health Stigma, đạo đức dữ liệu và nguy cơ lệ thuộc chatbot AI.'],
                  ['7', 'Tương lai Sức khỏe tinh thần', 'Phối hợp cá nhân – gia đình – nhà trường, tăng dịch vụ tư vấn.', 'Tư duy phòng ngừa chủ động, mô hình Mental Health-Friendly Campus.'],
                ],
              },
            },
            {
              heading: '3. Phân tích vai trò AI & cân nhắc đạo đức',
              list: [
                'Điểm mạnh AI: Tốc độ & quy mô tổng hợp nhanh; mở rộng góc nhìn đa chiều; tự động hóa bố cục – minh họa.',
                'Hạn chế AI: Thiếu sự thấu hiểu cảm xúc thật; lời khuyên dễ rập khuôn; nguy cơ sai lệch thông tin (Hallucination) nếu nhầm căng thẳng thông thường với rối loạn tâm lý.',
                'Chuyển dịch vai trò: Sinh viên trở thành “Người điều phối và kiểm soát nội dung” (Director and Refiner).',
                '3 trụ cột đạo đức: Bảo vệ quyền riêng tư dữ liệu tâm lý; không dùng AI tự chẩn đoán thay chuyên gia; minh bạch ghi rõ công cụ và phạm vi đóng góp của AI.',
              ],
            },
            {
              heading: '4. Liên kết sản phẩm thiết kế hoàn thiện',
              paragraphs: [
                'Sản phẩm cẩm nang điện tử và slide thuyết trình đã qua tinh chỉnh thủ công trên Canva được lưu tại: https://www.canva.com/design/DAHcREK7lA4/_xU6Lv7kUamHoL7EJZWdtw/edit',
              ],
            },
          ],
        },
      },
      {
        id: 'stage-6',
        shortLabel: 'Chặng 6',
        name: 'Trách nhiệm với AI',
        weekTag: 'Tuần 6 • Bài 4',
        assignmentTitle: 'Sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu',
        sourceFile: '26041391_ Đào Huyền Diệu bài 4 tuần 6.docx',
        goal: 'Tìm hiểu chính sách ứng dụng AI trong giáo dục đại học, phân tích ranh giới giữa hỗ trợ học tập hợp lý với gian lận học thuật, thực hành minh bạch nhật ký Prompt và xây dựng bộ 7 nguyên tắc cá nhân.',
        process:
          'Nghiên cứu Dự thảo hướng dẫn sử dụng AI có trách nhiệm của Trường Đại học Ngoại thương (03/08/2026) cùng Thông tư 49/2026/TT-BGDĐT; lập bảng nhật ký minh bạch 5 bước Prompt – đầu ra – chỉnh sửa cá nhân; phân tích 3 vấn đề đạo đức cốt lõi, đúc kết 7 nguyên tắc cá nhân và thiết kế Infographic trực quan.',
        memorable:
          'Khoảnh khắc đối chiếu lại thông tin AI cung cấp với website chính thức của nhà trường và nhận ra AI đôi khi không phân biệt rạch ròi giữa “dự thảo” với “văn bản đã ban hành” — bài học sống động nhất về nguyên tắc luôn tự kiểm chứng.',
        value:
          'Kim chỉ nam 7 nguyên tắc đạo đức cá nhân giúp mình tự tin khai thác AI mà không đánh đổi khả năng tự học, tư duy phản biện hay sự trung thực học thuật.',
        report: {
          title: 'BÁO CÁO TUẦN 6: SỬ DỤNG AI CÓ TRÁCH NHIỆM VÀ ĐẠO ĐỨC TRONG HỌC TẬP & NGHIÊN CỨU',
          subtitle: 'Phân tích chính sách đại học, nhật ký minh bạch Prompt và Bộ 7 nguyên tắc cá nhân',
          sections: [
            {
              heading: 'I. Chính sách đại học & khung pháp lý về sử dụng AI',
              paragraphs: [
                'Tìm hiểu Dự thảo Hướng dẫn sử dụng trí tuệ nhân tạo (AI) có trách nhiệm trong giảng dạy và học tập của Trường Đại học Ngoại thương (đăng tải trên website Phòng Quản lý Đào tạo ngày 03/08/2026), cùng Thông tư 49/2026/TT-BGDĐT của Bộ GD&ĐT (hiệu lực từ 15/08/2026) nhấn mạnh trung thực, khách quan, minh bạch, quyền sở hữu trí tuệ và trách nhiệm học thuật.',
                'Nhận định cá nhân: Điều quan trọng không phải là sử dụng AI nhiều hay ít, mà là biết khai thác công nghệ đúng mục đích — để AI giúp sinh viên học hiệu quả hơn chứ không làm thay mọi nhiệm vụ học tập.',
              ],
            },
            {
              heading: 'II. Nhật ký minh bạch 5 bước sử dụng Prompt',
              table: {
                headers: ['Bước', 'Mục đích / Prompt', 'Đầu ra AI', 'Kiểm chứng & chỉnh sửa cá nhân'],
                rows: [
                  ['1', 'Tìm hiểu dự thảo hướng dẫn AI của FTU từ nguồn chính thức.', 'Cung cấp khái quát dự thảo AI và nội dung liêm chính học thuật.', 'Đối chiếu trực tiếp website chính thức, phân biệt rõ dự thảo với văn bản ban hành.'],
                  ['2', 'Xây dựng dàn ý bài luận theo khung chuẩn.', 'Gợi ý bố cục vai trò, lợi ích, thách thức, đạo đức và nguyên tắc.', 'Điều chỉnh sát 5 yêu cầu đề bài và bổ sung phần liên hệ thực tế.'],
                  ['3', 'Phân tích ranh giới hỗ trợ học tập vs gian lận học thuật kèm ví dụ.', 'Phân biệt dùng AI gợi ý ý tưởng với sao chép toàn bộ bài làm.', 'Chọn lọc ý chuẩn, bổ sung ví dụ làm bài luận và thuyết trình của sinh viên.'],
                  ['4', 'Đề xuất 7 nguyên tắc sử dụng AI có trách nhiệm cho sinh viên.', 'Gợi ý các nhóm kiểm chứng, bảo mật, minh bạch, trách nhiệm.', 'Tự biên tập thành bộ 7 nguyên tắc gắn với quan điểm cá nhân.'],
                  ['5', 'Kiểm tra lỗi diễn đạt, tính logic và liên kết bài luận.', 'Chỉ ra đoạn trùng lặp và gợi ý diễn đạt mạch lạc hơn.', 'Tiếp thu chọn lọc, giữ nguyên quan điểm riêng và kiểm tra lại dữ kiện quan trọng.'],
                ],
              },
            },
            {
              heading: 'III. Phân tích 3 vấn đề đạo đức học thuật',
              list: [
                'Ranh giới hỗ trợ hợp lý vs gian lận: Dùng AI gợi ý cấu trúc, giải thích kiến thức khó, rà soát lỗi ngôn ngữ là hợp lý; nhưng yêu cầu AI viết trọn bài rồi nộp không qua tư duy và chỉnh sửa là gian lận học thuật.',
                'Quyền sở hữu trí tuệ & trích dẫn: AI không phải lúc nào cũng chỉ rõ nguồn gốc dữ kiện; cần kiểm tra và trích dẫn minh bạch để tránh đạo văn.',
                'Tác động đến phát triển kỹ năng: Lệ thuộc quá mức vào AI sẽ bào mòn tư duy phản biện, khả năng tự nghiên cứu và kỹ năng viết — không nên đánh đổi quá trình tích lũy tri thức lấy sự tiện lợi trước mắt.',
              ],
            },
            {
              heading: 'IV. Bộ 7 nguyên tắc cá nhân khi sử dụng AI & Infographic',
              list: [
                '1. Sử dụng AI đúng mục đích: Chỉ dùng để hỗ trợ học tập, nghiên cứu và sáng tạo; không gian lận thi cử.',
                '2. Luôn kiểm chứng thông tin: Đối chiếu với tài liệu chính thống, không mặc định AI luôn đúng.',
                '3. Không phụ thuộc hoàn toàn vào AI: Chủ động suy nghĩ và phân tích trước khi nhờ AI hỗ trợ.',
                '4. Tôn trọng quyền sở hữu trí tuệ: Không sao chép nguyên văn mà không đánh giá, chỉnh sửa và ghi nhận nguồn.',
                '5. Minh bạch trong sử dụng AI: Chủ động khai báo việc dùng AI theo quy định của học phần và giảng viên.',
                '6. Bảo vệ dữ liệu cá nhân: Không đưa thông tin riêng tư, tài liệu mật hay dữ liệu chưa công bố lên AI công cộng.',
                '7. Chịu trách nhiệm về sản phẩm học tập: Kiểm tra kỹ nội dung cuối cùng và chịu trách nhiệm về tính trung thực của bài nộp.',
              ],
            },
          ],
        },
      },
    ],
  },

  /* ========================================================================
     TAB 4: NHÌN LẠI
     ======================================================================== */
  reflect: {
    heading: 'Nhìn lại hành trình trưởng thành',
    eyebrow: 'REFLECTION • 沉淀与成长',
    compare: {
      before: {
        title: 'Mình của ngày đầu tiên',
        tag: 'Khởi đầu • 初心',
        points: [
          'Còn khá lúng túng trong việc tổ chức cây thư mục học tập khoa học và phân loại nguồn tài liệu học thuật đáng tin cậy.',
          'Tiếp cận AI chủ yếu bằng những câu lệnh ngắn, rời rạc nên câu trả lời thường chung chung và thiếu chiều sâu.',
          'Còn băn khoăn ranh giới giữa việc dùng AI để hỗ trợ học ngoại ngữ với nguy cơ bị phụ thuộc hoặc vi phạm liêm chính học thuật.',
        ],
      },
      after: {
        title: 'Mình của hiện tại',
        tag: 'Hiện tại • 成长',
        points: [
          'Chủ động quản lý dữ liệu, thẩm định bài báo có DOI bằng mô hình CRAAP và điều phối dự án nhóm mạch lạc trên Trello, Docs, Drive.',
          'Làm chủ tư duy Prompt Engineering (đóng vai, cấu trúc đa tầng, kỹ thuật Feynman, Thang Bloom) để biến AI thành trợ lý học tập thực thụ.',
          'Tự tin đóng vai trò “Director & Refiner” — giữ vững tư duy phản biện, cảm xúc nhân văn và bộ 7 nguyên tắc sử dụng AI có trách nhiệm.',
        ],
      },
    },
    skillsHeading: 'Dấu ấn học tập',
    skills: [
      {
        icon: 'folder',
        name: 'Quản lý dữ liệu số',
        desc: 'Tổ chức thư mục, chuẩn hóa tên tệp và sao lưu – khôi phục an toàn trên máy tính lẫn đám mây.',
      },
      {
        icon: 'search',
        name: 'Thẩm định học liệu CRAAP',
        desc: 'Tra cứu Google Scholar, Crossref (DOI) và đánh giá nguồn khoa học theo 5 tiêu chí định tính.',
      },
      {
        icon: 'spark',
        name: 'Prompt Engineering',
        desc: 'Thiết kế câu lệnh có vai trò, ràng buộc, kỹ thuật Feynman, Thang Bloom và Few-shot Learning.',
      },
      {
        icon: 'users',
        name: 'Cộng tác nhóm trực tuyến',
        desc: 'Điều phối tiến độ Trello, biên tập đồng thời Google Docs (Suggesting) và chia sẻ Google Drive.',
      },
      {
        icon: 'palette',
        name: 'Sáng tạo nội dung đa phương tiện',
        desc: 'Kết hợp văn bản, minh họa và thiết kế slide/cẩm nang điện tử với dấu ấn thẩm mỹ cá nhân.',
      },
      {
        icon: 'scale',
        name: 'Đạo đức & Liêm chính AI',
        desc: 'Kiểm chứng thông tin, minh bạch nhật ký dùng AI, bảo mật dữ liệu và tôn trọng bản quyền.',
      },
    ],
    aiToolsHeading: 'Những người bạn AI đồng hành',
    aiTools: [
      {
        tool: 'ChatGPT',
        role: 'Trợ lý tổng hợp & luyện tập ngôn ngữ',
        highlight:
          'Xây dựng dàn ý súc tích, thử nghiệm Prompt 3 cấp độ (Feynman, Bloom), giải thích khái niệm và hỗ trợ rà soát logic bài luận.',
      },
      {
        tool: 'Canva AI',
        role: 'Trợ lý thiết kế trực quan (Magic Design)',
        highlight:
          'Gợi ý bảng màu pastel, bố cục slide thuyết trình, cẩm nang sức khỏe tinh thần sinh viên và Infographic 7 nguyên tắc đạo đức AI.',
      },
      {
        tool: 'Notion AI',
        role: 'Không gian hệ thống hóa ghi chú & tri thức',
        highlight:
          'Tổng hợp ghi chép bài giảng, lưu trữ danh mục từ vựng tiếng Trung, bảng theo dõi nguồn DOI và nhật ký học tập theo tuần.',
      },
      {
        tool: 'Grammarly',
        role: 'Biên tập ngôn ngữ & độ mạch lạc',
        highlight:
          'Hỗ trợ rà soát ngữ pháp, cấu trúc câu tiếng Anh khi tra cứu học liệu quốc tế và viết Prompt tạo hình ảnh chuyên sâu.',
      },
      {
        tool: 'Gemini',
        role: 'Cộng sự nghiên cứu & phản biện đa chiều',
        highlight:
          'Hỗ trợ tìm kiếm thông tin học thuật, đối chiếu góc nhìn với các mô hình LLM khác và mở rộng ý tưởng liên ngành cho dự án.',
      },
    ],
    portfolioProcessHeading: 'Quá trình hoàn thiện Portfolio',
    portfolioProcess: {
      proudest: {
        title: 'Điều mình tâm đắc nhất',
        content:
          'Không chỉ là giao diện mang sắc thái Á Đông nhẹ nhàng hợp với ngành Ngôn ngữ Trung, điều khiến mình tự hào nhất là mọi báo cáo, bảng đánh giá CRAAP, nhật ký Prompt và 7 nguyên tắc đạo đức trong Portfolio đều đến từ quá trình tự thực hành, tự kiểm chứng và chắt lọc thật sự qua từng tuần học.',
      },
      challenges: {
        title: 'Những khó khăn mình đã gặp',
        content:
          'Ban đầu mình từng lúng túng khi tổng hợp khối lượng lớn tài liệu học thuật, dễ gặp đầu ra AI chung chung hoặc thiếu nguồn xác thực, và phải sắp xếp lại cấu trúc nhiều lần để biến 6 bài báo cáo dài thành một trải nghiệm mạch lạc, dễ đọc mà vẫn giữ trọn giá trị học thuật.',
      },
    },
    closing: {
      title: 'Lời kết',
      text: '“Khép lại học phần này không phải là điểm dừng, mà là lúc mình mang theo tư duy số tỉnh táo, sự trân trọng tri thức và niềm yêu thích Ngôn ngữ Trung bước tiếp trên hành trình dài phía trước — để công nghệ nâng cánh cho sự hiểu biết, chứ không bao giờ thay thế trái tim và bản lĩnh của người học.”',
      seal: '妙',
    },
  },

  /* ========================================================================
     TAB 5: LIÊN HỆ
     ======================================================================== */
  contact: {
    eyebrow: 'CONNECT • 鸿雁传书',
    quote: '“AI có thể hỗ trợ việc học, nhưng sự tiến bộ luôn bắt đầu từ chính người học.”',
    heading: 'Thông tin liên hệ',
    emailLabel: 'Email cá nhân',
    email: 'dieu9589@gmail.com',
    facebookLabel: 'Facebook cá nhân',
    facebookUrl: 'https://web.facebook.com/aodieu.582853',
    facebookDisplay: 'facebook.com/aodieu.582853',
    footerLine: 'Đào Huyền Diệu – Trường Đại học Ngoại ngữ – ĐHQGHN.',
  },
};
