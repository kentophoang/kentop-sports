// ========================================================
// KAISER 2D CANVAS MATCH ENGINE - ĐỘNG CƠ MÔ PHỎNG 60 FPS
// ========================================================

class KaiserMatchEngine {
  constructor(homeClub, awayClub, canvas, options = {}) {
    this.homeClub = homeClub;
    this.awayClub = awayClub;
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.options = { speed: 50, ...options };

    this.minute = 0;
    this.homeScore = 0;
    this.awayScore = 0;
    this.homeXG = 0.0;
    this.awayXG = 0.0;

    this.homeSubsCount = 0;
    this.awaySubsCount = 0;
    this.maxSubs = 5;

    // Hệ thống Đột phá: Thanh Hưng Phấn Chiến Thuật (Tactical Momentum) 0 - 100%
    this.momentum = 35; // Khởi đầu 35%
    this.activeBuffs = {
      tikiTakaUntil: 0,
      catenaccioUntil: 0,
      fergieTimeActive: false
    };

    // Tọa độ quả bóng (0 - 100%)
    this.ball = { x: 50, y: 50, targetX: 50, targetY: 50, speed: 0.1 };
    this.possession = "home";

    // Danh sách 22 cầu thủ trên sân 2D (Tọa độ X, Y chuẩn hóa)
    this.playersOnPitch = this.initPitchPlayers();

    this.homeStats = {
      shots: 0,
      shotsOnTarget: 0,
      possession: 50,
      corners: 0,
      fouls: 0,
      yellowCards: 0,
      redCards: 0,
      scorers: [],
      cards: [],
      subs: []
    };

    this.awayStats = {
      shots: 0,
      shotsOnTarget: 0,
      possession: 50,
      corners: 0,
      fouls: 0,
      yellowCards: 0,
      redCards: 0,
      scorers: [],
      cards: [],
      subs: []
    };

    // Điểm đánh giá từng cầu thủ (1.0 - 10.0)
    this.ratings = {};
    const allPlayers = [...(this.homeClub.players || []), ...(this.awayClub.players || [])];
    allPlayers.forEach(p => {
      if (p && p.id) {
        this.ratings[p.id] = 6.4 + Math.round(Math.random() * 4) / 10;
      }
    });

    this.timeline = [];
    this.events = [];
    this.isRunning = false;
    this.isPaused = false;
    this.isHalftime = false;
    this.isFinished = false;
    this.timerId = null;
    this._rafId = null;

    // Callbacks
    this.onTick = null;
    this.onEvent = null;
    this.onFinish = null;

    this.calculateTeamStrengths();
    if (this.canvas && this.ctx) {
      this.startCanvasRenderLoop();
    }
  }

  initPitchPlayers() {
    const list = [];
    const homeStarting = (this.homeClub.players || []).slice(0, 11);
    const homeCoords = [
      { x: 8, y: 50 },  // GK
      { x: 20, y: 20 }, // LB
      { x: 18, y: 40 }, // CB
      { x: 18, y: 60 }, // CB
      { x: 20, y: 80 }, // RB
      { x: 30, y: 50 }, // DM
      { x: 34, y: 32 }, // CM
      { x: 34, y: 68 }, // CM
      { x: 42, y: 22 }, // LW
      { x: 44, y: 50 }, // ST
      { x: 42, y: 78 }  // RW
    ];

    homeStarting.forEach((p, i) => {
      const coord = homeCoords[i] || { x: 25, y: 50 };
      list.push({
        id: p.id,
        name: p.name,
        num: p.num || (i + 1),
        side: "home",
        baseX: coord.x,
        baseY: coord.y,
        currX: coord.x,
        currY: coord.y,
        color: this.homeClub.primaryColor || "#38bdf8"
      });
    });

    const awayStarting = (this.awayClub.players || []).slice(0, 11);
    const awayCoords = [
      { x: 92, y: 50 }, // GK
      { x: 80, y: 80 }, // LB
      { x: 82, y: 60 }, // CB
      { x: 82, y: 40 }, // CB
      { x: 80, y: 20 }, // RB
      { x: 70, y: 50 }, // DM
      { x: 66, y: 68 }, // CM
      { x: 66, y: 32 }, // CM
      { x: 58, y: 78 }, // LW
      { x: 56, y: 50 }, // ST
      { x: 58, y: 22 }  // RW
    ];

    awayStarting.forEach((p, i) => {
      const coord = awayCoords[i] || { x: 75, y: 50 };
      list.push({
        id: p.id,
        name: p.name,
        num: p.num || (i + 1),
        side: "away",
        baseX: coord.x,
        baseY: coord.y,
        currX: coord.x,
        currY: coord.y,
        color: this.awayClub.primaryColor || "#ef4444"
      });
    });

    return list;
  }

  calculateTeamStrengths() {
    const calc = (club) => {
      if (!club || !club.players || club.players.length === 0) return 70;
      const s = club.players.slice(0, 11);
      let ovrSum = 0;
      s.forEach(p => {
        const cond = (p.cond ?? 100) / 100;
        ovrSum += (p.ovr || 75) * (0.7 + 0.3 * cond);
      });
      return ovrSum / Math.max(1, s.length);
    };
    this.homePower = calc(this.homeClub);
    this.awayPower = calc(this.awayClub);

    const total = Math.max(1, this.homePower + this.awayPower);
    this.homeStats.possession = Math.round((this.homePower / total) * 100);
    this.awayStats.possession = 100 - this.homeStats.possession;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.isPaused = false;
    if (this.canvas) KAISER_DATA.sound.whistle();
    this.addEvent("kickoff", `Trọng tài nổi còi bắt đầu trận đấu giữa ${this.homeClub.name} và ${this.awayClub.name}!`);
    this.runLoop();
  }

  pause() {
    this.isPaused = true;
    if (this.timerId) clearTimeout(this.timerId);
  }

  resume() {
    if (!this.isRunning || !this.isPaused) return;
    this.isPaused = false;
    this.runLoop();
  }

  setSpeed(ms) {
    this.options.speed = ms;
  }

  touchlineShout(type) {
    if (type === "push") {
      this.homePower += 2.5;
      this.addEvent("shout", `HLV hét lớn từ đường biên: "TIẾN LÊN! DỒN LÊN TẤN CÔNG!"`);
    } else if (type === "focus") {
      this.homePower += 1.5;
      this.addEvent("shout", `HLV nhắc nhở: "TẬP TRUNG! BỌC LÓT VÀ GIỮ CỰ LY ĐỘI HÌNH!"`);
    } else if (type === "praise") {
      this.addEvent("shout", `HLV vỗ tay khích lệ: "LÀM TỐT LẮM! TIẾP TỤC DUY TRÌ NHỊP ĐỘ!"`);
    } else {
      this.homePower += 3.0;
      this.addEvent("shout", `HLV yêu cầu: "ĐÒI HỎI NHIỀU HƠN! TĂNG TỐC VÀ ÁP SÁT RÁT LÊN!"`);
    }
  }

