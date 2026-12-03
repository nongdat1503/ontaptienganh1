// ==========================================================================
// NGÂN HÀNG CÂU HỎI TIẾNG ANH 1 (ENG0001) - TRẮC NGHIỆM & ĐIỀN TỪ
// Hỗ trợ 2 định dạng: type: "mcq" (Trắc nghiệm 3-4 lựa chọn) & type: "fill" (Điền từ / Viết lại câu)
// ==========================================================================

const QUESTION_BANK = [
    // ================= 1. PRONUNCIATION (MCQ) =================
    {
        id: "pron-1",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. h<u>o</u>me  B. cl<u>o</u>ck  C. ph<u>o</u>ne  D. g<u>o</u>",
        options: ["A. home", "B. clock", "C. phone", "D. go"],
        answer: 1,
        explanation: "clock phát âm là /ɒ/, trong khi home, phone, go phát âm là /əʊ/."
    },
    {
        id: "pron-2",
        type: "mcq",
        category: "pronunciation",
        subType: "Phụ âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. <u>ch</u>air  B. <u>ch</u>eese  C. s<u>ch</u>ool  D. <u>ch</u>icken",
        options: ["A. chair", "B. cheese", "C. school", "D. chicken"],
        answer: 2,
        explanation: "school phát âm là /k/, trong khi chair, cheese, chicken phát âm là /tʃ/."
    },
    {
        id: "pron-3",
        type: "mcq",
        category: "pronunciation",
        subType: "Đuôi s/es",
        prompt: "Choose the word whose underlined part is pronounced differently: A. toy<u>s</u>  B. cap<u>s</u>  C. book<u>s</u>  D. cat<u>s</u>",
        options: ["A. toys", "B. caps", "C. books", "D. cats"],
        answer: 0,
        explanation: "toys phát âm đuôi là /z/, các từ còn lại (caps, books, cats) phát âm là /s/."
    },
    {
        id: "pron-4",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. h<u>a</u>te  B. c<u>a</u>ke  C. l<u>a</u>ke  D. h<u>a</u>t",
        options: ["A. hate", "B. cake", "C. lake", "D. hat"],
        answer: 3,
        explanation: "hat phát âm là /æ/, trong khi hate, cake, lake phát âm là /eɪ/."
    },
    {
        id: "pron-5",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. c<u>o</u>me  B. h<u>o</u>me  C. b<u>o</u>ne  D. n<u>o</u>te",
        options: ["A. come", "B. home", "C. bone", "D. note"],
        answer: 0,
        explanation: "come phát âm là /ʌ/, các từ còn lại phát âm là /əʊ/."
    },
    {
        id: "pron-6",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. f<u>oo</u>d  B. b<u>oo</u>k  C. m<u>oo</u>n  D. s<u>oo</u>n",
        options: ["A. food", "B. book", "C. moon", "D. soon"],
        answer: 1,
        explanation: "book phát âm là /ʊ/ (u ngắn), trong khi food, moon, soon phát âm là /uː/ (u dài)."
    },
    {
        id: "pron-7",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. w<u>i</u>n  B. s<u>i</u>t  C. b<u>i</u>g  D. n<u>i</u>ce",
        options: ["A. win", "B. sit", "C. big", "D. nice"],
        answer: 3,
        explanation: "nice phát âm là /aɪ/, các từ win, sit, big phát âm là /ɪ/."
    },
    {
        id: "pron-8",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. pl<u>ea</u>se  B. sp<u>ea</u>k  C. s<u>ea</u>  D. w<u>ea</u>ther",
        options: ["A. please", "B. speak", "C. sea", "D. weather"],
        answer: 3,
        explanation: "weather phát âm là /e/, các từ please, speak, sea phát âm là /iː/."
    },
    {
        id: "pron-9",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. h<u>ou</u>se  B. cl<u>ou</u>d  C. c<u>ou</u>ntry  D. s<u>ou</u>nd",
        options: ["A. house", "B. cloud", "C. country", "D. sound"],
        answer: 2,
        explanation: "country phát âm là /ʌ/, các từ house, cloud, sound phát âm là /aʊ/."
    },
    {
        id: "pron-10",
        type: "mcq",
        category: "pronunciation",
        subType: "Nguyên âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. m<u>y</u>  B. b<u>y</u>  C. sk<u>y</u>  D. happ<u>y</u>",
        options: ["A. my", "B. by", "C. sky", "D. happy"],
        answer: 3,
        explanation: "happy phát âm đuôi là /i/, các từ my, by, sky phát âm là /aɪ/."
    },
    {
        id: "pron-11",
        type: "mcq",
        category: "pronunciation",
        subType: "Phụ âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. <u>h</u>ome  B. <u>h</u>onest  C. <u>h</u>ouse  D. <u>h</u>obby",
        options: ["A. home", "B. honest", "C. house", "D. hobby"],
        answer: 1,
        explanation: "honest có âm 'h' câm, các từ còn lại phát âm là /h/."
    },
    {
        id: "pron-12",
        type: "mcq",
        category: "pronunciation",
        subType: "Phụ âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. <u>s</u>eat  B. <u>s</u>even  C. <u>s</u>ummer  D. <u>s</u>ugar",
        options: ["A. seat", "B. seven", "C. summer", "D. sugar"],
        answer: 3,
        explanation: "sugar phát âm là /ʃ/, các từ seat, seven, summer phát âm là /s/."
    },
    {
        id: "pron-13",
        type: "mcq",
        category: "pronunciation",
        subType: "Phụ âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. <u>c</u>ome  B. <u>c</u>inema  C. <u>c</u>ar  D. <u>c</u>ool",
        options: ["A. come", "B. cinema", "C. car", "D. cool"],
        answer: 1,
        explanation: "cinema phát âm là /s/, các từ come, car, cool phát âm là /k/."
    },
    {
        id: "pron-14",
        type: "mcq",
        category: "pronunciation",
        subType: "Phụ âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. <u>k</u>ite  B. <u>k</u>ey  C. <u>k</u>nife  D. <u>k</u>itchen",
        options: ["A. kite", "B. key", "C. knife", "D. kitchen"],
        answer: 2,
        explanation: "knife có âm 'k' câm trước 'n', các từ còn lại phát âm là /k/."
    },
    {
        id: "pron-15",
        type: "mcq",
        category: "pronunciation",
        subType: "Phụ âm",
        prompt: "Choose the word whose underlined part is pronounced differently: A. <u>w</u>rite  B. <u>w</u>ater  C. <u>w</u>indow  D. <u>w</u>eek",
        options: ["A. write", "B. water", "C. window", "D. week"],
        answer: 0,
        explanation: "write có âm 'w' câm trước 'r', các từ còn lại phát âm là /w/."
    },
    {
        id: "pron-16",
        type: "mcq",
        category: "pronunciation",
        subType: "Đuôi s/es",
        prompt: "Choose the word whose underlined part is pronounced differently: A. bag<u>s</u>  B. pen<u>s</u>  C. hat<u>s</u>  D. toy<u>s</u>",
        options: ["A. bags", "B. pens", "C. hats", "D. toys"],
        answer: 2,
        explanation: "hats phát âm là /s/ (sau âm /t/), bags, pens, toys phát âm là /z/."
    },
    {
        id: "pron-17",
        type: "mcq",
        category: "pronunciation",
        subType: "Đuôi s/es",
        prompt: "Choose the word whose underlined part is pronounced differently: A. watch<u>es</u>  B. book<u>s</u>  C. class<u>es</u>  D. box<u>es</u>",
        options: ["A. watches", "B. books", "C. classes", "D. boxes"],
        answer: 1,
        explanation: "books phát âm là /s/, trong khi watches, classes, boxes phát âm là /ɪz/."
    },
    {
        id: "pron-18",
        type: "mcq",
        category: "pronunciation",
        subType: "Đuôi s/es",
        prompt: "Choose the word whose underlined part is pronounced differently: A. wash<u>es</u>  B. play<u>s</u>  C. read<u>s</u>  D. open<u>s</u>",
        options: ["A. washes", "B. plays", "C. reads", "D. opens"],
        answer: 0,
        explanation: "washes phát âm là /ɪz/, các từ plays, reads, opens phát âm là /z/."
    },
    {
        id: "pron-19",
        type: "mcq",
        category: "pronunciation",
        subType: "Đuôi s/es",
        prompt: "Choose the word whose underlined part is pronounced differently: A. like<u>s</u>  B. walk<u>s</u>  C. live<u>s</u>  D. work<u>s</u>",
        options: ["A. likes", "B. walks", "C. lives", "D. works"],
        answer: 2,
        explanation: "lives phát âm là /z/, các từ likes, walks, works phát âm là /s/."
    },
    {
        id: "pron-20",
        type: "mcq",
        category: "pronunciation",
        subType: "Đuôi s/es",
        prompt: "Choose the word whose underlined part is pronounced differently: A. kiss<u>es</u>  B. teach<u>es</u>  C. eat<u>s</u>  D. fix<u>es</u>",
        options: ["A. kisses", "B. teaches", "C. eats", "D. fixes"],
        answer: 2,
        explanation: "eats phát âm là /s/, còn kisses, teaches, fixes phát âm là /ɪz/."
    },

    // ================= 2. VOCABULARY (MCQ) =================
    {
        id: "voc-1",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "My father ______ a shower every morning before work.",
        options: ["A. does", "B. makes", "C. takes", "D. goes"],
        answer: 2,
        explanation: "Cụm từ cố định: take a shower (tắm vòi hoa sen)."
    },
    {
        id: "voc-2",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "In my free time, I enjoy ______ to music and reading books.",
        options: ["A. listening", "B. hearing", "C. watching", "D. looking"],
        answer: 0,
        explanation: "listen to music (nghe nhạc)."
    },
    {
        id: "voc-3",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "Two players hit a small yellow ball over a net with rackets in this sport: ______.",
        options: ["A. golf", "B. volleyball", "C. swimming", "D. tennis"],
        answer: 3,
        explanation: "Đánh bóng vàng qua lưới bằng vợt (rackets) là môn quần vợt (tennis)."
    },
    {
        id: "voc-4",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "I'm thirsty. Can I have a glass of ______, please?",
        options: ["A. rice", "B. water", "C. bread", "D. fish"],
        answer: 1,
        explanation: "thirsty (khát nước) -> a glass of water (một cốc nước)."
    },
    {
        id: "voc-5",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "We usually have ______ at twelve o'clock at school.",
        options: ["A. lunch", "B. breakfast", "C. dinner", "D. supper"],
        answer: 0,
        explanation: "12 giờ trưa là giờ ăn trưa (have lunch)."
    },
    {
        id: "voc-6",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "My cousins ______ chess every Sunday afternoon.",
        options: ["A. do", "B. go", "C. play", "D. have"],
        answer: 2,
        explanation: "play chess (chơi cờ vua)."
    },
    {
        id: "voc-7",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "My brother ______ his teeth twice a day.",
        options: ["A. washes", "B. cuts", "C. makes", "D. brushes"],
        answer: 3,
        explanation: "brush one's teeth (đánh răng)."
    },
    {
        id: "voc-8",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "I ______ up at 6 a.m. on school days.",
        options: ["A. get", "B. take", "C. do", "D. make"],
        answer: 0,
        explanation: "get up (thức dậy)."
    },
    {
        id: "voc-9",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "Tom ______ the bus to school every morning.",
        options: ["A. gets", "B. takes", "C. makes", "D. does"],
        answer: 1,
        explanation: "take the bus (bắt/đi xe buýt)."
    },
    {
        id: "voc-10",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "I always ______ my bed in the morning.",
        options: ["A. do", "B. make", "C. take", "D. wash"],
        answer: 1,
        explanation: "make one's bed (dọn giường)."
    },
    {
        id: "voc-11",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "He likes ______ photos of animals.",
        options: ["A. making", "B. doing", "C. playing", "D. taking"],
        answer: 3,
        explanation: "take photos (chụp ảnh)."
    },
    {
        id: "voc-12",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "Mai enjoys ______ the Internet after school.",
        options: ["A. watching", "B. making", "C. surfing", "D. taking"],
        answer: 2,
        explanation: "surf the Internet (lướt mạng)."
    },
    {
        id: "voc-13",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "Mary does ______ twice a week. She stretches and does many different poses.",
        options: ["A. golf", "B. hockey", "C. judo", "D. yoga"],
        answer: 3,
        explanation: "Stretches and poses (giãn cơ và các tư thế) là môn yoga (do yoga)."
    },
    {
        id: "voc-14",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "You can play ______ with a net, a shuttlecock and two rackets.",
        options: ["A. badminton", "B. rugby", "C. baseball", "D. golf"],
        answer: 0,
        explanation: "shuttlecock (quả cầu lông) + rackets (vợt) -> badminton (cầu lông)."
    },
    {
        id: "voc-15",
        type: "mcq",
        category: "vocabulary",
        subType: "Hoàn thành câu",
        prompt: "Vegetarians don't eat ______.",
        options: ["A. vegetables", "B. meat", "C. fruit", "D. rice"],
        answer: 1,
        explanation: "Vegetarians (người ăn chay) không ăn thịt (meat)."
    },
    {
        id: "voc-16",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. uncle", "B. aunt", "C. cousin", "D. teacher"],
        answer: 3,
        explanation: "teacher là nghề nghiệp, các từ còn lại là thành viên gia đình."
    },
    {
        id: "voc-17",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. ninth", "B. forty", "C. sixteen", "D. thirteen"],
        answer: 0,
        explanation: "ninth (thứ chín) là số thứ tự, các từ còn lại là số đếm."
    },
    {
        id: "voc-18",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. Japan", "B. Vietnamese", "C. Canada", "D. Brazil"],
        answer: 1,
        explanation: "Vietnamese là quốc tịch/ngôn ngữ, các từ còn lại là tên quốc gia."
    },
    {
        id: "voc-19",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. phone", "B. key", "C. Geography", "D. umbrella"],
        answer: 2,
        explanation: "Geography (Địa lý) là môn học, các từ còn lại là đồ vật hàng ngày."
    },
    {
        id: "voc-20",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. Maths", "B. breakfast", "C. History", "D. Art"],
        answer: 1,
        explanation: "breakfast (bữa sáng) là bữa ăn, các từ còn lại là môn học."
    },
    {
        id: "voc-21",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. Egyptian", "B. Egypt", "C. Turkish", "D. Polish"],
        answer: 1,
        explanation: "Egypt (Ai Cập) là tên quốc gia, các từ còn lại là quốc tịch."
    },
    {
        id: "voc-22",
        type: "mcq",
        category: "vocabulary",
        subType: "Odd word out",
        prompt: "Choose the odd word out:",
        options: ["A. pencil", "B. ruler", "C. classroom", "D. eraser"],
        answer: 2,
        explanation: "classroom là phòng học, các từ còn lại là dụng cụ học tập cá nhân."
    },

    // ================= 3. GRAMMAR (MCQ) =================
    {
        id: "gram-1",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "______ are my new shoes here, and ______ are my old shoes over there.",
        options: ["A. These / those", "B. This / that", "C. Those / these", "D. That / this"],
        answer: 0,
        explanation: "shoes là danh từ số nhiều: ở gần (here) dùng These, ở xa (over there) dùng those."
    },
    {
        id: "gram-2",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "Sam ______ got a new bike. He loves it.",
        options: ["A. have", "B. is", "C. does", "D. has"],
        answer: 3,
        explanation: "Chủ ngữ số ít Sam đi với has got."
    },
    {
        id: "gram-3",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "This is my ______ bedroom. It is very big.",
        options: ["A. brother", "B. brother's", "C. brothers", "D. brothers's"],
        answer: 1,
        explanation: "Sở hữu cách của danh từ số ít: my brother's bedroom (phòng ngủ của anh/em trai tôi)."
    },
    {
        id: "gram-4",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "______ you speak French? - No, I can't.",
        options: ["A. Do", "B. Are", "C. Can", "D. Does"],
        answer: 2,
        explanation: "Câu trả lời dùng 'No, I can't' nên câu hỏi dùng động từ khuyết thiếu Can."
    },
    {
        id: "gram-5",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "Where is Anna? I want to talk to ______.",
        options: ["A. she", "B. her", "C. hers", "D. he"],
        answer: 1,
        explanation: "Sau giới từ 'to' cần đại từ tân ngữ thay cho Anna -> her."
    },
    {
        id: "gram-6",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "My father ______ coffee in the morning. He drinks tea.",
        options: ["A. doesn't drink", "B. don't drink", "C. not drink", "D. isn't drink"],
        answer: 0,
        explanation: "Hiện tại đơn phủ định với chủ ngữ số ít (My father): doesn't + V(nguyên thể)."
    },
    {
        id: "gram-7",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "______ two bedrooms in my apartment.",
        options: ["A. There is", "B. It is", "C. There are", "D. They are"],
        answer: 2,
        explanation: "two bedrooms là danh từ số nhiều -> dùng There are."
    },
    {
        id: "gram-8",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "______ your teacher got a laptop?",
        options: ["A. Have", "B. Has", "C. Does", "D. Is"],
        answer: 1,
        explanation: "Câu hỏi với 'got' và chủ ngữ số ít (your teacher) -> Has."
    },
    {
        id: "gram-9",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "My ______ names are Mary and Linda.",
        options: ["A. sisters'", "B. sister's", "C. sisters", "D. sister"],
        answer: 0,
        explanation: "Hai chị/em gái (Mary and Linda) là số nhiều kết thúc bằng -s -> sở hữu cách thêm dấu nháy đơn: sisters'."
    },
    {
        id: "gram-10",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "He can ______ three languages.",
        options: ["A. speaks", "B. speak", "C. to speak", "D. speaking"],
        answer: 1,
        explanation: "Sau can + động từ nguyên thể không 'to' -> speak."
    },
    {
        id: "gram-11",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "Anna and I are sisters. Our mother loves ______ very much.",
        options: ["A. we", "B. us", "C. our", "D. mine"],
        answer: 1,
        explanation: "Sau động từ 'loves' cần đại từ tân ngữ thay cho 'Anna and I' -> us."
    },
    {
        id: "gram-12",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "The train to Hue ______ at 7 o'clock every morning.",
        options: ["A. leave", "B. leaving", "C. leaves", "D. is leave"],
        answer: 2,
        explanation: "Lịch trình cố định dùng thì hiện tại đơn; chủ ngữ số ít (The train) -> leaves."
    },
    {
        id: "gram-13",
        type: "mcq",
        category: "grammar",
        subType: "Hoàn thành câu",
        prompt: "How many pens ______ in your pencil case?",
        options: ["A. is there", "B. there are", "C. there is", "D. are there"],
        answer: 3,
        explanation: "Câu hỏi với How many + N số nhiều: How many pens are there...?"
    },
    {
        id: "gram-14",
        type: "mcq",
        category: "grammar",
        subType: "Error identification",
        prompt: "Find the mistake: There aren't <u>much</u> (A) chairs in <u>this</u> (B) room, so we <u>need</u> (C) <u>to get</u> (D) more.",
        options: ["A. much", "B. this", "C. need", "D. to get"],
        answer: 0,
        explanation: "chairs là danh từ đếm được số nhiều nên phải dùng 'many' thay cho 'much'."
    },
    {
        id: "gram-15",
        type: "mcq",
        category: "grammar",
        subType: "Error identification",
        prompt: "Find the mistake: My mother <u>always is</u> (A) <u>very</u> (B) happy when <u>she</u> (C) <u>cooks</u> (D) dinner.",
        options: ["A. always is", "B. very", "C. she", "D. cooks"],
        answer: 0,
        explanation: "Trạng từ tần suất (always) đứng SAU động từ 'to be' -> sửa thành 'is always'."
    },
    {
        id: "gram-16",
        type: "mcq",
        category: "grammar",
        subType: "Error identification",
        prompt: "Find the mistake: <u>Where</u> (A) time do you <u>usually</u> (B) have <u>dinner</u> (C) <u>with</u> (D) your family?",
        options: ["A. Where", "B. usually", "C. dinner", "D. with"],
        answer: 0,
        explanation: "Hỏi giờ phải dùng 'What time' thay cho 'Where time'."
    },
    {
        id: "gram-17",
        type: "mcq",
        category: "grammar",
        subType: "Error identification",
        prompt: "Find the mistake: I <u>don't</u> (A) have <u>some</u> (B) <u>money</u> (C) to buy <u>this</u> (D) bag.",
        options: ["A. don't", "B. some", "C. money", "D. this"],
        answer: 1,
        explanation: "Trong câu phủ định (don't have) phải dùng 'any' thay cho 'some'."
    },
    {
        id: "gram-18",
        type: "mcq",
        category: "grammar",
        subType: "Error identification",
        prompt: "Find the mistake: My sister <u>goes always</u> (A) <u>to</u> (B) school <u>by</u> (C) <u>bike</u> (D).",
        options: ["A. goes always", "B. to", "C. by", "D. bike"],
        answer: 0,
        explanation: "Trạng từ tần suất đứng TRƯỚC động từ thường -> sửa thành 'always goes'."
    },
    {
        id: "gram-19",
        type: "mcq",
        category: "grammar",
        subType: "Error identification",
        prompt: "Find the mistake: <u>Whose</u> (A) <u>book</u> (B) is <u>this</u> (C)? - It's <u>Tom</u> (D).",
        options: ["A. Whose", "B. book", "C. this", "D. Tom"],
        answer: 3,
        explanation: "Trả lời câu hỏi sở hữu phải dùng sở hữu cách 'Tom's' (của Tom)."
    },

    // ================= 4. READING (MCQ) =================
    {
        id: "read-1",
        type: "mcq",
        category: "reading",
        subType: "Cloze Test (Đề minh họa)",
        passage: "A Young Cook\nCooking is becoming a popular hobby for many teenagers. Young people watch videos online and (34) ______ new recipes at home. Some teens also join cooking clubs at school, where they learn how to prepare simple and healthy meals.\nMaria Lopez is a fifteen-year-old cook. She started cooking two years ago when her grandmother showed her how to (35) ______ bread. Maria is very busy during the week, so she only cooks (36) ______ Sundays.",
        prompt: "Gap (34): Young people watch videos online and ______ new recipes at home.",
        options: ["A. keep", "B. give", "C. try"],
        answer: 2,
        explanation: "try new recipes: thử các công thức nấu ăn mới."
    },
    {
        id: "read-2",
        type: "mcq",
        category: "reading",
        subType: "Cloze Test (Đề minh họa)",
        passage: "She started cooking two years ago when her grandmother showed her how to (35) ______ bread. Maria is very busy during the week, so she only cooks (36) ______ Sundays.",
        prompt: "Gap (35): ...her grandmother showed her how to ______ bread.",
        options: ["A. make", "B. do", "C. take"],
        answer: 0,
        explanation: "make bread: làm bánh mì."
    },
    {
        id: "read-3",
        type: "mcq",
        category: "reading",
        subType: "Cloze Test (Đề minh họa)",
        passage: "Maria is very busy during the week, so she only cooks (36) ______ Sundays.",
        prompt: "Gap (36): ...so she only cooks ______ Sundays.",
        options: ["A. on", "B. in", "C. at"],
        answer: 0,
        explanation: "Trước các thứ trong tuần (Sundays) dùng giới từ 'on'."
    },
    {
        id: "read-4",
        type: "mcq",
        category: "reading",
        subType: "Cloze Test (Đề minh họa)",
        passage: "Maria is different from many young cooks because she likes cooking food from different countries. She is not interested in making (37) ______ food like burgers and pizza. Last month, a local newspaper wrote an (38) ______ about her on its website.",
        prompt: "Gap (37): She is not interested in making ______ food like burgers and pizza.",
        options: ["A. hard", "B. fast", "C. short"],
        answer: 1,
        explanation: "fast food: đồ ăn nhanh (như burger và pizza)."
    },
    {
        id: "read-5",
        type: "mcq",
        category: "reading",
        subType: "Cloze Test (Đề minh họa)",
        passage: "Last month, a local newspaper wrote an (38) ______ about her on its website, and many people read it.",
        prompt: "Gap (38): ...a local newspaper wrote an ______ about her on its website.",
        options: ["A. address", "B. picture", "C. article"],
        answer: 2,
        explanation: "an article: một bài báo (đi với mạo từ 'an' và newspaper)."
    },
    {
        id: "read-6",
        type: "mcq",
        category: "reading",
        subType: "Reading Comprehension (Hội An)",
        passage: "MUST-SEE HOI AN\n1. Hoi An is a small old city in central Viet Nam... Every evening, thousands of colourful lanterns light up the streets, and the town looks magical.\n2. I recommend walking around the Ancient Town in the early morning, when the streets are quiet and the air is cool. You should also visit the Japanese Covered Bridge. It is about 400 years old, and it is a symbol of the town. If you do not like walking a lot, you can hire a bicycle and ride to the green rice fields outside the town or to An Bang Beach.\n3. Hoi An is famous for its food and its tailor shops... the tailors in town can make a shirt or a dress for you in a day or two.",
        prompt: "Why did the author write this text?",
        options: ["A. To tell visitors how to make a dress.", "B. To compare Hoi An with other cities.", "C. To give tips about what to see and do in Hoi An."],
        answer: 2,
        explanation: "Bài viết giới thiệu những điểm tham quan, hoạt động, ẩm thực và mua sắm nên trải nghiệm ở Hội An."
    },
    {
        id: "read-7",
        type: "mcq",
        category: "reading",
        subType: "Reading Comprehension (Hội An)",
        passage: "You should also visit the Japanese Covered Bridge. It is about 400 years old, and it is a symbol of the town.",
        prompt: "The word 'It' in section 2 refers to ______.",
        options: ["A. the Ancient Town", "B. the Japanese Covered Bridge", "C. the early morning"],
        answer: 1,
        explanation: "'It' thay thế cho danh từ ngay câu trước đó: the Japanese Covered Bridge (Chùa Cầu)."
    },
    {
        id: "read-8",
        type: "mcq",
        category: "reading",
        subType: "Reading Comprehension (Hội An)",
        passage: "If you do not like walking a lot, you can hire a bicycle and ride to the green rice fields outside the town or to An Bang Beach.",
        prompt: "How can people see the area outside the town if they do not want to walk a lot?",
        options: ["A. By hiring a bicycle", "B. By taking a boat", "C. By catching a train"],
        answer: 0,
        explanation: "Thông tin trong bài: 'you can hire a bicycle and ride to the green rice fields outside the town'."
    },

    // ================= 5. WRITING (MCQ) =================
    {
        id: "writ-1",
        type: "mcq",
        category: "writing",
        subType: "Sắp xếp câu",
        prompt: "Choose the correct sentence: usually / my / dinner / has / family / at / seven / .",
        options: [
            "A. My family usually has dinner at seven.",
            "B. Usually my family has at dinner seven.",
            "C. My family has usually dinner at seven."
        ],
        answer: 0,
        explanation: "Trạng từ tần suất 'usually' đứng trước động từ thường 'has'."
    },
    {
        id: "writ-2",
        type: "mcq",
        category: "writing",
        subType: "Sắp xếp câu",
        prompt: "Choose the correct sentence: my / not / have / does / sister / any / brothers / .",
        options: [
            "A. My does sister not have any brothers.",
            "B. My sister does not have any brothers.",
            "C. My sister not does have any brothers."
        ],
        answer: 1,
        explanation: "Cấu trúc phủ định: S + does not + V(nguyên thể) + O."
    },
    {
        id: "writ-3",
        type: "mcq",
        category: "writing",
        subType: "Sắp xếp câu",
        prompt: "Choose the correct sentence: kind / of / music / you / like / what / do / ?",
        options: [
            "A. Do what kind of music you like?",
            "B. What kind of music you do like?",
            "C. What kind of music do you like?"
        ],
        answer: 2,
        explanation: "Câu hỏi Wh-word: What kind of music + do + you + like?"
    },
    {
        id: "writ-4",
        type: "mcq",
        category: "writing",
        subType: "Sắp xếp câu",
        prompt: "Choose the correct sentence: I / dinner / my / cook / and / brother / washes / the / dishes / .",
        options: [
            "A. I cook dinner and my brother washes the dishes.",
            "B. I cook and dinner my brother washes the dishes.",
            "C. Cook I dinner and my brother washes the dishes."
        ],
        answer: 0,
        explanation: "Câu ghép dùng 'and' nối hai mệnh đề S + V + O hoàn chỉnh."
    },
    {
        id: "writ-5",
        type: "mcq",
        category: "writing",
        subType: "Sắp xếp câu",
        prompt: "Choose the correct sentence: likes / my / mother / tea / but / prefers / father / my / coffee / .",
        options: [
            "A. My mother likes but tea, my father prefers coffee.",
            "B. My mother likes tea, but my father prefers coffee.",
            "C. My mother tea likes, but prefers my father coffee."
        ],
        answer: 1,
        explanation: "Câu ghép tương phản dùng ', but' nối hai mệnh đề."
    },
    {
        id: "writ-6",
        type: "mcq",
        category: "writing",
        subType: "Sắp xếp câu",
        prompt: "Choose the correct sentence: time / first / does / what / class / start / your / Tuesdays / on / ?",
        options: [
            "A. What time your first class does start on Tuesdays?",
            "B. What does time your first class start on Tuesdays?",
            "C. What time does your first class start on Tuesdays?"
        ],
        answer: 2,
        explanation: "Cấu trúc hỏi giờ: What time + does + S + V(nguyên thể) + on Tuesdays?"
    },

    // ================= 6. COMMUNICATION (MCQ) =================
    {
        id: "comm-1",
        type: "mcq",
        category: "communication",
        subType: "Giao tiếp tình huống",
        prompt: "Nam: Would you like to come to my birthday party on Saturday?\nLan: ______",
        options: [
            "A. Yes, I'd love to. Thank you!",
            "B. Yes, I do.",
            "C. No, I wouldn't like."
        ],
        answer: 0,
        explanation: "Đáp lại lời mời 'Would you like to...?' lịch sự nhất là 'Yes, I'd love to. Thank you!'."
    },
    {
        id: "comm-2",
        type: "mcq",
        category: "communication",
        subType: "Giao tiếp tình huống",
        prompt: "Mai: I don't like getting up early on Mondays.\nNam: ______",
        options: [
            "A. So do I.",
            "B. Neither can I.",
            "C. Neither do I."
        ],
        answer: 2,
        explanation: "Câu trước là phủ định ở hiện tại đơn với động từ thường (don't like) -> đồng tình dùng 'Neither do I.'."
    },
    {
        id: "comm-3",
        type: "mcq",
        category: "communication",
        subType: "Giao tiếp tình huống",
        prompt: "Waiter: Would you like something to drink?\nCustomer: ______",
        options: [
            "A. It's a bad idea.",
            "B. You're welcome.",
            "C. A glass of orange juice, please."
        ],
        answer: 2,
        explanation: "Gọi đồ uống lịch sự trong nhà hàng: 'A glass of orange juice, please.'."
    },
    {
        id: "comm-4",
        type: "mcq",
        category: "communication",
        subType: "Giao tiếp tình huống",
        prompt: "A: Do you mind if I open the window?\nB: ______",
        options: [
            "A. No, go ahead.",
            "B. Yes, I'd love to.",
            "C. Thanks, I can't."
        ],
        answer: 0,
        explanation: "'Do you mind if...?' (Bạn có phiền không nếu...?) -> Đồng ý trả lời 'No, go ahead.' (Không phiền đâu, bạn cứ mở đi)."
    },
    {
        id: "comm-5",
        type: "mcq",
        category: "communication",
        subType: "Giao tiếp tình huống",
        prompt: "A: I can't swim.\nB: ______",
        options: [
            "A. So can I.",
            "B. Neither can I.",
            "C. So don't I."
        ],
        answer: 1,
        explanation: "Đồng tình với câu phủ định chứa 'can't' -> 'Neither can I.'."
    },

    // ================= 7. FILL-IN-THE-BLANK (CÂU HỎI ĐIỀN TỪ / VIẾT CÂU) =================
    {
        id: "fill-1",
        type: "fill",
        category: "vocabulary",
        subType: "Điền từ vào chỗ trống",
        prompt: "My father ______ a shower every morning before work. (Điền 1 động từ đúng)",
        acceptedAnswers: ["takes"],
        hint: "Cụm từ 'tắm vòi sen' chia ở ngôi thứ 3 số ít (My father).",
        explanation: "Cụm từ: take a shower. Chủ ngữ 'My father' số ít nên chia thành 'takes'."
    },
    {
        id: "fill-2",
        type: "fill",
        category: "vocabulary",
        subType: "Điền từ vào chỗ trống",
        prompt: "My brother ______ his teeth twice a day. (Điền 1 động từ đúng)",
        acceptedAnswers: ["brushes"],
        hint: "Động từ 'đánh răng' thêm -es vì chủ ngữ số ít.",
        explanation: "brush one's teeth (đánh răng). Ngôi thứ 3 số ít thêm -es -> brushes."
    },
    {
        id: "fill-3",
        type: "fill",
        category: "vocabulary",
        subType: "Điền từ vào chỗ trống",
        prompt: "I always ______ my bed in the morning before going to school. (Điền 1 động từ nguyên thể)",
        acceptedAnswers: ["make"],
        hint: "Cụm từ cố định: dọn giường (_____ my bed).",
        explanation: "make one's bed: dọn giường."
    },
    {
        id: "fill-4",
        type: "fill",
        category: "vocabulary",
        subType: "Điền từ vào chỗ trống",
        prompt: "My cousins ______ chess every Sunday afternoon. (Điền 1 động từ)",
        acceptedAnswers: ["play"],
        hint: "Chơi cờ vua dùng động từ gì?",
        explanation: "play chess: chơi cờ vua. Chủ ngữ 'My cousins' số nhiều nên giữ nguyên 'play'."
    },
    {
        id: "fill-5",
        type: "fill",
        category: "vocabulary",
        subType: "Điền từ vào chỗ trống",
        prompt: "In winter, we can go ______ on the snow. (Điền môn thể thao trượt tuyết)",
        acceptedAnswers: ["skiing"],
        hint: "Bắt đầu bằng chữ 's', kết thúc bằng '-ing'.",
        explanation: "go skiing: đi trượt tuyết."
    },
    {
        id: "fill-6",
        type: "fill",
        category: "grammar",
        subType: "Điền ngữ pháp",
        prompt: "Sam ______ got a new bike. He loves it. (Điền 'have' hoặc 'has')",
        acceptedAnswers: ["has"],
        hint: "Sam là chủ ngữ số ít.",
        explanation: "He/She/It/Tên riêng số ít + has got."
    },
    {
        id: "fill-7",
        type: "fill",
        category: "grammar",
        subType: "Điền ngữ pháp",
        prompt: "Where is Anna? I want to talk to ______. (Điền đại từ tân ngữ thay cho Anna)",
        acceptedAnswers: ["her"],
        hint: "Đại từ tân ngữ của 'she'.",
        explanation: "Sau giới từ 'to' dùng đại từ tân ngữ 'her'."
    },
    {
        id: "fill-8",
        type: "fill",
        category: "grammar",
        subType: "Điền ngữ pháp",
        prompt: "______ two bedrooms in my apartment. (Điền 'There is' hoặc 'There are')",
        acceptedAnswers: ["there are"],
        hint: "'two bedrooms' là danh từ số nhiều.",
        explanation: "Danh từ đếm được số nhiều (two bedrooms) dùng 'There are'."
    },
    {
        id: "fill-9",
        type: "fill",
        category: "grammar",
        subType: "Điền ngữ pháp",
        prompt: "This is my ______ bedroom. It is very big. (Chia sở hữu cách của từ 'brother')",
        acceptedAnswers: ["brother's"],
        hint: "Thêm 's vào sau danh từ số ít.",
        explanation: "Sở hữu cách số ít: brother's (của anh/em trai)."
    },
    {
        id: "fill-10",
        type: "fill",
        category: "grammar",
        subType: "Sửa lỗi sai (Điền từ đúng)",
        prompt: "Sửa lỗi sai trong câu: 'There aren't much chairs in this room.' -> Viết từ đúng thay cho 'much':",
        acceptedAnswers: ["many"],
        hint: "'chairs' là danh từ đếm được số nhiều.",
        explanation: "Danh từ đếm được số nhiều (chairs) phải dùng 'many' thay cho 'much'."
    },
    {
        id: "fill-11",
        type: "fill",
        category: "grammar",
        subType: "Sửa lỗi sai (Điền cụm từ đúng)",
        prompt: "Sửa lỗi sai trong câu: 'My mother always is very happy.' -> Viết lại 2 từ 'always is' cho đúng trật tự:",
        acceptedAnswers: ["is always"],
        hint: "Trạng từ tần suất đứng sau động từ 'to be'.",
        explanation: "Trạng từ tần suất 'always' phải đứng sau 'is' -> is always."
    },
    {
        id: "fill-12",
        type: "fill",
        category: "grammar",
        subType: "Sửa lỗi sai (Điền từ để hỏi đúng)",
        prompt: "Sửa lỗi sai trong câu: 'Where time do you usually have dinner?' -> Viết từ đúng thay cho 'Where':",
        acceptedAnswers: ["what"],
        hint: "Cụm từ hỏi giờ trong tiếng Anh là '_____ time'.",
        explanation: "Hỏi giờ dùng 'What time'."
    },
    {
        id: "fill-13",
        type: "fill",
        category: "writing",
        subType: "Sắp xếp câu hoàn chỉnh",
        prompt: "Sắp xếp các từ sau thành câu đúng: usually / my / dinner / has / family / at / seven / .",
        acceptedAnswers: ["my family usually has dinner at seven.", "my family usually has dinner at seven"],
        hint: "Chủ ngữ là 'My family', trạng từ 'usually' đứng trước động từ 'has'.",
        explanation: "Đáp án chuẩn: My family usually has dinner at seven."
    },
    {
        id: "fill-14",
        type: "fill",
        category: "writing",
        subType: "Sắp xếp câu hoàn chỉnh",
        prompt: "Sắp xếp các từ sau thành câu hỏi đúng: kind / of / music / you / like / what / do / ?",
        acceptedAnswers: ["what kind of music do you like?", "what kind of music do you like"],
        hint: "Bắt đầu bằng 'What kind of music...'",
        explanation: "Đáp án chuẩn: What kind of music do you like?"
    },
    {
        id: "fill-15",
        type: "fill",
        category: "communication",
        subType: "Điền câu phản hồi giao tiếp",
        prompt: "Hoàn thành câu đồng tình phủ định (3 từ): Mai: I don't like getting up early. -> Nam: ______ ______ ______.",
        acceptedAnswers: ["neither do i", "neither do i."],
        hint: "Cấu trúc: Neither + trợ động từ hiện tại đơn + I.",
        explanation: "Đồng tình với câu phủ định thì hiện tại đơn: Neither do I."
    }
];
