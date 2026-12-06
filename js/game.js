// ========================================================
// KAISER MASTER CAREER GAME CONTROLLER (PRO UNLIMITED)
// ========================================================

class KaiserGameController {
  constructor() {
    this.state = null;
    this.currentMatchEngine = null;
    this.init();
  }

  init() {
    const saved = localStorage.getItem("kaiser_pro_master_save");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (
          parsed &&
          Array.isArray(parsed.clubs) &&
          parsed.clubs.length > 0 &&
          parsed.userClubId &&
          parsed.clubs.some(c => c.id === parsed.userClubId) &&
          Array.isArray(parsed.fixtures) &&
          parsed.fixtures.length > 0
        ) {
          if (parsed.trainingSessionsLeft === undefined) parsed.trainingSessionsLeft = 3;
          if (!parsed.sport) parsed.sport = "football";
          if (!parsed.facilities) parsed.facilities = { stadiumLevel: 4, trainingLevel: 3, youthLevel: 3, medicalLevel: 3, commercialLevel: 3 };
          if (!parsed.facilities.medicalLevel) parsed.facilities.medicalLevel = 3;
          if (!parsed.facilities.commercialLevel) parsed.facilities.commercialLevel = 3;
          if (!parsed.transferHistory) parsed.transferHistory = [];
          if (!parsed.topScorers || Object.keys(parsed.topScorers).length === 0) {
            parsed.topScorers = {
              "Erling Jealand": { name: "Erling Jealand", club: "Manchester Blue", goals: 2 },
              "Mohamed Salah": { name: "Mohamed Salah", club: "Liverpool Red", goals: 2 },
              "Bukayo Saka": { name: "Bukayo Saka", club: "North London Red", goals: 1 },
              "Son Heung-min": { name: "Son Heung-min", club: "Tottenham White", goals: 1 }
            };
          }
          this.state = parsed;
          return;
        }
      } catch (e) {
        console.error("Lỗi đọc save:", e);
      }
    }
    try { localStorage.removeItem("kaiser_pro_master_save"); } catch (e) {}
    this.state = null;
  }

  // Khởi tạo sự nghiệp mới (hỗ trợ đa bộ môn: football | basketball | esports)
  startCareer(clubId, sport = "football") {
    const sourceClubs = sport === "basketball"
      ? (KAISER_DATA.basketballClubs || [])
      : sport === "esports"
        ? (KAISER_DATA.esportsClubs || [])
        : (KAISER_DATA.clubs || []);
    const sourceFreeAgents = sport === "basketball"
      ? (KAISER_DATA.basketballFreeAgents || [])
      : sport === "esports"
        ? (KAISER_DATA.esportsFreeAgents || [])
        : (KAISER_DATA.freeAgents || []);

    const pickedClub = sourceClubs.find(c => c.id === clubId) || sourceClubs[0];
    const targetLeagueId = pickedClub.leagueId || "england_1";
    const clubs = JSON.parse(JSON.stringify(sourceClubs.filter(c => c.leagueId === targetLeagueId)));
    const freeAgents = JSON.parse(JSON.stringify(sourceFreeAgents));
    const targetClub = clubs.find(c => c.id === pickedClub.id) || clubs[0];

    // Tạo lịch thi đấu vòng tròn 2 lượt
    const fixtures = this.buildLeagueSchedule(clubs);

    // Bảng xếp hạng ban đầu
    const standings = {};
    clubs.forEach(c => {
      standings[c.id] = { clubId: c.id, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: [] };
    });

    // Mạng xã hội khởi đầu
    const socialPosts = [
      { id: `sp_${Date.now()}_1`, user: `@Fan_${targetClub.shortName}`, name: `Hội CĐV ${targetClub.name}`, tag: "Cổ động viên", text: `Chào mừng HLV mới đến với ${targetClub.name}! Hãy đưa chúng tôi đến đỉnh cao vô địch mùa này! 🔥`, time: "Vừa xong" },
      { id: `sp_${Date.now()}_2`, user: "@TacticsGuru", name: "Phân Tích Chiến Thuật", tag: "Chuyên gia", text: `Một triều đại mới bắt đầu tại ${targetClub.name}. Hãy chờ xem tài thao lược của vị tân thuyền trưởng!`, time: "10 phút trước" }
    ];

    // Sự kiện phòng thay đồ khởi đầu
    const initialDilemma = {
      id: "dil_1",
      title: "Họp mặt toàn đội đầu mùa",
      desc: "Đội trưởng và ban cán sự muốn biết mục tiêu và phong cách huấn luyện trọng tâm của bạn trong mùa giải này.",
      options: [
        { text: "Tấn công rực lửa, cống hiến vì khán giả (+Tinh thần, -Thể lực)", impact: { morale: 10, fitness: -5 } },
        { text: "Kỷ luật thép, an toàn thực dụng là trên hết (+Ban lãnh đạo, +Thủ)", impact: { board: 5, def: 2 } },
        { text: "Trao cơ hội tối đa cho các tài năng trẻ (+Học viện, +Tiềm năng)", impact: { youth: 10, morale: 5 } }
      ],
      resolved: false
    };

    this.state = {
      version: "2.4.0 Multi-Sport",
      sport: sport,
      screen: "dashboard",
      manager: {
        name: "HLV Trưởng",
        reputation: 80,
        boardConfidence: 92,
        trophies: []
      },
      leagueId: targetLeagueId,
      userClubId: targetClub.id,
      season: 1,
      gameweek: 1,
      maxGameweeks: fixtures.length,
      fixtures: fixtures,
      clubs: clubs,
      freeAgents: freeAgents,
      standings: standings,
      socialPosts: socialPosts,
      activeSponsor: KAISER_DATA.sponsors[0],
      currentDilemma: initialDilemma,
      editorUnlocked: true,
      trainingSessionsLeft: 3,
      facilities: { stadiumLevel: 4, trainingLevel: 3, youthLevel: 3, medicalLevel: 3, commercialLevel: 3 },
      topScorers: {},
      transferHistory: [
        { date: "Trước mùa giải", type: "system", text: "Thị trường chuyển nhượng mùa hè chính thức mở cửa!" }
      ],
      news: [
        {
          date: "Đầu mùa giải",
          title: `Lễ ra mắt Tân HLV trưởng ${targetClub.name}!`,
          content: `Ban lãnh đạo câu lạc bộ chính thức hoàn tất việc bổ nhiệm tân HLV trưởng. Toàn đội đặt quyết tâm cao nhất cho mùa giải mới!`
        }
      ]
    };

    this.save();
  }

  getUserClub() {
    if (!this.state || !Array.isArray(this.state.clubs)) return null;
    return this.state.clubs.find(c => c.id === this.state.userClubId) || this.state.clubs[0] || null;
  }

  getClub(id) {
    if (!this.state || !Array.isArray(this.state.clubs)) return null;
    return this.state.clubs.find(c => c.id === id) || null;
  }

  getCurrentFixtures() {
    if (!this.state || !Array.isArray(this.state.fixtures)) return [];
    const r = this.state.fixtures.find(f => f.gameweek === this.state.gameweek);
    return r && Array.isArray(r.matches) ? r.matches : [];
  }

  getUserMatch() {
    const list = this.getCurrentFixtures();
    return list.find(m => m.homeId === this.state.userClubId || m.awayId === this.state.userClubId) || null;
  }

  buildLeagueSchedule(clubs) {
    const list = [...clubs];
    if (list.length % 2 !== 0) list.push({ id: "bye", name: "Nghỉ" });
    const n = list.length;
    const rounds = [];
    const totalRounds = (n - 1) * 2;

    for (let r = 0; r < totalRounds; r++) {
      const matches = [];
      const isSecondHalf = r >= n - 1;
      const baseRound = r % (n - 1);

      for (let i = 0; i < n / 2; i++) {
        const homeIdx = (baseRound + i) % (n - 1);
        let awayIdx = (n - 1 - i + baseRound) % (n - 1);
        if (i === 0) awayIdx = n - 1;

        let home = list[homeIdx];
        let away = list[awayIdx];

        if (isSecondHalf) {
          const temp = home; home = away; away = temp;
        }

        if (home.id !== "bye" && away.id !== "bye") {
          matches.push({
            id: `gw_${r + 1}_m_${i}`,
            homeId: home.id,
            awayId: away.id,
            homeScore: null,
            awayScore: null,
            played: false
          });
        }
      }
      rounds.push({ gameweek: r + 1, matches });
    }
    return rounds;
  }

  processMatchResult(matchResult) {
    if (!this.state) return;
    const userMatch = this.getUserMatch();
    const userClub = this.getUserClub();

    if (userMatch && matchResult) {
      userMatch.homeScore = matchResult.homeScore ?? 0;
      userMatch.awayScore = matchResult.awayScore ?? 0;
      userMatch.played = true;
      this.updateTable(userMatch.homeId, userMatch.awayId, userMatch.homeScore, userMatch.awayScore);

      // Ghi nhận cầu thủ ghi bàn cho Vua phá lưới
      const hClub = this.getClub(userMatch.homeId);
      const aClub = this.getClub(userMatch.awayId);
      if (matchResult.homeStats && matchResult.homeStats.scorers) {
        matchResult.homeStats.scorers.forEach(sc => this.recordGoalScorer(sc.name, hClub?.name || 'CLB'));
      }
      if (matchResult.awayStats && matchResult.awayStats.scorers) {
        matchResult.awayStats.scorers.forEach(sc => this.recordGoalScorer(sc.name, aClub?.name || 'CLB'));
      }

      if (userClub) {
        const isHome = userMatch.homeId === userClub.id;
        const userWon = (isHome && userMatch.homeScore > userMatch.awayScore) || (!isHome && userMatch.awayScore > userMatch.homeScore);
        const userDraw = userMatch.homeScore === userMatch.awayScore;

        if (userWon) {
          this.state.manager.boardConfidence = Math.min(100, (this.state.manager.boardConfidence || 90) + 3);
          userClub.budget = (userClub.budget || 50000000) + 1200000;
        } else if (!userDraw) {
          this.state.manager.boardConfidence = Math.max(25, (this.state.manager.boardConfidence || 90) - 4);
        }

        const fanReaction = userWon
          ? `Chiến thắng quá thuyết phục! HLV chỉ đạo trận này quá đỉnh cao! 👏🔥`
          : userDraw
          ? `Trận đấu cân não, một điểm chấp nhận được nhưng hiệp 2 cần dũng cảm hơn.`
          : `Thất bại cay đắng! Cần chấn chỉnh lại hàng thủ ngay ở vòng đấu tới! 😡`;

        if (Array.isArray(this.state.socialPosts)) {
          this.state.socialPosts.unshift({
            id: `sp_gw_${this.state.gameweek}_${Date.now()}`,
            user: `@Fan_${userClub.shortName}`,
            name: `Hội CĐV ${userClub.name}`,
            tag: "CĐV Nhiệt thành",
            text: fanReaction,
            time: `Vòng ${this.state.gameweek}`
          });
        }
      }
    }

    // Giả lập các trận AI khác
    this.simulateAiRemainingMatches();

    // Tài chính tuần, thể lực & chấn thương
    if (userClub && Array.isArray(userClub.players)) {
      const fac = this.state.facilities || { stadiumLevel: 4, trainingLevel: 3, youthLevel: 3, medicalLevel: 3, commercialLevel: 3 };
      const weeklyWages = userClub.players.reduce((sum, p) => sum + (p.wage || 1000), 0);
      const buildingBonus = (fac.commercialLevel || 3) * 350000 + (fac.stadiumLevel || 4) * 200000;
      userClub.budget = Math.max(0, (userClub.budget || 50000000) - weeklyWages + (this.state.activeSponsor?.weekly || 1500000) + buildingBonus);
      const starterCount = (this.state.sport === "basketball" || this.state.sport === "esports") ? 5 : 11;
      const medBonus = (fac.medicalLevel || 3) * 2;
      userClub.players.forEach((p, idx) => {
        if (p.injuredWeeks && p.injuredWeeks > 0) {
          p.injuredWeeks--;
        } else if (idx < starterCount && (p.cond || 80) < 60 && Math.random() < Math.max(0.05, 0.25 - (fac.medicalLevel || 3) * 0.02)) {
          p.injuredWeeks = 1;
          if (Array.isArray(this.state.news)) {
            this.state.news.unshift({
              date: `Vòng ${this.state.gameweek}`,
              title: `🏥 Cảnh báo thể lực: ${p.name} bị quá tải`,
              content: `Do thi đấu liên tục với thể lực thấp, ${p.name} cần nghỉ ngơi 1 tuần để hồi phục hoàn toàn.`
            });
          }
        }
        p.cond = Math.min(100, (p.cond || 80) + 18 + medBonus);
      });
    }

    // Hồi lại lượt tập luyện
    this.state.trainingSessionsLeft = 3;

    // Sinh tình huống phòng thay đồ mới ngẫu nhiên (30% xác suất mỗi tuần)
    this.generateRandomDilemma();

    // Chuyển vòng hoặc sang mùa mới
    if (this.state.gameweek < this.state.maxGameweeks) {
      this.state.gameweek++;
    } else {
      this.finishSeason();
    }

    this.save();
  }

  simulateAiRemainingMatches() {
    if (!this.state) return;
    const list = this.getCurrentFixtures();
    list.forEach(m => {
      if (m.homeId !== this.state.userClubId && m.awayId !== this.state.userClubId && !m.played) {
        const home = this.getClub(m.homeId);
        const away = this.getClub(m.awayId);
        if (home && away) {
          let hScore = 0, aScore = 0;
          if (this.state.sport === "basketball") {
            const diff = ((home.power?.ovr || 80) - (away.power?.ovr || 80)) * 0.6;
            hScore = Math.round(92 + Math.random() * 22 + Math.max(-6, Math.min(8, diff)));
            aScore = Math.round(90 + Math.random() * 22 - Math.max(-6, Math.min(8, diff)));
            if (hScore === aScore) hScore += 2;
          } else if (this.state.sport === "esports") {
            const diff = ((home.power?.ovr || 80) - (away.power?.ovr || 80)) * 0.35;
            hScore = Math.max(5, Math.round(12 + Math.random() * 12 + diff));
            aScore = Math.max(5, Math.round(11 + Math.random() * 12 - diff));
            if (hScore === aScore) hScore += 1;
          } else {
            const engine = new KaiserMatchEngine(home, away, null);
            const res = engine.simulateInstant();
            hScore = res.homeScore;
            aScore = res.awayScore;
            if (res.homeStats && res.homeStats.scorers) {
              res.homeStats.scorers.forEach(sc => this.recordGoalScorer(sc.name, home.name));
            }
            if (res.awayStats && res.awayStats.scorers) {
              res.awayStats.scorers.forEach(sc => this.recordGoalScorer(sc.name, away.name));
            }
          }
          m.homeScore = hScore;
          m.awayScore = aScore;
          m.played = true;
          this.updateTable(m.homeId, m.awayId, m.homeScore, m.awayScore);
        }
      }
    });
  }

  recordGoalScorer(playerName, clubName) {
    if (!this.state) return;
    if (!this.state.topScorers) this.state.topScorers = {};
    if (!this.state.topScorers[playerName]) {
      this.state.topScorers[playerName] = { name: playerName, club: clubName, goals: 0 };
    }
    this.state.topScorers[playerName].goals++;
  }

  updateTable(hId, aId, hS, aS) {
    if (!this.state || !this.state.standings) return;
    const home = this.state.standings[hId];
    const away = this.state.standings[aId];
    if (!home || !away) return;

    home.played++; away.played++;
    home.gf += hS; home.ga += aS; home.gd = home.gf - home.ga;
    away.gf += aS; away.ga += hS; away.gd = away.gf - away.ga;

    if (hS > aS) {
      home.won++; home.pts += 3; away.lost++;
      home.form.unshift("W"); away.form.unshift("L");
    } else if (hS < aS) {
      away.won++; away.pts += 3; home.lost++;
      home.form.unshift("L"); away.form.unshift("W");
    } else {
      home.drawn++; home.pts += 1; away.drawn++; away.pts += 1;
      home.form.unshift("D"); away.form.unshift("D");
    }
  }

  finishSeason() {
    if (!this.state || !this.state.standings) return null;
    const sorted = Object.values(this.state.standings).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
    let champ = sorted[0] ? this.getClub(sorted[0].clubId) : null;
    let playoffNote = "";

    // Vòng Playoffs Top 4 cho Bóng Rổ & Esports
    if ((this.state.sport === "basketball" || this.state.sport === "esports") && sorted.length >= 4) {
      const top4 = sorted.slice(0, 4).map(s => this.getClub(s.clubId)).filter(Boolean);
      const simKnockout = (a, b) => {
        const strA = (a.power?.ovr || 80) + Math.random() * 10;
        const strB = (b.power?.ovr || 80) + Math.random() * 10;
        return strA >= strB ? a : b;
      };
      const fin1 = simKnockout(top4[0], top4[3]);
      const fin2 = simKnockout(top4[1], top4[2]);
      champ = simKnockout(fin1, fin2);
      playoffNote = ` (Vô Địch Playoffs sau khi vượt qua Top 4!)`;
    }

    const champName = champ ? champ.name : "Đội vô địch";
    const isUserChamp = champ && champ.id === this.state.userClubId;

    if (isUserChamp) {
      if (!this.state.manager.trophies) this.state.manager.trophies = [];
      const trophyTitle = this.state.sport === "basketball"
        ? "Vô Địch Playoffs Bóng Rổ"
        : this.state.sport === "esports"
          ? "Vô Địch Chung Kết Thế Giới (Worlds)"
          : "Vô Địch Giải Đấu";
      this.state.manager.trophies.push({ season: this.state.season, title: trophyTitle });
      this.state.manager.reputation = Math.min(99, (this.state.manager.reputation || 80) + 8);
      const uClub = this.getUserClub();
      if (uClub) uClub.budget = (uClub.budget || 0) + 25000000;
    }

    if (Array.isArray(this.state.news)) {
      this.state.news.unshift({
        date: `Kết thúc Mùa ${this.state.season}`,
        title: `🏆 ${champName} đăng quang ngôi vô địch Mùa ${this.state.season}!`,
        content: `${champName} chính thức lên ngôi vương${playoffNote}. Mùa giải mới chuẩn bị khởi tranh!`
      });
    }

    const prevSeason = this.state.season;
    this.state.season++;
    this.state.gameweek = 1;
    Object.keys(this.state.standings).forEach(id => {
      this.state.standings[id] = { clubId: id, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: [] };
    });
    this.state.fixtures = this.buildLeagueSchedule(this.state.clubs);
    this.state.maxGameweeks = this.state.fixtures.length;
    this.save();

    return { prevSeason, champName, pts: sorted[0]?.pts || 0, isUserChamp };
  }

  // ==========================================
  // HỆ THỐNG CHUYỂN NHƯỢNG MỚI (TRANSFER HUB)
  // ==========================================
  signFreeAgent(agentId) {
    if (!this.state || !this.state.freeAgents) return { success: false, msg: "Lỗi dữ liệu!" };
    const agentIdx = this.state.freeAgents.findIndex(a => a.id === agentId);
    if (agentIdx === -1) return { success: false, msg: "Không tìm thấy cầu thủ tự do!" };

    const agent = this.state.freeAgents[agentIdx];
    const userClub = this.getUserClub();
    if (!userClub) return { success: false, msg: "Không tìm thấy CLB người chơi!" };

    // Ký hợp đồng miễn phí
    this.state.freeAgents.splice(agentIdx, 1);
    agent.num = userClub.players.length + 1;
    agent.cond = 100;
    agent.mor = "high";
    userClub.players.push(agent);

    this.state.transferHistory = this.state.transferHistory || [];
    this.state.transferHistory.unshift({
      date: `Vòng ${this.state.gameweek}`,
      type: "free",
      text: `${userClub.name} ký hợp đồng tự do với ${agent.name} ($0)`
    });

    this.save();
    return { success: true, msg: `Đã ký hợp đồng thành công với siêu sao ${agent.name} (Chuyển nhượng tự do $0)!` };
  }

  buyPlayer(sellerClubId, playerId, offerFee) {
    const userClub = this.getUserClub();
    const sellerClub = this.getClub(sellerClubId);
    if (!userClub || !sellerClub) return { success: false, msg: "Không tìm thấy CLB!" };

    if (userClub.budget < offerFee) {
      return { success: false, msg: `Ngân sách không đủ! Bạn cần $${offerFee.toLocaleString()} nhưng chỉ có $${userClub.budget.toLocaleString()}!` };
    }

    const pIdx = sellerClub.players.findIndex(p => p.id === playerId);
    if (pIdx === -1) return { success: false, msg: "Cầu thủ không tồn tại!" };

    const targetPlayer = sellerClub.players.splice(pIdx, 1)[0];
    userClub.budget -= offerFee;
    sellerClub.budget = (sellerClub.budget || 0) + offerFee;

    targetPlayer.num = userClub.players.length + 1;
    targetPlayer.cond = 100;
    targetPlayer.mor = "high";
    userClub.players.push(targetPlayer);

    this.state.transferHistory = this.state.transferHistory || [];
    this.state.transferHistory.unshift({
      date: `Vòng ${this.state.gameweek}`,
      type: "buy",
      text: `${userClub.name} chiêu mộ ${targetPlayer.name} từ ${sellerClub.name} ($${Math.round(offerFee/1000000)}M)`
    });

    this.save();
    return { success: true, msg: `BOM TẤN! Đã chiêu mộ thành công ${targetPlayer.name} từ ${sellerClub.name} với giá $${offerFee.toLocaleString()}!` };
  }

  sellPlayer(playerId) {
    const userClub = this.getUserClub();
    if (!userClub) return { success: false, msg: "Lỗi CLB!" };
    if (userClub.players.length <= 11) {
      return { success: false, msg: "Đội bóng phải giữ lại tối thiểu 11 cầu thủ để thi đấu!" };
    }

    const idx = userClub.players.findIndex(p => p.id === playerId);
    if (idx === -1) return { success: false, msg: "Không tìm thấy cầu thủ!" };

    const p = userClub.players.splice(idx, 1)[0];
    const sellPrice = p.val || 5000000;
    userClub.budget = (userClub.budget || 0) + sellPrice;

    this.state.transferHistory = this.state.transferHistory || [];
    this.state.transferHistory.unshift({
      date: `Vòng ${this.state.gameweek}`,
      type: "sell",
      text: `${userClub.name} bán ${p.name} với giá +$${Math.round(sellPrice/1000000)}M`
    });

    this.save();
    return { success: true, msg: `Đã bán ${p.name} và thu về +$${sellPrice.toLocaleString()} vào ngân sách!` };
  }

  // ==========================================
  // HỆ THỐNG ĐÀO TẠO & HỌC VIỆN (TRAINING & ACADEMY)
  // ==========================================
  trainSquad(type) {
    const userClub = this.getUserClub();
    if (!userClub) return { success: false, msg: "Lỗi CLB!" };

    if (this.state.trainingSessionsLeft === undefined) {
      this.state.trainingSessionsLeft = 3;
    }

    if (this.state.trainingSessionsLeft <= 0) {
      return { success: false, msg: "Bạn đã hết lượt huấn luyện cho tuần này! Hãy thi đấu vòng tiếp theo để hồi phục." };
    }

    this.state.trainingSessionsLeft--;

    if (type === "fitness") {
      userClub.players.forEach(p => p.cond = Math.min(100, (p.cond || 80) + 15));
      this.save();
      return { success: true, msg: "Buổi tập thể lực & phục hồi hoàn tất! Thể lực toàn đội đã tăng thêm +15%." };
    } else if (type === "attack") {
      userClub.players.filter(p => p.pos === "FW" || p.pos === "MF").forEach(p => {
        if (p.att) {
          p.att.sho = Math.min(99, (p.att.sho || 70) + 1);
          p.att.pas = Math.min(99, (p.att.pas || 70) + 1);
        }
      });
      this.save();
      return { success: true, msg: "Buổi tập chiến thuật tấn công hoàn tất! Chỉ số sút bóng và chuyền của các tiền đạo/tiền vệ đã tăng +1!" };
    } else if (type === "defense") {
      userClub.players.filter(p => p.pos === "DF" || p.pos === "GK").forEach(p => {
        if (p.att) {
          p.att.def = Math.min(99, (p.att.def || 70) + 1);
          p.att.phy = Math.min(99, (p.att.phy || 70) + 1);
        }
      });
      this.save();
      return { success: true, msg: "Buổi tập phòng ngự & bọc lót hoàn tất! Khả năng phòng ngự và thể chất của hàng thủ đã tăng +1!" };
    }
  }

  promoteYouthWonderkid() {
    const userClub = this.getUserClub();
    if (!userClub) return { success: false, msg: "Lỗi CLB!" };

    if (userClub.budget < 5000000) {
      return { success: false, msg: "Cần $5,000,000 để cử chuyên gia tuyển chọn và ký hợp đồng đào tạo tài năng trẻ!" };
    }

    userClub.budget -= 5000000;

    const sport = this.state?.sport || "football";
    const positions = sport === "basketball"
      ? ["PG", "SG", "SF", "PF", "C"]
      : sport === "esports"
        ? ["TOP", "JGL", "MID", "ADC", "SUP"]
        : ["FW", "MF", "DF", "GK"];
    const chosenPos = positions[Math.floor(Math.random() * positions.length)];
    const firstNames = ["Leo", "Luka", "Kai", "Matteo", "Alexander", "Nguyễn", "Trần", "Phan", "Hoàng"];
    const lastNames = ["Silva", "Junior", "Santos", "Fernandez", "Quang Anh", "Hải Đăng", "Đức Huy", "Gia Bảo"];
    const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]} (Wonderkid)`;

    const baseOvr = 74 + Math.floor(Math.random() * 6); // 74 - 79
    const potential = 92 + Math.floor(Math.random() * 5); // 92 - 96

    const wonderkid = {
      id: `yk_${Date.now()}`,
      num: userClub.players.length + 1,
      name: name,
      pos: chosenPos,
      role: sport === "football" ? (chosenPos === "FW" ? "ST" : chosenPos === "MF" ? "AM" : chosenPos === "DF" ? "CB" : "GK") : chosenPos,
      ovr: baseOvr,
      pot: potential,
      age: 17 + Math.floor(Math.random() * 3), // 17 - 19 tuổi
      nat: userClub.leagueId === "vietnam_1" ? "VN" : "BR",
      wage: 15000,
      val: 25000000,
      cond: 100,
      mor: "high",
      form: [8, 8, 8, 8, 8],
      traits: ["speedster", "playmaker"],
      att: {
        pac: baseOvr + 8,
        sho: chosenPos === "FW" ? baseOvr + 6 : baseOvr - 5,
        pas: chosenPos === "MF" ? baseOvr + 7 : baseOvr,
        dri: baseOvr + 6,
        def: chosenPos === "DF" ? baseOvr + 6 : 50,
        phy: baseOvr + 2
      }
    };

    userClub.players.push(wonderkid);
    this.save();
    return { success: true, msg: `🎉 PHÁT HIỆN THẦN ĐỒNG MỚI! Học viện đã cho ra lò viên ngọc thô ${wonderkid.name} (${wonderkid.pos} · OVR ${wonderkid.ovr} · Tiềm năng ${wonderkid.pot})!` };
  }

  // ==========================================
  // NÂNG CẤP CƠ SỞ VẬT CHẤT (FACILITIES UPGRADE)
  // ==========================================
  upgradeFacility(type) {
    const userClub = this.getUserClub();
    if (!userClub || !this.state) return { success: false, msg: "Lỗi CLB!" };
    if (!this.state.facilities) {
      this.state.facilities = { stadiumLevel: 4, trainingLevel: 3, youthLevel: 3, medicalLevel: 3, commercialLevel: 3 };
    }
    const fac = this.state.facilities;

    const specs = {
      stadium: { key: "stadiumLevel", cost: 15000000, label: "Sân đấu / Nhà thi đấu", effect: "tăng sức chứa & +$200K thu nhập vé/tuần" },
      training: { key: "trainingLevel", cost: 10000000, label: "Trung tâm Huấn luyện", effect: "tăng hiệu quả bài tập & phát triển chỉ số" },
      youth: { key: "youthLevel", cost: 12000000, label: "Học viện Trẻ", effect: "tăng tỷ lệ sản sinh thần đồng 95+" },
      medical: { key: "medicalLevel", cost: 8000000, label: "Trung tâm Y tế & Hồi phục", effect: "giảm nguy cơ chấn thương & tăng hồi phục thể lực" },
      commercial: { key: "commercialLevel", cost: 10000000, label: "Khu Thương mại & Tài trợ", effect: "+$350K doanh thu thương mại mỗi tuần" }
    };

    const spec = specs[type];
    if (!spec) return { success: false, msg: "Cơ sở vật chất không xác định!" };
    const currentLvl = fac[spec.key] || 3;
    if (currentLvl >= 10) return { success: false, msg: `${spec.label} đã đạt cấp tối đa (Cấp 10)!` };
    if (userClub.budget < spec.cost) {
      return { success: false, msg: `Cần $${spec.cost.toLocaleString()} để nâng cấp ${spec.label}! Hiện có: $${userClub.budget.toLocaleString()}` };
    }

    userClub.budget -= spec.cost;
    fac[spec.key] = currentLvl + 1;
    if (type === "stadium") userClub.stadiumCapacity = (userClub.stadiumCapacity || 25000) + 5000;
    this.save();
    return { success: true, msg: `🏗️ Đã xây dựng & nâng cấp ${spec.label} lên Cấp ${fac[spec.key]}! (${spec.effect})` };
  }

  // ==========================================
  // SỰ KIỆN PHÒNG THAY ĐỒ (LOCKER ROOM EVENTS)
  // ==========================================
  generateRandomDilemma() {
    if (Math.random() > 0.45) return; // ~45% xác suất

    const dilemmas = [
      {
        id: `dil_${Date.now()}`,
        title: "Cầu thủ ngôi sao bất mãn vì bị thay ra",
        desc: "Tiền đạo trụ cột cảm thấy thất vọng vì không được đá trọn vẹn 90 phút và có thái độ vùng vằng trong đường hầm.",
        options: [
          { text: "Gọi riêng vào văn phòng giải thích chiến thuật (+Tinh thần, +Gắn kết)", impact: { morale: 8, confidence: 2 } },
          { text: "Cảnh cáo công khai: Không ai lớn hơn đội bóng! (+Kỷ luật, -Tinh thần sao)", impact: { discipline: 10, morale: -4 } }
        ],
        resolved: false
      },
      {
        id: `dil_${Date.now()}_2`,
        title: "Lời mời phỏng vấn độc quyền từ truyền thông",
        desc: "Đài truyền hình quốc gia muốn phỏng vấn bạn về tham vọng lật đổ các ông lớn mùa giải này.",
        options: [
          { text: "Tự tin khẳng định mục tiêu vô địch! (+Danh tiếng, +Kỳ vọng ban lãnh đạo)", impact: { rep: 5, board: 3 } },
          { text: "Khiêm tốn giữ kín chiến lược, tập trung từng trận (+Tập trung)", impact: { morale: 4, board: 1 } }
        ],
        resolved: false
      },
      {
        id: `dil_${Date.now()}_3`,
        title: "Nhà tài trợ đề xuất trận giao hữu thương mại",
        desc: "Một thương hiệu muốn tài trợ thêm $5,000,000 nếu đội đá thêm 1 trận giao hữu giữa tuần.",
        options: [
          { text: "Đồng ý nhận tiền ngay (+Ngân sách $5M, -10% Thể lực toàn đội)", impact: { money: 5000000, fitness: -10 } },
          { text: "Từ chối để giữ thể lực tối đa cho trận cầu đinh (+Thể lực)", impact: { fitness: 5, morale: 3 } }
        ],
        resolved: false
      }
    ];

    this.state.currentDilemma = dilemmas[Math.floor(Math.random() * dilemmas.length)];
  }

  resolveDressingRoomDilemma(choiceIdx) {
    if (!this.state || !this.state.currentDilemma) return;
    const d = this.state.currentDilemma;
    const opt = d.options[choiceIdx];
    if (!opt) return;

    const userClub = this.getUserClub();
    const imp = opt.impact || {};

    if (imp.money && userClub) userClub.budget = (userClub.budget || 0) + imp.money;
    if (imp.fitness && userClub) {
      userClub.players.forEach(p => p.cond = Math.max(30, Math.min(100, (p.cond || 80) + imp.fitness)));
    }
    if (imp.board) {
      this.state.manager.boardConfidence = Math.max(20, Math.min(100, (this.state.manager.boardConfidence || 90) + imp.board));
    }
    if (imp.rep) {
      this.state.manager.reputation = Math.min(99, (this.state.manager.reputation || 80) + imp.rep);
    }

    d.resolved = true;
    this.save();
    return `Đã đưa ra quyết định: "${opt.text}"!`;
  }

  // Tiện ích Cheat / Sandbox Pro
  cheatMoney(amount = 100000000) {
    const c = this.getUserClub();
    if (c) { c.budget = (c.budget || 0) + amount; this.save(); }
  }

  cheatFitness() {
    const c = this.getUserClub();
    if (c && Array.isArray(c.players)) {
      c.players.forEach(p => { p.cond = 100; p.mor = "high"; });
      this.save();
    }
  }

  cheatSuperTeam() {
    const c = this.getUserClub();
    if (c && Array.isArray(c.players)) {
      c.players.forEach(p => { p.ovr = 95; p.att = { pac: 95, sho: 95, pas: 95, dri: 95, def: 95, phy: 95 }; });
      this.save();
    }
  }

  save() {
    if (!this.state) return;
    try {
      localStorage.setItem("kaiser_pro_master_save", JSON.stringify(this.state));
    } catch (e) {
      console.error("Lỗi ghi save:", e);
    }
  }
}

window.kaiserGame = new KaiserGameController();