  // ========================================================
  // LỐI CHƠI ĐỘT PHÁ MỚI: THẺ BÀI THẾ TRẬN TRỰC TIẾP (TACTICAL CARDS)
  // ========================================================
  activateTacticalCard(cardType) {
    if (this.isFinished) return { success: false, msg: "Trận đấu đã kết thúc!" };

    if (cardType === "tikitaka") {
      if (this.momentum < 35) return { success: false, msg: `Cần 35% Hưng phấn (Hiện có: ${Math.round(this.momentum)}%)!` };
      this.momentum -= 35;
      this.activeBuffs.tikiTakaUntil = this.minute + 15;
      this.homePower += 4.0;
      this.addEvent("card", `⚡ THẺ CHIẾN THUẬT: [Tiki-Taka Overload] được kích hoạt! Tăng kiểm soát bóng và cự ly chuyền ngắn trong 15 phút!`);
      return { success: true, msg: "Đã kích hoạt Tiki-Taka Overload (15 phút)!" };
    } 
    else if (cardType === "gegenpress") {
      if (this.momentum < 40) return { success: false, msg: `Cần 40% Hưng phấn (Hiện có: ${Math.round(this.momentum)}%)!` };
      this.momentum -= 40;
      this.addEvent("card", `🎯 THẺ CHIẾN THUẬT: [Gegenpressing Thần Tốc]! Toàn đội ập vào cướp bóng ngay trước vòng cấm đối phương!`);
      // Lập tức tạo một cơ hội phản công ăn bàn nguy hiểm
      this.executeCounterPressChance();
      return { success: true, msg: "Đã kích hoạt Gegenpressing thần tốc!" };
    } 
    else if (cardType === "catenaccio") {
      if (this.momentum < 30) return { success: false, msg: `Cần 30% Hưng phấn (Hiện có: ${Math.round(this.momentum)}%)!` };
      this.momentum -= 30;
      this.activeBuffs.catenaccioUntil = this.minute + 15;
      this.addEvent("card", `🛡️ THẺ CHIẾN THUẬT: [Bê Tông Catenaccio]! Khóa chặt mọi khoảng trống, giảm 80% độ nguy hiểm các đợt tấn công đối thủ!`);
      return { success: true, msg: "Đã kích hoạt Bê Tông Catenaccio (15 phút)!" };
    } 
    else if (cardType === "fergietime") {
      if (this.minute < 70) return { success: false, msg: "Thẻ Bàn Tay Vàng Fergie Time chỉ mở khóa từ phút 70 trở đi!" };
      if (this.momentum < 50) return { success: false, msg: `Cần 50% Hưng phấn (Hiện có: ${Math.round(this.momentum)}%)!` };
      this.momentum -= 50;
      this.activeBuffs.fergieTimeActive = true;
      this.homePower += 8.0;
      this.addEvent("card", `🔥 THẺ ĐẶC BIỆT: [Bàn Tay Vàng Fergie Time]! Toàn đội tràn lên với tinh thần quật khởi không còn gì để mất!`);
      return { success: true, msg: "Đã kích hoạt Bàn Tay Vàng Fergie Time!" };
    }
    return { success: false, msg: "Thẻ không hợp lệ!" };
  }

  // Pha bóng phản công nguy hiểm tức thì từ Gegenpressing
  executeCounterPressChance() {
    this.possession = "home";
    this.ball.targetX = 85;
    this.ball.targetY = 50;
    const forwards = this.homeClub.players.slice(0, 11).filter(p => p.pos === "FW" || p.pos === "MF");
    const shooter = forwards[Math.floor(Math.random() * forwards.length)] || this.homeClub.players[0];

    this.homeStats.shots++;
    const shotXG = 0.55;
    this.homeXG = Math.round((this.homeXG + shotXG) * 100) / 100;

    if (Math.random() < 0.65) {
      this.homeScore++;
      this.homeStats.shotsOnTarget++;
      this.homeStats.scorers.push({ minute: this.minute, name: shooter.name });
      if (this.canvas) KAISER_DATA.sound.goalRoar();
      this.timeline.push({ minute: this.minute, type: "goal", label: `⚽ ${shooter.name} (${this.minute}')` });
      this.addEvent("goal", `Phút ${this.minute}': VÀOOOO! Cướp bóng thành công và ${shooter.name} dứt điểm cháy lưới! [${this.homeScore} - ${this.awayScore}]`, "home");
    } else {
      this.homeStats.shotsOnTarget++;
      this.addEvent("save", `Phút ${this.minute}': Gegenpressing thành công nhưng cú dứt điểm của ${shooter.name} bị thủ môn cản phá xuất sắc!`);
    }
  }

  // Phòng thay đồ giờ nghỉ giữa hiệp (Half-time Team Talk)
  applyHalfTimeTalk(talkType) {
    if (talkType === "hairdryer") {
      this.homePower += 4.0;
      this.momentum = Math.min(100, this.momentum + 20);
      this.addEvent("halftime", `HLV "sấy tóc" dữ dội trong phòng thay đồ! Cầu thủ bước ra sân với ánh mắt rực lửa! (+4 Sức mạnh, +20 Hưng phấn)`);
    } else if (talkType === "calm") {
      this.momentum = Math.min(100, this.momentum + 35);
      this.addEvent("halftime", `HLV động viên ân cần: "Hãy tự tin chơi đúng phong độ, chúng ta làm được!" (+35 Hưng phấn)`);
    } else if (talkType === "defensive") {
      this.activeBuffs.catenaccioUntil = 60; // 15 phút đầu hiệp 2
      this.addEvent("halftime", `HLV yêu cầu giữ chắc cự ly đội hình, không cho đối thủ tạo khoảng trống! (Khóa chặt hiệp 2)`);
    } else if (talkType === "allout") {
      this.homePower += 6.0;
      this.addEvent("halftime", `HLV phát động tấn công tổng lực: "Dồn hết lên phần sân đối phương!" (+6 Sức mạnh công)`);
    }
    this.resume();
  }

  substitute(isHome, outPlayerId, inPlayerId) {
    const club = isHome ? this.homeClub : this.awayClub;
    const stats = isHome ? this.homeStats : this.awayStats;
    let count = isHome ? this.homeSubsCount : this.awaySubsCount;

    if (count >= this.maxSubs) return { success: false, msg: "Đã sử dụng hết 5 lượt thay người!" };

    const outIdx = club.players.findIndex(p => p.id === outPlayerId);
    const inIdx = club.players.findIndex(p => p.id === inPlayerId);
    if (outIdx === -1 || inIdx === -1) return { success: false, msg: "Không tìm thấy cầu thủ!" };

    const outP = club.players[outIdx];
    const inP = club.players[inIdx];

    club.players[outIdx] = inP;
    club.players[inIdx] = outP;

    if (isHome) this.homeSubsCount++; else this.awaySubsCount++;

    stats.subs.push({ minute: this.minute, in: inP.name, out: outP.name });
    this.timeline.push({ minute: this.minute, type: "sub", label: `🔄 ${inP.name} vào thay ${outP.name}` });
    this.addEvent("sub", `Phút ${this.minute}': THAY NGƯỜI [${club.name}]. ${inP.name} (#${inP.num || '?'}) vào sân thế chỗ cho ${outP.name}!`);

    this.playersOnPitch = this.initPitchPlayers();
    this.calculateTeamStrengths();
    return { success: true, msg: `Đã thay ${inP.name} vào sân!` };
  }

  simulateInstant() {
    this.pause();
    while (this.minute < 90) {
      this.minute++;
      this.simulateMinute();
    }
    return this.finishMatch();
  }

  runLoop() {
    if (this.isPaused || !this.isRunning) return;

    if (this.minute === 45 && !this.isHalftime) {
      this.isHalftime = true;
      if (this.canvas) KAISER_DATA.sound.whistle();
      this.addEvent("halftime", `Hiệp 1 khép lại. Tỉ số: ${this.homeClub.name} ${this.homeScore} - ${this.awayScore} ${this.awayClub.name}`);
      this.pause();
      if (this.onHalftime) this.onHalftime(this);
      if (this.onTick) this.onTick(this);
      return;
    }

    if (this.minute >= 90) {
      this.finishMatch();
      return;
    }

    this.minute++;
    this.simulateMinute();

    if (this.onTick) this.onTick(this);
    this.timerId = setTimeout(() => this.runLoop(), this.options.speed);
  }

