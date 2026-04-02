// Traditional Mandarin (Taiwan) translations
// Reflects updated resume: Embedded Linux & ONU Firmware Engineer focus
// Auto-translated — please review before publishing.

export const zhData = {
  name: 'Eka Gunawan',
  title: '嵌入式 Linux 與 ONU 韌體工程師',
  tagline: 'GPON · FTTx · L2/L3 網路 · 嵌入式 Linux',
  location: '台灣台北',
  availability: '隨時可到職',

  summary:
    '擁有 2 年以上嵌入式軟體開發經驗的工程師，專注於 SoC 架構光纖網路終端（ONU/ONT）及寬頻 CPE 設備韌體開發，任職於 GPON/FTTx 設備製造商 Comtrend Corp.。精通以 C 語言進行嵌入式 Linux 應用程式開發、L2/L3 協議實作（VLAN 802.1Q、QoS、TCP/IP）、Web GUI 管理介面開發，以及現場問題除錯與根本原因分析。具備軟體單元測試與系統整合測試經驗，確保產品穩定性與互通性。熱衷於貢獻下一代高速光纖寬頻產品。',

  skills: {
    languages: ['C', 'C++', 'Python', 'Bash', 'JavaScript', 'Lua'],
    data: [
      'TCP/IP',
      'VLAN (802.1Q)',
      'QoS (DSCP, p-bit)',
      '多播（Multicast）',
      'NAT',
      'iptables/ebtables',
      'GPON/EPON/FTTx',
      'Wireshark',
      'Spirent',
    ],
    mlai: [
      'Linux 核心',
      '核心模組',
      '裝置驅動程式',
      'BSP 客製化',
      'OpenWrt',
      'u-boot',
      'Yocto（熟悉）',
      'Web GUI 開發',
    ],
    devops: ['Git', 'GNU Make', '補丁管理', '板級驅動', 'MT2'],
    workflow: [
      '程式碼審查',
      '技術文件撰寫',
      '系統整合測試',
      '單元測試',
      '現場問題除錯',
    ],
  },

  experience: [
    {
      role: '軟體工程師 — ONU/CPE 韌體',
      company: 'Comtrend Corp.',
      location: '台灣新北市',
      period: '2022 – 2025',
      highlights: [
        {
          title: 'ONU/CPE 韌體開發',
          detail:
            '以 C 語言設計並維護多款 SoC 架構 ONU/CPE 設備（GPON/FTTx 產品線）的嵌入式 Linux 應用程式，包含核心模組開發、BSP 客製化，以及使用 OpenWrt 與相關建置系統（Makefile、補丁管理）進行韌體整合。',
        },
        {
          title: 'L2/L3 協議與 QoS 實作',
          detail:
            '實作進階流量整形與封包優先化機制——VLAN（802.1Q）、QoS（DSCP、p-bit）、多 LAN/WAN 優先化——縮短功能導入時程，並與設備 Web GUI 管理介面無縫整合。',
        },
        {
          title: 'Web GUI 管理介面',
          detail:
            '開發並整合 ONU 設備管理的 Web GUI 功能，使電信業者與終端用戶能透過瀏覽器介面設定網路參數、監控設備狀態並執行診斷。',
        },
        {
          title: '現場問題分析與除錯',
          detail:
            '透過系統性根本原因分析、日誌調查及 Wireshark 封包擷取支援客戶現場問題；提出並實作韌體修補程式，於問題識別後 1–2 週內達成 99.9% 韌體正常運行率。',
        },
        {
          title: '電源優化',
          detail:
            '透過實作節能乙太網路（EEE）、Wi-Fi 狀態邏輯及 CPU 頻率調節，在 6 個月內將設備功耗降至基準值的 54%——並透過歐洲頂級電信業者的現場測試驗證。',
        },
      ],
    },
    {
      role: '機器人軟體工程師',
      company: 'Quadrep Corp.',
      location: '台灣新北市',
      period: '2021 – 2022',
      highlights: [
        {
          title: '物件偵測與缺陷識別',
          detail:
            '使用 Python、ONNX 及 PyTorch 設計並訓練 YOLO CV 模型，在自訂資料集上達到約 92% mAP；透過 ONNX 優化將推論時間縮短約 35%，實現 30+ FPS 即時偵測。',
        },
        {
          title: '影像處理演算法開發',
          detail:
            '使用 3D 點雲資料與 OpenCV 開發機械臂定位演算法，將空間影像分析轉化為精確的 6-DOF 機器人動作；透過反覆測試評估並改善演算法的穩健性。',
        },
        {
          title: 'OCR 與多標籤辨識',
          detail:
            '整合 Python 與 Tesseract，實現同時從多個標籤進行即時條碼與 OCR 讀取，展現在生產系統中整合即時影像處理的專業能力。',
        },
      ],
    },
    {
      role: '技術實習生',
      company: 'Celerate',
      location: '印尼雅加達',
      period: '2020年3月 – 2020年6月',
      highlights: [
        {
          title: 'ETL 管道',
          detail:
            '使用 SQL（PostgreSQL）與 Pentaho 執行 2 條端對端 ETL 管道及 4 項 CRUD 操作，優化資料工作流程並減少人工資料處理時間。',
        },
        {
          title: '互動式儀表板',
          detail:
            '在 PowerBI、Tableau 及 Seaborn 建立 3 個互動式儀表板；透過連接 PostgreSQL 的 Python 腳本自動刷新報表。',
        },
        {
          title: 'NLP 情感分析',
          detail:
            '針對旅遊網站資料開發基於 NLP 的情感分析模型，對顧客回饋進行分類，以提供可行的產品改善洞察。',
        },
      ],
    },
  ],

  projects: [
    {
      title: 'ONU 韌體可靠性與診斷框架',
      client: 'GPON/FTTx CPE 設備 · 嵌入式 Linux · C',
      highlights: [
        '在 ONU/CPE 設備上實作 L2 廣播風暴控制功能，將網路穩定性提升約 40%，防止因廣播/多播風暴造成的全系統崩潰。',
        '為現場技術人員開發 Web GUI 診斷與資料追蹤工具，將故障排除時間縮短約 50%。',
      ],
      tags: ['C', '嵌入式 Linux', 'GPON', 'L2 協議', 'Web GUI'],
    },
    {
      title: 'ONU Linux 韌體低功耗優化',
      client: '歐洲頂級電信業者部署',
      highlights: [
        '透過 CPU 頻率調節、節能乙太網路（EEE）及系統級調校，將 GPON ONU 設備的待機功耗降低逾 50%，並改善系統開機時間約 15%。',
        '透過歐洲頂級電信業者的現場測試驗證，展現生產級可靠性。',
      ],
      tags: ['C', 'Linux 核心', 'EEE', 'CPU 調節', 'OpenWrt'],
    },
    {
      title: '深度學習臉部屬性分類',
      client: 'TensorFlow · Python · 北科大碩士專題',
      highlights: [
        '建立基於 TensorFlow 的深度學習模型，用於多標籤臉部屬性分類，實作卷積架構並評估在不同影像條件下的準確率。',
        '以 C++ 開發 Qt 監控工具作為論文專題的一部分，並向學術利害關係人報告研究成果。',
      ],
      tags: ['Python', 'TensorFlow', '深度學習', 'C++', 'Qt'],
    },
    {
      title: 'Medium 技術寫作',
      client: '演算法設計 · 系統優化 · 英文',
      highlights: [
        '以英文撰寫 5 篇以上演算法設計與系統優化技術文章，展現跨職能協作與技術文件撰寫的溝通能力。',
        '針對工程常見迷思，協助讀者建立複雜主題的正確思維模型。',
      ],
      tags: ['Python', '演算法', '技術寫作', '系統優化'],
    },
  ],

  education: [
    {
      degree: '電機工程與電腦科學碩士',
      school: '台北科技大學（北科大）',
      location: '台灣',
      period: '2019 – 2021',
      notes:
        'AI/ML 專項。台北市 ICT 獎學金（前三分之一），北科大獎學金（前十名）。',
    },
    {
      degree: '工程物理學士',
      school: '萬隆理工學院（ITB）',
      location: '印尼',
      period: '',
      notes: '',
    },
    {
      degree: '公共政策微碩士',
      school: '麻省理工學院（MIT）',
      location: '美國（線上）',
      period: '2023 – 2024',
      notes:
        '以 Python 進行統計建模及大規模政策資料集分析，將複雜資料轉化為可行的政策洞察。',
    },
  ],

  testimonials: [
    {
      quote:
        'Eka 是一位能够在问题发生之前就察觉潜在错误的人。工作极为有条理，面对压力始终沉着冷静，并且具备天生的沟通能力。',
      name: '前同事　Fajar Haryadi',
      role: '英国布里斯托大学博士候选人',
      initials: 'FH',
      avatar: '/pic1.png', // ← add this
      link: 'https://www.linkedin.com/in/fajar-haryadi-bb2885137/', // ← add this (or
    },
    {
      quote:
        'Eka 在每一次会议中都能带来创意的能量。他的内容构想成功激发了我们杂志的新读者互动。',
      name: '前主管　Dwinto Aji',
      role: '台湾科技大学博士候选人',
      initials: 'DW',
      avatar: '/pic2.png',
      link: 'https://www.linkedin.com/in/dwinto-martri-aji-buana-129235a8/',
    },
    {
      quote:
        '我曾有幸与 Eka 一同参与多个国际客户的专案合作。他做事一丝不苟，且是值得信赖的团队合作者。',
      name: '软件经理　Eric',
      role: '台湾康全公司（Comtrend Corp.）',
      initials: 'EH',
      avatar: '/pic3.png',
      link: 'https://www.linkedin.com/in/eric-hsu-69065b33/',
    },
  ],

  faqs: [
    {
      q: '您接受遠端或混合辦公嗎？',
      a: '是的——我可接受全遠端、混合辦公或在台北到班的方式。若有合適機會，我也開放異地工作。',
    },
    {
      q: '您的主要程式語言是什麼？',
      a: 'C 是我嵌入式韌體開發的主要語言。我也具備扎實的 Python 與 C++ 背景，並大量使用 Bash 在 Linux 系統上進行腳本與自動化工作。',
    },
    {
      q: '您有 GPON/FTTx 設備的經驗嗎？',
      a: '有——我在 Comtrend Corp. 從事 ONU/ONT 與 CPE 韌體開發超過 2 年，涵蓋 GPON/FTTx 產品線。我的工作包含核心模組、BSP 客製化、L2/L3 協議實作，以及寬頻設備的 Web GUI 開發。',
    },
    {
      q: '您實作過哪些網路協議？',
      a: '我具備 VLAN（802.1Q）、QoS（DSCP、p-bit）、TCP/IP、多播、NAT 及防火牆規則（iptables/ebtables）的實作經驗，主要應用於寬頻業者網路的 ONU/CPE 韌體開發。',
    },
    {
      q: '您如何處理現場問題除錯？',
      a: '我使用 Wireshark 進行封包層級分析、系統性日誌調查及結構化根本原因分析。在 Comtrend，我持續解決客戶現場問題並實作韌體修補程式，於問題識別後 1–2 週內達成 99.9% 正常運行率。',
    },
    {
      q: '您的到職時間？',
      a: '隨時可到職，第一天即可開始貢獻。',
    },
  ],

  meVsOther: [
    {
      trait: '韌體落地生產',
      me: '交付完整 ONU/CPE 韌體——核心模組、BSP 客製化、L2/L3 協議與 Web GUI——整合並在真實寬頻硬體上驗證',
      other: '通常在應用層工作，缺乏深度韌體或硬體整合經驗',
    },
    {
      trait: '協議實作深度',
      me: '在資源受限的電信硬體上親手實作 VLAN 802.1Q、QoS DSCP/p-bit、多播、NAT 及 iptables——而非僅進行設定',
      other: '可能具備理論網路知識，但缺乏嵌入式實作經驗',
    },
    {
      trait: '現場除錯能力',
      me: '使用 Wireshark 封包擷取與系統性根本原因分析解決客戶現場問題——於問題識別後 1–2 週內達成 99.9% 韌體正常運行率',
      other: '可能缺乏生產現場問題分類與根本原因分析的經驗',
    },
    {
      trait: '電源優化',
      me: '透過 EEE、CPU 頻率調節與 Wi-Fi 狀態邏輯，將 ONU 設備功耗降至基準值 54%——並經歐洲頂級電信業者現場測試驗證',
      other: '可能沒有在受限寬頻硬體上進行電源優化的經驗',
    },
    {
      trait: '跨領域背景',
      me: '結合 GPON 韌體、L2/L3 網路、嵌入式 Linux 與 Web GUI 開發——為複雜系統級除錯提供廣泛的背景知識',
      other: '通常僅專精於單一領域',
    },
    {
      trait: '溝通與寫作',
      me: '以英文在 Medium 撰寫技術文章；能在 30 人以上跨職能開發團隊中清晰地橋接韌體工程與利害關係人語言',
      other: '可能難以將技術產出轉化為商業價值',
    },
  ],

  // UI strings
  ui: {
    availableForWork: '開放求職中',
    getInTouch: '聯絡我',
    viewWork: '查看作品',
    about: '關於',
    whoIAm: '關於我',
    yearsExp: '年資',
    skills: '技能',
    techStack: '技術棧',
    primaryLanguages: '主要語言',
    experience: '工作經歷',
    workHistory: '工作履歷',
    projects: '專案',
    keyWork: '重點作品',
    differentiators: '差異化優勢',
    meVsOthers: '我 vs 其他人',
    meVsOthersSubtitle: '我的思維與工作方式與一般工程師的不同之處。',
    trait: '特質',
    eka: 'Eka',
    typicalEngineer: '一般工程師',
    testimonials: '推薦語',
    whatTheySay: '他們怎麼說',
    namesAnonymized: '* 基於職業禮儀，姓名已匿名處理',
    faq: '常見問題',
    commonQuestions: '常見問題',
    contact: '聯絡',
    contactTitle: '與我聯絡',
    contactSubtitle: '隨時可到職。接受全職、合約或顧問職位。',
    letsWork: '讓我們一起合作',
    letsWorkSub: '隨時可到職。駐台北，開放異地工作。',
    availableNow: '現在開放——隨時可到職',
    sendEmail: '發送電子郵件',
    email: '電子郵件',
    phone: '電話',
    location: '地點',
    scroll: '滾動',
    hireMe: '聘用我',
    education: '學歷',
    languages: '語言能力',
    langValue: '英文（專業）· 印尼文（母語）· 中文（基礎）',
    footer: '版權所有',
  },
};

export type ZhData = typeof zhData;
