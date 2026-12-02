(function () {
  "use strict";

  var T = {
    zh: {
      teamH: "制作成员", as_starfish: "饰 · 海星", as_slug: "饰 · 海蛞蝓", as_scallop: "饰 · 大扇贝", as_swordfish: "饰 · 剑鱼", as_octopus: "饰 · 章鱼", roles_jeff: "导演 · 设计 · 开发 · 技术美术", roles_sheldon: "设计 · 原画", roles_haocheng: "设计 · 工程师", roles_pb: "设计 · 环境美术", roles_uesugi: "设计 · 环境美术", thanksT: "特别鸣谢", thanksW: "好友 EHSV", thanksY: "感谢允许我们使用他的部分歌曲作为游戏配乐", 
      htmlLang: "zh-CN", docTitle: "愿此身如风", name: "中文",
      skip: "跳到正文", title: "愿此身如风", subtitle: "～去往天空深蓝的彼方",
      aboutH: "游戏简介",
      lead: "在这款像素风横版冒险游戏中，你将踏上一段梦幻而有趣的旅程，\n穿过海洋，追寻远方的天空。",
      motto: "愿此身如风，去往天空深蓝的彼方。",
      poem1: "听说，海的尽头，\n是一片深蓝色的天空。",
      poem2: "梦总有醒来的时候。\n但现在，旅途还没有结束。",
      poem3: "所以啊，在醒来之前，\n再往前走一点吧。",
      itchGo: "前往 itch.io", steamGo: "在 Steam 上加入愿望单", steamOn: "在 Steam 上", steamWish: "加入愿望单", itchPlay: "免费下载", itchFree: "在 itch.io 免费下载", playNow: "现在就能玩", itchSub: "现在就能玩 · 免费", dlShort: "直接下载", steamRelease: "即将推出", steamFree: "免费", steamDesc: "《愿此身如风》是一款像素风横版冒险游戏。切换三位玩偶主角，穿过珊瑚礁和深海，在充满物理互动的世界里，遇见各种生动的海洋生物。", tag1: "冒险", tag2: "探索", tag3: "可爱", tag4: "像素", steamNote: "也可以在 Steam 上加入愿望单，第一时间收到更新。", soon: "敬请期待", next: "下一页",
      qq: "QQ 群", mail: "邮箱", copied: "已复制 QQ 群号 153707643",
      clipAlt: "一群水母从海底缓缓上升", pause: "暂停", play: "播放",
      altA: "幽暗的海底剧场里，一束光照着弹竖琴的玩偶海星，水母在四周漂浮",
      altC: "漆黑的深海里，一只发光的水母漂过珊瑚丛",
      altD: "海底沉船的残骸旁，珊瑚和海草静静生长",
      altB: "浅海的巨大珊瑚旁，一只红色螃蟹在沙地上爬行",
      storyAlt: "水母群从海底向上漂去，玩偶海星站在海草之间",
      posterAlt: "海报：蓝天下白发少女的侧脸，白鸽飞过",
      switchPoster: "换一张海报",
      posterTabs: "两张海报",
      posterTab1: "Part I · 深海",
      posterTab2: "Part II · 天空",
      feat1: "可爱的海洋生物，栩栩如生的程序化动画。",
      feat2: "丰富的物理交互，世界会回应你的每一次跳跃。",
      feat3: "梦幻唯美的海洋世界，等你去探索。",
      feat4: "多样的生物群系，从幽暗深海到辽阔的海与天。",
      feat5: "三位可操控的玩偶主角，各有各的行动方式。",
      partsH: "两段旅程",
      partsNote: "目前版本包含上篇，下篇仍在开发中。",
      p1k: "上篇",
      p1n: "深蓝",
      p1d: "向下，潜入一场蓝色的梦。",
      p1s: "现已推出",
      p2k: "下篇",
      p2n: "天空",
      p2d: "跃出海面，去往梦醒前的天空。",
      p2s: "开发中",
      joinH: "加入我们",
      joinSub: "遇到 bug，或者只是想聊聊？来社区找我们吧，每一条反馈都让旅途更好。",
      qrQ: "QQ 群 153707643",
      playItch: "在 itch.io 上玩",
      teamIntro: "我们是来自 USC Games 的五名学生。《愿此身如风》是我们为 That Game Jam 组队做出的作品，里面装着许多个熬过的深夜，和我们满满的心意。",
      intern: "正在寻找 2027 年暑期实习",
      teamClose: "谢谢你玩到最后。\n希望这个故事里，有一些让你喜欢的瞬间。",
      dlH: "下载与安装",
      dlBtn: "在 itch.io 下载",
      dlDirect: "直接下载（备用）",
      dlAltLead: "itch.io 打不开或下载失败？",
      dl1: "下载 LightAsWind-Part1-v1.0-Windows.zip，解压到任意位置（不要在压缩包里直接运行）。",
      dl2: "打开文件夹，双击 Lightaswind.exe。",
      dl3: "如果 Windows 提示「Windows 已保护你的电脑」，点「更多信息」→「仍要运行」（游戏暂未签名）。",
      inKey: "键盘和鼠标",
      inPad: "手柄",
      inMidi: "MIDI 键盘",
      tip: "推荐使用手柄，并戴上耳机。",
      reqH: "配置要求",
      reqNote: "早期版本，以下为估计值。",
      reqMin: "最低",
      reqRec: "推荐",
      reqOS: "系统",
      reqCPU: "处理器",
      reqMem: "内存",
      reqGPU: "显卡",
      reqDisk: "存储空间",
      trailerH: "宣传片",
      trailerPlay: "播放宣传片（哔哩哔哩）",
      trailerNote: "点击播放后会从哔哩哔哩加载视频。"
    },
    en: {
      teamH: "The Team", as_starfish: "as the Starfish", as_slug: "as the Sea Slug", as_scallop: "as the Giant Scallop", as_swordfish: "as the Swordfish", as_octopus: "as the Octopus", roles_jeff: "Director · Designer · Developer · Technical Artist", roles_sheldon: "Designer · Concept Artist", roles_haocheng: "Designer · Engineer", roles_pb: "Designer · Environment Artist", roles_uesugi: "Designer · Environment Artist", thanksT: "Special Thanks", thanksW: "Our friend EHSV", thanksY: "For letting us use some of their songs in the game", 
      htmlLang: "en", docTitle: "Light as Wind", name: "English",
      skip: "Skip to content", title: "Light as Wind", subtitle: "~ To the Far Side of Deep Blue Sky",
      aboutH: "About the game",
      lead: "In this pixel-art side-scrolling adventure, you set out on a dreamy, playful journey across the ocean, chasing a faraway sky.",
      motto: "Light as wind, to the far side of deep blue sky.",
      poem1: "They say that where the sea ends, there is a sky of deep blue.",
      poem2: "Every dream ends in waking. But not yet: the journey isn't over.",
      poem3: "So, before you wake, go a little further.",
      itchGo: "Visit on itch.io", steamGo: "Wishlist on Steam", steamOn: "on Steam", steamWish: "Add to Wishlist", itchPlay: "Download free", itchFree: "Free on itch.io", playNow: "Play it today", itchSub: "Play today · Free", dlShort: "Direct download", steamRelease: "Coming soon", steamFree: "Free", steamDesc: "A dreamy pixel-art side-scrolling adventure across the ocean. Switch between three plush heroes and swim through a physics-driven world of lifelike, procedurally animated creatures.", tag1: "Adventure", tag2: "Exploration", tag3: "Cute", tag4: "Pixel Graphics", steamNote: "Also on Steam: add it to your wishlist to hear about new updates first.", soon: "Coming soon", next: "Next page",
      qq: "QQ group", mail: "Email", copied: "Copied QQ group number 153707643",
      clipAlt: "A swarm of jellyfish slowly rising from the seabed", pause: "Pause", play: "Play",
      altA: "In a dark undersea theatre, a beam of light falls on a plush starfish playing a harp while jellyfish drift around",
      altC: "A glowing jellyfish drifting over coral in the pitch-dark deep",
      altD: "The wreck of a ship on the seabed, with coral and seagrass growing around it",
      altB: "A red crab crawling across the sand beside giant shallow-water corals",
      storyAlt: "Jellyfish drifting up from the seabed past a plush starfish standing in the seagrass",
      posterAlt: "Poster: a white-haired girl in profile against a blue sky, white doves flying past",
      switchPoster: "Show the other poster",
      posterTabs: "Two posters",
      posterTab1: "Part I · The Deep",
      posterTab2: "Part II · The Sky",
      feat1: "Cute sea creatures with lifelike, fully procedural animation.",
      feat2: "Rich, physics-driven interactions with everything around you.",
      feat3: "A dreamy, beautiful ocean world waiting to be explored.",
      feat4: "Diverse biomes, from the dark deep to the open sea and sky.",
      feat5: "Switch between three plush heroes, each with its own abilities.",
      partsH: "Two parts, one journey",
      partsNote: "The current version covers Part I; Part II is still in development.",
      p1k: "Part I",
      p1n: "Beneath the Blue",
      p1d: "Down, into a dream of blue.",
      p1s: "Available now",
      p2k: "Part II",
      p2n: "Skyward",
      p2d: "Leap from the waves, toward the sky before waking.",
      p2s: "In development",
      joinH: "Join us",
      joinSub: "Found a bug, or just want to say hi? Come find us. Every report makes the journey better.",
      qrQ: "QQ group 153707643",
      playItch: "Play on itch.io",
      teamIntro: "We're five students from USC Games, and Light as Wind is our entry for That Game Jam. We teamed up for this jam and poured plenty of late nights and a lot of love into it.",
      intern: "Open to Summer 2027 internships",
      teamClose: "Thank you for playing to the end.\nI hope this story gave you a few moments you loved.",
      dlH: "Download & Install",
      dlBtn: "Download on itch.io",
      dlDirect: "Direct download (backup)",
      dlAltLead: "Can't reach itch.io, or the download fails?",
      dl1: "Download LightAsWind-Part1-v1.0-Windows.zip and unzip it anywhere (don't run it from inside the zip).",
      dl2: "Open the folder and double-click Lightaswind.exe.",
      dl3: "If Windows says \"Windows protected your PC\", click More info → Run anyway (the game isn't code-signed yet).",
      inKey: "Keyboard & mouse",
      inPad: "Controller",
      inMidi: "MIDI keyboard",
      tip: "Best with a controller and headphones.",
      reqH: "System requirements",
      reqNote: "Early build: these are estimates.",
      reqMin: "Minimum",
      reqRec: "Recommended",
      reqOS: "OS",
      reqCPU: "CPU",
      reqMem: "Memory",
      reqGPU: "Graphics",
      reqDisk: "Storage",
      trailerH: "Trailer",
      trailerPlay: "Play the trailer (YouTube)",
      trailerNote: "The video loads from YouTube when you press play."
    },
    ja: {
      teamH: "制作メンバー", as_starfish: "ヒトデ役", as_slug: "ウミウシ役", as_scallop: "大きなホタテ役", as_swordfish: "カジキ役", as_octopus: "タコ役", roles_jeff: "ディレクター · デザイナー · 開発 · テクニカルアーティスト", roles_sheldon: "デザイナー · コンセプトアーティスト", roles_haocheng: "デザイナー · エンジニア", roles_pb: "デザイナー · 背景アーティスト", roles_uesugi: "デザイナー · 背景アーティスト", thanksT: "スペシャルサンクス", thanksW: "友人の EHSV", thanksY: "一部の楽曲をゲーム音楽として使わせてくれたことに感謝します", 
      htmlLang: "ja", docTitle: "この身、風のごとく", name: "日本語",
      skip: "本文へスキップ", title: "この身、風のごとく", subtitle: "〜深く青い空の彼方へ",
      aboutH: "ゲーム紹介",
      lead: "このピクセルアートの横スクロールアドベンチャーで、あなたは海を越え、遠い空を追いかける、夢のように不思議で楽しい旅に出ます。",
      motto: "この身、風のごとく。深く青い空の彼方へ。",
      poem1: "海の果てには、\n深い青色の空があるらしい。",
      poem2: "夢はいつか覚めるもの。\nでも今は、旅はまだ終わっていない。",
      poem3: "だから、目が覚める前に、\nもう少しだけ先へ進もう。",
      itchGo: "itch.io へ", steamGo: "Steam でウィッシュリストに追加", steamOn: "Steam で", steamWish: "ウィッシュリストに追加", itchPlay: "無料ダウンロード", itchFree: "itch.io で無料ダウンロード", playNow: "今すぐ遊ぶ", itchSub: "今すぐ遊べる · 無料", dlShort: "直接ダウンロード", steamRelease: "近日登場", steamFree: "無料", steamDesc: "海を渡る、夢のようなピクセルアートの横スクロールアドベンチャー。3体のぬいぐるみを切り替えながら、物理演算で動く世界と、生き生きとした海の生き物たちに出会おう。", tag1: "アドベンチャー", tag2: "探索", tag3: "かわいい", tag4: "ピクセルグラフィック", steamNote: "Steam のウィッシュリストに追加すると、最新情報をいち早くお届けします。", soon: "近日公開", next: "次のページ",
      qq: "QQ グループ", mail: "メール", copied: "QQ グループ番号 153707643 をコピーしました",
      clipAlt: "海底からゆっくり昇っていくクラゲの群れ", pause: "一時停止", play: "再生",
      altA: "暗い海底の劇場で、ハープを弾くぬいぐるみのヒトデに光が差し、まわりをクラゲが漂う",
      altC: "真っ暗な深海で、光るクラゲがサンゴの上を漂う",
      altD: "海底に沈んだ船の残骸のまわりに、サンゴと海草が育っている",
      altB: "浅瀬の巨大なサンゴのそばを、赤いカニが砂の上を歩いていく",
      storyAlt: "海草の間に立つぬいぐるみのヒトデの上を、クラゲの群れが昇っていく",
      posterAlt: "ポスター：青空を背に白い髪の少女の横顔、白い鳩が飛んでいく",
      switchPoster: "もう一枚のポスターを見る",
      posterTabs: "二枚のポスター",
      posterTab1: "Part I · 深海",
      posterTab2: "Part II · 空",
      feat1: "リアルなプロシージャルアニメーションで動く、かわいい海の生き物たち。",
      feat2: "周りのあらゆるものと関わる、豊かな物理インタラクション。",
      feat3: "探索を待つ、夢のように美しい海の世界。",
      feat4: "暗い深海から広い海と空まで、多彩なバイオーム。",
      feat5: "それぞれ違う動きをする、3体のぬいぐるみの主人公。",
      partsH: "二つの旅",
      partsNote: "現在のバージョンは前編まで。後編は開発中です。",
      p1k: "前編",
      p1n: "深い青",
      p1d: "下へ、青い夢の中へ。",
      p1s: "配信中",
      p2k: "後編",
      p2n: "空へ",
      p2d: "波を飛び越えて、目覚める前の空へ。",
      p2s: "開発中",
      joinH: "参加しよう",
      joinSub: "バグを見つけたら、または話したいときは、コミュニティへどうぞ。",
      qrQ: "QQ グループ 153707643",
      playItch: "itch.io で遊ぶ",
      teamIntro: "私たちは USC Games の学生5人です。『この身、風のごとく』は、That Game Jam のためにチームを組んで作った作品。たくさんの夜更かしと、ありったけの想いが詰まっています。",
      intern: "2027年夏のインターンシップを募集中",
      teamClose: "最後まで遊んでくれて、ありがとう。\nこの物語のどこかに、好きになれる瞬間がありますように。",
      dlH: "ダウンロードとインストール",
      dlBtn: "itch.io でダウンロード",
      dlDirect: "直接ダウンロード（予備）",
      dlAltLead: "itch.io が開けない、またはダウンロードできない場合は",
      dl1: "LightAsWind-Part1-v1.0-Windows.zip をダウンロードし、好きな場所に展開してください（zip の中から直接起動しないでください）。",
      dl2: "フォルダを開き、Lightaswind.exe をダブルクリックします。",
      dl3: "「Windows によって PC が保護されました」と表示されたら、「詳細情報」→「実行」を押してください（まだコード署名がありません）。",
      inKey: "キーボードとマウス",
      inPad: "コントローラー",
      inMidi: "MIDI キーボード",
      tip: "コントローラーとヘッドホンでのプレイがおすすめです。",
      reqH: "動作環境",
      reqNote: "初期ビルドのため、目安です。",
      reqMin: "最低",
      reqRec: "推奨",
      reqOS: "OS",
      reqCPU: "CPU",
      reqMem: "メモリ",
      reqGPU: "グラフィック",
      reqDisk: "ストレージ",
      trailerH: "トレーラー",
      trailerPlay: "トレーラーを再生（YouTube）",
      trailerNote: "再生を押すと YouTube から動画を読み込みます。"
    },
    ko: {
      teamH: "제작진", as_starfish: "불가사리 역", as_slug: "갯민숭달팽이 역", as_scallop: "큰 가리비 역", as_swordfish: "황새치 역", as_octopus: "문어 역", roles_jeff: "디렉터 · 디자이너 · 개발 · 테크니컬 아티스트", roles_sheldon: "디자이너 · 콘셉트 아티스트", roles_haocheng: "디자이너 · 엔지니어", roles_pb: "디자이너 · 환경 아티스트", roles_uesugi: "디자이너 · 환경 아티스트", thanksT: "특별히 감사드립니다", thanksW: "친구 EHSV", thanksY: "일부 곡을 게임 음악으로 쓸 수 있게 해 준 것에 감사드립니다", 
      htmlLang: "ko", docTitle: "이 몸 바람처럼", name: "한국어",
      skip: "본문으로 건너뛰기", title: "이 몸 바람처럼", subtitle: "~ 깊고 푸른 하늘 저편으로",
      aboutH: "게임 소개",
      lead: "이 픽셀 아트 횡스크롤 어드벤처에서, 당신은 바다를 건너 먼 하늘을 좇는 꿈같고 즐거운 여정을 떠납니다.",
      motto: "이 몸 바람처럼, 깊고 푸른 하늘 저편으로.",
      poem1: "바다의 끝에는 깊고 푸른 하늘이 있다고 해요.",
      poem2: "꿈은 언젠가 깨기 마련이죠. 하지만 지금은, 여행이 아직 끝나지 않았어요.",
      poem3: "그러니까, 깨어나기 전에 조금만 더 앞으로 가 봐요.",
      itchGo: "itch.io로 가기", steamGo: "Steam 찜 목록에 추가", steamOn: "Steam에서", steamWish: "찜하기", itchPlay: "무료 다운로드", itchFree: "itch.io에서 무료 다운로드", playNow: "지금 바로 플레이", itchSub: "지금 플레이 · 무료", dlShort: "직접 다운로드", steamRelease: "출시 예정", steamFree: "무료", steamDesc: "바다를 건너는 꿈결 같은 픽셀 아트 횡스크롤 어드벤처. 세 인형 주인공을 번갈아 조종하며 물리 상호작용으로 가득한 세계에서 생생한 바다 생물들을 만나 보세요.", tag1: "어드벤처", tag2: "탐험", tag3: "귀여운", tag4: "픽셀 그래픽", steamNote: "Steam 찜 목록에 추가하면 새 소식을 가장 먼저 받아볼 수 있어요.", soon: "곧 공개", next: "다음 페이지",
      qq: "QQ 그룹", mail: "이메일", copied: "QQ 그룹 번호 153707643 를 복사했습니다",
      clipAlt: "해저에서 천천히 떠오르는 해파리 떼", pause: "일시정지", play: "재생",
      altA: "어두운 해저 극장에서 하프를 켜는 인형 불가사리에게 빛이 내리고, 주위로 해파리가 떠다닌다",
      altC: "칠흑 같은 심해에서 빛나는 해파리가 산호 위를 떠다닌다",
      altD: "해저에 가라앉은 난파선 주위로 산호와 해초가 자란다",
      altB: "얕은 바다의 거대한 산호 옆 모래 위를 빨간 게가 기어간다",
      storyAlt: "해초 사이에 선 인형 불가사리 위로 해파리 떼가 떠오른다",
      posterAlt: "포스터: 푸른 하늘을 배경으로 한 흰 머리 소녀의 옆얼굴, 흰 비둘기가 날아간다",
      switchPoster: "다른 포스터 보기",
      posterTabs: "포스터 두 장",
      posterTab1: "Part I · 심해",
      posterTab2: "Part II · 하늘",
      feat1: "생생한 절차적 애니메이션으로 움직이는 귀여운 바다 생물들.",
      feat2: "주변의 모든 것과 상호작용하는 풍부한 물리 효과.",
      feat3: "탐험을 기다리는 꿈처럼 아름다운 바다 세계.",
      feat4: "어두운 심해부터 탁 트인 바다와 하늘까지, 다양한 생물 군계.",
      feat5: "저마다 다르게 움직이는 세 명의 인형 주인공.",
      partsH: "두 개의 여정",
      partsNote: "현재 버전은 상편까지이며, 하편은 개발 중입니다.",
      p1k: "상편",
      p1n: "깊은 푸름",
      p1d: "아래로, 푸른 꿈속으로.",
      p1s: "지금 플레이 가능",
      p2k: "하편",
      p2n: "하늘로",
      p2d: "파도를 박차고, 깨어나기 전의 하늘로.",
      p2s: "개발 중",
      joinH: "함께해요",
      joinSub: "버그를 발견했거나 이야기하고 싶다면 커뮤니티로 오세요.",
      qrQ: "QQ 그룹 153707643",
      playItch: "itch.io에서 플레이",
      teamIntro: "저희는 USC Games의 학생 다섯 명입니다. 『이 몸 바람처럼』은 That Game Jam을 위해 팀을 꾸려 만든 작품으로, 수많은 밤샘과 저희의 진심이 담겨 있습니다.",
      intern: "2027년 여름 인턴십 구직 중",
      teamClose: "끝까지 플레이해 주셔서 고마워요.\n이 이야기 속에서 마음에 드는 순간이 있었기를 바라요.",
      dlH: "다운로드 및 설치",
      dlBtn: "itch.io에서 다운로드",
      dlDirect: "직접 다운로드 (예비)",
      dlAltLead: "itch.io가 열리지 않거나 다운로드가 안 되나요?",
      dl1: "LightAsWind-Part1-v1.0-Windows.zip을 다운로드해 원하는 곳에 압축을 푸세요(압축 파일 안에서 바로 실행하지 마세요).",
      dl2: "폴더를 열고 Lightaswind.exe를 더블클릭하세요.",
      dl3: "\"Windows의 PC 보호\" 창이 뜨면 \"추가 정보\" → \"실행\"을 누르세요(아직 코드 서명이 없습니다).",
      inKey: "키보드와 마우스",
      inPad: "컨트롤러",
      inMidi: "MIDI 키보드",
      tip: "컨트롤러와 헤드폰으로 플레이하는 것을 추천합니다.",
      reqH: "시스템 요구 사항",
      reqNote: "초기 빌드이므로 예상치입니다.",
      reqMin: "최소",
      reqRec: "권장",
      reqOS: "운영체제",
      reqCPU: "CPU",
      reqMem: "메모리",
      reqGPU: "그래픽",
      reqDisk: "저장 공간",
      trailerH: "트레일러",
      trailerPlay: "트레일러 재생 (YouTube)",
      trailerNote: "재생을 누르면 YouTube에서 영상을 불러옵니다."
    }
  };

  var root = document.documentElement;
  var current = root.getAttribute("data-lang") || "zh";

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function apply(lang) {
    var t = T[lang] || T.en;
    current = lang;
    root.setAttribute("data-lang", lang);
    root.lang = t.htmlLang;
    document.title = t.docTitle;
    each("[data-i18n]", function (el) { var v = t[el.getAttribute("data-i18n")]; if (v != null) el.textContent = v; });
    each("[data-i18n-alt]", function (el) { el.alt = t[el.getAttribute("data-i18n-alt")]; });
    each("[data-i18n-aria]", function (el) { el.setAttribute("aria-label", t[el.getAttribute("data-i18n-aria")]); });
    each("[data-set-lang]", function (el) { el.setAttribute("aria-pressed", String(el.getAttribute("data-set-lang") === lang)); });
    var cur = document.querySelector(".lang-cur");
    if (cur) cur.textContent = t.name;
  }

  // Language dropdown
  var langBtn = document.querySelector(".lang-btn");
  var langMenu = document.getElementById("lang-menu");
  function setOpen(open, focusItem) {
    langMenu.hidden = !open;
    langBtn.setAttribute("aria-expanded", String(open));
    if (open && focusItem) (langMenu.querySelector('[aria-pressed="true"]') || langMenu.querySelector("button")).focus();
  }
  langBtn.addEventListener("click", function (e) { setOpen(langMenu.hidden, e.detail === 0); });
  document.addEventListener("click", function (e) { if (!langMenu.hidden && !e.target.closest(".lang")) setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (langMenu.hidden) return;
    if (e.key === "Escape") { setOpen(false); langBtn.focus(); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      var items = Array.prototype.slice.call(langMenu.querySelectorAll("button"));
      var k = items.indexOf(document.activeElement);
      k = e.key === "ArrowDown" ? (k + 1) % items.length : (k - 1 + items.length) % items.length;
      items[k].focus(); e.preventDefault();
    }
  });
  each("[data-set-lang]", function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-set-lang");
      try { localStorage.setItem("law-lang", l); } catch (e) {}
      apply(l);
      setOpen(false);
      langBtn.focus();
    });
  });

  // QQ group: copy the number.
  var toast = document.querySelector(".toast"), timer;
  each("[data-copy]", function (b) {
    b.addEventListener("click", function () {
      var num = b.getAttribute("data-copy");
      var show = function (msg) {
        toast.textContent = msg;
        toast.classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
      };
      // If the clipboard is unavailable, still show the number so it can be typed.
      var fallback = function () { show(T[current].qq + " " + num); };
      if (navigator.clipboard) navigator.clipboard.writeText(num).then(function () { show(T[current].copied); }, fallback);
      else fallback();
    });
  });

  // itch.io button without a page yet: stays put
  each('.itch-btn[href="#itch"]', function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });

  // The hero's two posters take turns every 7 s while it is on screen (paused under the mouse, off screen or in a
  // background tab). The labels or a click on the poster switch by hand, and from
  // then on it stays where the visitor put it. No turns with reduced motion.
  (function () {
    var hero = document.getElementById("top"), tabs = document.querySelectorAll(".ptab");
    if (!hero || tabs.length !== 2) return;
    var TURN = 7000, timer = 0, held = window.matchMedia("(prefers-reduced-motion: reduce)").matches, over = false, seen = true;
    function show(two) {
      hero.classList.toggle("p2", two); document.documentElement.classList.toggle("poster2", two);
      tabs[0].setAttribute("aria-pressed", String(!two)); tabs[1].setAttribute("aria-pressed", String(two));
    }
    function run() {
      clearTimeout(timer);
      var go = !held && !over && seen && !document.hidden;
      // restart the bar: drop the class, force a reflow, put it back
      hero.classList.remove("rotating");
      if (!go) return;
      void hero.offsetWidth; hero.classList.add("rotating");
      timer = setTimeout(function () { show(!hero.classList.contains("p2")); run(); }, TURN);
    }
    function byHand(two) { held = true; show(two); run(); }
    tabs[0].addEventListener("click", function (e) { e.stopPropagation(); byHand(false); });
    tabs[1].addEventListener("click", function (e) { e.stopPropagation(); byHand(true); });
    hero.querySelector(".stage").addEventListener("click", function () { byHand(!hero.classList.contains("p2")); });
    hero.addEventListener("mouseenter", function () { over = true; run(); });
    hero.addEventListener("mouseleave", function () { over = false; run(); });
    document.addEventListener("visibilitychange", run);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[0].intersectionRatio > 0.5; run(); }, { threshold: [0, 0.5, 1] }).observe(hero);
    run();
  })();

  // Trailer: a still with a play button; YouTube is only contacted once it is pressed.
  each(".trailer-play", function (b) {
    b.addEventListener("click", function () {
      var f = document.createElement("iframe");
      // Chinese visitors get Bilibili (YouTube does not open in mainland China); everyone else YouTube
      f.src = current === "zh" && b.getAttribute("data-bv")
        ? "https://player.bilibili.com/player.html?bvid=" + b.getAttribute("data-bv") + "&autoplay=1&high_quality=1&danmaku=0"
        : "https://www.youtube-nocookie.com/embed/" + b.getAttribute("data-yt") + "?autoplay=1&rel=0&modestbranding=1";
      f.title = T[current].trailerH; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      b.parentNode.replaceChild(f, b);
    });
  });

  // The four small feature clips: each plays only while on screen (and never with reduced motion).
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var shotIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); } else e.target.pause();
      });
    }, { threshold: 0.35 });
    each(".shots video, .team .bow", function (v) { shotIO.observe(v); });
  }

  // Story clip: plays only while on screen, never with reduced motion.
  var video = document.getElementById("story-video");
  var toggle = document.querySelector(".playpause");
  var userPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function syncPlay() {
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", String(userPaused));
    toggle.setAttribute("aria-label", T[current][userPaused ? "play" : "pause"]);
  }
  if (video && toggle) {
    var visible = false;
    var run = function () {
      if (visible && !userPaused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
      else video.pause();
    };
    toggle.addEventListener("click", function () { userPaused = !userPaused; syncPlay(); run(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; run(); }, { threshold: 0.3 }).observe(video);
    }
  }

  // Hero parallax: the poster's layers drift apart with the pointer (and a little with scrolling).
  (function () {
    var stage = document.querySelector(".stage");
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var heroEl = document.getElementById("top");
    var layers = Array.prototype.map.call(stage.querySelectorAll(".layer"), function (el) {
      var base = getComputedStyle(el).transform;
      return { el: el, d: parseFloat(el.getAttribute("data-depth")) || 0, base: base === "none" ? "" : " " + base };
    });
    var tx = 0, ty = 0, x = 0, y = 0, sy = window.scrollY, raf = 0;
    function draw() {
      if (sy > heroEl.offsetHeight) return;
      for (var k = 0; k < layers.length; k++) {
        var L = layers[k];
        // pointer: up to ~22 px for the words, less further back; scroll: the back lags behind, the front leads
        var px = -x * 22 * L.d, py = -y * 14 * L.d + sy * (0.12 - 0.18 * L.d);
        L.el.style.transform = "translate3d(" + px.toFixed(2) + "px," + py.toFixed(2) + "px,0)" + L.base;
      }
    }
    function frame() {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      draw();
      raf = Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001 ? requestAnimationFrame(frame) : 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", function (e) {
        tx = (e.clientX / window.innerWidth) * 2 - 1;
        ty = (e.clientY / window.innerHeight) * 2 - 1;
        kick();
      }, { passive: true });
      document.documentElement.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
    }
    window.addEventListener("scroll", function () { sy = window.scrollY; draw(); }, { passive: true });
    draw();
  })();

  // Gentle reveals as things scroll into view (skipped entirely with reduced motion).
  (function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var groups = [
      [".lead"], [".story-art"], [".story-text .motto"], [".itch-btn"],
      [".poem p", 260], [".parts-head"], [".band .txt"], [".team h2"], [".members .member", 120], [".team .bow"], [".thanks"], [".download .inputs li", 120], [".join .qr", 140]
    ];
    // Reveal whatever has come above 88% of the screen height - including things a fast scroll or a jump link
    // went straight past, so nothing can be left hidden.
    var pending = [];
    function check() {
      var line = window.innerHeight * 0.88;
      pending = pending.filter(function (el) {
        if (el.getBoundingClientRect().top < line) {
          el.classList.add("in");
          // once landed, drop the stagger so hovers respond at once
          setTimeout(function () { el.style.transitionDelay = ""; }, 2000);
          return false;
        }
        return true;
      });
      if (!pending.length) { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); }
    }
    var ticking = false;
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; check(); }); } }
    groups.forEach(function (g) {
      each(g[0], function (el, k) {
        el.classList.add("reveal");
        if (g[1]) el.style.transitionDelay = (k * g[1]) + "ms";
        pending.push(el);
      });
    });
    // hand-drawn strokes: normalise their length so one dash covers the whole line
    each(".story-text .wave", function (svg) {
      Array.prototype.forEach.call(svg.querySelectorAll("path"), function (p) { p.setAttribute("pathLength", "1"); });
      svg.classList.add("draw");
      pending.push(svg);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    requestAnimationFrame(check);
  })();

  // Header: transparent over the poster, paper-coloured once past it.
  var head = document.querySelector(".site-head");
  var hero = document.getElementById("top");
  if (head && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      head.classList.toggle("solid", e[0].intersectionRatio < 0.12);
    }, { rootMargin: "-72px 0px 0px 0px", threshold: [0, 0.12, 0.3] }).observe(hero);
  }

  apply(current);
  syncPlay();
})();