  simulateMinute() {
    // Tăng Hưng Phấn theo thời gian (+0.8% mỗi phút, max 100%)
    this.momentum = Math.min(100, Math.round((this.momentum + 0.8) * 10) / 10);

    // Kiểm tra hết hạn hiệu ứng thẻ chiến thuật
    if (this.activeBuffs.tikiTakaUntil > 0 && this.minute >= this.activeBuffs.tikiTakaUntil) {
      this.activeBuffs.tikiTakaUntil = 0;
      this.homePower = Math.max(70, this.homePower - 4.0);
      this.addEvent("info", `Phút ${this.minute}': Hiệu ứng Tiki-Taka Overload đã hết thời gian duy trì.`);
    }
    if (this.activeBuffs.catenaccioUntil > 0 && this.minute >= this.activeBuffs.catenaccioUntil) {
      this.activeBuffs.catenaccioUntil = 0;
      this.addEvent("info", `Phút ${this.minute}': Hiệu ứng Bê Tông Catenaccio đã kết thúc.`);
    }

    // Hao mòn thể lực nhẹ
    if (this.homeClub.players) {
      this.homeClub.players.slice(0, 11).forEach(p => { if (p) p.cond = Math.max(30, (p.cond || 100) - 0.25); });
    }
    if (this.awayClub.players) {
      this.awayClub.players.slice(0, 11).forEach(p => { if (p) p.cond = Math.max(30, (p.cond || 100) - 0.25); });
    }

    // Cập nhật vị trí bóng ngẫu nhiên
    if (this.possession === "home") {
      this.ball.targetX = 40 + Math.random() * 52;
      this.ball.targetY = 20 + Math.random() * 60;
    } else {
      this.ball.targetX = 8 + Math.random() * 52;
      this.ball.targetY = 20 + Math.random() * 60;
    }

    // Cơ hội sút / ghi bàn (~16% mỗi phút)
    if (Math.random() > 0.16) return;

    // Ảnh hưởng Tiki-taka lên tỷ lệ kiểm soát
    let homeWeight = this.homePower;
    if (this.activeBuffs.tikiTakaUntil > 0) homeWeight += 12;

    const isHomeAtk = Math.random() < (homeWeight / (homeWeight + this.awayPower));
    this.possession = isHomeAtk ? "home" : "away";

    // Nếu đối phương tấn công nhưng đang bật Bê Tông Catenaccio, hóa giải 75%
    if (!isHomeAtk && this.activeBuffs.catenaccioUntil > 0 && Math.random() < 0.75) {
      this.addEvent("save", `Phút ${this.minute}': Bê Tông Catenaccio phát huy tác dụng! Hàng thủ bọc lót chặn đứng đợt hãm thành nguy hiểm của ${this.awayClub.name}!`);
      return;
    }

    const atkClub = isHomeAtk ? this.homeClub : this.awayClub;
    const defClub = isHomeAtk ? this.awayClub : this.homeClub;
    const atkStats = isHomeAtk ? this.homeStats : this.awayStats;
    const defStats = isHomeAtk ? this.awayStats : this.homeStats;

    if (!atkClub.players || !defClub.players || atkClub.players.length === 0 || defClub.players.length === 0) return;

    const roll = Math.random();

    if (roll < 0.70) {
      // Cú sút
      atkStats.shots++;
      const forwards = atkClub.players.slice(0, 11).filter(p => p.pos === "FW" || p.pos === "MF");
      const shooter = forwards[Math.floor(Math.random() * forwards.length)] || atkClub.players[0];

      this.ball.targetX = isHomeAtk ? 95 : 5;
      this.ball.targetY = 40 + Math.random() * 20;

      const shotXG = Math.round((0.08 + Math.random() * 0.35) * 100) / 100;
      if (isHomeAtk) this.homeXG = Math.round((this.homeXG + shotXG) * 100) / 100;
      else this.awayXG = Math.round((this.awayXG + shotXG) * 100) / 100;

      let shootVal = (shooter.att?.sho || 75) + (Math.random() * 20 - 8);
      // Buff từ Fergie Time
      if (isHomeAtk && this.activeBuffs.fergieTimeActive) {
        shootVal += 16;
      }

      const defContest = (defClub.players[1]?.att?.def || 75) + (Math.random() * 20 - 8);

      if (shootVal > defContest * 0.85) {
        atkStats.shotsOnTarget++;
        const gkSaving = (defClub.players[0]?.att?.def || 80) + (Math.random() * 18 - 8);

        if (shootVal > gkSaving) {
          // BÀN THẮNG!
          if (isHomeAtk) this.homeScore++; else this.awayScore++;
          atkStats.scorers.push({ minute: this.minute, name: shooter.name });

          if (this.ratings[shooter.id] !== undefined) {
            this.ratings[shooter.id] = Math.min(10, this.ratings[shooter.id] + 1.2);
          }
          if (this.canvas) KAISER_DATA.sound.goalRoar();

          this.timeline.push({ minute: this.minute, type: "goal", label: `⚽ ${shooter.name} (${this.minute}')` });
          this.addEvent("goal", `Phút ${this.minute}': VÀOOOO! Cú ra chân thần sầu của ${shooter.name}! [${this.homeScore} - ${this.awayScore}]`, isHomeAtk ? "home" : "away");
        } else {
          // Thủ môn cản phá
          const gk = defClub.players[0];
          if (gk && this.ratings[gk.id] !== undefined) {
            this.ratings[gk.id] = Math.min(10, this.ratings[gk.id] + 0.3);
          }
          this.addEvent("save", `Phút ${this.minute}': Thủ môn ${gk ? gk.name : 'đối phương'} xuất sắc bay người cản phá cú sút của ${shooter.name}!`);
        }
      } else {
        if (Math.random() < 0.4) atkStats.corners++;
      }
    } else if (roll < 0.85) {
      atkStats.corners++;
    } else if (roll < 0.96) {
      defStats.fouls++;
      if (Math.random() < 0.35) {
        defStats.yellowCards++;
        const faulted = defClub.players.slice(0, 11)[Math.floor(Math.random() * 5) + 1] || defClub.players[1] || defClub.players[0];
        const fName = faulted ? faulted.name : "Hậu vệ";
        this.timeline.push({ minute: this.minute, type: "yellow", label: `🟨 ${fName}` });
        this.addEvent("yellow", `Phút ${this.minute}': Thẻ vàng cho ${fName} sau pha phạm lỗi kéo người.`);
      }
    } else {
      defStats.redCards++;
      const faulted = defClub.players.slice(0, 11)[Math.floor(Math.random() * 5) + 1] || defClub.players[1] || defClub.players[0];
      const fName = faulted ? faulted.name : "Cầu thủ đối phương";
      this.timeline.push({ minute: this.minute, type: "red", label: `🟥 ${fName}` });
      this.addEvent("red", `Phút ${this.minute}': THẺ ĐỎ! ${fName} bị truất quyền thi đấu vì phạm lỗi nguy hiểm!`);
      this.calculateTeamStrengths();
    }
  }

  addEvent(type, text, side = "neutral") {
    const item = { minute: this.minute, type, text, side, score: `${this.homeScore} - ${this.awayScore}` };
    this.events.unshift(item);
    if (this.onEvent) this.onEvent(item);
  }

