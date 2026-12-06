// ========================================================
// KAISER FOOTBALL DATABASE - CƠ SỞ DỮ LIỆU ĐỈNH CAO CHUẨN KAISER
// ========================================================

const KAISER_DATA = {
  version: "2.3.3 Pro",
  seasonYears: "2026/2027",

  // Danh sách các giải đấu
  leagues: [
    {
      id: "england_1",
      name: "Anh 1 (Premier Division)",
      nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Anh",
      rounds: 38,
      prestige: 96,
      cupName: "Cúp Quốc Gia Anh",
      uclSpots: 4,
      uelSpots: 2,
      relSpots: 3
    },
    {
      id: "vietnam_1",
      name: "Việt Nam 1 (V-League)",
      nation: "🇻🇳 Việt Nam",
      rounds: 14,
      prestige: 68,
      cupName: "Cúp Quốc Gia Bamboo",
      uclSpots: 1,
      uelSpots: 1,
      relSpots: 2
    }
  ],

  // Đặc tính cá nhân của cầu thủ (Player Traits)
  traits: [
    { id: "long_pass", name: "Chuyền Dài Chuẩn Xác", icon: "🎯", desc: "Tăng 15% độ chính xác cho các đường phất bóng vượt tuyến" },
    { id: "distance_shot", name: "Nã Đại Bác Tầm Xa", icon: "💥", desc: "Tung ra những cú sút xa sấm sét ngoài vòng cấm" },
    { id: "speedster", name: "Bứt Tốc Xé Gió", icon: "⚡", desc: "Đẩy bóng bứt tốc vượt trội các tình huống một-một" },
    { id: "interceptor", name: "Cắt Bóng Thông Minh", icon: "🛡️", desc: "Dự đoán trước đường chuyền của đối phương để chặn đứng" },
    { id: "playmaker", name: "Nhãn Quan Chiến Thuật", icon: "🧠", desc: "Tạo ra các đường chọc khe dọn cỗ xé toang hàng phòng ngự" },
    { id: "aerial_king", name: "Chúa Tể Không Chiến", icon: "🦅", desc: "Chiến thắng trên 80% các pha tranh chấp trên không" },
    { id: "iron_lungs", name: "Buồng Phổi Thép", icon: "🫁", desc: "Thể lực suy giảm chậm hơn 30% trong suốt 90 phút" },
    { id: "leader", name: "Thủ Lĩnh Tinh Thần", icon: "⭐", desc: "Nâng cao tinh thần và độ tập trung của toàn đội khi làm đội trưởng" }
  ],

  // 20 CLB ANH (38 vòng đấu) + 8 CLB VIỆT NAM (14 vòng đấu)
  clubs: [
    {
      id: "mci",
      leagueId: "england_1",
      name: "Manchester Blue",
      shortName: "MCI",
      tierTag: "Ông lớn",
      tierClass: "giant",
      primaryColor: "#6CABDD",
      secondaryColor: "#1C2C5B",
      stadiumName: "Etihad Grounds",
      stadiumCapacity: 55000,
      ticketPrice: 65,
      budget: 240000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 88, att: 92, mid: 90, def: 87 },
      keyPlayer: "Erling Jealand",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "mci_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 88, pot: 91, age: 28, nat: "EN", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 76, pas: 83, dri: 86, def: 92, phy: 87 } },
        { id: "mci_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 90, pot: 93, age: 31, nat: "PT", wage: 198000, val: 81000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 78, pas: 85, dri: 94, def: 94, phy: 86 } },
        { id: "mci_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 88, pot: 91, age: 21, nat: "FR", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 76, pas: 83, dri: 85, def: 92, phy: 87 } },
        { id: "mci_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 89, pot: 92, age: 24, nat: "EN", wage: 195800, val: 80100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 94, sho: 77, pas: 84, dri: 94, def: 93, phy: 89 } },
        { id: "mci_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 90, pot: 93, age: 28, nat: "NL", wage: 198000, val: 81000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 78, pas: 85, dri: 91, def: 94, phy: 89 } },
        { id: "mci_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 90, pot: 93, age: 28, nat: "EN", wage: 198000, val: 81000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 91, sho: 78, pas: 93, dri: 95, def: 70, phy: 92 } },
        { id: "mci_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 88, pot: 91, age: 20, nat: "NL", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 76, pas: 91, dri: 88, def: 68, phy: 87 } },
        { id: "mci_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 86, pot: 89, age: 31, nat: "ES", wage: 189200, val: 77400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 74, pas: 89, dri: 86, def: 66, phy: 87 } },
        { id: "mci_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 88, pot: 91, age: 22, nat: "PT", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 91, pas: 83, dri: 88, def: 68, phy: 92 } },
        { id: "mci_10", num: 9, name: "Erling Jealand", pos: "FW", role: "ST", ovr: 92, pot: 95, age: 20, nat: "DE", wage: 202400, val: 82800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 95, sho: 95, pas: 87, dri: 95, def: 72, phy: 94 } },
        { id: "mci_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 88, pot: 91, age: 31, nat: "PT", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 93, sho: 91, pas: 83, dri: 93, def: 68, phy: 83 } },
        { id: "mci_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 85, pot: 88, age: 24, nat: "ES", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 91, sho: 73, pas: 80, dri: 81, def: 89, phy: 87 } },
        { id: "mci_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 85, pot: 88, age: 26, nat: "DE", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 73, pas: 80, dri: 89, def: 89, phy: 82 } },
        { id: "mci_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 84, pot: 87, age: 20, nat: "EN", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 72, pas: 87, dri: 86, def: 64, phy: 86 } },
        { id: "mci_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 85, pot: 88, age: 30, nat: "NL", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 89, sho: 88, pas: 80, dri: 90, def: 65, phy: 81 } }
      ]
    },
    {
      id: "ars",
      leagueId: "england_1",
      name: "North London Red",
      shortName: "ARS",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#EF0107",
      secondaryColor: "#063672",
      stadiumName: "Ashburton Arena",
      stadiumCapacity: 60700,
      ticketPrice: 65,
      budget: 150000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 86, att: 88, mid: 88, def: 88 },
      keyPlayer: "Bukayo Saka",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "ars_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 87, pot: 90, age: 21, nat: "BR", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 75, pas: 82, dri: 89, def: 91, phy: 90 } },
        { id: "ars_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 85, pot: 88, age: 28, nat: "ES", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 91, sho: 73, pas: 80, dri: 81, def: 89, phy: 88 } },
        { id: "ars_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 87, pot: 90, age: 29, nat: "FR", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 75, pas: 82, dri: 90, def: 91, phy: 89 } },
        { id: "ars_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 84, pot: 87, age: 23, nat: "PT", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 72, pas: 79, dri: 86, def: 88, phy: 82 } },
        { id: "ars_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 88, pot: 91, age: 28, nat: "ES", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 89, sho: 76, pas: 83, dri: 86, def: 92, phy: 88 } },
        { id: "ars_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 85, pot: 88, age: 23, nat: "NL", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 73, pas: 88, dri: 89, def: 65, phy: 89 } },
        { id: "ars_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 85, pot: 88, age: 25, nat: "EN", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 73, pas: 88, dri: 90, def: 65, phy: 86 } },
        { id: "ars_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 87, pot: 90, age: 25, nat: "EN", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 89, sho: 75, pas: 90, dri: 86, def: 67, phy: 84 } },
        { id: "ars_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 86, pot: 89, age: 31, nat: "NL", wage: 189200, val: 77400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 89, pas: 81, dri: 88, def: 66, phy: 84 } },
        { id: "ars_10", num: 9, name: "Bukayo Saka", pos: "FW", role: "ST", ovr: 90, pot: 93, age: 29, nat: "ES", wage: 198000, val: 81000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 91, sho: 93, pas: 85, dri: 94, def: 70, phy: 87 } },
        { id: "ars_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 84, pot: 87, age: 31, nat: "DE", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 87, pas: 79, dri: 80, def: 64, phy: 85 } },
        { id: "ars_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 83, pot: 86, age: 25, nat: "DE", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 71, pas: 78, dri: 79, def: 87, phy: 80 } },
        { id: "ars_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 83, pot: 86, age: 24, nat: "NL", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 71, pas: 78, dri: 87, def: 87, phy: 79 } },
        { id: "ars_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 83, pot: 86, age: 25, nat: "ES", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 89, sho: 71, pas: 86, dri: 82, def: 63, phy: 86 } },
        { id: "ars_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 80, pot: 83, age: 24, nat: "FR", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 83, pas: 75, dri: 76, def: 60, phy: 76 } }
      ]
    },
    {
      id: "liv",
      leagueId: "england_1",
      name: "Liverpool Red",
      shortName: "LIV",
      tierTag: "Ông lớn",
      tierClass: "giant",
      primaryColor: "#C8102E",
      secondaryColor: "#00B2A9",
      stadiumName: "Anfield Road",
      stadiumCapacity: 61200,
      ticketPrice: 65,
      budget: 135000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 87, att: 90, mid: 87, def: 88 },
      keyPlayer: "Mohamed Salah",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "liv_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 86, pot: 89, age: 21, nat: "PT", wage: 189200, val: 77400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 91, sho: 74, pas: 81, dri: 91, def: 90, phy: 88 } },
        { id: "liv_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 85, pot: 88, age: 26, nat: "ES", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 73, pas: 80, dri: 84, def: 89, phy: 83 } },
        { id: "liv_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 88, pot: 91, age: 30, nat: "BR", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 76, pas: 83, dri: 89, def: 92, phy: 87 } },
        { id: "liv_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 89, pot: 92, age: 25, nat: "DE", wage: 195800, val: 80100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 77, pas: 84, dri: 86, def: 93, phy: 86 } },
        { id: "liv_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 85, pot: 88, age: 31, nat: "EN", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 73, pas: 80, dri: 90, def: 89, phy: 83 } },
        { id: "liv_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 88, pot: 91, age: 28, nat: "FR", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 92, sho: 76, pas: 91, dri: 88, def: 68, phy: 88 } },
        { id: "liv_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 87, pot: 90, age: 26, nat: "EN", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 90, sho: 75, pas: 90, dri: 88, def: 67, phy: 82 } },
        { id: "liv_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 86, pot: 89, age: 24, nat: "NL", wage: 189200, val: 77400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 92, sho: 74, pas: 89, dri: 87, def: 66, phy: 81 } },
        { id: "liv_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 88, pot: 91, age: 20, nat: "ES", wage: 193600, val: 79200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 94, sho: 91, pas: 83, dri: 86, def: 68, phy: 87 } },
        { id: "liv_10", num: 9, name: "Mohamed Salah", pos: "FW", role: "ST", ovr: 91, pot: 94, age: 20, nat: "DE", wage: 200200, val: 81900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 95, sho: 94, pas: 86, dri: 88, def: 71, phy: 92 } },
        { id: "liv_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 85, pot: 88, age: 30, nat: "FR", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 88, pas: 80, dri: 82, def: 65, phy: 89 } },
        { id: "liv_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 81, pot: 84, age: 21, nat: "FR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 69, pas: 76, dri: 85, def: 85, phy: 77 } },
        { id: "liv_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 81, pot: 84, age: 26, nat: "EN", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 69, pas: 76, dri: 77, def: 85, phy: 79 } },
        { id: "liv_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 84, pot: 87, age: 28, nat: "BR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 72, pas: 87, dri: 88, def: 64, phy: 81 } },
        { id: "liv_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 82, pot: 85, age: 27, nat: "DE", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 85, pas: 77, dri: 81, def: 62, phy: 79 } }
      ]
    },
    {
      id: "mun",
      leagueId: "england_1",
      name: "Manchester Red",
      shortName: "MUN",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#DA291C",
      secondaryColor: "#FBE122",
      stadiumName: "Old Trafford",
      stadiumCapacity: 74300,
      ticketPrice: 65,
      budget: 110000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 83, att: 84, mid: 84, def: 82 },
      keyPlayer: "Bruno Fernandes",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "mun_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 84, pot: 87, age: 29, nat: "BR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 72, pas: 79, dri: 85, def: 88, phy: 79 } },
        { id: "mun_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 83, pot: 86, age: 24, nat: "BR", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 89, sho: 71, pas: 78, dri: 83, def: 87, phy: 79 } },
        { id: "mun_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 84, pot: 87, age: 21, nat: "BR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 72, pas: 79, dri: 86, def: 88, phy: 82 } },
        { id: "mun_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 81, pot: 84, age: 31, nat: "PT", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 69, pas: 76, dri: 78, def: 85, phy: 81 } },
        { id: "mun_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 85, pot: 88, age: 29, nat: "DE", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 73, pas: 80, dri: 85, def: 89, phy: 82 } },
        { id: "mun_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 81, pot: 84, age: 30, nat: "DE", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 69, pas: 84, dri: 77, def: 61, phy: 77 } },
        { id: "mun_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 82, pot: 85, age: 30, nat: "NL", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 70, pas: 85, dri: 82, def: 62, phy: 82 } },
        { id: "mun_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 82, pot: 85, age: 30, nat: "FR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 70, pas: 85, dri: 87, def: 62, phy: 78 } },
        { id: "mun_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 85, pot: 88, age: 31, nat: "EN", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 88, pas: 80, dri: 86, def: 65, phy: 85 } },
        { id: "mun_10", num: 9, name: "Bruno Fernandes", pos: "FW", role: "ST", ovr: 87, pot: 90, age: 31, nat: "PT", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 90, pas: 82, dri: 89, def: 67, phy: 85 } },
        { id: "mun_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 85, pot: 88, age: 30, nat: "EN", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 88, pas: 80, dri: 86, def: 65, phy: 84 } },
        { id: "mun_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 78, pot: 81, age: 30, nat: "ES", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 66, pas: 73, dri: 83, def: 82, phy: 76 } },
        { id: "mun_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 78, pot: 81, age: 24, nat: "NL", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 66, pas: 73, dri: 74, def: 82, phy: 76 } },
        { id: "mun_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 79, pot: 82, age: 29, nat: "DE", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 67, pas: 82, dri: 80, def: 59, phy: 77 } },
        { id: "mun_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 79, pot: 82, age: 28, nat: "PT", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 82, pas: 74, dri: 79, def: 59, phy: 83 } }
      ]
    },
    {
      id: "che",
      leagueId: "england_1",
      name: "West London Blue",
      shortName: "CHE",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#034694",
      secondaryColor: "#EE242C",
      stadiumName: "Stamford Bridge",
      stadiumCapacity: 40300,
      ticketPrice: 65,
      budget: 160000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 83, att: 84, mid: 84, def: 82 },
      keyPlayer: "Cole Palmer",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "che_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 82, pot: 85, age: 29, nat: "BR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 70, pas: 77, dri: 85, def: 86, phy: 79 } },
        { id: "che_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 85, pot: 88, age: 24, nat: "BR", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 73, pas: 80, dri: 88, def: 89, phy: 83 } },
        { id: "che_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 83, pot: 86, age: 23, nat: "BR", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 71, pas: 78, dri: 79, def: 87, phy: 86 } },
        { id: "che_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 84, pot: 87, age: 30, nat: "DE", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 72, pas: 79, dri: 85, def: 88, phy: 81 } },
        { id: "che_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 84, pot: 87, age: 29, nat: "ES", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 72, pas: 79, dri: 82, def: 88, phy: 87 } },
        { id: "che_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 84, pot: 87, age: 21, nat: "FR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 72, pas: 87, dri: 86, def: 64, phy: 88 } },
        { id: "che_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 84, pot: 87, age: 22, nat: "EN", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 72, pas: 87, dri: 82, def: 64, phy: 80 } },
        { id: "che_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 85, pot: 88, age: 28, nat: "NL", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 73, pas: 88, dri: 89, def: 65, phy: 81 } },
        { id: "che_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 85, pot: 88, age: 21, nat: "BR", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 88, pas: 80, dri: 90, def: 65, phy: 83 } },
        { id: "che_10", num: 9, name: "Cole Palmer", pos: "FW", role: "ST", ovr: 87, pot: 90, age: 32, nat: "ES", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 90, pas: 82, dri: 83, def: 67, phy: 91 } },
        { id: "che_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 84, pot: 87, age: 28, nat: "NL", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 87, pas: 79, dri: 87, def: 64, phy: 83 } },
        { id: "che_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 79, pot: 82, age: 24, nat: "DE", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 67, pas: 74, dri: 82, def: 83, phy: 79 } },
        { id: "che_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 78, pot: 81, age: 31, nat: "ES", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 66, pas: 73, dri: 78, def: 82, phy: 82 } },
        { id: "che_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 79, pot: 82, age: 27, nat: "BR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 67, pas: 82, dri: 77, def: 59, phy: 78 } },
        { id: "che_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 80, pot: 83, age: 27, nat: "ES", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 83, pas: 75, dri: 85, def: 60, phy: 79 } }
      ]
    },
    {
      id: "tot",
      leagueId: "england_1",
      name: "North London White",
      shortName: "TOT",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#132257",
      secondaryColor: "#FFFFFF",
      stadiumName: "Tottenham Way",
      stadiumCapacity: 62850,
      ticketPrice: 65,
      budget: 95000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 83, att: 85, mid: 83, def: 82 },
      keyPlayer: "Son Heung-min",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "tot_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 83, pot: 86, age: 22, nat: "FR", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 71, pas: 78, dri: 81, def: 87, phy: 79 } },
        { id: "tot_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 84, pot: 87, age: 22, nat: "EN", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 72, pas: 79, dri: 84, def: 88, phy: 86 } },
        { id: "tot_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 81, pot: 84, age: 24, nat: "DE", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 69, pas: 76, dri: 86, def: 85, phy: 82 } },
        { id: "tot_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 81, pot: 84, age: 23, nat: "ES", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 86, sho: 69, pas: 76, dri: 85, def: 85, phy: 84 } },
        { id: "tot_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 84, pot: 87, age: 32, nat: "PT", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 72, pas: 79, dri: 85, def: 88, phy: 85 } },
        { id: "tot_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 84, pot: 87, age: 26, nat: "ES", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 72, pas: 87, dri: 81, def: 64, phy: 82 } },
        { id: "tot_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 83, pot: 86, age: 32, nat: "PT", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 71, pas: 86, dri: 79, def: 63, phy: 82 } },
        { id: "tot_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 81, pot: 84, age: 22, nat: "BR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 69, pas: 84, dri: 80, def: 61, phy: 84 } },
        { id: "tot_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 85, pot: 88, age: 25, nat: "FR", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 88, pas: 80, dri: 89, def: 65, phy: 87 } },
        { id: "tot_10", num: 9, name: "Son Heung-min", pos: "FW", role: "ST", ovr: 87, pot: 90, age: 32, nat: "BR", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 90, pas: 82, dri: 90, def: 67, phy: 83 } },
        { id: "tot_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 83, pot: 86, age: 30, nat: "FR", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 86, pas: 78, dri: 79, def: 63, phy: 83 } },
        { id: "tot_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 78, pot: 81, age: 20, nat: "ES", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 66, pas: 73, dri: 77, def: 82, phy: 74 } },
        { id: "tot_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 25, nat: "PT", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 65, pas: 72, dri: 73, def: 81, phy: 73 } },
        { id: "tot_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 25, nat: "NL", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 65, pas: 80, dri: 74, def: 57, phy: 78 } },
        { id: "tot_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 80, pot: 83, age: 23, nat: "DE", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 83, pas: 75, dri: 80, def: 60, phy: 80 } }
      ]
    },
    {
      id: "new",
      leagueId: "england_1",
      name: "Newcastle Tyneside",
      shortName: "NEW",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#241F20",
      secondaryColor: "#41B6E6",
      stadiumName: "St James Fortress",
      stadiumCapacity: 52300,
      ticketPrice: 65,
      budget: 120000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 83, att: 85, mid: 83, def: 82 },
      keyPlayer: "Alexander Isak",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "new_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 84, pot: 87, age: 20, nat: "DE", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 89, sho: 72, pas: 79, dri: 88, def: 88, phy: 82 } },
        { id: "new_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 82, pot: 85, age: 31, nat: "BR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 70, pas: 77, dri: 78, def: 86, phy: 83 } },
        { id: "new_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 82, pot: 85, age: 21, nat: "BR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 70, pas: 77, dri: 82, def: 86, phy: 78 } },
        { id: "new_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 85, pot: 88, age: 28, nat: "EN", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 73, pas: 80, dri: 89, def: 89, phy: 86 } },
        { id: "new_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 81, pot: 84, age: 22, nat: "BR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 69, pas: 76, dri: 78, def: 85, phy: 85 } },
        { id: "new_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 84, pot: 87, age: 22, nat: "FR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 72, pas: 87, dri: 80, def: 64, phy: 87 } },
        { id: "new_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 84, pot: 87, age: 27, nat: "PT", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 72, pas: 87, dri: 89, def: 64, phy: 85 } },
        { id: "new_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 85, pot: 88, age: 32, nat: "FR", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 73, pas: 88, dri: 88, def: 65, phy: 83 } },
        { id: "new_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 84, pot: 87, age: 22, nat: "FR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 87, pas: 79, dri: 80, def: 64, phy: 80 } },
        { id: "new_10", num: 9, name: "Alexander Isak", pos: "FW", role: "ST", ovr: 87, pot: 90, age: 29, nat: "EN", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 90, pas: 82, dri: 84, def: 67, phy: 85 } },
        { id: "new_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 82, pot: 85, age: 31, nat: "EN", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 85, pas: 77, dri: 83, def: 62, phy: 80 } },
        { id: "new_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 77, pot: 80, age: 26, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 65, pas: 72, dri: 80, def: 81, phy: 75 } },
        { id: "new_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 79, pot: 82, age: 20, nat: "DE", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 67, pas: 74, dri: 79, def: 83, phy: 79 } },
        { id: "new_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 79, pot: 82, age: 23, nat: "NL", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 67, pas: 82, dri: 83, def: 59, phy: 75 } },
        { id: "new_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 77, pot: 80, age: 32, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 80, pas: 72, dri: 82, def: 57, phy: 75 } }
      ]
    },
    {
      id: "avl",
      leagueId: "england_1",
      name: "Aston Birmingham",
      shortName: "AVL",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#95BFE5",
      secondaryColor: "#670E36",
      stadiumName: "Villa Grounds",
      stadiumCapacity: 42680,
      ticketPrice: 65,
      budget: 85000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 83, att: 84, mid: 83, def: 82 },
      keyPlayer: "Ollie Watkins",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "avl_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 81, pot: 84, age: 31, nat: "FR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 69, pas: 76, dri: 80, def: 85, phy: 78 } },
        { id: "avl_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 85, pot: 88, age: 29, nat: "DE", wage: 187000, val: 76500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 90, sho: 73, pas: 80, dri: 84, def: 89, phy: 89 } },
        { id: "avl_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 84, pot: 87, age: 23, nat: "NL", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 90, sho: 72, pas: 79, dri: 85, def: 88, phy: 83 } },
        { id: "avl_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 83, pot: 86, age: 20, nat: "DE", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 71, pas: 78, dri: 88, def: 87, phy: 83 } },
        { id: "avl_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 83, pot: 86, age: 32, nat: "NL", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 71, pas: 78, dri: 88, def: 87, phy: 84 } },
        { id: "avl_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 84, pot: 87, age: 21, nat: "NL", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 72, pas: 87, dri: 89, def: 64, phy: 81 } },
        { id: "avl_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 83, pot: 86, age: 22, nat: "BR", wage: 182600, val: 74700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 71, pas: 86, dri: 86, def: 63, phy: 79 } },
        { id: "avl_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 82, pot: 85, age: 23, nat: "NL", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 70, pas: 85, dri: 84, def: 62, phy: 82 } },
        { id: "avl_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 84, pot: 87, age: 24, nat: "BR", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 87, sho: 87, pas: 79, dri: 84, def: 64, phy: 88 } },
        { id: "avl_10", num: 9, name: "Ollie Watkins", pos: "FW", role: "ST", ovr: 87, pot: 90, age: 30, nat: "ES", wage: 191400, val: 78300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 90, pas: 82, dri: 92, def: 67, phy: 88 } },
        { id: "avl_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 84, pot: 87, age: 23, nat: "ES", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 87, pas: 79, dri: 80, def: 64, phy: 80 } },
        { id: "avl_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 79, pot: 82, age: 24, nat: "BR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 67, pas: 74, dri: 83, def: 83, phy: 81 } },
        { id: "avl_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 79, pot: 82, age: 28, nat: "BR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 67, pas: 74, dri: 75, def: 83, phy: 79 } },
        { id: "avl_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 20, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 65, pas: 80, dri: 82, def: 57, phy: 75 } },
        { id: "avl_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 79, pot: 82, age: 30, nat: "FR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 82, pas: 74, dri: 84, def: 59, phy: 77 } }
      ]
    },
    {
      id: "bha",
      leagueId: "england_1",
      name: "Brighton Seagulls",
      shortName: "BHA",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#0057B8",
      secondaryColor: "#FFCD00",
      stadiumName: "Falmer Stadium",
      stadiumCapacity: 31800,
      ticketPrice: 65,
      budget: 65000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 80, att: 81, mid: 81, def: 79 },
      keyPlayer: "Kaoru Mitoma",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "bha_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 80, pot: 83, age: 25, nat: "NL", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 68, pas: 75, dri: 78, def: 84, phy: 83 } },
        { id: "bha_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 78, pot: 81, age: 32, nat: "BR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 66, pas: 73, dri: 80, def: 82, phy: 76 } },
        { id: "bha_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 78, pot: 81, age: 28, nat: "DE", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 66, pas: 73, dri: 74, def: 82, phy: 78 } },
        { id: "bha_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 81, pot: 84, age: 24, nat: "FR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 69, pas: 76, dri: 85, def: 85, phy: 79 } },
        { id: "bha_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 80, pot: 83, age: 29, nat: "NL", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 68, pas: 75, dri: 80, def: 84, phy: 76 } },
        { id: "bha_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 81, pot: 84, age: 28, nat: "EN", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 69, pas: 84, dri: 83, def: 61, phy: 76 } },
        { id: "bha_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 79, pot: 82, age: 31, nat: "ES", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 67, pas: 82, dri: 84, def: 59, phy: 81 } },
        { id: "bha_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 79, pot: 82, age: 23, nat: "ES", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 67, pas: 82, dri: 84, def: 59, phy: 82 } },
        { id: "bha_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 78, pot: 81, age: 31, nat: "FR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 81, pas: 73, dri: 78, def: 58, phy: 74 } },
        { id: "bha_10", num: 9, name: "Kaoru Mitoma", pos: "FW", role: "ST", ovr: 84, pot: 87, age: 28, nat: "PT", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 87, pas: 79, dri: 83, def: 64, phy: 87 } },
        { id: "bha_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 81, pot: 84, age: 32, nat: "PT", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 84, pas: 76, dri: 79, def: 61, phy: 80 } },
        { id: "bha_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 76, pot: 79, age: 24, nat: "FR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 64, pas: 71, dri: 75, def: 80, phy: 73 } },
        { id: "bha_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 31, nat: "DE", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 65, pas: 72, dri: 77, def: 81, phy: 72 } },
        { id: "bha_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 74, pot: 77, age: 25, nat: "ES", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 62, pas: 77, dri: 76, def: 54, phy: 76 } },
        { id: "bha_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 74, pot: 77, age: 20, nat: "FR", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 77, pas: 69, dri: 79, def: 54, phy: 76 } }
      ]
    },
    {
      id: "whu",
      leagueId: "england_1",
      name: "East London Irons",
      shortName: "WHU",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#7A263A",
      secondaryColor: "#1BB1E7",
      stadiumName: "London Bowl",
      stadiumCapacity: 62500,
      ticketPrice: 65,
      budget: 70000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 80, att: 81, mid: 80, def: 80 },
      keyPlayer: "Jarrod Bowen",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "whu_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 78, pot: 81, age: 24, nat: "NL", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 66, pas: 73, dri: 79, def: 82, phy: 75 } },
        { id: "whu_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 81, pot: 84, age: 27, nat: "NL", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 69, pas: 76, dri: 77, def: 85, phy: 82 } },
        { id: "whu_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 82, pot: 85, age: 28, nat: "NL", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 70, pas: 77, dri: 80, def: 86, phy: 80 } },
        { id: "whu_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 80, pot: 83, age: 28, nat: "DE", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 68, pas: 75, dri: 83, def: 84, phy: 76 } },
        { id: "whu_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 79, pot: 82, age: 22, nat: "EN", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 67, pas: 74, dri: 81, def: 83, phy: 75 } },
        { id: "whu_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 80, pot: 83, age: 32, nat: "FR", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 68, pas: 83, dri: 79, def: 60, phy: 78 } },
        { id: "whu_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 82, pot: 85, age: 31, nat: "BR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 70, pas: 85, dri: 84, def: 62, phy: 79 } },
        { id: "whu_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 78, pot: 81, age: 26, nat: "BR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 66, pas: 81, dri: 78, def: 58, phy: 80 } },
        { id: "whu_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 82, pot: 85, age: 31, nat: "FR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 85, pas: 77, dri: 82, def: 62, phy: 82 } },
        { id: "whu_10", num: 9, name: "Jarrod Bowen", pos: "FW", role: "ST", ovr: 84, pot: 87, age: 21, nat: "NL", wage: 184800, val: 75600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 87, pas: 79, dri: 88, def: 64, phy: 86 } },
        { id: "whu_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 82, pot: 85, age: 30, nat: "DE", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 85, pas: 77, dri: 79, def: 62, phy: 78 } },
        { id: "whu_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 77, pot: 80, age: 21, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 65, pas: 72, dri: 74, def: 81, phy: 80 } },
        { id: "whu_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 76, pot: 79, age: 24, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 64, pas: 71, dri: 81, def: 80, phy: 74 } },
        { id: "whu_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 75, pot: 78, age: 32, nat: "EN", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 63, pas: 78, dri: 80, def: 55, phy: 71 } },
        { id: "whu_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 77, pot: 80, age: 31, nat: "FR", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 80, pas: 72, dri: 76, def: 57, phy: 77 } }
      ]
    },
    {
      id: "ful",
      leagueId: "england_1",
      name: "Fulham Cottagers",
      shortName: "FUL",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#000000",
      secondaryColor: "#CC0000",
      stadiumName: "Craven Cottage",
      stadiumCapacity: 25700,
      ticketPrice: 65,
      budget: 50000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 78, att: 78, mid: 79, def: 78 },
      keyPlayer: "Raul Jimenez",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "ful_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 77, pot: 80, age: 31, nat: "FR", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 65, pas: 72, dri: 73, def: 81, phy: 75 } },
        { id: "ful_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 76, pot: 79, age: 23, nat: "BR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 64, pas: 71, dri: 77, def: 80, phy: 80 } },
        { id: "ful_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 80, pot: 83, age: 29, nat: "EN", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 68, pas: 75, dri: 76, def: 84, phy: 82 } },
        { id: "ful_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 80, pot: 83, age: 27, nat: "NL", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 68, pas: 75, dri: 82, def: 84, phy: 84 } },
        { id: "ful_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 80, pot: 83, age: 24, nat: "PT", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 68, pas: 75, dri: 80, def: 84, phy: 80 } },
        { id: "ful_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 76, pot: 79, age: 29, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 64, pas: 79, dri: 77, def: 56, phy: 75 } },
        { id: "ful_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 30, nat: "NL", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 65, pas: 80, dri: 77, def: 57, phy: 75 } },
        { id: "ful_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 80, pot: 83, age: 23, nat: "ES", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 68, pas: 83, dri: 83, def: 60, phy: 77 } },
        { id: "ful_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 78, pot: 81, age: 31, nat: "FR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 81, pas: 73, dri: 82, def: 58, phy: 77 } },
        { id: "ful_10", num: 9, name: "Raul Jimenez", pos: "FW", role: "ST", ovr: 82, pot: 85, age: 20, nat: "DE", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 85, pas: 77, dri: 78, def: 62, phy: 84 } },
        { id: "ful_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 77, pot: 80, age: 28, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 80, pas: 72, dri: 77, def: 57, phy: 80 } },
        { id: "ful_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 74, pot: 77, age: 22, nat: "ES", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 62, pas: 69, dri: 73, def: 78, phy: 76 } },
        { id: "ful_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 75, pot: 78, age: 23, nat: "PT", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 63, pas: 70, dri: 77, def: 79, phy: 78 } },
        { id: "ful_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 74, pot: 77, age: 20, nat: "DE", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 62, pas: 77, dri: 78, def: 54, phy: 73 } },
        { id: "ful_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 75, pot: 78, age: 25, nat: "FR", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 78, pas: 70, dri: 77, def: 55, phy: 77 } }
      ]
    },
    {
      id: "bre",
      leagueId: "england_1",
      name: "Brentford Bees",
      shortName: "BRE",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#E30613",
      secondaryColor: "#FBB800",
      stadiumName: "Gtech Stadium",
      stadiumCapacity: 17250,
      ticketPrice: 65,
      budget: 45000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 78, att: 80, mid: 78, def: 77 },
      keyPlayer: "Bryan Mbeumo",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "bre_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 76, pot: 79, age: 26, nat: "ES", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 64, pas: 71, dri: 77, def: 80, phy: 80 } },
        { id: "bre_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 76, pot: 79, age: 31, nat: "ES", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 64, pas: 71, dri: 78, def: 80, phy: 74 } },
        { id: "bre_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 76, pot: 79, age: 30, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 64, pas: 71, dri: 74, def: 80, phy: 71 } },
        { id: "bre_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 26, nat: "NL", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 65, pas: 72, dri: 82, def: 81, phy: 81 } },
        { id: "bre_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 78, pot: 81, age: 32, nat: "NL", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 66, pas: 73, dri: 82, def: 82, phy: 78 } },
        { id: "bre_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 77, pot: 80, age: 20, nat: "BR", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 65, pas: 80, dri: 78, def: 57, phy: 73 } },
        { id: "bre_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 32, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 65, pas: 80, dri: 73, def: 57, phy: 80 } },
        { id: "bre_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 78, pot: 81, age: 27, nat: "FR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 66, pas: 81, dri: 83, def: 58, phy: 80 } },
        { id: "bre_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 79, pot: 82, age: 28, nat: "PT", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 82, pas: 74, dri: 80, def: 59, phy: 83 } },
        { id: "bre_10", num: 9, name: "Bryan Mbeumo", pos: "FW", role: "ST", ovr: 82, pot: 85, age: 21, nat: "BR", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 85, pas: 77, dri: 86, def: 62, phy: 78 } },
        { id: "bre_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 76, pot: 79, age: 20, nat: "BR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 79, pas: 71, dri: 75, def: 56, phy: 77 } },
        { id: "bre_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 72, pot: 75, age: 28, nat: "NL", wage: 158400, val: 64800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 60, pas: 67, dri: 77, def: 76, phy: 74 } },
        { id: "bre_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 74, pot: 77, age: 27, nat: "NL", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 62, pas: 69, dri: 75, def: 78, phy: 74 } },
        { id: "bre_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 74, pot: 77, age: 23, nat: "ES", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 62, pas: 77, dri: 73, def: 54, phy: 69 } },
        { id: "bre_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 74, pot: 77, age: 23, nat: "ES", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 77, pas: 69, dri: 73, def: 54, phy: 76 } }
      ]
    },
    {
      id: "cry",
      leagueId: "england_1",
      name: "Crystal Eagles",
      shortName: "CRY",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#1B458F",
      secondaryColor: "#C4122E",
      stadiumName: "Selhurst Park",
      stadiumCapacity: 25480,
      ticketPrice: 65,
      budget: 48000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 78, att: 79, mid: 78, def: 78 },
      keyPlayer: "Eberechi Eze",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "cry_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 80, pot: 83, age: 30, nat: "DE", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 68, pas: 75, dri: 83, def: 84, phy: 75 } },
        { id: "cry_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 78, pot: 81, age: 28, nat: "FR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 66, pas: 73, dri: 74, def: 82, phy: 79 } },
        { id: "cry_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 21, nat: "PT", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 65, pas: 72, dri: 78, def: 81, phy: 75 } },
        { id: "cry_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 76, pot: 79, age: 22, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 64, pas: 71, dri: 81, def: 80, phy: 71 } },
        { id: "cry_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 80, pot: 83, age: 26, nat: "DE", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 68, pas: 75, dri: 83, def: 84, phy: 77 } },
        { id: "cry_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 78, pot: 81, age: 30, nat: "EN", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 66, pas: 81, dri: 75, def: 58, phy: 80 } },
        { id: "cry_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 76, pot: 79, age: 30, nat: "FR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 64, pas: 79, dri: 74, def: 56, phy: 74 } },
        { id: "cry_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 80, pot: 83, age: 29, nat: "ES", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 68, pas: 83, dri: 84, def: 60, phy: 79 } },
        { id: "cry_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 76, pot: 79, age: 32, nat: "ES", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 79, pas: 71, dri: 74, def: 56, phy: 78 } },
        { id: "cry_10", num: 9, name: "Eberechi Eze", pos: "FW", role: "ST", ovr: 82, pot: 85, age: 32, nat: "ES", wage: 180400, val: 73800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 85, pas: 77, dri: 86, def: 62, phy: 78 } },
        { id: "cry_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 76, pot: 79, age: 24, nat: "ES", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 79, pas: 71, dri: 80, def: 56, phy: 71 } },
        { id: "cry_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 75, pot: 78, age: 27, nat: "NL", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 63, pas: 70, dri: 79, def: 79, phy: 76 } },
        { id: "cry_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 75, pot: 78, age: 22, nat: "ES", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 63, pas: 70, dri: 75, def: 79, phy: 77 } },
        { id: "cry_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 73, pot: 76, age: 23, nat: "DE", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 61, pas: 76, dri: 71, def: 53, phy: 77 } },
        { id: "cry_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 75, pot: 78, age: 26, nat: "EN", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 78, pas: 70, dri: 73, def: 55, phy: 78 } }
      ]
    },
    {
      id: "bou",
      leagueId: "england_1",
      name: "Bournemouth Cherries",
      shortName: "BOU",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#DA291C",
      secondaryColor: "#000000",
      stadiumName: "Dean Court",
      stadiumCapacity: 11300,
      ticketPrice: 65,
      budget: 40000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 77, att: 78, mid: 77, def: 76 },
      keyPlayer: "Antoine Semenyo",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "bou_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 76, pot: 79, age: 27, nat: "EN", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 64, pas: 71, dri: 78, def: 80, phy: 77 } },
        { id: "bou_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 75, pot: 78, age: 23, nat: "DE", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 63, pas: 70, dri: 77, def: 79, phy: 74 } },
        { id: "bou_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 79, pot: 82, age: 28, nat: "ES", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 67, pas: 74, dri: 75, def: 83, phy: 74 } },
        { id: "bou_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 79, pot: 82, age: 30, nat: "EN", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 67, pas: 74, dri: 76, def: 83, phy: 75 } },
        { id: "bou_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 77, pot: 80, age: 29, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 65, pas: 72, dri: 79, def: 81, phy: 77 } },
        { id: "bou_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 76, pot: 79, age: 22, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 64, pas: 79, dri: 80, def: 56, phy: 80 } },
        { id: "bou_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 78, pot: 81, age: 23, nat: "FR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 66, pas: 81, dri: 76, def: 58, phy: 77 } },
        { id: "bou_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 77, pot: 80, age: 27, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 65, pas: 80, dri: 77, def: 57, phy: 77 } },
        { id: "bou_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 75, pot: 78, age: 20, nat: "ES", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 78, pas: 70, dri: 79, def: 55, phy: 74 } },
        { id: "bou_10", num: 9, name: "Antoine Semenyo", pos: "FW", role: "ST", ovr: 81, pot: 84, age: 25, nat: "FR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 84, pas: 76, dri: 85, def: 61, phy: 81 } },
        { id: "bou_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 76, pot: 79, age: 29, nat: "PT", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 79, pas: 71, dri: 78, def: 56, phy: 80 } },
        { id: "bou_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 72, pot: 75, age: 29, nat: "PT", wage: 158400, val: 64800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 60, pas: 67, dri: 71, def: 76, phy: 67 } },
        { id: "bou_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 74, pot: 77, age: 20, nat: "FR", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 62, pas: 69, dri: 75, def: 78, phy: 75 } },
        { id: "bou_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 73, pot: 76, age: 32, nat: "ES", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 61, pas: 76, dri: 77, def: 53, phy: 73 } },
        { id: "bou_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 71, pot: 74, age: 22, nat: "PT", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 74, pas: 66, dri: 76, def: 51, phy: 67 } }
      ]
    },
    {
      id: "wol",
      leagueId: "england_1",
      name: "Wolverhampton Wolves",
      shortName: "WOL",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#FDB913",
      secondaryColor: "#231F20",
      stadiumName: "Molineux Ground",
      stadiumCapacity: 32050,
      ticketPrice: 65,
      budget: 45000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 77, att: 78, mid: 77, def: 77 },
      keyPlayer: "Matheus Cunha",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "wol_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 77, pot: 80, age: 29, nat: "FR", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 65, pas: 72, dri: 75, def: 81, phy: 76 } },
        { id: "wol_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 76, pot: 79, age: 22, nat: "PT", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 64, pas: 71, dri: 76, def: 80, phy: 80 } },
        { id: "wol_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 79, pot: 82, age: 29, nat: "NL", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 67, pas: 74, dri: 75, def: 83, phy: 75 } },
        { id: "wol_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 76, pot: 79, age: 32, nat: "NL", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 64, pas: 71, dri: 80, def: 80, phy: 79 } },
        { id: "wol_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 77, pot: 80, age: 23, nat: "NL", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 65, pas: 72, dri: 82, def: 81, phy: 81 } },
        { id: "wol_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 77, pot: 80, age: 20, nat: "PT", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 65, pas: 80, dri: 78, def: 57, phy: 81 } },
        { id: "wol_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 28, nat: "NL", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 65, pas: 80, dri: 76, def: 57, phy: 73 } },
        { id: "wol_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 76, pot: 79, age: 28, nat: "ES", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 64, pas: 79, dri: 73, def: 56, phy: 75 } },
        { id: "wol_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 79, pot: 82, age: 23, nat: "BR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 82, pas: 74, dri: 79, def: 59, phy: 78 } },
        { id: "wol_10", num: 9, name: "Matheus Cunha", pos: "FW", role: "ST", ovr: 81, pot: 84, age: 27, nat: "EN", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 84, pas: 76, dri: 79, def: 61, phy: 76 } },
        { id: "wol_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 76, pot: 79, age: 21, nat: "BR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 79, pas: 71, dri: 74, def: 56, phy: 72 } },
        { id: "wol_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 74, pot: 77, age: 32, nat: "EN", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 62, pas: 69, dri: 73, def: 78, phy: 74 } },
        { id: "wol_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 32, nat: "PT", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 61, pas: 68, dri: 77, def: 77, phy: 74 } },
        { id: "wol_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 71, pot: 74, age: 25, nat: "BR", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 65, sho: 59, pas: 74, dri: 72, def: 51, phy: 66 } },
        { id: "wol_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 74, pot: 77, age: 25, nat: "BR", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 77, pas: 69, dri: 76, def: 54, phy: 69 } }
      ]
    },
    {
      id: "eve",
      leagueId: "england_1",
      name: "Everton Toffees",
      shortName: "EVE",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#003399",
      secondaryColor: "#FFFFFF",
      stadiumName: "Goodison Park",
      stadiumCapacity: 39570,
      ticketPrice: 65,
      budget: 42000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 77, att: 76, mid: 77, def: 78 },
      keyPlayer: "Dominic Calvert-Lewin",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "eve_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 78, pot: 81, age: 25, nat: "FR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 66, pas: 73, dri: 74, def: 82, phy: 76 } },
        { id: "eve_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 75, pot: 78, age: 28, nat: "PT", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 63, pas: 70, dri: 75, def: 79, phy: 72 } },
        { id: "eve_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 22, nat: "DE", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 65, pas: 72, dri: 78, def: 81, phy: 80 } },
        { id: "eve_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 22, nat: "BR", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 65, pas: 72, dri: 79, def: 81, phy: 78 } },
        { id: "eve_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 79, pot: 82, age: 32, nat: "NL", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 67, pas: 74, dri: 77, def: 83, phy: 77 } },
        { id: "eve_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 76, pot: 79, age: 24, nat: "BR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 64, pas: 79, dri: 81, def: 56, phy: 79 } },
        { id: "eve_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 32, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 65, pas: 80, dri: 82, def: 57, phy: 72 } },
        { id: "eve_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 75, pot: 78, age: 26, nat: "ES", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 63, pas: 78, dri: 80, def: 55, phy: 75 } },
        { id: "eve_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 79, pot: 82, age: 21, nat: "EN", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 84, sho: 82, pas: 74, dri: 83, def: 59, phy: 82 } },
        { id: "eve_10", num: 9, name: "Dominic Calvert-Lewin", pos: "FW", role: "ST", ovr: 81, pot: 84, age: 28, nat: "PT", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 84, pas: 76, dri: 86, def: 61, phy: 83 } },
        { id: "eve_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 75, pot: 78, age: 32, nat: "DE", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 78, pas: 70, dri: 76, def: 55, phy: 79 } },
        { id: "eve_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 73, pot: 76, age: 20, nat: "EN", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 61, pas: 68, dri: 71, def: 77, phy: 72 } },
        { id: "eve_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 72, pot: 75, age: 23, nat: "FR", wage: 158400, val: 64800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 60, pas: 67, dri: 68, def: 76, phy: 71 } },
        { id: "eve_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 71, pot: 74, age: 25, nat: "EN", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 65, sho: 59, pas: 74, dri: 67, def: 51, phy: 75 } },
        { id: "eve_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 73, pot: 76, age: 28, nat: "BR", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 76, pas: 68, dri: 73, def: 53, phy: 68 } }
      ]
    },
    {
      id: "nfo",
      leagueId: "england_1",
      name: "Nottingham Forest",
      shortName: "NFO",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#DD0000",
      secondaryColor: "#FFFFFF",
      stadiumName: "City Ground",
      stadiumCapacity: 30440,
      ticketPrice: 65,
      budget: 48000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 77, att: 78, mid: 78, def: 76 },
      keyPlayer: "Morgan Gibbs-White",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "nfo_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 75, pot: 78, age: 23, nat: "BR", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 63, pas: 70, dri: 71, def: 79, phy: 72 } },
        { id: "nfo_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 77, pot: 80, age: 32, nat: "FR", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 65, pas: 72, dri: 76, def: 81, phy: 79 } },
        { id: "nfo_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 78, pot: 81, age: 20, nat: "BR", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 66, pas: 73, dri: 81, def: 82, phy: 81 } },
        { id: "nfo_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 21, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 65, pas: 72, dri: 75, def: 81, phy: 78 } },
        { id: "nfo_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 76, pot: 79, age: 29, nat: "NL", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 64, pas: 71, dri: 79, def: 80, phy: 78 } },
        { id: "nfo_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 79, pot: 82, age: 23, nat: "PT", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 85, sho: 67, pas: 82, dri: 82, def: 59, phy: 76 } },
        { id: "nfo_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 78, pot: 81, age: 30, nat: "PT", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 66, pas: 81, dri: 80, def: 58, phy: 74 } },
        { id: "nfo_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 79, pot: 82, age: 25, nat: "FR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 67, pas: 82, dri: 78, def: 59, phy: 78 } },
        { id: "nfo_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 78, pot: 81, age: 28, nat: "PT", wage: 171600, val: 70200000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 83, sho: 81, pas: 73, dri: 77, def: 58, phy: 76 } },
        { id: "nfo_10", num: 9, name: "Morgan Gibbs-White", pos: "FW", role: "ST", ovr: 81, pot: 84, age: 31, nat: "BR", wage: 178200, val: 72900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 84, pas: 76, dri: 84, def: 61, phy: 85 } },
        { id: "nfo_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 76, pot: 79, age: 24, nat: "FR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 79, pas: 71, dri: 76, def: 56, phy: 72 } },
        { id: "nfo_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 72, pot: 75, age: 28, nat: "PT", wage: 158400, val: 64800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 60, pas: 67, dri: 73, def: 76, phy: 68 } },
        { id: "nfo_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 71, pot: 74, age: 32, nat: "ES", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 59, pas: 66, dri: 72, def: 75, phy: 75 } },
        { id: "nfo_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 71, pot: 74, age: 30, nat: "BR", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 59, pas: 74, dri: 73, def: 51, phy: 72 } },
        { id: "nfo_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 73, pot: 76, age: 31, nat: "FR", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 76, pas: 68, dri: 73, def: 53, phy: 69 } }
      ]
    },
    {
      id: "lei",
      leagueId: "england_1",
      name: "Leicester Foxes",
      shortName: "LEI",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#003090",
      secondaryColor: "#FDBE11",
      stadiumName: "King Power Arena",
      stadiumCapacity: 32260,
      ticketPrice: 65,
      budget: 38000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 76, att: 77, mid: 76, def: 75 },
      keyPlayer: "Jamie Vardy",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "lei_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 76, pot: 79, age: 24, nat: "PT", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 64, pas: 71, dri: 78, def: 80, phy: 73 } },
        { id: "lei_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 77, pot: 80, age: 23, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 65, pas: 72, dri: 74, def: 81, phy: 74 } },
        { id: "lei_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 76, pot: 79, age: 28, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 64, pas: 71, dri: 74, def: 80, phy: 72 } },
        { id: "lei_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 75, pot: 78, age: 25, nat: "FR", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 63, pas: 70, dri: 72, def: 79, phy: 77 } },
        { id: "lei_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 77, pot: 80, age: 26, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 65, pas: 72, dri: 81, def: 81, phy: 74 } },
        { id: "lei_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 76, pot: 79, age: 24, nat: "DE", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 64, pas: 79, dri: 74, def: 56, phy: 78 } },
        { id: "lei_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 74, pot: 77, age: 28, nat: "BR", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 62, pas: 77, dri: 76, def: 54, phy: 70 } },
        { id: "lei_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 77, pot: 80, age: 20, nat: "NL", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 65, pas: 80, dri: 74, def: 57, phy: 77 } },
        { id: "lei_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 75, pot: 78, age: 20, nat: "NL", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 78, pas: 70, dri: 71, def: 55, phy: 73 } },
        { id: "lei_10", num: 9, name: "Jamie Vardy", pos: "FW", role: "ST", ovr: 80, pot: 83, age: 22, nat: "FR", wage: 176000, val: 72000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 83, pas: 75, dri: 82, def: 60, phy: 78 } },
        { id: "lei_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 75, pot: 78, age: 30, nat: "ES", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 78, pas: 70, dri: 73, def: 55, phy: 75 } },
        { id: "lei_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 70, pot: 73, age: 30, nat: "EN", wage: 154000, val: 63000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 58, pas: 65, dri: 72, def: 74, phy: 73 } },
        { id: "lei_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 25, nat: "NL", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 61, pas: 68, dri: 77, def: 77, phy: 72 } },
        { id: "lei_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 72, pot: 75, age: 20, nat: "EN", wage: 158400, val: 64800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 60, pas: 75, dri: 77, def: 52, phy: 72 } },
        { id: "lei_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 70, pot: 73, age: 27, nat: "BR", wage: 154000, val: 63000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 73, pas: 65, dri: 66, def: 50, phy: 68 } }
      ]
    },
    {
      id: "ips",
      leagueId: "england_1",
      name: "Ipswich Blues",
      shortName: "IPS",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#003399",
      secondaryColor: "#E21A22",
      stadiumName: "Portman Road",
      stadiumCapacity: 29670,
      ticketPrice: 65,
      budget: 32000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 75, att: 76, mid: 75, def: 74 },
      keyPlayer: "Liam Delap",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "ips_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 75, pot: 78, age: 24, nat: "NL", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 63, pas: 70, dri: 74, def: 79, phy: 72 } },
        { id: "ips_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 77, pot: 80, age: 27, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 65, pas: 72, dri: 75, def: 81, phy: 79 } },
        { id: "ips_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 77, pot: 80, age: 24, nat: "DE", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 65, pas: 72, dri: 74, def: 81, phy: 74 } },
        { id: "ips_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 22, nat: "ES", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 61, pas: 68, dri: 73, def: 77, phy: 75 } },
        { id: "ips_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 77, pot: 80, age: 30, nat: "DE", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 65, pas: 72, dri: 80, def: 81, phy: 79 } },
        { id: "ips_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 74, pot: 77, age: 26, nat: "PT", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 62, pas: 77, dri: 76, def: 54, phy: 73 } },
        { id: "ips_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 77, pot: 80, age: 25, nat: "EN", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 65, pas: 80, dri: 79, def: 57, phy: 80 } },
        { id: "ips_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 77, pot: 80, age: 28, nat: "ES", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 65, pas: 80, dri: 80, def: 57, phy: 73 } },
        { id: "ips_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 75, pot: 78, age: 28, nat: "BR", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 78, pas: 70, dri: 79, def: 55, phy: 70 } },
        { id: "ips_10", num: 9, name: "Liam Delap", pos: "FW", role: "ST", ovr: 79, pot: 82, age: 32, nat: "EN", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 82, pas: 74, dri: 79, def: 59, phy: 77 } },
        { id: "ips_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 76, pot: 79, age: 22, nat: "PT", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 79, pas: 71, dri: 80, def: 56, phy: 71 } },
        { id: "ips_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 72, pot: 75, age: 22, nat: "EN", wage: 158400, val: 64800000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 60, pas: 67, dri: 73, def: 76, phy: 75 } },
        { id: "ips_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 69, pot: 72, age: 25, nat: "NL", wage: 151800, val: 62100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 57, pas: 64, dri: 72, def: 73, phy: 69 } },
        { id: "ips_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 70, pot: 73, age: 30, nat: "DE", wage: 154000, val: 63000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 64, sho: 58, pas: 73, dri: 69, def: 50, phy: 74 } },
        { id: "ips_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 71, pot: 74, age: 30, nat: "BR", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 74, pas: 66, dri: 68, def: 51, phy: 70 } }
      ]
    },
    {
      id: "sou",
      leagueId: "england_1",
      name: "Southampton Saints",
      shortName: "SOU",
      tierTag: "Trụ hạng",
      tierClass: "relegation",
      primaryColor: "#D71920",
      secondaryColor: "#130C0E",
      stadiumName: "St Mary's",
      stadiumCapacity: 32380,
      ticketPrice: 65,
      budget: 35000000,
      wageBudget: 4000000,
      reputation: 85,
      power: { ovr: 75, att: 75, mid: 75, def: 75 },
      keyPlayer: "Adam Armstrong",
      infra: { stadium: 4, training: 4, youth: 4, medical: 4, commercial: 4 },
      players: [
        { id: "sou_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 74, pot: 77, age: 24, nat: "BR", wage: 162800, val: 66600000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 62, pas: 69, dri: 73, def: 78, phy: 70 } },
        { id: "sou_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 77, pot: 80, age: 29, nat: "PT", wage: 169400, val: 69300000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 65, pas: 72, dri: 75, def: 81, phy: 76 } },
        { id: "sou_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 20, nat: "PT", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 61, pas: 68, dri: 70, def: 77, phy: 77 } },
        { id: "sou_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 30, nat: "DE", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 61, pas: 68, dri: 74, def: 77, phy: 69 } },
        { id: "sou_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 76, pot: 79, age: 29, nat: "PT", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 64, pas: 71, dri: 79, def: 80, phy: 77 } },
        { id: "sou_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 76, pot: 79, age: 21, nat: "FR", wage: 167200, val: 68400000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 64, pas: 79, dri: 79, def: 56, phy: 78 } },
        { id: "sou_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 75, pot: 78, age: 32, nat: "BR", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 63, pas: 78, dri: 73, def: 55, phy: 77 } },
        { id: "sou_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 75, pot: 78, age: 32, nat: "EN", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 63, pas: 78, dri: 75, def: 55, phy: 78 } },
        { id: "sou_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 75, pot: 78, age: 25, nat: "BR", wage: 165000, val: 67500000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 78, pas: 70, dri: 72, def: 55, phy: 79 } },
        { id: "sou_10", num: 9, name: "Adam Armstrong", pos: "FW", role: "ST", ovr: 79, pot: 82, age: 24, nat: "BR", wage: 173800, val: 71100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 82, pas: 74, dri: 80, def: 59, phy: 79 } },
        { id: "sou_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 73, pot: 76, age: 29, nat: "PT", wage: 160600, val: 65700000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 76, pas: 68, dri: 72, def: 53, phy: 72 } },
        { id: "sou_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 71, pot: 74, age: 23, nat: "NL", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 59, pas: 66, dri: 72, def: 75, phy: 73 } },
        { id: "sou_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 69, pot: 72, age: 20, nat: "NL", wage: 151800, val: 62100000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 57, pas: 64, dri: 66, def: 73, phy: 71 } },
        { id: "sou_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 70, pot: 73, age: 25, nat: "EN", wage: 154000, val: 63000000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 58, pas: 73, dri: 68, def: 50, phy: 72 } },
        { id: "sou_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 71, pot: 74, age: 21, nat: "ES", wage: 156200, val: 63900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 74, pas: 66, dri: 70, def: 51, phy: 71 } }
      ]
    },
    {
      id: "hanoi",
      leagueId: "vietnam_1",
      name: "Hà Nội FC",
      shortName: "HAN",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#5B2C83",
      secondaryColor: "#FDB913",
      stadiumName: "Sân Hàng Đẫy",
      stadiumCapacity: 22500,
      ticketPrice: 15,
      budget: 15000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 73, att: 74, mid: 74, def: 72 },
      keyPlayer: "Nguyễn Văn Quyết",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "hanoi_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 74, pot: 77, age: 24, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 62, pas: 69, dri: 71, def: 78, phy: 71 } },
        { id: "hanoi_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 74, pot: 77, age: 25, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 62, pas: 69, dri: 74, def: 78, phy: 77 } },
        { id: "hanoi_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 72, pot: 75, age: 32, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 60, pas: 67, dri: 70, def: 76, phy: 71 } },
        { id: "hanoi_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 74, pot: 77, age: 28, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 62, pas: 69, dri: 70, def: 78, phy: 74 } },
        { id: "hanoi_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 71, pot: 74, age: 32, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 59, pas: 66, dri: 69, def: 75, phy: 70 } },
        { id: "hanoi_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 75, pot: 78, age: 31, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 63, pas: 78, dri: 72, def: 55, phy: 74 } },
        { id: "hanoi_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 74, pot: 77, age: 20, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 62, pas: 77, dri: 74, def: 54, phy: 70 } },
        { id: "hanoi_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 75, pot: 78, age: 32, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 63, pas: 78, dri: 71, def: 55, phy: 78 } },
        { id: "hanoi_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 71, pot: 74, age: 25, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 74, pas: 66, dri: 76, def: 51, phy: 69 } },
        { id: "hanoi_10", num: 9, name: "Nguyễn Văn Quyết", pos: "FW", role: "ST", ovr: 77, pot: 80, age: 32, nat: "VN", wage: 7700, val: 924000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 82, sho: 80, pas: 72, dri: 81, def: 57, phy: 78 } },
        { id: "hanoi_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 74, pot: 77, age: 28, nat: "BR", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 77, pas: 69, dri: 71, def: 54, phy: 69 } },
        { id: "hanoi_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 69, pot: 72, age: 26, nat: "BR", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 57, pas: 64, dri: 68, def: 73, phy: 72 } },
        { id: "hanoi_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 68, pot: 71, age: 20, nat: "VN", wage: 6800, val: 816000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 56, pas: 63, dri: 67, def: 72, phy: 68 } },
        { id: "hanoi_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 69, pot: 72, age: 20, nat: "BR", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 57, pas: 72, dri: 66, def: 49, phy: 71 } },
        { id: "hanoi_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 67, pot: 70, age: 32, nat: "VN", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 70, pas: 62, dri: 72, def: 47, phy: 66 } }
      ]
    },
    {
      id: "namdinh",
      leagueId: "vietnam_1",
      name: "Thép Xanh Nam Định",
      shortName: "NDI",
      tierTag: "Ông lớn",
      tierClass: "giant",
      primaryColor: "#FFD200",
      secondaryColor: "#0055A5",
      stadiumName: "Sân Thiên Trường",
      stadiumCapacity: 30000,
      ticketPrice: 15,
      budget: 18000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 74, att: 78, mid: 74, def: 73 },
      keyPlayer: "Nguyễn Xuân Son",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "namdinh_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 74, pot: 77, age: 22, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 62, pas: 69, dri: 76, def: 78, phy: 75 } },
        { id: "namdinh_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 72, pot: 75, age: 25, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 60, pas: 67, dri: 69, def: 76, phy: 72 } },
        { id: "namdinh_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 27, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 61, pas: 68, dri: 78, def: 77, phy: 70 } },
        { id: "namdinh_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 74, pot: 77, age: 24, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 62, pas: 69, dri: 76, def: 78, phy: 70 } },
        { id: "namdinh_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 75, pot: 78, age: 29, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 63, pas: 70, dri: 80, def: 79, phy: 78 } },
        { id: "namdinh_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 72, pot: 75, age: 32, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 60, pas: 75, dri: 77, def: 52, phy: 68 } },
        { id: "namdinh_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 72, pot: 75, age: 27, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 60, pas: 75, dri: 72, def: 52, phy: 71 } },
        { id: "namdinh_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 72, pot: 75, age: 31, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 60, pas: 75, dri: 69, def: 52, phy: 73 } },
        { id: "namdinh_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 74, pot: 77, age: 20, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 77, pas: 69, dri: 72, def: 54, phy: 74 } },
        { id: "namdinh_10", num: 9, name: "Nguyễn Xuân Son", pos: "FW", role: "ST", ovr: 78, pot: 81, age: 24, nat: "VN", wage: 7800, val: 936000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 79, sho: 81, pas: 73, dri: 81, def: 58, phy: 77 } },
        { id: "namdinh_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 73, pot: 76, age: 30, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 76, pas: 68, dri: 75, def: 53, phy: 68 } },
        { id: "namdinh_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 70, pot: 73, age: 20, nat: "BR", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 58, pas: 65, dri: 72, def: 74, phy: 72 } },
        { id: "namdinh_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 71, pot: 74, age: 22, nat: "BR", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 59, pas: 66, dri: 73, def: 75, phy: 70 } },
        { id: "namdinh_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 70, pot: 73, age: 29, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 58, pas: 73, dri: 69, def: 50, phy: 73 } },
        { id: "namdinh_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 70, pot: 73, age: 32, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 73, pas: 65, dri: 68, def: 50, phy: 71 } }
      ]
    },
    {
      id: "cahn",
      leagueId: "vietnam_1",
      name: "Công An Hà Nội",
      shortName: "CAH",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#DC241F",
      secondaryColor: "#FEE100",
      stadiumName: "Sân Hàng Đẫy",
      stadiumCapacity: 22500,
      ticketPrice: 15,
      budget: 16000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 74, att: 75, mid: 74, def: 73 },
      keyPlayer: "Nguyễn Quang Hải",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "cahn_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 75, pot: 78, age: 22, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 63, pas: 70, dri: 75, def: 79, phy: 73 } },
        { id: "cahn_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 76, pot: 79, age: 23, nat: "VN", wage: 7600, val: 912000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 64, pas: 71, dri: 78, def: 80, phy: 73 } },
        { id: "cahn_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 72, pot: 75, age: 24, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 60, pas: 67, dri: 68, def: 76, phy: 70 } },
        { id: "cahn_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 75, pot: 78, age: 21, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 63, pas: 70, dri: 72, def: 79, phy: 77 } },
        { id: "cahn_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 76, pot: 79, age: 32, nat: "VN", wage: 7600, val: 912000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 64, pas: 71, dri: 81, def: 80, phy: 73 } },
        { id: "cahn_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 76, pot: 79, age: 23, nat: "VN", wage: 7600, val: 912000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 64, pas: 79, dri: 76, def: 56, phy: 78 } },
        { id: "cahn_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 74, pot: 77, age: 28, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 62, pas: 77, dri: 75, def: 54, phy: 77 } },
        { id: "cahn_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 75, pot: 78, age: 21, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 63, pas: 78, dri: 74, def: 55, phy: 76 } },
        { id: "cahn_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 73, pot: 76, age: 27, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 76, pas: 68, dri: 78, def: 53, phy: 72 } },
        { id: "cahn_10", num: 9, name: "Nguyễn Quang Hải", pos: "FW", role: "ST", ovr: 78, pot: 81, age: 24, nat: "BR", wage: 7800, val: 936000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 81, pas: 73, dri: 74, def: 58, phy: 82 } },
        { id: "cahn_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 75, pot: 78, age: 22, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 78, pas: 70, dri: 74, def: 55, phy: 70 } },
        { id: "cahn_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 71, pot: 74, age: 25, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 59, pas: 66, dri: 69, def: 75, phy: 69 } },
        { id: "cahn_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 69, pot: 72, age: 22, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 57, pas: 64, dri: 73, def: 73, phy: 66 } },
        { id: "cahn_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 70, pot: 73, age: 21, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 58, pas: 73, dri: 67, def: 50, phy: 69 } },
        { id: "cahn_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 68, pot: 71, age: 25, nat: "VN", wage: 6800, val: 816000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 71, pas: 63, dri: 68, def: 48, phy: 64 } }
      ]
    },
    {
      id: "viettel",
      leagueId: "vietnam_1",
      name: "Thể Công Viettel",
      shortName: "THE",
      tierTag: "Ứng viên",
      tierClass: "contender",
      primaryColor: "#BE1E2D",
      secondaryColor: "#FFFFFF",
      stadiumName: "Sân Mỹ Đình",
      stadiumCapacity: 40000,
      ticketPrice: 15,
      budget: 14000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 73, att: 73, mid: 74, def: 73 },
      keyPlayer: "Nguyễn Hoàng Đức",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "viettel_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 73, pot: 76, age: 20, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 61, pas: 68, dri: 70, def: 77, phy: 72 } },
        { id: "viettel_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 74, pot: 77, age: 31, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 62, pas: 69, dri: 71, def: 78, phy: 69 } },
        { id: "viettel_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 72, pot: 75, age: 29, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 60, pas: 67, dri: 75, def: 76, phy: 74 } },
        { id: "viettel_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 74, pot: 77, age: 21, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 62, pas: 69, dri: 73, def: 78, phy: 73 } },
        { id: "viettel_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 72, pot: 75, age: 27, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 60, pas: 67, dri: 74, def: 76, phy: 74 } },
        { id: "viettel_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 73, pot: 76, age: 30, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 61, pas: 76, dri: 71, def: 53, phy: 68 } },
        { id: "viettel_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 75, pot: 78, age: 25, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 63, pas: 78, dri: 75, def: 55, phy: 74 } },
        { id: "viettel_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 75, pot: 78, age: 32, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 63, pas: 78, dri: 72, def: 55, phy: 78 } },
        { id: "viettel_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 71, pot: 74, age: 32, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 74, pas: 66, dri: 75, def: 51, phy: 75 } },
        { id: "viettel_10", num: 9, name: "Nguyễn Hoàng Đức", pos: "FW", role: "ST", ovr: 77, pot: 80, age: 25, nat: "VN", wage: 7700, val: 924000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 80, pas: 72, dri: 74, def: 57, phy: 72 } },
        { id: "viettel_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 72, pot: 75, age: 30, nat: "BR", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 75, pas: 67, dri: 71, def: 52, phy: 73 } },
        { id: "viettel_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 67, pot: 70, age: 24, nat: "BR", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 61, sho: 55, pas: 62, dri: 69, def: 71, phy: 65 } },
        { id: "viettel_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 67, pot: 70, age: 22, nat: "BR", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 63, sho: 55, pas: 62, dri: 72, def: 71, phy: 63 } },
        { id: "viettel_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 69, pot: 72, age: 21, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 57, pas: 72, dri: 66, def: 49, phy: 70 } },
        { id: "viettel_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 67, pot: 70, age: 22, nat: "VN", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 61, sho: 70, pas: 62, dri: 67, def: 47, phy: 68 } }
      ]
    },
    {
      id: "hagl",
      leagueId: "vietnam_1",
      name: "Hoàng Anh Gia Lai",
      shortName: "HAG",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#00529C",
      secondaryColor: "#FFFFFF",
      stadiumName: "Sân Pleiku",
      stadiumCapacity: 12000,
      ticketPrice: 15,
      budget: 9000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 71, att: 72, mid: 71, def: 70 },
      keyPlayer: "Châu Ngọc Quang",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "hagl_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 69, pot: 72, age: 30, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 57, pas: 64, dri: 71, def: 73, phy: 70 } },
        { id: "hagl_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 72, pot: 75, age: 22, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 77, sho: 60, pas: 67, dri: 69, def: 76, phy: 74 } },
        { id: "hagl_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 20, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 61, pas: 68, dri: 78, def: 77, phy: 75 } },
        { id: "hagl_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 73, pot: 76, age: 20, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 61, pas: 68, dri: 70, def: 77, phy: 74 } },
        { id: "hagl_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 70, pot: 73, age: 27, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 58, pas: 65, dri: 66, def: 74, phy: 74 } },
        { id: "hagl_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 70, pot: 73, age: 26, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 58, pas: 73, dri: 73, def: 50, phy: 68 } },
        { id: "hagl_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 69, pot: 72, age: 21, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 57, pas: 72, dri: 71, def: 49, phy: 69 } },
        { id: "hagl_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 69, pot: 72, age: 25, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 57, pas: 72, dri: 65, def: 49, phy: 65 } },
        { id: "hagl_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 69, pot: 72, age: 23, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 72, pas: 64, dri: 67, def: 49, phy: 64 } },
        { id: "hagl_10", num: 9, name: "Châu Ngọc Quang", pos: "FW", role: "ST", ovr: 75, pot: 78, age: 29, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 78, pas: 70, dri: 78, def: 55, phy: 76 } },
        { id: "hagl_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 69, pot: 72, age: 22, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 72, pas: 64, dri: 66, def: 49, phy: 73 } },
        { id: "hagl_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 65, pot: 68, age: 30, nat: "VN", wage: 6500, val: 780000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 60, sho: 53, pas: 60, dri: 66, def: 69, phy: 61 } },
        { id: "hagl_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 67, pot: 70, age: 24, nat: "BR", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 55, pas: 62, dri: 70, def: 71, phy: 71 } },
        { id: "hagl_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 65, pot: 68, age: 21, nat: "VN", wage: 6500, val: 780000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 62, sho: 53, pas: 68, dri: 61, def: 45, phy: 61 } },
        { id: "hagl_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 67, pot: 70, age: 22, nat: "VN", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 70, pas: 62, dri: 70, def: 47, phy: 64 } }
      ]
    },
    {
      id: "binhduong",
      leagueId: "vietnam_1",
      name: "Becamex Bình Dương",
      shortName: "BDU",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#173F70",
      secondaryColor: "#009944",
      stadiumName: "Sân Gò Đậu",
      stadiumCapacity: 18250,
      ticketPrice: 15,
      budget: 11000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 72, att: 74, mid: 72, def: 71 },
      keyPlayer: "Nguyễn Tiến Linh",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "binhduong_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 71, pot: 74, age: 28, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 59, pas: 66, dri: 72, def: 75, phy: 70 } },
        { id: "binhduong_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 72, pot: 75, age: 26, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 60, pas: 67, dri: 74, def: 76, phy: 74 } },
        { id: "binhduong_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 72, pot: 75, age: 21, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 60, pas: 67, dri: 75, def: 76, phy: 67 } },
        { id: "binhduong_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 72, pot: 75, age: 24, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 60, pas: 67, dri: 71, def: 76, phy: 72 } },
        { id: "binhduong_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 73, pot: 76, age: 25, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 61, pas: 68, dri: 72, def: 77, phy: 77 } },
        { id: "binhduong_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 74, pot: 77, age: 27, nat: "VN", wage: 7400, val: 888000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 62, pas: 77, dri: 77, def: 54, phy: 78 } },
        { id: "binhduong_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 73, pot: 76, age: 29, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 61, pas: 76, dri: 75, def: 53, phy: 71 } },
        { id: "binhduong_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 71, pot: 74, age: 28, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 59, pas: 74, dri: 67, def: 51, phy: 73 } },
        { id: "binhduong_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 70, pot: 73, age: 32, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 73, pas: 65, dri: 73, def: 50, phy: 70 } },
        { id: "binhduong_10", num: 9, name: "Nguyễn Tiến Linh", pos: "FW", role: "ST", ovr: 76, pot: 79, age: 26, nat: "BR", wage: 7600, val: 912000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 80, sho: 79, pas: 71, dri: 74, def: 56, phy: 78 } },
        { id: "binhduong_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 70, pot: 73, age: 20, nat: "BR", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 73, pas: 65, dri: 72, def: 50, phy: 74 } },
        { id: "binhduong_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 69, pot: 72, age: 21, nat: "BR", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 57, pas: 64, dri: 74, def: 73, phy: 67 } },
        { id: "binhduong_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 68, pot: 71, age: 22, nat: "BR", wage: 6800, val: 816000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 63, sho: 56, pas: 63, dri: 66, def: 72, phy: 67 } },
        { id: "binhduong_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 67, pot: 70, age: 24, nat: "VN", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 64, sho: 55, pas: 70, dri: 70, def: 47, phy: 68 } },
        { id: "binhduong_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 69, pot: 72, age: 29, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 72, pas: 64, dri: 72, def: 49, phy: 64 } }
      ]
    },
    {
      id: "haiphong",
      leagueId: "vietnam_1",
      name: "Hải Phòng FC",
      shortName: "HAP",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#ED1C24",
      secondaryColor: "#FFFFFF",
      stadiumName: "Sân Lạch Tray",
      stadiumCapacity: 28000,
      ticketPrice: 15,
      budget: 10000000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 71, att: 72, mid: 71, def: 71 },
      keyPlayer: "Lucao do Break",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "haiphong_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 69, pot: 72, age: 25, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 57, pas: 64, dri: 67, def: 73, phy: 73 } },
        { id: "haiphong_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 73, pot: 76, age: 27, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 61, pas: 68, dri: 74, def: 77, phy: 76 } },
        { id: "haiphong_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 70, pot: 73, age: 22, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 58, pas: 65, dri: 74, def: 74, phy: 65 } },
        { id: "haiphong_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 70, pot: 73, age: 23, nat: "VN", wage: 7000, val: 840000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 58, pas: 65, dri: 67, def: 74, phy: 69 } },
        { id: "haiphong_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 69, pot: 72, age: 22, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 74, sho: 57, pas: 64, dri: 69, def: 73, phy: 66 } },
        { id: "haiphong_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 72, pot: 75, age: 22, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 76, sho: 60, pas: 75, dri: 70, def: 52, phy: 68 } },
        { id: "haiphong_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 73, pot: 76, age: 31, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 61, pas: 76, dri: 71, def: 53, phy: 74 } },
        { id: "haiphong_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 72, pot: 75, age: 26, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 66, sho: 60, pas: 75, dri: 75, def: 52, phy: 67 } },
        { id: "haiphong_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 71, pot: 74, age: 22, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 74, pas: 66, dri: 71, def: 51, phy: 71 } },
        { id: "haiphong_10", num: 9, name: "Lucao do Break", pos: "FW", role: "ST", ovr: 75, pot: 78, age: 30, nat: "BR", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 81, sho: 78, pas: 70, dri: 77, def: 55, phy: 78 } },
        { id: "haiphong_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 72, pot: 75, age: 22, nat: "VN", wage: 7200, val: 864000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 75, pas: 67, dri: 73, def: 52, phy: 67 } },
        { id: "haiphong_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 66, pot: 69, age: 25, nat: "BR", wage: 6600, val: 792000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 64, sho: 54, pas: 61, dri: 63, def: 70, phy: 65 } },
        { id: "haiphong_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 67, pot: 70, age: 24, nat: "VN", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 61, sho: 55, pas: 62, dri: 68, def: 71, phy: 71 } },
        { id: "haiphong_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 65, pot: 68, age: 24, nat: "BR", wage: 6500, val: 780000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 64, sho: 53, pas: 68, dri: 61, def: 45, phy: 65 } },
        { id: "haiphong_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 68, pot: 71, age: 22, nat: "VN", wage: 6800, val: 816000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 71, pas: 63, dri: 70, def: 48, phy: 68 } }
      ]
    },
    {
      id: "thanhhoa",
      leagueId: "vietnam_1",
      name: "Đông Á Thanh Hóa",
      shortName: "THO",
      tierTag: "Giữa bảng",
      tierClass: "midtable",
      primaryColor: "#FED100",
      secondaryColor: "#005A9C",
      stadiumName: "Sân Thanh Hóa",
      stadiumCapacity: 14000,
      ticketPrice: 15,
      budget: 9500000,
      wageBudget: 150000,
      reputation: 72,
      power: { ovr: 71, att: 73, mid: 71, def: 70 },
      keyPlayer: "Rimario Gordon",
      infra: { stadium: 3, training: 3, youth: 3, medical: 3, commercial: 3 },
      players: [
        { id: "thanhhoa_1", num: 1, name: "Thủ môn 1 (GK)", pos: "GK", role: "GK", ovr: 73, pot: 76, age: 31, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 61, pas: 68, dri: 77, def: 77, phy: 70 } },
        { id: "thanhhoa_2", num: 3, name: "Hậu vệ trái (DF)", pos: "DF", role: "LB", ovr: 71, pot: 74, age: 32, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 73, sho: 59, pas: 66, dri: 70, def: 75, phy: 73 } },
        { id: "thanhhoa_3", num: 4, name: "Trung vệ 1 (DF)", pos: "DF", role: "CB", ovr: 69, pot: 72, age: 27, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 57, pas: 64, dri: 65, def: 73, phy: 66 } },
        { id: "thanhhoa_4", num: 5, name: "Trung vệ 2 (DF)", pos: "DF", role: "CB", ovr: 71, pot: 74, age: 26, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 59, pas: 66, dri: 67, def: 75, phy: 71 } },
        { id: "thanhhoa_5", num: 2, name: "Hậu vệ phải (DF)", pos: "DF", role: "RB", ovr: 73, pot: 76, age: 31, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 61, pas: 68, dri: 72, def: 77, phy: 72 } },
        { id: "thanhhoa_6", num: 6, name: "Tiền vệ trụ (MF)", pos: "MF", role: "DM", ovr: 71, pot: 74, age: 26, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 68, sho: 59, pas: 74, dri: 72, def: 51, phy: 73 } },
        { id: "thanhhoa_7", num: 8, name: "Tiền vệ trung tâm 1 (MF)", pos: "MF", role: "CM", ovr: 71, pot: 74, age: 27, nat: "VN", wage: 7100, val: 852000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 65, sho: 59, pas: 74, dri: 71, def: 51, phy: 75 } },
        { id: "thanhhoa_8", num: 10, name: "Tiền vệ công (MF)", pos: "MF", role: "AM", ovr: 73, pot: 76, age: 21, nat: "VN", wage: 7300, val: 876000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 78, sho: 61, pas: 76, dri: 69, def: 53, phy: 70 } },
        { id: "thanhhoa_9", num: 11, name: "Tiền đạo cánh trái (FW)", pos: "FW", role: "LW", ovr: 69, pot: 72, age: 28, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 69, sho: 72, pas: 64, dri: 74, def: 49, phy: 70 } },
        { id: "thanhhoa_10", num: 9, name: "Rimario Gordon", pos: "FW", role: "ST", ovr: 75, pot: 78, age: 23, nat: "VN", wage: 7500, val: 900000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 75, sho: 78, pas: 70, dri: 72, def: 55, phy: 75 } },
        { id: "thanhhoa_11", num: 7, name: "Tiền đạo cánh phải (FW)", pos: "FW", role: "RW", ovr: 69, pot: 72, age: 27, nat: "VN", wage: 6900, val: 828000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 67, sho: 72, pas: 64, dri: 74, def: 49, phy: 72 } },
        { id: "thanhhoa_12", num: 12, name: "Thủ môn dự bị (GK)", pos: "GK", role: "GK", ovr: 66, pot: 69, age: 20, nat: "VN", wage: 6600, val: 792000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 62, sho: 54, pas: 61, dri: 70, def: 70, phy: 64 } },
        { id: "thanhhoa_13", num: 14, name: "Hậu vệ dự bị (DF)", pos: "DF", role: "CB", ovr: 66, pot: 69, age: 31, nat: "BR", wage: 6600, val: 792000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 71, sho: 54, pas: 61, dri: 71, def: 70, phy: 67 } },
        { id: "thanhhoa_14", num: 16, name: "Tiền vệ dự bị (MF)", pos: "MF", role: "CM", ovr: 67, pot: 70, age: 27, nat: "VN", wage: 6700, val: 804000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 70, sho: 55, pas: 70, dri: 66, def: 47, phy: 65 } },
        { id: "thanhhoa_15", num: 19, name: "Tiền đạo dự bị (FW)", pos: "FW", role: "ST", ovr: 66, pot: 69, age: 28, nat: "VN", wage: 6600, val: 792000, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster"], att: { pac: 72, sho: 69, pas: 61, dri: 62, def: 46, phy: 63 } }
      ]
    }
  ],

  // Cầu thủ tự do chuyển nhượng
  freeAgents: [
    { id: "fa_1", name: "Paul Pogba", pos: "MF", role: "CM", ovr: 81, pot: 81, age: 32, nat: "FR", wage: 110000, val: 0, cond: 100, mor: "high", form: [7, 7, 7, 7, 7], traits: ["playmaker", "distance_shot"], att: { pac: 68, sho: 79, pas: 86, dri: 84, def: 65, phy: 79 } },
    { id: "fa_2", name: "Sergio Ramos", pos: "DF", role: "CB", ovr: 80, pot: 80, age: 38, nat: "ES", wage: 85000, val: 0, cond: 100, mor: "high", form: [8, 7, 8, 7, 7], traits: ["leader", "aerial_king"], att: { pac: 61, sho: 69, pas: 75, dri: 67, def: 83, phy: 81 } },
    { id: "fa_3", name: "Keylor Navas", pos: "GK", role: "GK", ovr: 80, pot: 80, age: 38, nat: "CR", wage: 65000, val: 0, cond: 100, mor: "normal", form: [7, 7, 7, 8, 7], traits: [], att: { pac: 55, sho: 20, pas: 73, dri: 60, def: 82, phy: 73 } },
    { id: "fa_4", name: "Lucas Silva (Wonderkid)", pos: "MF", role: "AM", ovr: 74, pot: 92, age: 18, nat: "BR", wage: 25000, val: 0, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["speedster", "playmaker"], att: { pac: 86, sho: 75, pas: 79, dri: 84, def: 48, phy: 70 } },
    { id: "fa_5", name: "Nguyễn Công Phượng", pos: "FW", role: "ST", ovr: 70, pot: 70, age: 30, nat: "VN", wage: 5500, val: 0, cond: 100, mor: "normal", form: [7, 7, 8, 7, 7], traits: ["speedster"], att: { pac: 77, sho: 73, pas: 72, dri: 76, def: 45, phy: 68 } }
  ],

  // Gói tài trợ doanh nghiệp (Sponsors)
  sponsors: [
    { id: "sp_1", slot: "shirt", name: "Fly Emirates Airlines", weekly: 1800000, winBonus: 400000, trophyBonus: 15000000, length: 2 },
    { id: "sp_2", slot: "shirt", name: "Etihad Airways Group", weekly: 2200000, winBonus: 250000, trophyBonus: 12000000, length: 3 },
    { id: "sp_3", slot: "sleeve", name: "Visit Rwanda Tourism", weekly: 650000, winBonus: 100000, trophyBonus: 3000000, length: 2 },
    { id: "sp_4", slot: "stadium", name: "Allianz Insurance Stadium", weekly: 1200000, winBonus: 0, trophyBonus: 8000000, length: 4 }
  ],

  // Bảng câu hỏi họp báo trước & sau trận
  pressQuestions: [
    {
      id: "q_derby",
      question: "Trận đấu tới là trận cầu tâm điểm đầy căng thẳng. HLV có cảm thấy áp lực khi phải đối đầu kình địch không?",
      options: [
        { text: "Chúng tôi đến đây để giành 3 điểm và sẽ cống hiến bóng đá tấn công mãn nhãn! (Tự tin)", impact: { morale: 8, confidence: 5 } },
        { text: "Đối thủ rất mạnh, chúng tôi sẽ tôn trọng họ và tập trung tối đa từng phút. (Thận trọng)", impact: { morale: 2, confidence: 3 } },
        { text: "Họ cứ việc chuẩn bị đi, chúng tôi biết rõ điểm yếu của họ và sẽ khai thác triệt để! (Kích động)", impact: { morale: 5, confidence: -2 } }
      ]
    },
    {
      id: "q_rotation",
      question: "Lịch thi đấu đang rất dày đặc, HLV có kế hoạch xoay tua đội hình hay vẫn giữ nguyên bộ khung?",
      options: [
        { text: "Những cầu thủ tốt nhất luôn phải ra sân, chúng tôi không được phép sảy chân! (Quyết đoán)", impact: { morale: 5, confidence: 4 } },
        { text: "Tôi tin tưởng vào chiều sâu của cả 25 cầu thủ, ai cũng sẽ có cơ hội cống hiến. (Động viên)", impact: { morale: 10, confidence: 3 } }
      ]
    }
  ],

  // Âm thanh giả lập Web Audio API
  sound: {
    ctx: null,
    enabled: true,
    init() {
      if (!this.ctx) {
        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          this.ctx = new AudioContext();
        } catch(e) {}
      }
    },
    whistle() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(2600, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1900, this.ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.28);
      } catch(e) {}
    },
    goalRoar() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const bufferSize = this.ctx.sampleRate * 2.0;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.35, this.ctx.currentTime + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 2.0);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start();
      } catch(e) {}
    },
    buzzer() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(140, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.22, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.55);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.55);
      } catch(e) {}
    },
    esportsVictory() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          const start = this.ctx.currentTime + idx * 0.1;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.18, start);
          gain.gain.exponentialRampToValueAtTime(0.01, start + 0.35);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(start);
          osc.stop(start + 0.35);
        });
      } catch(e) {}
    }
  },

  // ========================================================
  // DỮ LIỆU ĐA BỘ MÔN: BÓNG RỔ (NBA / VBA) & ESPORTS (LMHT)
  // ========================================================
  sports: [
    { id: "football", name: "Bóng Đá", icon: "⚽", desc: "Giải Ngoại Hạng & V-League · 11v11 · 90 phút" },
    { id: "basketball", name: "Bóng Rổ", icon: "🏀", desc: "Kentop Basketball (NBA & VBA) · 5v5 · 4 Hiệp" },
    { id: "esports", name: "Esports (LMHT)", icon: "🎮", desc: "Liên Minh Huyền Thoại (LCK / VCS) · 5v5 · Summoner's Rift" }
  ],

  basketballLeagues: [
    { id: "nba_vba", name: "Kentop Pro Basketball (NBA & VBA)", nation: "🏀 Quốc Tế & VN", rounds: 18, prestige: 94 }
  ],

  basketballClubs: (() => {
    const mkRoster = (prefix, baseOvr, natDefault, starName, starPos) => {
      const roles = [
        { pos: "PG", role: "PG", name: "Hậu vệ dẫn bóng (PG)", num: 1 },
        { pos: "SG", role: "SG", name: "Hậu vệ ghi điểm (SG)", num: 2 },
        { pos: "SF", role: "SF", name: "Tiền phong phụ (SF)", num: 3 },
        { pos: "PF", role: "PF", name: "Tiền phong chính (PF)", num: 4 },
        { pos: "C",  role: "C",  name: "Trung phong (C)", num: 5 },
        { pos: "PG", role: "PG", name: "Dự bị Hậu vệ (PG)", num: 6 },
        { pos: "SF", role: "SF", name: "Dự bị Tiền phong (SF)", num: 7 },
        { pos: "C",  role: "C",  name: "Dự bị Trung phong (C)", num: 8 }
      ];
      return roles.map((r, i) => {
        const isStar = r.pos === starPos && i < 5;
        const ovr = isStar ? Math.min(96, baseOvr + 5) : (i < 5 ? baseOvr : baseOvr - 4);
        return {
          id: `${prefix}_${i + 1}`,
          num: r.num,
          name: isStar ? starName : r.name,
          pos: r.pos,
          role: r.role,
          ovr: ovr,
          pot: Math.min(99, ovr + 3),
          age: 22 + ((i * 3) % 9),
          nat: natDefault,
          wage: ovr * 2200,
          val: ovr * 750000,
          cond: 100,
          mor: "high",
          form: [8, 8, 7, 8, 8],
          traits: ["playmaker"],
          att: {
            pac: ovr + 1,
            sho: ovr + (r.pos === "SG" || r.pos === "PG" ? 4 : -1),
            pas: ovr + (r.pos === "PG" ? 5 : -2),
            dri: ovr + (r.pos === "PG" || r.pos === "SG" ? 3 : -2),
            def: ovr + (r.pos === "C" || r.pos === "PF" ? 4 : -2),
            phy: ovr + (r.pos === "C" || r.pos === "PF" ? 5 : -2)
          }
        };
      });
    };

    return [
      {
        id: "lal_bb", leagueId: "nba_vba", name: "Los Angeles Gold", shortName: "LAL",
        tierTag: "Ông lớn", tierClass: "giant", primaryColor: "#552583", secondaryColor: "#FDB927",
        stadiumName: "Crypto Arena", stadiumCapacity: 19000, ticketPrice: 120,
        budget: 180000000, wageBudget: 3500000, reputation: 92,
        power: { ovr: 88, att: 90, mid: 87, def: 86 }, keyPlayer: "LeBron James Jr.",
        players: mkRoster("lal_bb", 86, "US", "LeBron James Jr.", "SF")
      },
      {
        id: "gsw_bb", leagueId: "nba_vba", name: "Golden Bay Warriors", shortName: "GSW",
        tierTag: "Ông lớn", tierClass: "giant", primaryColor: "#1D428A", secondaryColor: "#FFC72C",
        stadiumName: "Chase Center", stadiumCapacity: 18500, ticketPrice: 130,
        budget: 175000000, wageBudget: 3400000, reputation: 91,
        power: { ovr: 88, att: 93, mid: 89, def: 83 }, keyPlayer: "Stephen Curry",
        players: mkRoster("gsw_bb", 86, "US", "Stephen Curry", "PG")
      },
      {
        id: "bos_bb", leagueId: "nba_vba", name: "Boston Shamrocks", shortName: "BOS",
        tierTag: "Ứng viên", tierClass: "contender", primaryColor: "#007A33", secondaryColor: "#BA9653",
        stadiumName: "TD Garden", stadiumCapacity: 19500, ticketPrice: 115,
        budget: 165000000, wageBudget: 3200000, reputation: 90,
        power: { ovr: 89, att: 90, mid: 88, def: 89 }, keyPlayer: "Jayson Tatum",
        players: mkRoster("bos_bb", 87, "US", "Jayson Tatum", "SF")
      },
      {
        id: "den_bb", leagueId: "nba_vba", name: "Denver Peaks", shortName: "DEN",
        tierTag: "Ứng viên", tierClass: "contender", primaryColor: "#0E2240", secondaryColor: "#FEC524",
        stadiumName: "Ball Arena", stadiumCapacity: 19500, ticketPrice: 100,
        budget: 150000000, wageBudget: 3000000, reputation: 88,
        power: { ovr: 87, att: 89, mid: 88, def: 85 }, keyPlayer: "Nikola Jokic",
        players: mkRoster("den_bb", 86, "RS", "Nikola Jokic", "C")
      },
      {
        id: "mia_bb", leagueId: "nba_vba", name: "Miami Blaze", shortName: "MIA",
        tierTag: "Ngựa ô", tierClass: "contender", primaryColor: "#98002E", secondaryColor: "#F9A01B",
        stadiumName: "Kaseya Center", stadiumCapacity: 19600, ticketPrice: 95,
        budget: 130000000, wageBudget: 2700000, reputation: 84,
        power: { ovr: 84, att: 84, mid: 83, def: 87 }, keyPlayer: "Jimmy Butler",
        players: mkRoster("mia_bb", 83, "US", "Jimmy Butler", "SF")
      },
      {
        id: "mil_bb", leagueId: "nba_vba", name: "Milwaukee Stags", shortName: "MIL",
        tierTag: "Ứng viên", tierClass: "contender", primaryColor: "#00471B", secondaryColor: "#EEE1C6",
        stadiumName: "Fiserv Forum", stadiumCapacity: 17500, ticketPrice: 95,
        budget: 140000000, wageBudget: 2900000, reputation: 86,
        power: { ovr: 86, att: 88, mid: 84, def: 87 }, keyPlayer: "Giannis Antetokounmpo",
        players: mkRoster("mil_bb", 85, "GR", "Giannis Antetokounmpo", "PF")
      },
      {
        id: "sgh_bb", leagueId: "nba_vba", name: "Saigon Heat", shortName: "SGH",
        tierTag: "Vô địch VBA", tierClass: "giant", primaryColor: "#D91E2A", secondaryColor: "#111827",
        stadiumName: "CIS Arena", stadiumCapacity: 3500, ticketPrice: 35,
        budget: 45000000, wageBudget: 900000, reputation: 76,
        power: { ovr: 78, att: 80, mid: 78, def: 77 }, keyPlayer: "Nguyễn Huỳnh Phú Vinh",
        players: mkRoster("sgh_bb", 77, "VN", "Nguyễn Huỳnh Phú Vinh", "C")
      },
      {
        id: "hnb_bb", leagueId: "nba_vba", name: "Hanoi Buffaloes", shortName: "HNB",
        tierTag: "Á quân VBA", tierClass: "contender", primaryColor: "#0284C7", secondaryColor: "#F8FAFC",
        stadiumName: "Nhà thi đấu Tây Hồ", stadiumCapacity: 3000, ticketPrice: 30,
        budget: 40000000, wageBudget: 850000, reputation: 74,
        power: { ovr: 77, att: 78, mid: 77, def: 76 }, keyPlayer: "Đinh Tiến Công",
        players: mkRoster("hnb_bb", 76, "VN", "Đinh Tiến Công", "SF")
      }
    ];
  })(),

  basketballFreeAgents: [
    { id: "bb_fa_1", name: "Derrick Rose", pos: "PG", role: "PG", ovr: 81, pot: 81, age: 35, nat: "US", wage: 95000, val: 0, cond: 100, mor: "high", form: [7, 8, 7, 7, 8], traits: ["speedster"], att: { pac: 84, sho: 79, pas: 82, dri: 85, def: 72, phy: 76 } },
    { id: "bb_fa_2", name: "Dwight Howard", pos: "C", role: "C", ovr: 80, pot: 80, age: 37, nat: "US", wage: 85000, val: 0, cond: 100, mor: "high", form: [7, 7, 8, 7, 7], traits: ["aerial_king"], att: { pac: 72, sho: 74, pas: 68, dri: 66, def: 86, phy: 88 } },
    { id: "bb_fa_3", name: "Trần Đăng Khoa", pos: "PG", role: "PG", ovr: 76, pot: 82, age: 27, nat: "VN", wage: 35000, val: 0, cond: 100, mor: "high", form: [8, 8, 7, 8, 8], traits: ["playmaker"], att: { pac: 82, sho: 78, pas: 80, dri: 81, def: 70, phy: 72 } }
  ],

  esportsLeagues: [
    { id: "lol_worlds", name: "Kentop Worlds Series (LCK & VCS)", nation: "🎮 LMHT Quốc Tế", rounds: 14, prestige: 98 }
  ],

  esportsClubs: (() => {
    const mkLoLRoster = (prefix, baseOvr, natDefault, starName, starPos) => {
      const roles = [
        { pos: "TOP", role: "TOP", name: "Đường Trên (TOP)", num: 1 },
        { pos: "JGL", role: "JGL", name: "Đi Rừng (JGL)", num: 2 },
        { pos: "MID", role: "MID", name: "Đường Giữa (MID)", num: 3 },
        { pos: "ADC", role: "ADC", name: "Xạ Thủ (ADC)", num: 4 },
        { pos: "SUP", role: "SUP", name: "Hỗ Trợ (SUP)", num: 5 },
        { pos: "MID", role: "MID", name: "Dự bị Đường Giữa (SUB)", num: 6 }
      ];
      return roles.map((r, i) => {
        const isStar = r.pos === starPos && i < 5;
        const ovr = isStar ? Math.min(98, baseOvr + 6) : (i < 5 ? baseOvr : baseOvr - 5);
        return {
          id: `${prefix}_${i + 1}`,
          num: r.num,
          name: isStar ? starName : r.name,
          pos: r.pos,
          role: r.role,
          ovr: ovr,
          pot: Math.min(99, ovr + 3),
          age: 19 + ((i * 2) % 7),
          nat: natDefault,
          wage: ovr * 2000,
          val: ovr * 650000,
          cond: 100,
          mor: "high",
          form: [8, 9, 8, 8, 8],
          traits: ["playmaker"],
          att: {
            pac: ovr + 2,
            sho: ovr + (r.pos === "ADC" || r.pos === "MID" ? 4 : -1),
            pas: ovr + (r.pos === "JGL" || r.pos === "SUP" ? 4 : 0),
            dri: ovr + 3,
            def: ovr + (r.pos === "SUP" || r.pos === "TOP" ? 3 : -1),
            phy: ovr
          }
        };
      });
    };

    return [
      {
        id: "t1_lol", leagueId: "lol_worlds", name: "T1 Legends", shortName: "T1",
        tierTag: "Vô địch Thế giới", tierClass: "giant", primaryColor: "#E4002B", secondaryColor: "#111111",
        stadiumName: "LoL Park Seoul", stadiumCapacity: 15000, ticketPrice: 90,
        budget: 160000000, wageBudget: 3200000, reputation: 98,
        power: { ovr: 92, att: 94, mid: 93, def: 90 }, keyPlayer: "Faker",
        players: mkLoLRoster("t1_lol", 89, "KR", "Faker", "MID")
      },
      {
        id: "geng_lol", leagueId: "lol_worlds", name: "Gen.G Titans", shortName: "GEN",
        tierTag: "Ông lớn LCK", tierClass: "giant", primaryColor: "#AA8A00", secondaryColor: "#000000",
        stadiumName: "Seoul Arena", stadiumCapacity: 14000, ticketPrice: 85,
        budget: 150000000, wageBudget: 3000000, reputation: 94,
        power: { ovr: 90, att: 91, mid: 92, def: 89 }, keyPlayer: "Chovy",
        players: mkLoLRoster("geng_lol", 88, "KR", "Chovy", "MID")
      },
      {
        id: "blg_lol", leagueId: "lol_worlds", name: "Bilibili Stars", shortName: "BLG",
        tierTag: "Ứng viên LPL", tierClass: "contender", primaryColor: "#00A1D6", secondaryColor: "#FB7299",
        stadiumName: "Shanghai Esports Hub", stadiumCapacity: 16000, ticketPrice: 80,
        budget: 145000000, wageBudget: 2900000, reputation: 90,
        power: { ovr: 88, att: 90, mid: 88, def: 86 }, keyPlayer: "Bin",
        players: mkLoLRoster("blg_lol", 87, "CN", "Bin", "TOP")
      },
      {
        id: "g2_lol", leagueId: "lol_worlds", name: "G2 Samurai", shortName: "G2",
        tierTag: "Vua LEC", tierClass: "contender", primaryColor: "#1E293B", secondaryColor: "#EF4444",
        stadiumName: "Berlin Riot Arena", stadiumCapacity: 12000, ticketPrice: 75,
        budget: 120000000, wageBudget: 2400000, reputation: 87,
        power: { ovr: 85, att: 86, mid: 87, def: 83 }, keyPlayer: "Caps",
        players: mkLoLRoster("g2_lol", 84, "EU", "Caps", "MID")
      },
      {
        id: "gam_lol", leagueId: "lol_worlds", name: "GAM Esports", shortName: "GAM",
        tierTag: "Vua VCS", tierClass: "giant", primaryColor: "#F59E0B", secondaryColor: "#0F172A",
        stadiumName: "VCS Studio TP.HCM", stadiumCapacity: 5000, ticketPrice: 40,
        budget: 60000000, wageBudget: 1200000, reputation: 82,
        power: { ovr: 82, att: 84, mid: 81, def: 79 }, keyPlayer: "Levi",
        players: mkLoLRoster("gam_lol", 80, "VN", "Levi", "JGL")
      },
      {
        id: "tw_lol", leagueId: "lol_worlds", name: "Team Whales", shortName: "TW",
        tierTag: "Thế lực VCS", tierClass: "contender", primaryColor: "#0284C7", secondaryColor: "#0F172A",
        stadiumName: "Whales Gaming House", stadiumCapacity: 4500, ticketPrice: 35,
        budget: 50000000, wageBudget: 1000000, reputation: 78,
        power: { ovr: 79, att: 80, mid: 79, def: 78 }, keyPlayer: "Artemis",
        players: mkLoLRoster("tw_lol", 78, "VN", "Artemis", "ADC")
      },
      {
        id: "vke_lol", leagueId: "lol_worlds", name: "Vikings Esports", shortName: "VKE",
        tierTag: "Ngựa ô VCS", tierClass: "contender", primaryColor: "#7C3AED", secondaryColor: "#111827",
        stadiumName: "Vikings Cyber Arena", stadiumCapacity: 4000, ticketPrice: 35,
        budget: 48000000, wageBudget: 950000, reputation: 77,
        power: { ovr: 78, att: 79, mid: 78, def: 77 }, keyPlayer: "Kati",
        players: mkLoLRoster("vke_lol", 77, "VN", "Kati", "MID")
      },
      {
        id: "fnc_lol", leagueId: "lol_worlds", name: "Fnatic Wolves", shortName: "FNC",
        tierTag: "Cựu vương", tierClass: "contender", primaryColor: "#FF5900", secondaryColor: "#111111",
        stadiumName: "London Esports Arena", stadiumCapacity: 11000, ticketPrice: 70,
        budget: 110000000, wageBudget: 2200000, reputation: 85,
        power: { ovr: 83, att: 84, mid: 83, def: 82 }, keyPlayer: "Humanoid",
        players: mkLoLRoster("fnc_lol", 82, "EU", "Humanoid", "MID")
      }
    ];
  })(),

  esportsFreeAgents: [
    { id: "lol_fa_1", name: "SofM (Thần Rừng)", pos: "JGL", role: "JGL", ovr: 86, pot: 86, age: 26, nat: "VN", wage: 90000, val: 0, cond: 100, mor: "high", form: [8, 8, 9, 8, 8], traits: ["playmaker"], att: { pac: 87, sho: 84, pas: 92, dri: 86, def: 88, phy: 85 } },
    { id: "lol_fa_2", name: "TheShy", pos: "TOP", role: "TOP", ovr: 85, pot: 85, age: 25, nat: "KR", wage: 110000, val: 0, cond: 100, mor: "high", form: [8, 7, 9, 8, 8], traits: ["speedster"], att: { pac: 88, sho: 89, pas: 80, dri: 89, def: 78, phy: 84 } },
    { id: "lol_fa_3", name: "Uzi", pos: "ADC", role: "ADC", ovr: 84, pot: 84, age: 27, nat: "CN", wage: 105000, val: 0, cond: 100, mor: "normal", form: [8, 8, 8, 7, 8], traits: ["distance_shot"], att: { pac: 89, sho: 90, pas: 82, dri: 88, def: 75, phy: 80 } }
  ]
};
