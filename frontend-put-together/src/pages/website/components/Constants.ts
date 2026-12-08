import { WEBSITE_IMAGES } from "../images";
export interface WebsitePhoto {
  src: string;
  alt: string;
  caption: string;
}

export const CONTACT = {
  email: "lila.zentrum@gmail.com",
  address: "Dudenstraße 1, 36251 Bad Hersfeld",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Dudenstraße 1, 36251 Bad Hersfeld"),
};

// Add the customer's confirmed URLs when available.
// Empty values are deliberately not rendered as links.
export const SOCIAL = {
  facebook: "",
  community: "",
  dailyGerman: "",
};

export const NAV_ITEMS = [
  { label: "Khóa học tiếng Đức", href: "#khoa-hoc" },
  { label: "Du học & Visa", href: "#lo-trinh" },
  { label: "Cẩm nang nước Đức", href: "#cam-nang" },
  { label: "Về LILA", href: "#ve-lila" },
  { label: "Liên hệ", href: "#lien-he" },
];

export const GOALS = [
  {
    tag: "TIẾNG ĐỨC TẠI ĐỨC",
    title: "Học tiếng tại Đức",
    description:
      "Khóa B1, B2 và dự bị học nghề tại Bad Hersfeld. Lộ trình học được tư vấn theo trình độ và mục tiêu cá nhân.",
    href: "#visa-tieng",
  },
  {
    tag: "AUSBILDUNG",
    title: "Du học nghề",
    description:
      "Tư vấn lộ trình học nghề kép, hỗ trợ kết nối doanh nghiệp đào tạo và chuẩn bị hồ sơ.",
    href: "#visa-hoc-nghe",
  },
  {
    tag: "ĐỊNH HƯỚNG NGHỀ NGHIỆP",
    title: "Làm việc tại Đức",
    description:
      "Định hướng cho người có bằng đại học hoặc bằng nghề và hỗ trợ chuẩn bị giấy tờ phù hợp.",
    href: "#visa-dai-hoc",
  },
  {
    tag: "HỌC TẬP TẠI ĐỨC",
    title: "Học đại học",
    description:
      "Chuẩn bị tiếng Đức và tìm hiểu hồ sơ cho chương trình dự bị hoặc học đại học tại Đức.",
    href: "#visa-du-hoc",
  },
];

export const COURSES = [
  {
    level: "A1",
    title: "Những bước đầu tiên",
    description:
      "Làm quen với tiếng Đức và giao tiếp trong các tình huống đơn giản, quen thuộc.",
    skills: [
      "Nghe: hiểu tên, số điện thoại và giờ giấc khi nói chậm, rõ.",
      "Nói: giới thiệu bản thân, hỏi giá và gọi đồ uống.",
      "Đọc: hiểu biển báo, giờ mở cửa và tin nhắn ngắn.",
      "Viết: điền thông tin cá nhân và viết lời nhắn đơn giản.",
    ],
  },
  {
    level: "A2",
    title: "Tiếng Đức trong đời sống",
    description:
      "Mở rộng kiến thức nền tảng và trao đổi thông tin trong những tình huống hằng ngày.",
    skills: [
      "Nghe: nắm thông tin về lịch hẹn, giờ mở cửa và chỉ đường.",
      "Nói: hẹn lịch, kể về sinh hoạt và kỳ nghỉ.",
      "Đọc: hiểu thực đơn, lịch tàu xe và thư cá nhân đơn giản.",
      "Viết: viết lời mời, báo vắng và đề nghị đổi lịch.",
    ],
  },
  {
    level: "B1",
    title: "Giao tiếp độc lập",
    description:
      "Sử dụng tiếng Đức chủ động hơn trong cuộc sống, học nghề và công việc.",
    skills: [
      "Nghe: hiểu ý chính của hướng dẫn và hội thoại quen thuộc.",
      "Nói: kể kinh nghiệm, giải thích vấn đề và trình bày kế hoạch.",
      "Đọc: hiểu email công việc và bài viết về chủ đề quen thuộc.",
      "Viết: viết email, kể trải nghiệm và giải thích ý kiến.",
    ],
  },
  {
    level: "B2",
    title: "Sử dụng tự tin, trôi chảy",
    description:
      "Hiểu nội dung phức tạp hơn, tham gia thảo luận và trình bày quan điểm rõ ràng.",
    skills: [
      "Nghe: theo dõi bài thuyết trình và các lập luận phức tạp.",
      "Nói: thảo luận, phân tích vấn đề và phản hồi ý kiến.",
      "Đọc: hiểu bài báo, báo cáo và các quan điểm khác nhau.",
      "Viết: viết email trang trọng, báo cáo và bài lập luận.",
    ],
  },
];