  finishMatch() {
    this.isRunning = false;
    this.isFinished = true;
    if (this.timerId) clearTimeout(this.timerId);
    if (this._rafId) cancelAnimationFrame(this._rafId);

    if (this.canvas) KAISER_DATA.sound.whistle();
    this.addEvent("fulltime", `HẾT GIỜ! Tỉ số chung cuộc: ${this.homeClub.name} ${this.homeScore} - ${this.awayScore} ${this.awayClub.name}`);

    // MOTM
    let bestPlayer = null, maxR = 0;
    const allStarters = [...(this.homeClub.players || []).slice(0, 11), ...(this.awayClub.players || []).slice(0, 11)];
    allStarters.forEach(p => {
      if (!p) return;
      const r = this.ratings[p.id] || 6.5;
      if (r > maxR) { maxR = r; bestPlayer = p; }
    });

    const result = {
      homeClub: this.homeClub,
      awayClub: this.awayClub,
      homeScore: this.homeScore,
      awayScore: this.awayScore,
      homeXG: this.homeXG,
      awayXG: this.awayXG,
      homeStats: this.homeStats,
      awayStats: this.awayStats,
      timeline: this.timeline,
      ratings: this.ratings,
      motm: bestPlayer || allStarters[0],
      events: this.events
    };

    if (this.onFinish) this.onFinish(result);
    return result;
  }

  startCanvasRenderLoop() {
    if (!this.canvas || !this.ctx) return;
    const render = () => {
      if (this.isFinished) return;
      this.draw2DPitch();
      this._rafId = requestAnimationFrame(render);
    };
    this._rafId = requestAnimationFrame(render);
  }

  draw2DPitch() {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Mặt cỏ sân sọc ngang
    ctx.fillStyle = "#113822";
    ctx.fillRect(0, 0, w, h);
    const stripes = 8;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#144229" : "#113822";
      ctx.fillRect(i * (w / stripes), 0, w / stripes, h);
    }

    // Vạch biên & vạch giữa
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, w - 32, h - 32);

    ctx.beginPath();
    ctx.moveTo(w / 2, 16);
    ctx.lineTo(w / 2, h - 16);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 45, 0, Math.PI * 2);
    ctx.stroke();

    // Vòng cấm địa 2 bên (Penalty Box)
    ctx.strokeRect(16, h / 2 - 60, 65, 120);
    ctx.strokeRect(w - 81, h / 2 - 60, 65, 120);

    // Cầu môn
    ctx.strokeRect(6, h / 2 - 30, 10, 60);
    ctx.strokeRect(w - 16, h / 2 - 30, 10, 60);

    // 22 Cầu thủ
    this.playersOnPitch.forEach(p => {
      p.currX += (p.baseX - p.currX) * 0.05;
      p.currY += (p.baseY - p.currY) * 0.05;

      const px = (p.currX / 100) * w;
      const py = (p.currY / 100) * h;

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 8px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.num, px, py);
    });

    // Quả bóng
    this.ball.x += (this.ball.targetX - this.ball.x) * 0.08;
    this.ball.y += (this.ball.targetY - this.ball.y) * 0.08;

    const bx = (this.ball.x / 100) * w;
    const by = (this.ball.y / 100) * h;

    ctx.beginPath();
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(255,255,255,0.8)";
    ctx.shadowBlur = 10;
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Hiển thị Banner Chiến thuật trực quan trên sân
    let activeBuffText = "";
    if (this.activeBuffs.tikiTakaUntil > 0) activeBuffText = `⚡ TIKI-TAKA OVERLOAD (CÒN ${Math.max(0, this.activeBuffs.tikiTakaUntil - this.minute)}')`;
    else if (this.activeBuffs.catenaccioUntil > 0) activeBuffText = `🛡️ BÊ TÔNG CATENACCIO (CÒN ${Math.max(0, this.activeBuffs.catenaccioUntil - this.minute)}')`;
    else if (this.activeBuffs.fergieTimeActive) activeBuffText = `🔥 FERGIE TIME (DỒN TOÀN LỰC DỨT ĐIỂM!)`;

    if (activeBuffText) {
      ctx.fillStyle = "rgba(11, 14, 20, 0.85)";
      ctx.fillRect(w / 2 - 150, 20, 300, 26);
      ctx.strokeStyle = "#E5A93C";
      ctx.lineWidth = 1;
      ctx.strokeRect(w / 2 - 150, 20, 300, 26);

      ctx.fillStyle = "#E5A93C";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(activeBuffText, w / 2, 33);
    }
  }
}

// ========================================================
// KENTOP BASKETBALL 2D ENGINE (5v5 · 4 QUARTERS · 48 MINS)
// ========================================================
class BasketballMatchEngine {
  constructor(homeClub, awayClub, canvas, options = {}) {
    this.homeClub = homeClub;
    this.awayClub = awayClub;
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.options = { speed: 50, ...options };

    this.minute = 0;
    this.maxMinutes = 48;
    this.homeScore = 0;
    this.awayScore = 0;
    this.homeXG = 0; // Dùng làm % FG / Hiệu suất ném
    this.awayXG = 0;

    this.homeSubsCount = 0;
    this.awaySubsCount = 0;
    this.maxSubs = 8;

    this.momentum = 35;
    this.activeBuffs = { tikiTakaUntil: 0, catenaccioUntil: 0, fergieTimeActive: false };

    this.ball = { x: 50, y: 50, targetX: 50, targetY: 50 };
    this.possession = "home";
    this.playersOnPitch = this.initCourtPlayers();

    this.homeStats = { shots: 0, shotsOnTarget: 0, possession: 50, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, scorers: [], cards: [], subs: [] };
    this.awayStats = { shots: 0, shotsOnTarget: 0, possession: 50, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, scorers: [], cards: [], subs: [] };

    this.ratings = {};
    [...(homeClub.players || []), ...(awayClub.players || [])].forEach(p => {
      if (p && p.id) this.ratings[p.id] = 6.8 + Math.round(Math.random() * 4) / 10;
    });

    this.timeline = [];
    this.events = [];
    this.isRunning = false;
    this.isPaused = false;
    this.isHalftime = false;
    this.isFinished = false;
    this.timerId = null;
    this._rafId = null;

    this.onTick = null;
    this.onEvent = null;
    this.onHalftime = null;
    this.onFinish = null;

    this.homeStr = (homeClub.power?.ovr || 80) + 2;
    this.awayStr = awayClub.power?.ovr || 80;

    if (this.canvas && this.ctx) this.startCanvasRenderLoop();
  }

  initCourtPlayers() {
    const list = [];
    const hCoords = [{ x: 22, y: 50 }, { x: 28, y: 24 }, { x: 28, y: 76 }, { x: 38, y: 34 }, { x: 38, y: 66 }];
    const aCoords = [{ x: 78, y: 50 }, { x: 72, y: 24 }, { x: 72, y: 76 }, { x: 62, y: 34 }, { x: 62, y: 66 }];

    (this.homeClub.players || []).slice(0, 5).forEach((p, i) => {
      const c = hCoords[i] || { x: 30, y: 50 };
      list.push({ id: p.id, team: "home", num: p.num || (i + 1), baseX: c.x, baseY: c.y, currX: c.x, currY: c.y, color: this.homeClub.primaryColor || "#F59E0B" });
    });
    (this.awayClub.players || []).slice(0, 5).forEach((p, i) => {
      const c = aCoords[i] || { x: 70, y: 50 };
      list.push({ id: p.id, team: "away", num: p.num || (i + 1), baseX: c.x, baseY: c.y, currX: c.x, currY: c.y, color: this.awayClub.primaryColor || "#EF4444" });
    });
    return list;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.isPaused = false;
    if (window.KAISER_DATA && KAISER_DATA.sound) KAISER_DATA.sound.buzzer();
    this.addEvent("system", "🏀 Tiếng còi khai cuộc Hiệp 1 vang lên!");
    this.scheduleNextTick();
  }

