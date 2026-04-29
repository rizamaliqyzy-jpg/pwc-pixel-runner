/* game.js — Endless runner engine.
   Uses 22-row pixel-art sprites from sprite.js. */

const Game = (() => {
  const CFG = {
    canvasW: 800,
    canvasH: 300,
    groundY: 250,
    heroX: 80,
    pixelSize: 4,
    gravity: 0.55,
    jumpVel: -11.5,
    holdJumpExtra: -0.35,
    maxJumpHold: 14,
    baseSpeed: 6,
    speedRamp: 0.0008,
    maxSpeed: 14,
    obstacleMinGap: 320,
    obstacleMaxGap: 580,
    cloudInterval: 240
  };

  let canvas, ctx;
  let state = 'idle';
  let hero = null;
  let activeChar = null;
  let onDeathCb = null;

  let obstacles = [];
  let clouds = [];
  let particles = [];
  let stars = [];
  let groundOffset = 0;
  let speed = CFG.baseSpeed;
  let score = 0;
  let frame = 0;
  let nextObstacleAt = 0;
  let nextCloudAt = 0;
  let animFrame = 0;

  let keys = { jumpHeld: 0 };

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    stars = [];
    for (let i = 0; i < 40; i++) {
      stars.push({
        x: Math.random() * CFG.canvasW,
        y: Math.random() * (CFG.groundY - 40),
        size: Math.random() < 0.7 ? 2 : 4,
        twinkle: Math.random() * 100
      });
    }
  }

  function start(character, deathCallback) {
    activeChar = character;
    onDeathCb = deathCallback;
    hero = {
      x: CFG.heroX,
      y: CFG.groundY - spriteSize(CFG.pixelSize),
      vy: 0,
      isJumping: false,
      isDucking: false,
      jumpFrames: 0
    };
    obstacles = [];
    clouds = [];
    particles = [];
    score = 0;
    frame = 0;
    speed = CFG.baseSpeed;
    nextObstacleAt = 60;
    nextCloudAt = 30;
    animFrame = 0;
    keys.jumpHeld = 0;          // fix #9 — reset so stuck keys don't carry over
    state = 'running';
    loop();
  }

  function pause()  { if (state === 'running') state = 'paused'; }
  function resume() { if (state === 'paused')  { state = 'running'; loop(); } }
  function stop()   { state = 'idle'; }

  function jump() {
    if (state !== 'running') return;
    if (!hero.isJumping) {
      hero.vy = CFG.jumpVel;
      hero.isJumping = true;
      hero.jumpFrames = 0;
      spawnDustBurst(hero.x + 30, CFG.groundY - 4);
    }
  }
  function setDuck(d) {
    if (state !== 'running') return;
    if (!hero.isJumping) hero.isDucking = d;
  }
  function setJumpHeld(h) { keys.jumpHeld = h ? 1 : 0; }

  function spawnObstacle() {
    const birdChance = Math.min(0.35, score / 4000);
    const isBird = Math.random() < birdChance && score > 200;

    if (isBird) {
      // Heights tuned so the lower bird CAN be ducked, the upper bird CAN be jumped.
      const heights = [CFG.groundY - 100, CFG.groundY - 80];
      obstacles.push({
        type: 'bird',
        x: CFG.canvasW + 20,
        y: heights[Math.floor(Math.random() * heights.length)],
        w: 36,
        h: 24,
        flap: 0
      });
    } else {
      const cluster = Math.random() < 0.25 ? 2 : (Math.random() < 0.1 ? 3 : 1);
      const big = Math.random() < 0.3;
      const w = big ? 24 : 16;
      const h = big ? 48 : 36;
      let xOff = 0;
      for (let i = 0; i < cluster; i++) {
        obstacles.push({
          type: 'cactus',
          x: CFG.canvasW + 20 + xOff,
          y: CFG.groundY - h,
          w, h, big
        });
        xOff += w + 4;
      }
    }
    nextObstacleAt = frame + Math.floor(
      CFG.obstacleMinGap / speed * 6 +
      Math.random() * (CFG.obstacleMaxGap - CFG.obstacleMinGap) / speed * 6
    );
  }

  function spawnCloud() {
    clouds.push({
      x: CFG.canvasW + 20,
      y: 30 + Math.random() * 80,
      speed: 0.5 + Math.random() * 1
    });
    nextCloudAt = frame + CFG.cloudInterval + Math.floor(Math.random() * 200);
  }

  function spawnDustBurst(x, y) {
    for (let i = 0; i < 6; i++) {
      particles.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 4,
        vx: (Math.random() - 0.5) * 2 - 1,
        vy: -Math.random() * 1.5,
        life: 20 + Math.random() * 10,
        size: 2 + Math.floor(Math.random() * 3),
        color: '#8a9bc4'
      });
    }
  }

  function spawnExplosion(x, y) {
    const colors = [activeChar.top, activeChar.hair, activeChar.accent, '#ff3864', '#ffd23f'];
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 4;
      particles.push({
        x, y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - 1,
        life: 30 + Math.random() * 20,
        size: 3 + Math.floor(Math.random() * 4),
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity: 0.2
      });
    }
  }

  function update() {
    frame++;
    speed = Math.min(CFG.maxSpeed, CFG.baseSpeed + score * CFG.speedRamp);
    score += 1;

    if (hero.isJumping) {
      hero.vy += CFG.gravity;
      if (keys.jumpHeld && hero.jumpFrames < CFG.maxJumpHold && hero.vy < 0) {
        hero.vy += CFG.holdJumpExtra;
      }
      hero.jumpFrames++;
      hero.y += hero.vy;
      const groundTop = CFG.groundY - spriteSize(CFG.pixelSize);
      if (hero.y >= groundTop) {
        hero.y = groundTop;
        hero.vy = 0;
        hero.isJumping = false;
        spawnDustBurst(hero.x + 30, CFG.groundY - 4);
      }
    }

    groundOffset = (groundOffset + speed) % 32;

    if (frame % Math.max(3, Math.floor(8 - speed / 2)) === 0) {
      animFrame = 1 - animFrame;
    }

    if (frame >= nextObstacleAt) spawnObstacle();
    if (frame >= nextCloudAt)    spawnCloud();

    for (const o of obstacles) {
      o.x -= speed;
      if (o.type === 'bird') o.flap = (o.flap + 0.2) % 2;
    }
    obstacles = obstacles.filter(o => o.x + o.w > -20);

    for (const c of clouds) c.x -= c.speed;
    clouds = clouds.filter(c => c.x > -40);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.gravity) p.vy += p.gravity;
      p.life--;
    }
    particles = particles.filter(p => p.life > 0);

    if (checkCollision()) die();
  }

  function heroBounds() {
    /* Hitbox covers the character body inside the 16x22 grid.
       We trim margin so hair fluff and limb extensions don't trigger collisions. */
    const px = CFG.pixelSize;
    if (hero.isDucking && !hero.isJumping) {
      return {
        x: hero.x + 1 * px,
        y: hero.y + 9 * px,
        w: 13 * px,
        h: 8 * px
      };
    }
    return {
      x: hero.x + 3 * px,
      y: hero.y + 4 * px,
      w: 10 * px,
      h: 16 * px
    };
  }

  function checkCollision() {
    const h = heroBounds();
    for (const o of obstacles) {
      const ox = o.x + 4, oy = o.y + 4;
      const ow = o.w - 8, oh = o.h - 8;
      if (h.x < ox + ow && h.x + h.w > ox &&
          h.y < oy + oh && h.y + h.h > oy) {
        return true;
      }
    }
    return false;
  }

  function die() {
    spawnExplosion(hero.x + 32, hero.y + 40);
    // Run a few more frames so the explosion is actually visible before the
    // overlay appears. We freeze the world (no further movement) by switching
    // to a 'dying' state, then transition to 'dead' when the burst finishes.
    state = 'dying';
    let burstFrames = 0;
    function burst() {
      if (state !== 'dying') return;
      // particles still update; obstacles & hero do not
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.gravity) p.vy += p.gravity;
        p.life--;
      }
      particles = particles.filter(p => p.life > 0);
      draw();
      burstFrames++;
      if (burstFrames < 30) {
        requestAnimationFrame(burst);
      } else {
        state = 'dead';
        if (onDeathCb) onDeathCb(Math.floor(score / 5));
      }
    }
    burst();
  }

  function draw() {
    const grad = ctx.createLinearGradient(0, 0, 0, CFG.groundY);
    grad.addColorStop(0, '#0d1424');
    grad.addColorStop(1, '#2a1f3d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CFG.canvasW, CFG.groundY);

    for (const s of stars) {
      const tw = Math.sin((frame + s.twinkle) * 0.05) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + tw * 0.5})`;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }

    drawMountains();

    ctx.fillStyle = 'rgba(232, 240, 255, 0.4)';
    for (const c of clouds) drawCloud(c.x, c.y);

    ctx.fillStyle = '#3d2817';
    ctx.fillRect(0, CFG.groundY, CFG.canvasW, CFG.canvasH - CFG.groundY);
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(0, CFG.groundY, CFG.canvasW, 2);
    ctx.fillStyle = 'rgba(255, 210, 63, 0.6)';
    for (let x = -groundOffset; x < CFG.canvasW; x += 32) {
      ctx.fillRect(x, CFG.groundY + 8, 16, 2);
    }
    ctx.fillStyle = 'rgba(138, 155, 196, 0.3)';
    for (let x = -groundOffset * 0.5; x < CFG.canvasW; x += 24) {
      ctx.fillRect(x, CFG.groundY + 24, 8, 2);
    }

    for (const o of obstacles) {
      if (o.type === 'cactus') drawCactus(o);
      else                     drawBird(o);
    }

    let pose;
    if (hero.isJumping)      pose = 'idle';
    else if (hero.isDucking) pose = 'duck';
    else                     pose = animFrame === 0 ? 'run1' : 'run2';

    if (state !== 'dead' && state !== 'dying') {
      drawSprite(ctx, activeChar, pose, hero.x, hero.y, CFG.pixelSize);
    }

    for (const p of particles) {
      const alpha = Math.min(1, p.life / 30);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  function drawMountains() {
    ctx.fillStyle = '#1c2444';
    const peaks = [
      { x: 50, w: 200, h: 80 },
      { x: 220, w: 240, h: 110 },
      { x: 460, w: 180, h: 70 },
      { x: 600, w: 220, h: 100 }
    ];
    for (const p of peaks) {
      ctx.beginPath();
      ctx.moveTo(p.x, CFG.groundY);
      ctx.lineTo(p.x + p.w / 2, CFG.groundY - p.h);
      ctx.lineTo(p.x + p.w, CFG.groundY);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawCloud(x, y) {
    ctx.fillRect(x,      y,      24, 8);
    ctx.fillRect(x + 4,  y - 4,  16, 4);
    ctx.fillRect(x + 8,  y - 8,  10, 4);
    ctx.fillRect(x - 4,  y + 4,  32, 4);
  }

  function drawCactus(o) {
    ctx.fillStyle = '#1f4d2a';
    if (o.big) {
      ctx.fillRect(o.x + 8,  o.y,      8, 48);
      ctx.fillRect(o.x,      o.y + 12, 8, 18);
      ctx.fillRect(o.x + 16, o.y + 8,  8, 22);
    } else {
      ctx.fillRect(o.x + 6,  o.y,      6, 36);
      ctx.fillRect(o.x,      o.y + 10, 6, 14);
      ctx.fillRect(o.x + 12, o.y + 6,  6, 16);
    }
    ctx.fillStyle = '#3d8b4a';
    if (o.big) {
      ctx.fillRect(o.x + 8,  o.y,      2, 48);
      ctx.fillRect(o.x + 16, o.y + 8,  2, 22);
    } else {
      ctx.fillRect(o.x + 6,  o.y,      2, 36);
      ctx.fillRect(o.x + 12, o.y + 6,  2, 16);
    }
  }

  function drawBird(o) {
    ctx.fillStyle = '#0a0e1a';
    const flapUp = Math.floor(o.flap) === 0;
    ctx.fillRect(o.x + 8,  o.y + 10, 20, 8);
    ctx.fillRect(o.x + 24, o.y + 8,  6, 6);
    if (flapUp) {
      ctx.fillRect(o.x + 4,  o.y + 4, 16, 4);
      ctx.fillRect(o.x + 12, o.y,     8, 4);
    } else {
      ctx.fillRect(o.x + 4,  o.y + 18, 16, 4);
      ctx.fillRect(o.x + 12, o.y + 22, 8, 4);
    }
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(o.x + 30, o.y + 10, 4, 2);
    ctx.fillStyle = '#ff3864';
    ctx.fillRect(o.x + 26, o.y + 10, 2, 2);
  }

  function loop() {
    if (state !== 'running') return;
    update();
    draw();
    requestAnimationFrame(loop);
  }

  return {
    init, start, pause, resume, stop,
    jump, setDuck, setJumpHeld,
    getScore: () => Math.floor(score / 5),
    getState: () => state
  };
})();