export const JOURNEY = [
  {
    title: "Tư vấn & kiểm tra trình độ",
    description:
      "Trao đổi mục tiêu, trình độ hiện tại và hướng chuẩn bị phù hợp.",
  },
  {
    title: "Học tiếng Đức",
    description:
      "Xây dựng nền tảng tiếng Đức tại Hải Phòng và luyện đều bốn kỹ năng.",
  },
  {
    title: "Chứng chỉ & hồ sơ",
    description:
      "Chuẩn bị cho kỳ thi và các giấy tờ cần thiết theo lộ trình cá nhân.",
  },
  {
    title: "Học tiếp tại Đức",
    description:
      "Tiếp tục học tiếng, làm quen văn hóa và đời sống tại Bad Hersfeld.",
  },
  {
    title: "Học nghề, học hoặc làm việc",
    description:
      "Chuẩn bị bước tiếp theo theo mục tiêu và điều kiện của từng học viên.",
  },
];

export const VISA_SERVICES = [
  {
    id: "visa-tieng",
    title: "Học tiếng Đức",
    description:
      "Tư vấn khóa B1, B2 và dự bị học nghề. Tài liệu của LILA giới thiệu các mô hình 4 tháng, 6 tháng hoặc linh hoạt; chương trình phù hợp được xác định khi tư vấn.",
  },
  {
    id: "visa-hoc-nghe",
    title: "Học nghề kép",
    description:
      "Định hướng học nghề, hỗ trợ liên hệ doanh nghiệp đào tạo và chuẩn bị hồ sơ. Tư vấn bổ sung tiếng Đức theo nhu cầu của từng ứng viên.",
  },
  {
    id: "visa-dai-hoc",
    title: "Làm việc với bằng đại học",
    description:
      "Tư vấn định hướng nghề nghiệp và chuẩn bị giấy tờ theo bằng cấp, công việc dự kiến và điều kiện cá nhân.",
  },
  {
    id: "visa-bang-nghe",
    title: "Làm việc với bằng nghề",
    description:
      "Định hướng công việc phù hợp với trình độ chuyên môn và tìm hiểu việc công nhận văn bằng khi cần.",
  },
  {
    id: "visa-tim-viec",
    title: "Tìm việc tại Đức",
    description:
      "Tìm hiểu các hướng đi để tìm việc và chuẩn bị hồ sơ dựa trên bằng cấp, kinh nghiệm và mục tiêu nghề nghiệp.",
  },
  {
    id: "visa-tim-hoc-nghe",
    title: "Tìm chỗ học nghề",
    description:
      "Tư vấn việc chuẩn bị ngôn ngữ, giấy tờ và kế hoạch tìm doanh nghiệp đào tạo tại Đức.",
  },
  {
    id: "visa-du-hoc",
    title: "Dự bị đại học & đại học",
    description:
      "Hỗ trợ chuẩn bị tiếng Đức và tìm hiểu hồ sơ theo chương trình học, trường và mục tiêu của người học.",
  },
];

export const LOCATIONS = [
  {
    name: "Hải Phòng",
    tag: "VIỆT NAM · TỪ 2012",
    image: WEBSITE_IMAGES.locations.haiPhong,
    description:
      "Nơi LILA bắt đầu. Học tiếng Đức và chuẩn bị cho hành trình sang Đức.",
  },
  {
    name: "Leipzig",
    tag: "SACHSEN · TRỤ SỞ CHÍNH MỚI",
    image: "",
    description:
      "Trụ sở chính mới đang được hoàn thiện. Lịch khai trương sẽ được thông báo.",
  },
  {
    name: "Bad Hersfeld",
    tag: "HESSEN · TỪ 2021",
    image: WEBSITE_IMAGES.locations.badHersfeld,
    description:
      "Cơ sở đầu tiên của LILA tại Đức. Học tiếng và làm quen với đời sống địa phương.",
  },
];

export const GERMANY_PHOTOS: WebsitePhoto[] = [
  {
    src: WEBSITE_IMAGES.germany.classroom,
    alt: "Học viên chụp ảnh cùng nhau trong phòng học LILA Bad Hersfeld",
    caption: "Học viên LILA tại Bad Hersfeld",
  },
  {
    src: WEBSITE_IMAGES.germany.lesson,
    alt: "Học viên tham gia giờ học quanh bàn dài",
    caption: "Một giờ học tại cơ sở ở Đức",
  },
  {
    src: WEBSITE_IMAGES.germany.tet,
    alt: "Học viên trong phòng học có trang trí Việt Nam",
    caption: "Không khí Việt Nam ngay tại trường",
  },
];