  pause() { this.isPaused = true; if (this.timerId) clearTimeout(this.timerId); }
  resume() { if (!this.isFinished) { this.isPaused = false; this.scheduleNextTick(); } }
  setSpeed(ms) { this.options.speed = ms; }

  scheduleNextTick() {
    if (this.isPaused || this.isFinished) return;
    this.timerId = setTimeout(() => { this.stepMinute(); }, this.options.speed);
  }

  touchlineShout(type) {
    if (this.isFinished || this.isPaused) return;
    const msgs = {
      encourage: "🏀 HLV gọi Hội ý nhanh: 'Giữ nhịp độ, phòng ngự chặt bảng rổ!'",
      attack: "🔥 HLV hét lớn: 'Run & Gun! Bắn 3 điểm liên tục!'",
      focus: "🛡️ HLV nhắc nhở: 'Không phạm lỗi thừa, khóa chặt tay ném chủ lực!'",
      calm: "❄️ HLV ra dấu: 'Chậm lại, kiểm soát bóng chắc chắn!'"
    };
    this.momentum = Math.min(100, this.momentum + 6);
    this.addEvent("shout", msgs[type] || msgs.encourage);
  }

  activateTacticalCard(cardType) {
    if (this.isFinished) return { success: false, msg: "Trận đấu đã kết thúc!" };
    if (cardType === "tikitaka" && this.momentum >= 35) {
      this.momentum -= 35;
      this.activeBuffs.tikiTakaUntil = this.minute + 8;
      this.addEvent("tactic", `⚡ THẺ CHIẾN THUẬT: RUN & GUN! Tỷ lệ ném 3 điểm tăng mạnh trong 8 phút!`);
      return { success: true };
    }
    if (cardType === "gegenpress" && this.momentum >= 40) {
      this.momentum -= 40;
      const pts = Math.random() < 0.5 ? 3 : 2;
      this.homeScore += pts;
      this.addEvent("goal", `🔥 FULL-COURT PRESS! Cướp bóng phản công ghi ngay ${pts} điểm! (${this.homeScore}-${this.awayScore})`);
      return { success: true };
    }
    if (cardType === "catenaccio" && this.momentum >= 30) {
      this.momentum -= 30;
      this.activeBuffs.catenaccioUntil = this.minute + 8;
      this.addEvent("tactic", `🛡️ THẺ CHIẾN THUẬT: ZONE DEFENSE! Khóa chặt khu vực bảng rổ trong 8 phút!`);
      return { success: true };
    }
    if ((cardType === "fergie" || cardType === "fergietime") && this.momentum >= 50 && this.minute >= 34) {
      this.momentum -= 50;
      this.activeBuffs.fergieTimeActive = true;
      this.addEvent("tactic", `🔥 CLUTCH TIME! Toàn đội bùng nổ tinh thần hiệp cuối!`);
      return { success: true };
    }
    return { success: false, msg: "Chưa đủ điểm Hưng phấn hoặc chưa đến thời điểm kích hoạt!" };
  }

  simulateInstant() {
    this.pause();
    while (this.minute < this.maxMinutes) {
      this.minute++;
      if (Math.random() < 0.52) this.homeScore += (Math.random() < 0.3 ? 3 : 2);
      if (Math.random() < 0.50) this.awayScore += (Math.random() < 0.28 ? 3 : 2);
    }
    if (this.homeScore === this.awayScore) this.homeScore += 2;
    this.homeXG = 48 + Math.random() * 8;
    this.awayXG = 46 + Math.random() * 8;
    const res = {
      homeScore: this.homeScore,
      awayScore: this.awayScore,
      homeXG: this.homeXG,
      awayXG: this.awayXG,
      homeStats: this.homeStats,
      awayStats: this.awayStats,
      ratings: this.ratings
    };
    this.isFinished = true;
    this.isRunning = false;
    if (this.onFinish) this.onFinish(res);
    return res;
  }

  applyHalfTimeTalk(choice) {
    if (choice === "hairdryer") { this.momentum = Math.min(100, this.momentum + 25); this.addEvent("tactic", "🔥 HLV sốc lại tinh thần trong phòng thay đồ (+25% Hưng phấn)!"); }
    else if (choice === "calm") { this.momentum = Math.min(100, this.momentum + 15); this.addEvent("tactic", "👏 HLV động viên toàn đội giữ vững phong độ (+15% Hưng phấn)!"); }
    else if (choice === "defend") { this.activeBuffs.catenaccioUntil = this.minute + 10; this.addEvent("tactic", "🛡️ HLV yêu cầu siết chặt phòng ngự khu vực!"); }
    else { this.activeBuffs.tikiTakaUntil = this.minute + 10; this.addEvent("tactic", "⚔️ HLV chỉ đạo tấn công tổng lực hiệp 3 & 4!"); }
    this.isHalftime = false;
    this.resume();
  }

  makeSubstitution(team, outId, inId) {
    const club = team === "home" ? this.homeClub : this.awayClub;
    const outP = club.players.find(p => p.id === outId);
    const inP = club.players.find(p => p.id === inId);
    if (!outP || !inP) return false;
    const idxOut = club.players.indexOf(outP);
    const idxIn = club.players.indexOf(inP);
    if (idxOut >= 0 && idxIn >= 0) {
      [club.players[idxOut], club.players[idxIn]] = [club.players[idxIn], club.players[idxOut]];
      this.addEvent("sub", `🔄 Thay người (${club.shortName}): ${inP.name} vào thay ${outP.name}`);
      return true;
    }
    return false;
  }

