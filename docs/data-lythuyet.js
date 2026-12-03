
// ==========================================================================
// DỮ LIỆU LÝ THUYẾT & ACTIVE RECALL - TIẾNG ANH 1 (ENG0001 - ĐH TÂY BẮC)
// ==========================================================================
const THEORY_DATA = [
    {
        id: "lt-structure",
        category: "structure",
        badge: "Cấu trúc đề thi (50 câu - 60 phút)",
        title: "Cấu trúc đề thi kết thúc học phần Tiếng Anh 1 (ENG0001)",
        summary: "Đề thi gồm 50 câu hỏi trắc nghiệm khách quan, thời gian làm bài 60 phút, bám sát chuẩn đầu ra A2 (KET).",
        formula: "Tổng điểm = 50 câu (mỗi câu 0.2 điểm = 10 điểm)\n1. Pronunciation: 3 câu (6%)\n2. Vocabulary: 10 câu (20%)\n3. Grammar: 10 câu (20%)\n4. Listening: 10 câu (20% - Part 1 & Part 3 KET)\n5. Reading: 10 câu (20% - Cloze test & Multiple choice)\n6. Writing: 5 câu (10% - Sắp xếp câu)\n7. Communication: 2 câu (4% - Giao tiếp tình huống)",
        examples: [
            "Pronunciation: 1 câu nguyên âm, 1 câu phụ âm, 1 câu đuôi -s/-es.",
            "Vocabulary: 6 câu điền từ vào câu + 4 câu chọn từ khác nhóm (Odd one out).",
            "Grammar: 7 câu hoàn thành câu + 3 câu tìm lỗi sai (Error identification).",
            "Writing: 1 câu hỏi, 1 câu phủ định, 1 câu khẳng định, 2 câu ghép dùng and / but / or."
        ],
        tips: [
            "Mẹo chia thời gian: 50 câu – 60 phút, nhớ quy tắc 'mỗi câu hơn 1 phút một chút'; câu dễ làm trước, câu khó đánh dấu quay lại.",
            "Mẹo nhớ trọng số: 4 phần chiếm 20% là Vocabulary – Grammar – Listening – Reading; học chắc 4 phần này trước, sau đó củng cố các phần còn lại.",
            "Mẹo ôn tập: 'Sai đâu, ghi đó' – mỗi câu sai ghi lại chủ điểm và một ví dụ đúng để tránh lặp lỗi."
        ],
        recall: {
            question: "Active Recall: Phần Grammar trong đề thi ENG0001 có tổng cộng bao nhiêu câu và chia thành mấy dạng bài?",
            answer: "10 câu (7 câu hoàn thành câu và 3 câu tìm lỗi sai)",
            keywords: ["10", "7", "3"]
        }
    },
    {
        id: "lt-pronunciation",
        category: "pronunciation",
        badge: "Pronunciation (3 câu)",
        title: "Quy tắc phát âm đuôi -s/-es, nguyên âm & phụ âm cơ bản",
        summary: "Nắm chắc quy tắc phát âm đuôi -s/-es giúp ăn trọn 1/3 số điểm phần phát âm mà không cần tra từ điển.",
        formula: "1. Đuôi -s/-es:\n   • /ɪz/: sau các âm gió /s, z, ʃ, ʒ, tʃ, dʒ/ -> chữ tận cùng: -s, -ss, -x, -sh, -ch, -ge, -ce (VD: watches, washes, boxes, oranges)\n   • /s/: sau âm vô thanh /p, t, k, f, θ/ -> mẹo 'Thời Phong Kiến Phương Tây' (-p, -t, -k, -f/-gh/-ph, -th) (VD: caps, books, cats, laughs)\n   • /z/: sau các nguyên âm và phụ âm hữu thanh còn lại (VD: toys, bags, pens, reads)\n2. Phụ âm câm & biến thể:\n   • 'ch' đọc /k/: school, chemistry, stomach, headache (khác với chair, cheese /tʃ/)\n   • 'h' câm: honest, hour (khác với home, house)\n   • 'k' câm trước n: knife, know, knee; 'w' câm trước r: write, wrong",
        examples: [
            "Đề minh họa Q1: home /əʊ/, phone /əʊ/, go /əʊ/ ≠ clock /ɒ/.",
            "Đề minh họa Q2: chair /tʃ/, cheese /tʃ/, chicken /tʃ/ ≠ school /k/.",
            "Đề minh họa Q3: caps /s/, books /s/, cats /s/ ≠ toys /z/."
        ],
        tips: [
            "Mẹo /s/: nhớ câu 'Thời Phong Kiến Phương Tây' = /θ/ /p/ /k/ /f/ /t/ (th, p, k, f, t). Sau các âm vô thanh này, đuôi -s thường đọc /s/.",
            "Mẹo /ɪz/: nhớ cụm 'Sáu – Xì – Sh – Ch – Gi' để gợi các âm /s, z, ʃ, ʒ, tʃ, dʒ/; sau các âm gió này, đuôi -s/-es đọc /ɪz/. Đây là mẹo gợi nhớ âm, không phải chỉ nhìn chữ cái đầu/cuối.",
            "Mẹo /z/: ngoài hai nhóm trên, phần lớn nguyên âm và phụ âm hữu thanh còn lại đọc /z/ ở đuôi -s/-es.",
            "Khi làm bài, đọc âm cuối thành tiếng rồi mới so sánh 4 lựa chọn; đừng chỉ nhìn mặt chữ.",
            "Nhớ các cặp dễ nhầm: ch trong chair đọc /tʃ/ nhưng school đọc /k/; h câm trong honest/hour; k câm trong knife/know."
        ],
        recall: {
            question: "Active Recall: Từ 'watches' và 'books' có phần đuôi phát âm lần lượt là gì?",
            answer: "watches phát âm là /ɪz/, books phát âm là /s/",
            keywords: ["iz", "s"]
        }
    },
    {
        id: "lt-vocab",
        category: "vocabulary",
        badge: "Vocabulary (10 câu)",
        title: "Từ vựng trọng tâm & Cụm động từ cố định (Collocations)",
        summary: "Các câu hỏi từ vựng tập trung vào cụm động từ đi với sinh hoạt hàng ngày, thể thao và phân biệt số đếm - số thứ tự, quốc gia - quốc tịch.",
        formula: "• Cụm động từ cố định:\n  - take a shower (tắm vòi sen), take photos (chụp ảnh), take the bus (bắt xe buýt)\n  - make the bed (dọn giường), make bread/cake (làm bánh)\n  - do homework (làm bài tập), do yoga/judo (tập yoga/judo)\n  - have breakfast/lunch/dinner (ăn sáng/trưa/tối)\n  - play + môn có bóng/cờ: play football, tennis, chess, board games\n  - go + V-ing: go swimming, jogging, fishing, skiing, cycling\n• Phân biệt Odd one out:\n  - Số đếm (one, sixteen, forty) ≠ Số thứ tự (first, fifth, ninth)\n  - Tên nước (Japan, Canada, Brazil) ≠ Quốc tịch (Vietnamese, British, Russian)",
        examples: [
            "My father takes a shower every morning before work.",
            "My cousins play chess every Sunday afternoon.",
            "Odd word out: ninth (số thứ tự) khác với forty, sixteen, thirteen (số đếm)."
        ],
        tips: [
            "Mẹo học theo cụm: 'TAKE – MAKE – DO – HAVE – PLAY – GO'. Take a shower/photos/the bus; make the bed; do homework; have breakfast; play chess/football; go swimming.",
            "Mẹo nhớ nhanh: 'GO + V-ing' (go swimming, jogging, cycling); 'PLAY + môn chơi' (play tennis, chess); 'DO + bài tập/hoạt động' (do homework, yoga).",
            "Mẹo Odd one out: tìm 3 từ cùng đội, 1 từ lạc đội. Chia đội theo nghĩa hoặc dạng từ: số đếm/số thứ tự, tên nước/quốc tịch.",
            "Tự kiểm tra bằng cách che phần tiếng Anh: nhìn nghĩa tiếng Việt rồi bật ra cả cụm từ, không học từng từ rời."
        ],
        recall: {
            question: "Active Recall: Điền động từ đúng vào cụm: '_____ a shower' và '_____ chess'?",
            answer: "take a shower / play chess",
            keywords: ["take", "play"]
        }
    },
    {
        id: "lt-grammar-basic",
        category: "grammar",
        badge: "Grammar - Hoàn thành câu (7 câu)",
        title: "Ngữ pháp cốt lõi: Đại từ chỉ định, Have got, Sở hữu cách, Can & Hiện tại đơn",
        summary: "7 chuyên đề ngữ pháp chắc chắn xuất hiện trong phần hoàn thành câu.",
        formula: "1. This / That / These / Those:\n   • Gần (here): This (số ít) / These (số nhiều)\n   • Xa (over there): That (số ít) / Those (số nhiều)\n2. Have got / Has got (có):\n   • I/You/We/They + have got (haven't got) | He/She/It + has got (hasn't got)\n3. Sở hữu cách ('s):\n   • Danh từ số ít: brother's bedroom, Tom's house | Số nhiều có s: sisters' names\n4. Can + V(nguyên thể): Không chia 's' sau can, không dùng 'to' (VD: Can you speak French?)\n5. Đại từ nhân xưng:\n   • Chủ ngữ (trước V): I, you, we, they, he, she, it\n   • Tân ngữ (sau V/giới từ): me, you, us, them, him, her, it (VD: talk to her)\n6. Hiện tại đơn (Present Simple):\n   • He/She/It + V-s/es (phủ định: doesn't + V; nghi vấn: Does + S + V?)\n7. There is / There are:\n   • There is + N số ít / không đếm được | There are + N số nhiều",
        examples: [
            "These are my new shoes here, and those are my old shoes over there.",
            "Sam has got a new bike. He loves it.",
            "Where is Anna? I want to talk to her. (her là tân ngữ đứng sau giới từ to)"
        ],
        tips: [
            "Mẹo This/That: 'THIS – THESE' là gần; 'THAT – THOSE' là xa. 'This/That' đi với một, 'These/Those' đi với nhiều.",
            "Mẹo nhớ ngôi thứ ba: 'He – She – It: HAS, DOES, thêm S'. Với hiện tại đơn, he/she/it thường đi với V-s/es; phủ định dùng doesn't + V nguyên thể.",
            "Mẹo CAN: 'Sau CAN, động từ để NGUYÊN' – không thêm -s, không thêm to.",
            "Mẹo đại từ: 'Đứng trước động từ làm chủ ngữ; đứng sau động từ/giới từ thường là tân ngữ' (I/me, she/her, they/them).",
            "Mẹo There: 'IS một – ARE nhiều' (There is a book; There are two books)."
        ],
        recall: {
            question: "Active Recall: Điền 'have got' hoặc 'has got': 'Sam _____ a new bike.'",
            answer: "has got",
            keywords: ["has got"]
        }
    },
    {
        id: "lt-grammar-error",
        category: "grammar",
        badge: "Grammar - Tìm lỗi sai (3 câu)",
        title: "3 Bẫy tìm lỗi sai (Error Identification) kinh điển",
        summary: "3 câu tìm lỗi sai luôn xoay quanh đúng 3 chủ điểm kiến thức trong đề cương.",
        formula: "1. Lượng từ (Some / Any / Much / Many):\n   • Some: câu khẳng định & lời mời (Would you like some tea?)\n   • Any: câu phủ định & nghi vấn\n   • Many + Danh từ đếm được số nhiều (chairs, books, people, apples)\n   • Much + Danh từ không đếm được (water, milk, money, time, rice)\n2. Trạng từ tần suất (always, usually, often, sometimes, never):\n   • Đứng SAU động từ 'to be' (is/am/are): She is always happy. (SAI: always is)\n   • Đứng TRƯỚC động từ thường: I usually get up early. (SAI: get usually up)\n3. Từ để hỏi (Question words):\n   • Hỏi giờ: What time (SAI: Where time / Which time)\n   • Hỏi tuổi: How old are you? (SAI: How old is you?)\n   • Hỏi sở hữu: Whose bag is this? (SAI: Who's / Who)",
        examples: [
            "There aren't much chairs -> Sửa 'much' thành 'many' (vì chairs đếm được số nhiều).",
            "My mother always is very happy -> Sửa 'always is' thành 'is always'.",
            "Where time do you usually have dinner? -> Sửa 'Where' thành 'What'."
        ],
        tips: [
            "Mẹo MUCH/MANY: 'MANY = đếm được nhiều; MUCH = không đếm được nhiều'. Nhìn danh từ ngay sau chỗ trống trước khi chọn.",
            "Mẹo vị trí trạng từ: 'TO BE thì theo SAU; động từ thường thì đứng TRƯỚC' – She is always happy; I usually get up early.",
            "Mẹo từ để hỏi: WHAT TIME hỏi giờ; HOW OLD hỏi tuổi; WHOSE hỏi sở hữu; WHERE hỏi nơi chốn.",
            "Khi tìm lỗi sai, rà theo thứ tự 'Lượng từ – Trạng từ – Từ hỏi' để không bỏ sót ba bẫy trọng tâm."
        ],
        recall: {
            question: "Active Recall: Vị trí của trạng từ tần suất (always, usually) đứng trước hay sau động từ 'to be'?",
            answer: "Đứng sau động từ to be (VD: is always)",
            keywords: ["sau"]
        }
    },
    {
        id: "lt-writing-comm",
        category: "writing",
        badge: "Writing (5 câu) & Communication (2 câu)",
        title: "Trật tự câu tiếng Anh & Mẫu câu giao tiếp phản xạ",
        summary: "Quy tắc sắp xếp từ thành câu hoàn chỉnh và cách dùng So / Neither trong giao tiếp.",
        formula: "1. Trật tự câu Writing:\n   • Câu khẳng định: S + (Adv tần suất) + V + O + Nơi chốn + Thời gian.\n   • Câu phủ định: S + do/does + not + V(nguyên thể) + O...\n   • Câu hỏi: (Wh-word) + do/does + S + V(nguyên thể) + O...?\n   • Câu ghép: Mệnh đề 1 + and (và) / but (nhưng) / or (hoặc) / so (vì vậy) + Mệnh đề 2.\n2. Giao tiếp đồng tình (Communication):\n   • Đồng tình khẳng định: So + trợ động từ + I (VD: I love tea -> So do I. / I can swim -> So can I.)\n   • Đồng tình phủ định: Neither + trợ động từ + I (VD: I don't like early mornings -> Neither do I. / I can't swim -> Neither can I.)\n   • Lời mời: Would you like to + V? -> Yes, I'd love to. / I'd love to, thanks.",
        examples: [
            "My family usually has dinner at seven.",
            "What kind of music do you like?",
            "Mai: I don't like getting up early on Mondays. -> Nam: Neither do I."
        ],
        tips: [
            "Mẹo xếp câu: nhớ công thức 'AI – LÀM GÌ – CÁI GÌ – Ở ĐÂU – KHI NÀO' = S + V + O + Place + Time.",
            "Mẹo câu hỏi/phủ định: có DOES hoặc DOESN'T thì động từ chính trở về nguyên thể, không giữ -s/-es.",
            "Mẹo nối câu: AND = thêm ý; BUT = trái ý; OR = lựa chọn; SO = kết quả.",
            "Mẹo đáp lời: câu trước khẳng định → SO; câu trước phủ định → NEITHER. Nhớ lặp đúng trợ động từ: So do I / Neither do I; So can I / Neither can I.",
            "Mẹo lời mời: Would you like to + V...? → Yes, I'd love to / I'd love to, thanks."
        ],
        recall: {
            question: "Active Recall: Để đáp lại câu phủ định 'I don't like coffee', ta dùng 'So do I' hay 'Neither do I'?",
            answer: "Neither do I",
            keywords: ["neither do i"]
        }
    }
];