export const CLASSROOM_PHOTOS: WebsitePhoto[] = [
  {
    src: WEBSITE_IMAGES.classroom.pronunciation,
    alt: "Giáo viên hướng dẫn phát âm trước bảng trong lớp",
    caption: "Luyện phát âm cùng giáo viên",
  },
  {
    src: WEBSITE_IMAGES.classroom.vocabulary,
    alt: "Giáo viên giải thích các nhóm từ tiếng Đức trên bảng",
    caption: "Khám phá từ vựng và cách sử dụng",
  },
  {
    src: WEBSITE_IMAGES.classroom.exercises,
    alt: "Học viên làm bài tập tại bàn học",
    caption: "Thực hành ngay trên lớp",
  },
  {
    src: WEBSITE_IMAGES.classroom.students,
    alt: "Các học viên tập trung trong giờ học tiếng Đức",
    caption: "Cùng học trong không khí tập trung",
  },
  {
    src: WEBSITE_IMAGES.classroom.group,
    alt: "Nhóm học viên thảo luận bài học cùng nhau",
    caption: "Luyện tập theo nhóm nhỏ",
  },
];

export const LIFE_PHOTOS: WebsitePhoto[] = [
  {
    src: WEBSITE_IMAGES.life.kitchen,
    alt: "Học viên tìm hiểu công việc trong bếp cùng đầu bếp",
    caption: "Tìm hiểu nghề bếp",
  },
  {
    src: WEBSITE_IMAGES.life.restaurant,
    alt: "Học viên tham quan và tìm hiểu một nhà hàng",
    caption: "Khám phá môi trường nhà hàng",
  },
  {
    src: WEBSITE_IMAGES.life.service,
    alt: "Nhóm học viên mặc trang phục phục vụ bên bàn tiệc",
    caption: "Thực hành phục vụ tiệc",
  },
  {
    src: WEBSITE_IMAGES.life.strawberries,
    alt: "Học viên chụp ảnh trong chuyến đi hái dâu",
    caption: "Dã ngoại hái dâu",
  },
  {
    src: WEBSITE_IMAGES.life.city,
    alt: "Nhóm học viên tham quan di tích Stiftsruine",
    caption: "Tham quan Stiftsruine, Bad Hersfeld",
  },
  {
    src: WEBSITE_IMAGES.life.trip,
    alt: "Nhóm học viên trong một chuyến đi ngoài trời",
    caption: "Khám phá cuộc sống tại Đức",
  },
];

export const CULTURE_PHOTOS: WebsitePhoto[] = [
  {
    src: WEBSITE_IMAGES.culture.oktoberfest,
    alt: "Giáo viên và học viên chụp ảnh tại sự kiện Oktoberfest",
    caption: "Cùng nhau đón Oktoberfest",
  },
  {
    src: WEBSITE_IMAGES.culture.exchange,
    alt: "Đại diện và khách mời tại sự kiện giao lưu Việt Đức",
    caption: "Kết nối văn hóa Việt – Đức",
  },
  {
    src: WEBSITE_IMAGES.culture.evening,
    alt: "Các thành viên tham gia buổi giao lưu buổi tối",
    caption: "Gặp gỡ và giao lưu ngoài giờ học",
  },
];

// These are topic previews from the concept, not full published articles.
export const GUIDES = [
  {
    category: "TUẦN ĐẦU TIÊN",
    title: "Anmeldung: đăng ký cư trú tại Bürgeramt",
    description: "Giấy tờ cần chuẩn bị, đặt lịch và xác nhận của chủ nhà.",
  },
  {
    category: "GIẤY TỜ",
    title: "Bảo quản giấy tờ và thư từ quan trọng",
    description: "Sắp xếp hồ sơ và lưu giữ những giấy tờ cần thiết.",
  },
  {
    category: "ĐI LÀM",
    title: "Personalfragebogen ngày đầu đi làm",
    description: "Làm quen với tờ khai nhân sự và thông tin cần chuẩn bị.",
  },
  {
    category: "NHÀ Ở",
    title: "Lüften: thông gió trong nhà",
    description: "Tìm hiểu thói quen thông gió và chăm sóc không gian sống.",
  },
  {
    category: "NHÀ Ở",
    title: "Tìm hiểu Haftpflichtversicherung",
    description: "Làm quen với bảo hiểm trách nhiệm cá nhân tại Đức.",
  },
  {
    category: "BẢO HIỂM",
    title: "Bảo hiểm khi đi làm và học nghề",
    description: "Những chủ đề bảo hiểm người mới sang Đức nên tìm hiểu.",
  },
];