  stepMinute() {
    this.minute++;
    this.momentum = Math.min(100, this.momentum + 1.4);

    if (this.activeBuffs.tikiTakaUntil > 0 && this.minute > this.activeBuffs.tikiTakaUntil) this.activeBuffs.tikiTakaUntil = 0;
    if (this.activeBuffs.catenaccioUntil > 0 && this.minute > this.activeBuffs.catenaccioUntil) this.activeBuffs.catenaccioUntil = 0;

    // 2 possessions per minute (home & away)
    const homeBonus = (this.activeBuffs.tikiTakaUntil > 0 ? 8 : 0) + (this.activeBuffs.fergieTimeActive ? 12 : 0);
    const awayPenalty = this.activeBuffs.catenaccioUntil > 0 ? 15 : 0;

    // Home possession
    if (Math.random() * 100 < 48 + (this.homeStr - 80) * 0.6 + homeBonus) {
      const isThree = Math.random() < (this.activeBuffs.tikiTakaUntil > 0 ? 0.45 : 0.30);
      const pts = isThree ? 3 : 2;
      this.homeScore += pts;
      this.homeStats.shots++;
      this.homeStats.shotsOnTarget++;
      const scorer = (this.homeClub.players || [])[Math.floor(Math.random() * 5)];
      if (scorer) {
        this.homeStats.scorers.push({ name: scorer.name, min: this.minute });
        this.ratings[scorer.id] = Math.min(10.0, (this.ratings[scorer.id] || 7.0) + 0.2);
      }
      if (isThree || Math.random() < 0.22) {
        const desc = isThree ? `🎯 ${this.minute}': ${scorer ? scorer.name : this.homeClub.shortName} ném 3 điểm CHUẨN XÁC! (+3đ)` : `💥 ${this.minute}': ${scorer ? scorer.name : this.homeClub.shortName} úp rổ dũng mãnh! (+2đ)`;
        this.addEvent("goal", `${desc} [${this.homeScore} - ${this.awayScore}]`);
      }
      this.ball.targetX = 88;
      this.ball.targetY = 50;
    } else {
      this.homeStats.shots++;
      this.ball.targetX = 75;
      this.ball.targetY = 30 + Math.random() * 40;
    }

    // Away possession
    if (Math.random() * 100 < 46 + (this.awayStr - 80) * 0.6 - awayPenalty) {
      const isThree = Math.random() < 0.28;
      const pts = isThree ? 3 : 2;
      this.awayScore += pts;
      this.awayStats.shots++;
      this.awayStats.shotsOnTarget++;
      const scorer = (this.awayClub.players || [])[Math.floor(Math.random() * 5)];
      if (scorer) {
        this.awayStats.scorers.push({ name: scorer.name, min: this.minute });
      }
      if (isThree && Math.random() < 0.3) {
        this.addEvent("goal", `🏀 ${this.minute}': ${scorer ? scorer.name : this.awayClub.shortName} đáp trả bằng cú ném 3 điểm! [${this.homeScore} - ${this.awayScore}]`);
      }
      this.ball.targetX = 12;
      this.ball.targetY = 50;
    } else {
      this.awayStats.shots++;
    }

    this.homeXG = this.homeStats.shots > 0 ? (this.homeStats.shotsOnTarget / this.homeStats.shots) * 100 : 50;
    this.awayXG = this.awayStats.shots > 0 ? (this.awayStats.shotsOnTarget / this.awayStats.shots) * 100 : 50;

    // Move court players
    this.playersOnPitch.forEach(p => {
      const shift = this.ball.targetX > 50 ? 15 : -15;
      p.baseX = Math.max(10, Math.min(90, (p.team === "home" ? 35 : 65) + shift + (Math.random() - 0.5) * 18));
      p.baseY = Math.max(12, Math.min(88, 50 + (Math.random() - 0.5) * 60));
    });

    if (this.minute === 12) this.addEvent("system", "⏱️ Kết thúc Hiệp 1!");
    if (this.minute === 24) {
      this.addEvent("system", "⏱️ HẾT HIỆP 2 (Nghỉ giữa trận)!");
      if (this.onHalftime) {
        this.pause();
        this.isHalftime = true;
        this.onHalftime(this);
        if (this.onTick) this.onTick(this);
        return;
      }
    }
    if (this.minute === 36) this.addEvent("system", "⏱️ Kết thúc Hiệp 3! Bước vào Hiệp 4 quyết định!");

    if (this.onTick) this.onTick(this);

    if (this.minute >= this.maxMinutes) {
      if (this.homeScore === this.awayScore) {
        // Overtime tie-breaker
        if (Math.random() < 0.52) this.homeScore += 2; else this.awayScore += 2;
        this.addEvent("goal", `⚡ HIỆP PHỤ OT! Bàn thắng quyết định tỉ số ${this.homeScore} - ${this.awayScore}!`);
      }
      this.finishMatch();
      return;
    }

    this.scheduleNextTick();
  }

  finishMatch() {
    this.isFinished = true;
    this.isRunning = false;
    if (window.KAISER_DATA && KAISER_DATA.sound) KAISER_DATA.sound.buzzer();
    this.addEvent("system", `🏁 HẾT GIỜ! Tỉ số chung cuộc: ${this.homeClub.name} ${this.homeScore} - ${this.awayScore} ${this.awayClub.name}`);
    if (this.onFinish) {
      this.onFinish({
        homeScore: this.homeScore,
        awayScore: this.awayScore,
        homeXG: this.homeXG,
        awayXG: this.awayXG,
        homeStats: this.homeStats,
        awayStats: this.awayStats,
        ratings: this.ratings
      });
    }
  }

  addEvent(type, text) {
    const evt = { type, text, minute: this.minute };
    this.events.unshift(evt);
    if (this.onEvent) this.onEvent(evt);
  }

  startCanvasRenderLoop() {
    const render = () => {
      if (!this.isFinished) {
        this.drawCourt();
        this._rafId = requestAnimationFrame(render);
      } else {
        this.drawCourt();
      }
    };
    this._rafId = requestAnimationFrame(render);
  }

  drawCourt() {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Hardwood court
    ctx.fillStyle = "#B4743B";
    ctx.fillRect(0, 0, w, h);

    // Subtle court planks
    ctx.strokeStyle = "rgba(0,0,0,0.08)";
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += 18) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Court boundary & center line
    ctx.strokeStyle = "#F8FAFC";
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.beginPath(); ctx.moveTo(w / 2, 10); ctx.lineTo(w / 2, h - 10); ctx.stroke();

    // Center circle
    ctx.beginPath(); ctx.arc(w / 2, h / 2, 36, 0, Math.PI * 2); ctx.stroke();

    // Paint / Key areas
    ctx.fillStyle = "rgba(180, 40, 40, 0.35)";
    ctx.fillRect(10, h / 2 - 45, 95, 90);
    ctx.strokeRect(10, h / 2 - 45, 95, 90);
    ctx.fillRect(w - 105, h / 2 - 45, 95, 90);
    ctx.strokeRect(w - 105, h / 2 - 45, 95, 90);

    // 3-Point Arcs
    ctx.beginPath(); ctx.arc(36, h / 2, 115, -Math.PI / 2.2, Math.PI / 2.2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w - 36, h / 2, 115, Math.PI - Math.PI / 2.2, Math.PI + Math.PI / 2.2); ctx.stroke();

    // Hoops
    ctx.strokeStyle = "#FF6B00"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(24, h / 2, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w - 24, h / 2, 7, 0, Math.PI * 2); ctx.stroke();

