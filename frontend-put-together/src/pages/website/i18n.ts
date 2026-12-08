import { useSyncExternalStore } from "react";

export const LANGUAGES = [
  { code: "vi", label: "Tiếng Việt", short: "VI" },
  { code: "en", label: "English", short: "EN" },
  { code: "de", label: "Deutsch", short: "DE" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];

type Translation = Record<Exclude<Language, "vi">, string>;
type Values = Record<string, string | number>;

const messages: Record<string, Translation> = {};

function addMessages(rows: readonly (readonly [string, string, string])[]) {
  for (const [vi, en, de] of rows) {
    messages[vi] = { en, de };
  }
}

// Điều hướng và nút dùng chung
addMessages([
  ["Ngôn ngữ", "Language", "Sprache"],
  ["Đi đến nội dung chính", "Skip to main content", "Zum Hauptinhalt springen"],
  ["LILA – Về đầu trang", "LILA – Back to top", "LILA – Zum Seitenanfang"],
  ["Điều hướng chính", "Main navigation", "Hauptnavigation"],
  ["Điều hướng trên điện thoại", "Mobile navigation", "Mobile Navigation"],
  ["Mở menu", "Open menu", "Menü öffnen"],
  ["Đóng menu", "Close menu", "Menü schließen"],
  ["Menu", "Menu", "Menü"],
  ["Đóng", "Close", "Schließen"],
  ["Khóa học tiếng Đức", "German courses", "Deutschkurse"],
  ["Du học & Visa", "Study & visas", "Studium & Visa"],
  ["Cẩm nang nước Đức", "Guide to Germany", "Deutschland-Ratgeber"],
  ["Về LILA", "About LILA", "Über LILA"],
  ["Liên hệ", "Contact", "Kontakt"],
  ["Đặt lịch tư vấn", "Book a consultation", "Beratung buchen"],
  ["Xem khóa học", "View courses", "Kurse ansehen"],
  ["Tìm lộ trình phù hợp", "Find your pathway", "Den passenden Weg finden"],
  ["Xem chi tiết", "View details", "Mehr erfahren"],
  ["Liên hệ tư vấn", "Ask for advice", "Beratung anfragen"],
]);

// Trang chủ và giới thiệu
addMessages([
  ["LILA Deutsch Sprachschule · Từ 2012", "LILA German Language School · Since 2012", "LILA Deutsch Sprachschule · Seit 2012"],
  ["Học tiếng Đức.", "Learn German.", "Deutsch lernen."],
  ["Chuẩn bị cho tương lai tại Đức.", "Prepare for your future in Germany.", "Bereiten Sie sich auf Ihre Zukunft in Deutschland vor."],
  ["Khóa học A1–B2 theo khung tham chiếu châu Âu (GER) và tư vấn lộ trình học nghề, đại học và làm việc tại Đức – từ Hải Phòng đến nước Đức.", "German courses from A1 to B2 based on the CEFR, plus guidance on vocational training, university and work in Germany, from Hải Phòng to Germany.", "Deutschkurse von A1 bis B2 nach dem GER und Beratung zu Ausbildung, Studium und Beruf in Deutschland – von Hải Phòng bis nach Deutschland."],
  ["Học viên LILA tại buổi giao lưu ẩm thực Việt Nam với khách Đức", "LILA students at a Vietnamese culinary event with German guests", "LILA-Lernende bei einer vietnamesischen Kochveranstaltung mit deutschen Gästen"],
  ["Giao lưu ẩm thực Việt – Đức", "Vietnamese–German culinary exchange", "Vietnamesisch-deutscher Kochaustausch"],
  ["Học viên LILA tổ chức “Kulinarische Reise durch Vietnam” cho khách Đức.", "LILA students hosted a “Culinary Journey Through Vietnam” for German guests.", "LILA-Lernende organisierten für deutsche Gäste eine „Kulinarische Reise durch Vietnam“."],
  ["Chúng tôi không chỉ dạy một ngôn ngữ. Chúng tôi chuẩn bị cho tương lai.", "We teach German and help you prepare for your future.", "Wir unterrichten Deutsch und helfen Ihnen, sich auf Ihre Zukunft vorzubereiten."],
  ["Hành trình của LILA bắt đầu năm 2012 tại Hải Phòng. Từ năm 2015, trường chính thức mang tên LILA Deutsch Sprachschule.", "LILA began in Hải Phòng in 2012. Since 2015, the school has officially been known as LILA Deutsch Sprachschule.", "LILA wurde 2012 in Hải Phòng gegründet. Seit 2015 trägt die Schule offiziell den Namen LILA Deutsch Sprachschule."],
  ["Năm 2021, LILA mở cơ sở đầu tiên tại Đức ở Bad Hersfeld. Tại đây, học viên tiếp tục học tiếng, tìm hiểu văn hóa và làm quen với cuộc sống hằng ngày.", "In 2021, LILA opened its first German location in Bad Hersfeld. Students continue learning German there and get to know the local culture and everyday life.", "2021 eröffnete LILA seinen ersten Standort in Deutschland, in Bad Hersfeld. Dort lernen die Teilnehmenden weiter Deutsch und machen sich mit der Kultur und dem Alltag vor Ort vertraut."],
  ["Chúng tôi chú trọng cả bốn kỹ năng Nghe, Nói, Đọc và Viết, kết hợp kiến thức ngôn ngữ với các tình huống thực tế. Mục tiêu là giúp học viên tự tin và chủ động hơn trong cuộc sống, học tập và công việc.", "We build all four skills: listening, speaking, reading and writing. By practising in real-life situations, students gain confidence and independence in daily life, education and work.", "Wir fördern alle vier Fertigkeiten: Hören, Sprechen, Lesen und Schreiben. Durch Übungen für reale Situationen gewinnen die Lernenden mehr Sicherheit und Selbstständigkeit im Alltag, beim Lernen und im Beruf."],
  ["bắt đầu tại Hải Phòng", "founded in Hải Phòng", "in Hải Phòng gegründet"],
  ["mở cơ sở tại Đức", "opened a location in Germany", "Standort in Deutschland eröffnet"],
  ["theo khung GER", "based on the CEFR", "nach dem GER"],
  ["kỹ năng ngôn ngữ", "language skills", "sprachliche Fertigkeiten"],
]);

// Chương trình và khóa học
addMessages([
  ["Bạn muốn sang Đức để …", "What would you like to do in Germany?", "Was möchten Sie in Deutschland machen?"],
  ["Chọn mục tiêu – chúng tôi cùng bạn tìm hiểu lộ trình, trình độ tiếng và giấy tờ cần chuẩn bị.", "Choose your goal and we’ll help you explore the pathway, language level and documents you’ll need.", "Wählen Sie Ihr Ziel. Wir helfen Ihnen, den passenden Weg, das erforderliche Sprachniveau und die nötigen Unterlagen zu klären."],
  ["TIẾNG ĐỨC TẠI ĐỨC", "GERMAN IN GERMANY", "DEUTSCH IN DEUTSCHLAND"],
  ["Học tiếng tại Đức", "Learn German in Germany", "Deutsch in Deutschland lernen"],
  ["Khóa B1, B2 và dự bị học nghề tại Bad Hersfeld. Lộ trình học được tư vấn theo trình độ và mục tiêu cá nhân.", "B1, B2 and vocational preparation courses in Bad Hersfeld. We recommend a pathway based on your level and goals.", "B1-, B2- und ausbildungsvorbereitende Kurse in Bad Hersfeld. Wir beraten Sie passend zu Ihrem Sprachniveau und Ihren Zielen."],
  ["Du học nghề", "Vocational training in Germany", "Ausbildung in Deutschland"],
  ["Tư vấn lộ trình học nghề kép, hỗ trợ kết nối doanh nghiệp đào tạo và chuẩn bị hồ sơ.", "Get guidance on dual vocational training and help contacting training companies and preparing your application.", "Beratung zur dualen Ausbildung sowie Unterstützung bei der Kontaktaufnahme mit Ausbildungsbetrieben und bei der Bewerbung."],
  ["ĐỊNH HƯỚNG NGHỀ NGHIỆP", "CAREER GUIDANCE", "BERUFLICHE ORIENTIERUNG"],
  ["Làm việc tại Đức", "Work in Germany", "In Deutschland arbeiten"],
  ["Định hướng cho người có bằng đại học hoặc bằng nghề và hỗ trợ chuẩn bị giấy tờ phù hợp.", "Guidance for university and vocational graduates, with help preparing the relevant documents.", "Orientierung für Personen mit Hochschul- oder Berufsabschluss und Unterstützung bei der Vorbereitung der passenden Unterlagen."],
  ["HỌC TẬP TẠI ĐỨC", "STUDY IN GERMANY", "STUDIEREN IN DEUTSCHLAND"],
  ["Học đại học", "University study", "Studium"],
  ["Chuẩn bị tiếng Đức và tìm hiểu hồ sơ cho chương trình dự bị hoặc học đại học tại Đức.", "Prepare your German and learn what you need to apply for a preparatory programme or a university degree in Germany.", "Bereiten Sie sich sprachlich vor und erfahren Sie, welche Unterlagen Sie für ein Studienkolleg oder ein Studium in Deutschland benötigen."],
  ["Khóa học tiếng Đức A1 – B2", "German courses A1–B2", "Deutschkurse A1–B2"],
  ["Theo khung GER, luyện đều bốn kỹ năng Nghe – Nói – Đọc – Viết, để sử dụng trong cuộc sống, học nghề và công việc.", "Practise listening, speaking, reading and writing for everyday life, vocational training and work, following the CEFR.", "Trainieren Sie Hören, Sprechen, Lesen und Schreiben für Alltag, Ausbildung und Beruf nach dem GER."],
  ["Nội dung học", "Course content", "Kursinhalte"],
  ["Tư vấn khóa tiếng Đức {level}", "Enquiry about the {level} German course", "Anfrage zum Deutschkurs {level}"],
  ["Hỏi về khóa {level}", "Ask about the {level} course", "Kurs {level} anfragen"],
  ["Những bước đầu tiên", "First steps", "Erste Schritte"],
  ["Làm quen với tiếng Đức và giao tiếp trong các tình huống đơn giản, quen thuộc.", "Get started with German and communicate in simple, familiar situations.", "Lernen Sie die Grundlagen und verständigen Sie sich in einfachen, vertrauten Situationen."],
  ["Nghe: hiểu tên, số điện thoại và giờ giấc khi nói chậm, rõ.", "Listening: understand names, phone numbers and times when spoken slowly and clearly.", "Hören: Namen, Telefonnummern und Uhrzeiten bei langsamer, deutlicher Aussprache verstehen."],
  ["Nói: giới thiệu bản thân, hỏi giá và gọi đồ uống.", "Speaking: introduce yourself, ask about prices and order drinks.", "Sprechen: sich vorstellen, nach Preisen fragen und Getränke bestellen."],
  ["Đọc: hiểu biển báo, giờ mở cửa và tin nhắn ngắn.", "Reading: understand signs, opening hours and short messages.", "Lesen: Schilder, Öffnungszeiten und kurze Nachrichten verstehen."],
  ["Viết: điền thông tin cá nhân và viết lời nhắn đơn giản.", "Writing: fill in personal details and write simple notes.", "Schreiben: persönliche Daten eintragen und einfache Mitteilungen schreiben."],
  ["Tiếng Đức trong đời sống", "Everyday German", "Deutsch im Alltag"],
  ["Mở rộng kiến thức nền tảng và trao đổi thông tin trong những tình huống hằng ngày.", "Build on the basics and exchange information in everyday situations.", "Erweitern Sie Ihre Grundlagen und tauschen Sie Informationen in Alltagssituationen aus."],
  ["Nghe: nắm thông tin về lịch hẹn, giờ mở cửa và chỉ đường.", "Listening: understand appointments, opening hours and directions.", "Hören: Informationen zu Terminen, Öffnungszeiten und Wegbeschreibungen verstehen."],
  ["Nói: hẹn lịch, kể về sinh hoạt và kỳ nghỉ.", "Speaking: make appointments and talk about daily routines and holidays.", "Sprechen: Termine vereinbaren und über den Alltag und den Urlaub erzählen."],
  ["Đọc: hiểu thực đơn, lịch tàu xe và thư cá nhân đơn giản.", "Reading: understand menus, timetables and simple personal letters.", "Lesen: Speisekarten, Fahrpläne und einfache persönliche Briefe verstehen."],
  ["Viết: viết lời mời, báo vắng và đề nghị đổi lịch.", "Writing: send invitations, report an absence and ask to reschedule.", "Schreiben: Einladungen verfassen, sich abmelden und um eine Terminänderung bitten."],
  ["Giao tiếp độc lập", "Communicate independently", "Selbstständig kommunizieren"],
  ["Sử dụng tiếng Đức chủ động hơn trong cuộc sống, học nghề và công việc.", "Use German more independently in daily life, vocational training and work.", "Setzen Sie Deutsch im Alltag, in der Ausbildung und im Beruf selbstständiger ein."],
  ["Nghe: hiểu ý chính của hướng dẫn và hội thoại quen thuộc.", "Listening: understand the main points of instructions and familiar conversations.", "Hören: die Hauptpunkte von Anleitungen und vertrauten Gesprächen verstehen."],
  ["Nói: kể kinh nghiệm, giải thích vấn đề và trình bày kế hoạch.", "Speaking: describe experiences, explain problems and present plans.", "Sprechen: Erfahrungen schildern, Probleme erklären und Pläne vorstellen."],
  ["Đọc: hiểu email công việc và bài viết về chủ đề quen thuộc.", "Reading: understand work emails and articles on familiar topics.", "Lesen: berufliche E-Mails und Artikel zu vertrauten Themen verstehen."],
  ["Viết: viết email, kể trải nghiệm và giải thích ý kiến.", "Writing: write emails, describe experiences and explain opinions.", "Schreiben: E-Mails verfassen, Erlebnisse schildern und Meinungen begründen."],
  ["Sử dụng tự tin, trôi chảy", "Communicate confidently and fluently", "Sicher und flüssig kommunizieren"],
  ["Hiểu nội dung phức tạp hơn, tham gia thảo luận và trình bày quan điểm rõ ràng.", "Understand more complex material, take part in discussions and express your views clearly.", "Verstehen Sie komplexere Inhalte, beteiligen Sie sich an Diskussionen und vertreten Sie Ihre Standpunkte klar."],
  ["Nghe: theo dõi bài thuyết trình và các lập luận phức tạp.", "Listening: follow presentations and complex arguments.", "Hören: Vorträgen und komplexen Argumentationen folgen."],
  ["Nói: thảo luận, phân tích vấn đề và phản hồi ý kiến.", "Speaking: discuss and analyse issues and respond to other viewpoints.", "Sprechen: diskutieren, Probleme analysieren und auf andere Standpunkte eingehen."],
  ["Đọc: hiểu bài báo, báo cáo và các quan điểm khác nhau.", "Reading: understand articles, reports and different viewpoints.", "Lesen: Artikel, Berichte und unterschiedliche Standpunkte verstehen."],
  ["Viết: viết email trang trọng, báo cáo và bài lập luận.", "Writing: write formal emails, reports and argumentative texts.", "Schreiben: formelle E-Mails, Berichte und argumentative Texte verfassen."],
]);

// Lộ trình và tư vấn
addMessages([
  ["Lộ trình từ Việt Nam đến Đức", "Your pathway from Vietnam to Germany", "Ihr Weg von Vietnam nach Deutschland"],
  ["LILA đồng hành từ buổi học đầu tiên ở Hải Phòng đến những bước tiếp theo tại Đức.", "LILA supports you from your first lesson in Hải Phòng to your next steps in Germany.", "LILA begleitet Sie von Ihrer ersten Unterrichtsstunde in Hải Phòng bis zu Ihren nächsten Schritten in Deutschland."],
  ["Tư vấn & kiểm tra trình độ", "Consultation & placement assessment", "Beratung & Einstufung"],
  ["Trao đổi mục tiêu, trình độ hiện tại và hướng chuẩn bị phù hợp.", "Discuss your goals, current level and how best to prepare.", "Besprechen Sie Ihre Ziele, Ihr aktuelles Niveau und die passende Vorbereitung."],
  ["Học tiếng Đức", "Learn German", "Deutsch lernen"],
  ["Xây dựng nền tảng tiếng Đức tại Hải Phòng và luyện đều bốn kỹ năng.", "Build a foundation in German in Hải Phòng and practise all four language skills.", "Bauen Sie in Hải Phòng Ihre Deutschkenntnisse auf und trainieren Sie alle vier Fertigkeiten."],
  ["Chứng chỉ & hồ sơ", "Certificates & documents", "Zertifikate & Unterlagen"],
  ["Chuẩn bị cho kỳ thi và các giấy tờ cần thiết theo lộ trình cá nhân.", "Prepare for your exam and gather the documents required for your pathway.", "Bereiten Sie sich auf die Prüfung vor und stellen Sie die Unterlagen für Ihren individuellen Weg zusammen."],
  ["Học tiếp tại Đức", "Continue learning in Germany", "In Deutschland weiterlernen"],
  ["Tiếp tục học tiếng, làm quen văn hóa và đời sống tại Bad Hersfeld.", "Continue learning German and get to know the culture and everyday life in Bad Hersfeld.", "Lernen Sie weiter Deutsch und machen Sie sich mit Kultur und Alltag in Bad Hersfeld vertraut."],
  ["Học nghề, học hoặc làm việc", "Vocational training, study or work", "Ausbildung, Studium oder Beruf"],
  ["Chuẩn bị bước tiếp theo theo mục tiêu và điều kiện của từng học viên.", "Prepare for your next step based on your goals and circumstances.", "Bereiten Sie Ihren nächsten Schritt entsprechend Ihren Zielen und Voraussetzungen vor."],
  ["Chuẩn bị lộ trình phù hợp với bạn", "Plan the right pathway for you", "Planen Sie den passenden Weg für sich"],
  ["Tư vấn theo nền tảng học vấn, kinh nghiệm, trình độ tiếng Đức và mục tiêu cá nhân.", "Get advice based on your education, experience, German level and personal goals.", "Wir beraten Sie auf Grundlage Ihrer Ausbildung, Erfahrung, Deutschkenntnisse und persönlichen Ziele."],
  ["Tư vấn khóa B1, B2 và dự bị học nghề. Tài liệu của LILA giới thiệu các mô hình 4 tháng, 6 tháng hoặc linh hoạt; chương trình phù hợp được xác định khi tư vấn.", "Get advice on B1, B2 and vocational preparation courses. LILA’s materials outline four-month, six-month and flexible options. We discuss the right option during your consultation.", "Wir beraten zu B1-, B2- und ausbildungsvorbereitenden Kursen. Die Unterlagen von LILA stellen viermonatige, sechsmonatige und flexible Modelle vor. Das passende Programm klären wir im Beratungsgespräch."],
  ["Học nghề kép", "Dual vocational training", "Duale Ausbildung"],
  ["Định hướng học nghề, hỗ trợ liên hệ doanh nghiệp đào tạo và chuẩn bị hồ sơ. Tư vấn bổ sung tiếng Đức theo nhu cầu của từng ứng viên.", "Get guidance on vocational training and help contacting employers and preparing your application. We also advise on any additional German training you may need.", "Wir beraten zur Ausbildung und helfen bei der Kontaktaufnahme mit Betrieben und bei der Bewerbung. Bei Bedarf beraten wir auch zu zusätzlichen Deutschkursen."],
  ["Làm việc với bằng đại học", "Work with a university degree", "Arbeiten mit Hochschulabschluss"],
  ["Tư vấn định hướng nghề nghiệp và chuẩn bị giấy tờ theo bằng cấp, công việc dự kiến và điều kiện cá nhân.", "Get career guidance and help preparing documents based on your qualification, intended job and circumstances.", "Wir beraten zur beruflichen Orientierung und zu den Unterlagen, die für Ihren Abschluss, die angestrebte Tätigkeit und Ihre persönliche Situation relevant sind."],
  ["Làm việc với bằng nghề", "Work with a vocational qualification", "Arbeiten mit Berufsabschluss"],
  ["Định hướng công việc phù hợp với trình độ chuyên môn và tìm hiểu việc công nhận văn bằng khi cần.", "Explore jobs that match your qualifications and learn about recognition requirements where applicable.", "Finden Sie Tätigkeiten, die zu Ihrer Qualifikation passen, und informieren Sie sich bei Bedarf über die Anerkennung Ihres Abschlusses."],
  ["Tìm việc tại Đức", "Find a job in Germany", "Arbeit in Deutschland finden"],
  ["Tìm hiểu các hướng đi để tìm việc và chuẩn bị hồ sơ dựa trên bằng cấp, kinh nghiệm và mục tiêu nghề nghiệp.", "Explore job search options and prepare your application based on your qualifications, experience and career goals.", "Informieren Sie sich über Möglichkeiten der Arbeitssuche und bereiten Sie Ihre Bewerbung anhand Ihres Abschlusses, Ihrer Erfahrung und Ihrer beruflichen Ziele vor."],
  ["Tìm chỗ học nghề", "Find a vocational training placement", "Einen Ausbildungsplatz finden"],
  ["Tư vấn việc chuẩn bị ngôn ngữ, giấy tờ và kế hoạch tìm doanh nghiệp đào tạo tại Đức.", "Get advice on language preparation, documents and how to find a training company in Germany.", "Wir beraten zur sprachlichen Vorbereitung, zu den Unterlagen und zur Suche nach einem Ausbildungsbetrieb in Deutschland."],
  ["Dự bị đại học & đại học", "University preparation & degree programmes", "Studienkolleg & Studium"],
  ["Hỗ trợ chuẩn bị tiếng Đức và tìm hiểu hồ sơ theo chương trình học, trường và mục tiêu của người học.", "Get help preparing your German and understanding application requirements for your programme, institution and goals.", "Wir helfen bei der sprachlichen Vorbereitung und klären die Bewerbungsunterlagen passend zum Studiengang, zur Hochschule und zu Ihren Zielen."],
  ["Điều kiện phụ thuộc vào hồ sơ, mục đích lưu trú và quy định hiện hành. LILA hỗ trợ tư vấn và chuẩn bị giấy tờ. Quyết định cấp visa thuộc thẩm quyền của các cơ quan Đức có trách nhiệm.", "Requirements depend on your documents, purpose of stay and applicable rules. LILA provides advice and help with paperwork. The relevant German authorities decide whether to issue a visa.", "Die Voraussetzungen hängen von Ihren Unterlagen, dem Aufenthaltszweck und den geltenden Vorschriften ab. LILA berät und hilft bei der Vorbereitung der Unterlagen. Über die Visumerteilung entscheiden die zuständigen deutschen Behörden."],
]);

// Cơ sở và thư viện ảnh
addMessages([
  ["Ba địa điểm – một hành trình", "Three locations, one learning journey", "Drei Standorte, ein gemeinsamer Lernweg"],
  ["VIỆT NAM · TỪ 2012", "VIETNAM · SINCE 2012", "VIETNAM · SEIT 2012"],
  ["SACHSEN · TRỤ SỞ CHÍNH MỚI", "SAXONY · NEW HEADQUARTERS", "SACHSEN · NEUER HAUPTSITZ"],
  ["HESSEN · TỪ 2021", "HESSE · SINCE 2021", "HESSEN · SEIT 2021"],
  ["Nơi LILA bắt đầu. Học tiếng Đức và chuẩn bị cho hành trình sang Đức.", "Where LILA began. Learn German and prepare for your move to Germany.", "Hier begann die Geschichte von LILA. Lernen Sie Deutsch und bereiten Sie sich auf Ihren Weg nach Deutschland vor."],
  ["Trụ sở chính mới đang được hoàn thiện. Lịch khai trương sẽ được thông báo.", "Our new headquarters is being prepared. We’ll announce the opening date once it’s confirmed.", "Unser neuer Hauptsitz wird derzeit fertiggestellt. Den Eröffnungstermin geben wir noch bekannt."],
  ["Cơ sở đầu tiên của LILA tại Đức. Học tiếng và làm quen với đời sống địa phương.", "LILA’s first location in Germany. Learn German and get to know local life.", "Der erste LILA-Standort in Deutschland. Lernen Sie Deutsch und machen Sie sich mit dem Leben vor Ort vertraut."],
  ["Không gian học tập tại LILA {location}", "Learning space at LILA {location}", "Lernräume bei LILA {location}"],
  ["ĐANG HOÀN THIỆN", "IN PREPARATION", "IN VORBEREITUNG"],
  ["Sắp khai trương", "Opening soon", "Eröffnung in Kürze"],
  ["Cơ sở tại Đức", "Our location in Germany", "Unser Standort in Deutschland"],
  ["Học tiếng Đức ngay tại Đức – vừa học vừa làm quen với cuộc sống hằng ngày.", "Learn German in Germany and get to know everyday life while you study.", "Lernen Sie Deutsch vor Ort und machen Sie sich parallel mit dem Alltag in Deutschland vertraut."],
  ["Một buổi học ở LILA Hải Phòng", "A lesson at LILA Hải Phòng", "Eine Unterrichtsstunde bei LILA Hải Phòng"],
  ["Học theo giáo trình, luyện nói theo nhóm và thực hành cùng giáo viên.", "Work through course materials, practise speaking in groups and do exercises with your teacher.", "Arbeiten Sie mit Lehrmaterialien, üben Sie das Sprechen in Gruppen und trainieren Sie mit Ihrer Lehrkraft."],
  ["Học tiếng – và sống ở Đức", "Learning German and living in Germany", "Deutsch lernen und in Deutschland leben"],
  ["Ngoài giờ học, học viên làm quen với nghề, với con người và cuộc sống hằng ngày.", "Outside class, students explore different professions and get to know local people and everyday life.", "Außerhalb des Unterrichts lernen die Teilnehmenden Berufe, Menschen und den Alltag vor Ort kennen."],
  ["Kết nối văn hóa Việt – Đức", "Connecting Vietnamese and German cultures", "Vietnamesische und deutsche Kultur verbinden"],
  ["Những ngày hội và buổi giao lưu giúp việc học ngôn ngữ gắn với trải nghiệm thực tế.", "Festivals and exchange events give students a chance to use the language in real life.", "Feste und Begegnungen geben den Lernenden Gelegenheit, die Sprache im Alltag anzuwenden."],
  ["Học viên chụp ảnh cùng nhau trong phòng học LILA Bad Hersfeld", "Students pose together in a classroom at LILA Bad Hersfeld", "Lernende posieren gemeinsam in einem Unterrichtsraum von LILA Bad Hersfeld"],
  ["Học viên LILA tại Bad Hersfeld", "LILA students in Bad Hersfeld", "LILA-Lernende in Bad Hersfeld"],
  ["Học viên tham gia giờ học quanh bàn dài", "Students sit around a long table during class", "Lernende sitzen während des Unterrichts an einem langen Tisch"],
  ["Một giờ học tại cơ sở ở Đức", "A lesson at our German location", "Unterricht an unserem Standort in Deutschland"],
  ["Học viên trong phòng học có trang trí Việt Nam", "Students in a classroom with Vietnamese decorations", "Lernende in einem vietnamesisch dekorierten Unterrichtsraum"],
  ["Không khí Việt Nam ngay tại trường", "A touch of Vietnam at school", "Ein Stück Vietnam in der Sprachschule"],
  ["Giáo viên hướng dẫn phát âm trước bảng trong lớp", "A teacher demonstrates pronunciation at the board", "Eine Lehrkraft erklärt die Aussprache an der Tafel"],
  ["Luyện phát âm cùng giáo viên", "Pronunciation practice with a teacher", "Aussprachetraining mit einer Lehrkraft"],
  ["Giáo viên giải thích các nhóm từ tiếng Đức trên bảng", "A teacher explains groups of German words at the board", "Eine Lehrkraft erklärt Gruppen deutscher Wörter an der Tafel"],
  ["Khám phá từ vựng và cách sử dụng", "Explore vocabulary and how to use it", "Wortschatz und seine Anwendung kennenlernen"],
  ["Học viên làm bài tập tại bàn học", "Students complete exercises at their desks", "Lernende bearbeiten Übungen an ihren Tischen"],
  ["Thực hành ngay trên lớp", "Hands-on practice in class", "Praktische Übungen im Unterricht"],
  ["Các học viên tập trung trong giờ học tiếng Đức", "Students concentrate during a German lesson", "Lernende arbeiten konzentriert im Deutschunterricht"],
  ["Cùng học trong không khí tập trung", "Learning together in a focused setting", "Gemeinsam konzentriert lernen"],
  ["Nhóm học viên thảo luận bài học cùng nhau", "A group of students discusses the lesson", "Eine Gruppe bespricht gemeinsam den Unterrichtsstoff"],
  ["Luyện tập theo nhóm nhỏ", "Small-group practice", "Üben in Kleingruppen"],
  ["Học viên tìm hiểu công việc trong bếp cùng đầu bếp", "Students learn about kitchen work with a chef", "Lernende erhalten von einem Koch Einblick in die Küchenarbeit"],
  ["Tìm hiểu nghề bếp", "Explore work in a professional kitchen", "Die Arbeit in einer Profiküche kennenlernen"],
  ["Học viên tham quan và tìm hiểu một nhà hàng", "Students tour a restaurant and learn how it operates", "Lernende besichtigen ein Restaurant und erfahren, wie es arbeitet"],
  ["Khám phá môi trường nhà hàng", "Explore the restaurant workplace", "Den Arbeitsplatz Restaurant kennenlernen"],
  ["Nhóm học viên mặc trang phục phục vụ bên bàn tiệc", "Students in service uniforms stand beside a banquet table", "Lernende in Servicekleidung stehen an einer festlich gedeckten Tafel"],
  ["Thực hành phục vụ tiệc", "Practising banquet service", "Bankettservice üben"],
  ["Học viên chụp ảnh trong chuyến đi hái dâu", "Students pose for a photo on a strawberry-picking trip", "Lernende posieren bei einem Ausflug zum Erdbeerpflücken"],
  ["Dã ngoại hái dâu", "Strawberry-picking trip", "Ausflug zum Erdbeerpflücken"],
  ["Nhóm học viên tham quan di tích Stiftsruine", "Students visit the Stiftsruine ruins", "Lernende besuchen die Stiftsruine"],
  ["Tham quan Stiftsruine, Bad Hersfeld", "Visit to the Stiftsruine in Bad Hersfeld", "Besuch der Stiftsruine in Bad Hersfeld"],
  ["Nhóm học viên trong một chuyến đi ngoài trời", "A group of students on an outdoor trip", "Eine Gruppe von Lernenden bei einem Ausflug im Freien"],
  ["Khám phá cuộc sống tại Đức", "Discover life in Germany", "Das Leben in Deutschland entdecken"],
  ["Giáo viên và học viên chụp ảnh tại sự kiện Oktoberfest", "Teachers and students pose for a photo at Oktoberfest", "Lehrkräfte und Lernende posieren bei einer Oktoberfest-Veranstaltung"],
  ["Cùng nhau đón Oktoberfest", "Celebrating Oktoberfest together", "Gemeinsam Oktoberfest feiern"],
  ["Đại diện và khách mời tại sự kiện giao lưu Việt Đức", "Representatives and guests at a Vietnamese–German exchange event", "Vertretende und Gäste bei einer vietnamesisch-deutschen Begegnung"],
  ["Các thành viên tham gia buổi giao lưu buổi tối", "Participants at an evening get-together", "Teilnehmende bei einem abendlichen Treffen"],
  ["Gặp gỡ và giao lưu ngoài giờ học", "Meeting and socialising after class", "Begegnungen und Austausch nach dem Unterricht"],
]);

// Cẩm nang, liên hệ và footer
addMessages([
  ["Cẩm nang cho người mới sang Đức", "A guide for newcomers to Germany", "Ein Ratgeber für den Start in Deutschland"],
  ["Những chủ đề LILA cùng bạn tìm hiểu trước và sau khi đến Đức.", "Topics LILA helps you explore before and after arriving in Germany.", "Themen, die LILA mit Ihnen vor und nach Ihrer Ankunft in Deutschland bespricht."],
  ["TUẦN ĐẦU TIÊN", "FIRST WEEK", "ERSTE WOCHE"],
  ["Anmeldung: đăng ký cư trú tại Bürgeramt", "Anmeldung: registering your address at the citizens’ office", "Anmeldung: Wohnsitz beim Bürgeramt anmelden"],
  ["Giấy tờ cần chuẩn bị, đặt lịch và xác nhận của chủ nhà.", "Documents, booking an appointment and the landlord’s confirmation.", "Unterlagen, Terminbuchung und Wohnungsgeberbestätigung."],
  ["GIẤY TỜ", "DOCUMENTS", "UNTERLAGEN"],
  ["Bảo quản giấy tờ và thư từ quan trọng", "Keeping important documents and correspondence", "Wichtige Unterlagen und Briefe aufbewahren"],
  ["Sắp xếp hồ sơ và lưu giữ những giấy tờ cần thiết.", "Organise your files and keep the documents you need.", "Ordnen Sie Ihre Unterlagen und bewahren Sie wichtige Dokumente auf."],
  ["ĐI LÀM", "WORK", "BERUF"],
  ["Personalfragebogen ngày đầu đi làm", "The employee questionnaire on your first day", "Der Personalfragebogen am ersten Arbeitstag"],
  ["Làm quen với tờ khai nhân sự và thông tin cần chuẩn bị.", "Get to know the employee questionnaire and what information you’ll need.", "Lernen Sie den Personalfragebogen und die erforderlichen Angaben kennen."],
  ["NHÀ Ở", "HOUSING", "WOHNEN"],
  ["Lüften: thông gió trong nhà", "Lüften: airing out your home", "Lüften: frische Luft in der Wohnung"],
  ["Tìm hiểu thói quen thông gió và chăm sóc không gian sống.", "Learn about ventilation habits and looking after your home.", "Erfahren Sie, wie Sie richtig lüften und Ihren Wohnraum pflegen."],
  ["Tìm hiểu Haftpflichtversicherung", "Understanding personal liability insurance", "Die private Haftpflichtversicherung kennenlernen"],
  ["Làm quen với bảo hiểm trách nhiệm cá nhân tại Đức.", "An introduction to personal liability insurance in Germany.", "Eine Einführung in die private Haftpflichtversicherung in Deutschland."],
  ["BẢO HIỂM", "INSURANCE", "VERSICHERUNG"],
  ["Bảo hiểm khi đi làm và học nghề", "Insurance for work and vocational training", "Versicherungen für Beruf und Ausbildung"],
  ["Những chủ đề bảo hiểm người mới sang Đức nên tìm hiểu.", "Insurance topics to explore when you’re new to Germany.", "Versicherungsthemen, über die Sie sich bei Ihrer Ankunft in Deutschland informieren können."],
  ["Tham gia nhóm cộng đồng", "Join the community group", "Der Community-Gruppe beitreten"],
  ["Nhóm cộng đồng", "Community group", "Community-Gruppe"],
  ["Tiếng Đức mỗi ngày", "German every day", "Deutsch für jeden Tag"],
  ["Chưa biết bắt đầu từ đâu?", "Not sure where to start?", "Sie wissen noch nicht, wo Sie anfangen sollen?"],
  ["Gửi email để trao đổi mục tiêu và hẹn thời gian tư vấn phù hợp với bạn.", "Email us to discuss your goals and arrange a consultation at a time that suits you.", "Schreiben Sie uns, um Ihre Ziele zu besprechen und einen passenden Beratungstermin zu vereinbaren."],
  ["Đặt lịch tư vấn với LILA", "Book a consultation with LILA", "Beratungstermin mit LILA vereinbaren"],
  ["Xin chào LILA,", "Hello LILA,", "Guten Tag liebes LILA-Team,"],
  ["Tôi muốn được tư vấn về:", "I would like advice about:", "Ich wünsche eine Beratung zu:"],
  ["Trình độ tiếng Đức hiện tại:", "Current German level:", "Aktuelles Deutschniveau:"],
  ["Thời gian có thể liên hệ:", "When you can reach me:", "Erreichbarkeit:"],
  ["Xin cảm ơn.", "Thank you.", "Vielen Dank."],
  ["Leipzig – sắp khai trương", "Leipzig – opening soon", "Leipzig – Eröffnung in Kürze"],
  ["Khóa học", "Courses", "Kurse"],
  ["Tiếng Đức {level}", "German {level}", "Deutsch {level}"],
  ["Học tiếng", "Language courses", "Sprachkurse"],
  ["Học nghề", "Vocational training", "Ausbildung"],
  ["Làm việc", "Work", "Arbeiten"],
  ["Đại học", "University", "Studium"],
  ["Địa chỉ các cơ sở", "Our locations", "Unsere Standorte"],
  ["Chọn cơ sở trên bản đồ", "Select a location on the map", "Standort auf der Karte auswählen"],
  ["Bản đồ LILA {location}", "Map of LILA {location}", "Karte von LILA {location}"],
  ["Chỉ đường", "Directions", "Route planen"],
  ["Đánh giá của học viên", "Student reviews", "Bewertungen von Lernenden"],
  ["Viết đánh giá trên Google", "Write a Google review", "Eine Google-Bewertung schreiben"],
  ["Tìm LILA trên Google Maps", "Find LILA on Google Maps", "LILA auf Google Maps finden"],
  ["{rating} trên 5 sao", "{rating} out of 5 stars", "{rating} von 5 Sternen"],
]);

const STORAGE_KEY = "lila-website-language";
const listeners = new Set<() => void>();

function readLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en" || saved === "de") return saved;
  } catch {
    // Vẫn có thể đổi ngôn ngữ nếu trình duyệt chặn localStorage.
  }

  return "vi";
}

let currentLanguage: Language =
  typeof window === "undefined" ? "vi" : readLanguage();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLanguage() {
  return currentLanguage;
}

function getDefaultLanguage(): Language {
  return "vi";
}

function setLanguage(language: Language) {
  if (language === currentLanguage) return;

  currentLanguage = language;

  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Lựa chọn vẫn có hiệu lực trên trang đang mở.
  }

  listeners.forEach((listener) => listener());
}

export function useWebsiteI18n() {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getDefaultLanguage,
  );

  function t(text: string, values?: Values) {
    const source = text.trim().replace(/\s+/g, " ");
    const translated =
      language === "vi" ? source : messages[source]?.[language] ?? source;

    if (!values) return translated;

    return translated.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
      return values[key] === undefined ? placeholder : String(values[key]);
    });
  }

  return { language, setLanguage, t };
}