    // 10 Players
    this.playersOnPitch.forEach(p => {
      p.currX += (p.baseX - p.currX) * 0.08;
      p.currY += (p.baseY - p.currY) * 0.08;
      const px = (p.currX / 100) * w;
      const py = (p.currY / 100) * h;
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 9px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.num, px, py);
    });

    // Basketball
    this.ball.x += (this.ball.targetX - this.ball.x) * 0.12;
    this.ball.y += (this.ball.targetY - this.ball.y) * 0.12;
    const bx = (this.ball.x / 100) * w;
    const by = (this.ball.y / 100) * h;
    ctx.beginPath();
    ctx.fillStyle = "#FF6B00";
    ctx.arc(bx, by, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

// ========================================================
// KENTOP ESPORTS (LMHT / SUMMONER'S RIFT) 2D ENGINE
// ========================================================
class EsportsMatchEngine {
  constructor(homeClub, awayClub, canvas, options = {}) {
    this.homeClub = homeClub;
    this.awayClub = awayClub;
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.options = { speed: 50, ...options };

    this.minute = 0;
    this.maxMinutes = 35;
    this.homeScore = 0; // Kills
    this.awayScore = 0; // Kills
    this.homeXG = 0.0;  // Gold (k)
    this.awayXG = 0.0;

    this.homeTowers = 0;
    this.awayTowers = 0;
    this.homeDragons = 0;
    this.awayDragons = 0;

    this.momentum = 35;
    this.activeBuffs = { tikiTakaUntil: 0, catenaccioUntil: 0, fergieTimeActive: false };

    this.champions = this.initRiftChampions();
    this.homeStats = { shots: 0, shotsOnTarget: 0, possession: 50, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, scorers: [], cards: [], subs: [] };
    this.awayStats = { shots: 0, shotsOnTarget: 0, possession: 50, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, scorers: [], cards: [], subs: [] };

    this.ratings = {};
    [...(homeClub.players || []), ...(awayClub.players || [])].forEach(p => {
      if (p && p.id) this.ratings[p.id] = 6.9 + Math.round(Math.random() * 4) / 10;
    });

    this.events = [];
    this.isRunning = false;
    this.isPaused = false;
    this.isHalftime = false;
    this.isFinished = false;
    this.timerId = null;
    this._rafId = null;

    this.onTick = null;
    this.onEvent = null;
    this.onHalftime = null;
    this.onFinish = null;

    this.homeStr = (homeClub.power?.ovr || 82) + 1;
    this.awayStr = awayClub.power?.ovr || 82;

    if (this.canvas && this.ctx) this.startCanvasRenderLoop();
  }

  initRiftChampions() {
    const list = [];
    // Blue side (bottom-left) vs Red side (top-right)
    const hCoords = [{ x: 18, y: 20 }, { x: 35, y: 45 }, { x: 42, y: 55 }, { x: 75, y: 84 }, { x: 72, y: 86 }];
    const aCoords = [{ x: 25, y: 16 }, { x: 65, y: 55 }, { x: 58, y: 45 }, { x: 82, y: 78 }, { x: 84, y: 74 }];

    (this.homeClub.players || []).slice(0, 5).forEach((p, i) => {
      const c = hCoords[i];
      list.push({ id: p.id, team: "home", label: p.pos || "MID", baseX: c.x, baseY: c.y, currX: c.x, currY: c.y, color: "#00D4FF" });
    });
    (this.awayClub.players || []).slice(0, 5).forEach((p, i) => {
      const c = aCoords[i];
      list.push({ id: p.id, team: "away", label: p.pos || "MID", baseX: c.x, baseY: c.y, currX: c.x, currY: c.y, color: "#EF4444" });
    });
    return list;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.isPaused = false;
    this.addEvent("system", "🎮 Chào mừng đến với Summoner's Rift! Lính đã xuất hiện!");
    this.scheduleNextTick();
  }

  pause() { this.isPaused = true; if (this.timerId) clearTimeout(this.timerId); }
  resume() { if (!this.isFinished) { this.isPaused = false; this.scheduleNextTick(); } }
  setSpeed(ms) { this.options.speed = ms; }

  touchlineShout(type) {
    if (this.isFinished || this.isPaused) return;
    const msgs = {
      encourage: "🎧 Coach: 'Bình tĩnh farm lính, kiểm soát tầm nhìn hang Rồng!'",
      attack: "⚔️ Coach: 'Ép giao tranh tổng! Bắt chết Xạ Thủ đối phương!'",
      focus: "🛡️ Coach: 'Cẩn thận gank đường trên, cắm mắt sâu vào rừng địch!'",
      calm: "❄️ Coach: 'Đánh chậm lại, chờ trang bị lớn rồi mới mở Baron!'"
    };
    this.momentum = Math.min(100, this.momentum + 7);
    this.addEvent("shout", msgs[type] || msgs.encourage);
  }

  activateTacticalCard(cardType) {
    if (this.isFinished) return { success: false, msg: "Trận đấu đã kết thúc!" };
    if (cardType === "tikitaka" && this.momentum >= 35) {
      this.momentum -= 35;
      this.activeBuffs.tikiTakaUntil = this.minute + 7;
      this.addEvent("tactic", `⚡ CHIẾN THUẬT: COMBO GIAO TRANH TỔNG! Sát thương teamfight tăng mạnh!`);
      return { success: true };
    }
    if (cardType === "gegenpress" && this.momentum >= 40) {
      this.momentum -= 40;
      this.homeScore += 2;
      this.homeXG += 1.2;
      this.addEvent("goal", `🔥 BẮT LẺ & CƯỚP RỪNG! Hạ gục 2 thành viên đối phương! (${this.homeScore} - ${this.awayScore})`);
      return { success: true };
    }
    if (cardType === "catenaccio" && this.momentum >= 30) {
      this.momentum -= 30;
      this.activeBuffs.catenaccioUntil = this.minute + 7;
      this.addEvent("tactic", `🛡️ CHIẾN THUẬT: KIỂM SOÁT TẦM NHÌN! Phòng thủ trụ cực chắc!`);
      return { success: true };
    }
    if ((cardType === "fergie" || cardType === "fergietime") && this.momentum >= 50 && this.minute >= 20) {
      this.momentum -= 50;
      this.activeBuffs.fergieTimeActive = true;
      this.homeScore += 2;
      this.homeXG += 2.5;
      this.addEvent("goal", `🐉 ĂN THÀNH CÔNG BARON NASHOR! Toàn đội đẩy thẳng đường giữa! (${this.homeScore} - ${this.awayScore})`);
      return { success: true };
    }
    return { success: false, msg: "Chưa đủ điểm Hưng phấn hoặc chưa đến thời điểm kích hoạt!" };
  }

  simulateInstant() {
    this.pause();
    while (this.minute < this.maxMinutes) {
      this.minute++;
      if (Math.random() < 0.42) {
        if (Math.random() < 0.52) this.homeScore++; else this.awayScore++;
      }
      this.homeXG += 1.5;
      this.awayXG += 1.5;
    }
    if (this.homeScore === this.awayScore) this.homeScore += 1;
    const res = {
      homeScore: this.homeScore,
      awayScore: this.awayScore,
      homeXG: this.homeXG,
      awayXG: this.awayXG,
      homeStats: this.homeStats,
      awayStats: this.awayStats,
      ratings: this.ratings
    };
    this.isFinished = true;
    this.isRunning = false;
    if (this.onFinish) this.onFinish(res);
    return res;
  }

  applyHalfTimeTalk(choice) {
    if (choice === "hairdryer") { this.momentum = Math.min(100, this.momentum + 25); this.addEvent("tactic", "🔥 Coach kêu gọi quyết tâm giao tranh Baron (+25% Hưng phấn)!"); }
    else if (choice === "calm") { this.momentum = Math.min(100, this.momentum + 15); this.addEvent("tactic", "👏 Coach khen ngợi khả năng đi đường (+15% Hưng phấn)!"); }
    else if (choice === "defend") { this.activeBuffs.catenaccioUntil = this.minute + 8; this.addEvent("tactic", "🛡️ Coach yêu cầu kiểm soát bản đồ chặt chẽ!"); }
    else { this.activeBuffs.tikiTakaUntil = this.minute + 8; this.addEvent("tactic", "⚔️ Coach chỉ đạo ép giao tranh tổng liên tục!"); }
    this.isHalftime = false;
    this.resume();
  }

  makeSubstitution(team, outId, inId) { return false; }

  scheduleNextTick() {
    if (this.isPaused || this.isFinished) return;
    this.timerId = setTimeout(() => { this.stepMinute(); }, this.options.speed);
  }

  stepMinute() {
    this.minute++;
    this.momentum = Math.min(100, this.momentum + 2.0);
    this.homeXG += 1.4 + Math.random() * 0.7;
    this.awayXG += 1.4 + Math.random() * 0.7;

    if (this.activeBuffs.tikiTakaUntil > 0 && this.minute > this.activeBuffs.tikiTakaUntil) this.activeBuffs.tikiTakaUntil = 0;
    if (this.activeBuffs.catenaccioUntil > 0 && this.minute > this.activeBuffs.catenaccioUntil) this.activeBuffs.catenaccioUntil = 0;

    const homeAdvantage = (this.homeStr - this.awayStr) * 0.012 + (this.activeBuffs.tikiTakaUntil > 0 ? 0.14 : 0) + (this.activeBuffs.fergieTimeActive ? 0.18 : 0);
    const awayDamp = this.activeBuffs.catenaccioUntil > 0 ? 0.12 : 0;

    // Skirmish / Kill roll
    if (Math.random() < 0.42) {
      const homeWinsFight = Math.random() < (0.50 + homeAdvantage - awayDamp);
      const kills = Math.random() < 0.25 ? 2 : 1;
      if (homeWinsFight) {
        this.homeScore += kills;
        this.homeXG += kills * 0.45;
        this.homeStats.shots += kills;
        const p = (this.homeClub.players || [])[Math.floor(Math.random() * 5)];
        if (p) {
          this.homeStats.scorers.push({ name: p.name, min: this.minute });
          this.ratings[p.id] = Math.min(10.0, (this.ratings[p.id] || 7.0) + 0.3);
        }
        const tag = this.homeScore === 1 && this.awayScore === 0 ? "🩸 CHIẾN CÔNG ĐẦU!" : (kills === 2 ? "⚔️ DOUBLE KILL!" : "⚔️ Hạ gục!");
        this.addEvent("goal", `${tag} ${this.minute}': ${p ? p.name : this.homeClub.shortName} hạ gục đối thủ! [${this.homeScore} - ${this.awayScore}]`);
      } else {
        this.awayScore += kills;
        this.awayXG += kills * 0.45;
        this.awayStats.shots += kills;
        const p = (this.awayClub.players || [])[Math.floor(Math.random() * 5)];
        if (p) this.awayStats.scorers.push({ name: p.name, min: this.minute });
        this.addEvent("goal", `💀 ${this.minute}': ${p ? p.name : this.awayClub.shortName} lấy được điểm hạ gục! [${this.homeScore} - ${this.awayScore}]`);
      }
    }

    // Objectives: Dragon / Tower
    if (this.minute % 6 === 0) {
      if (Math.random() < 0.52 + homeAdvantage) {
        this.homeDragons++;
        this.homeXG += 1.0;
        this.addEvent("tactic", `🐉 ${this.minute}': ${this.homeClub.shortName} ăn thành công Rồng Nguyên Tố (#${this.homeDragons})!`);
      } else {
        this.awayDragons++;
        this.awayXG += 1.0;
        this.addEvent("tactic", `🐉 ${this.minute}': ${this.awayClub.shortName} kiểm soát thành công Rồng Nguyên Tố!`);
      }
    }

    // Move champions dynamically
    this.champions.forEach((c, idx) => {
      const groupFight = this.minute > 18;
      if (groupFight) {
        c.baseX = Math.max(15, Math.min(85, 50 + (Math.random() - 0.5) * 35));
        c.baseY = Math.max(15, Math.min(85, 50 + (Math.random() - 0.5) * 35));
      } else {
        c.baseX = Math.max(12, Math.min(88, c.baseX + (Math.random() - 0.5) * 14));
        c.baseY = Math.max(12, Math.min(88, c.baseY + (Math.random() - 0.5) * 14));
      }
    });

    if (this.minute === 18) {
      this.addEvent("system", "⏱️ Phút 18: Giai đoạn giữa trận! Rồng & Baron chuẩn bị xuất hiện!");
      if (this.onHalftime) {
        this.pause();
        this.isHalftime = true;
        this.onHalftime(this);
        if (this.onTick) this.onTick(this);
        return;
      }
    }

    if (this.onTick) this.onTick(this);

    if (this.minute >= this.maxMinutes) {
      if (this.homeScore === this.awayScore) {
        if (Math.random() < 0.52) this.homeScore += 2; else this.awayScore += 2;
        this.addEvent("goal", `🐉 RỒNG NGÀN TUỔI! Giao tranh cuối cùng quyết định thắng bại (${this.homeScore} - ${this.awayScore})!`);
      }
      this.finishMatch();
      return;
    }

    this.scheduleNextTick();
  }

  finishMatch() {
    this.isFinished = true;
    this.isRunning = false;
    if (window.KAISER_DATA && KAISER_DATA.sound) KAISER_DATA.sound.esportsVictory();
    const winner = this.homeScore > this.awayScore ? this.homeClub.name : this.awayClub.name;
    this.addEvent("system", `🏆 VICTORY! Nhà chính đã nổ! ${winner} giành chiến thắng (${this.homeScore} - ${this.awayScore} Kills)!`);
    if (this.onFinish) {
      this.onFinish({
        homeScore: this.homeScore,
        awayScore: this.awayScore,
        homeXG: this.homeXG,
        awayXG: this.awayXG,
        homeStats: this.homeStats,
        awayStats: this.awayStats,
        ratings: this.ratings
      });
    }
  }

  addEvent(type, text) {
    const evt = { type, text, minute: this.minute };
    this.events.unshift(evt);
    if (this.onEvent) this.onEvent(evt);
  }

  startCanvasRenderLoop() {
    const render = () => {
      if (!this.isFinished) {
        this.drawRift();
        this._rafId = requestAnimationFrame(render);
      } else {
        this.drawRift();
      }
    };
    this._rafId = requestAnimationFrame(render);
  }

  drawRift() {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Dark Summoner's Rift terrain
    ctx.fillStyle = "#0B1622";
    ctx.fillRect(0, 0, w, h);

    // Jungle patches
    ctx.fillStyle = "#112233";
    ctx.fillRect(25, 25, w - 50, h - 50);

    // Lanes (Top, Mid, Bot)
    ctx.strokeStyle = "#26394D";
    ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(40, h - 40); ctx.lineTo(40, 40); ctx.lineTo(w - 40, 40); ctx.stroke(); // Top
    ctx.beginPath(); ctx.moveTo(40, h - 40); ctx.lineTo(w - 40, h - 40); ctx.lineTo(w - 40, 40); ctx.stroke(); // Bot
    ctx.beginPath(); ctx.moveTo(40, h - 40); ctx.lineTo(w - 40, 40); ctx.stroke(); // Mid

    // River (Top-left to Bottom-right)
    ctx.strokeStyle = "#143D59";
    ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(80, 40); ctx.lineTo(w - 80, h - 40); ctx.stroke();

    // Baron Pit (Top-Left River) & Dragon Pit (Bottom-Right River)
    ctx.fillStyle = "#7C3AED";
    ctx.beginPath(); ctx.arc(w * 0.32, h * 0.30, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F59E0B";
    ctx.beginPath(); ctx.arc(w * 0.68, h * 0.70, 10, 0, Math.PI * 2); ctx.fill();

    // Blue Nexus (bottom-left) & Red Nexus (top-right)
    ctx.fillStyle = "#00D4FF";
    ctx.fillRect(22, h - 52, 28, 28);
    ctx.fillStyle = "#EF4444";
    ctx.fillRect(w - 50, 24, 28, 28);

    // 10 Champions
    this.champions.forEach(c => {
      c.currX += (c.baseX - c.currX) * 0.08;
      c.currY += (c.baseY - c.currY) * 0.08;
      const px = (c.currX / 100) * w;
      const py = (c.currY / 100) * h;
      ctx.beginPath();
      ctx.fillStyle = c.color;
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 7px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c.label, px, py);
    });
  }
}