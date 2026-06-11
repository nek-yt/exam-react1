import { useEffect, useRef, useState, useCallback } from "react";
 
const LEVELS = [
  { enemies: 5, speed: 0.04, spawnRate: 2000, label: "Level 1" },
  { enemies: 8, speed: 0.06, spawnRate: 1600, label: "Level 2" },
  { enemies: 12, speed: 0.08, spawnRate: 1200, label: "Level 3" },
  { enemies: 16, speed: 0.1, spawnRate: 900, label: "Level 4" },
  { enemies: 20, speed: 0.13, spawnRate: 700, label: "Level 5" },
];
 
export default function SpaceShooter() {
  const mountRef = useRef(null);
  const gameRef = useRef({});
  const [gameState, setGameState] = useState("menu"); // menu | playing | paused | gameover | win
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(3);
  const [level, setLevel] = useState(0);
  const [kills, setKills] = useState(0);
  const [ammo, setAmmo] = useState(30);
  const [combo, setCombo] = useState(0);
  const [showHit, setShowHit] = useState(false);
  const [muted, setMuted] = useState(false);
  const [shieldCooldown, setShieldCooldown] = useState(0);
 
  const scoreRef = useRef(0);
  const healthRef = useRef(3);
  const levelRef = useRef(0);
  const killsRef = useRef(0);
  const ammoRef = useRef(30);
  const comboRef = useRef(0);
  const comboTimerRef = useRef(null);
  const gameStateRef = useRef("menu");
  const mutedRef = useRef(false);
  const shieldCooldownRef = useRef(0);

  // Sync the ref with state so the fast-running Three.js loop can accurately read it
  useEffect(() => {
    shieldCooldownRef.current = shieldCooldown;
  }, [shieldCooldown]);
 
  const syncState = useCallback(() => {
    setScore(scoreRef.current);
    setHealth(healthRef.current);
    setLevel(levelRef.current);
    setKills(killsRef.current);
    setAmmo(ammoRef.current);
    setCombo(comboRef.current);
  }, []);
 
  const playSound = useCallback((type) => {
    if (mutedRef.current) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      if (type === "shoot") { o.frequency.value = 800; o.type = "square"; g.gain.setValueAtTime(0.15, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1); o.start(); o.stop(ctx.currentTime + 0.1); }
      if (type === "explosion") { o.frequency.value = 200; o.type = "sawtooth"; g.gain.setValueAtTime(0.3, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4); o.start(); o.stop(ctx.currentTime + 0.4); }
      if (type === "hit") { o.frequency.value = 150; o.type = "square"; g.gain.setValueAtTime(0.4, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3); o.start(); o.stop(ctx.currentTime + 0.3); }
      if (type === "levelup") { o.frequency.setValueAtTime(400, ctx.currentTime); o.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.3); o.type = "sine"; g.gain.setValueAtTime(0.3, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3); o.start(); o.stop(ctx.currentTime + 0.3); }
      if (type === "empty") { o.frequency.value = 300; o.type = "square"; g.gain.setValueAtTime(0.1, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05); o.start(); o.stop(ctx.currentTime + 0.05); }
    } catch (e) {}
  }, []);
 
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);
 
  const initGame = useCallback(async () => {
    const THREE = await import("https://esm.sh/three@0.160.0");
    const mount = mountRef.current;
    if (!mount) return;
 
    // Cleanup old
    if (gameRef.current.cleanup) gameRef.current.cleanup();
 
    const W = mount.clientWidth, H = mount.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.setClearColor(0x000510);
    mount.appendChild(renderer.domElement);
 
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 200);
    camera.position.set(0, 3, 10);
    camera.lookAt(0, 0, 0);
 
    // Lights
    scene.add(new THREE.AmbientLight(0x334466, 0.8));
    const dirLight = new THREE.DirectionalLight(0xaaccff, 1.2);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);
    const pointLight = new THREE.PointLight(0x4488ff, 2, 30);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);
 
    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(3000);
    for (let i = 0; i < 3000; i++) {
      starPositions[i] = (Math.random() - 0.5) * 200;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.2 }));
    scene.add(stars);
 
    // Player ship
    const shipGroup = new THREE.Group();
    const bodyGeo = new THREE.ConeGeometry(0.4, 1.5, 6);
    const bodyMat = new THREE.MeshPhongMaterial({ color: 0x44aaff, emissive: 0x112244 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.rotation.z = Math.PI;
    body.castShadow = true;
    shipGroup.add(body);
    // Wings
    const wingGeo = new THREE.BoxGeometry(1.8, 0.05, 0.6);
    const wingMat = new THREE.MeshPhongMaterial({ color: 0x2266cc, emissive: 0x001133 });
    const wings = new THREE.Mesh(wingGeo, wingMat);
    wings.position.y = 0.2;
    shipGroup.add(wings);
    // Engine glow
    const engGeo = new THREE.SphereGeometry(0.18, 8, 8);
    const engMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
    const engine = new THREE.Mesh(engGeo, engMat);
    engine.position.y = 0.6;
    shipGroup.add(engine);
 
    shipGroup.position.set(0, -2, 0);
    scene.add(shipGroup);
 
    // Grid floor
    const gridHelper = new THREE.GridHelper(30, 30, 0x223355, 0x112233);
    gridHelper.position.y = -4;
    scene.add(gridHelper);
 
    // Asteroid belt
    const asteroids = [];
    for (let i = 0; i < 20; i++) {
      const r = 0.15 + Math.random() * 0.35;
      const ag = new THREE.IcosahedronGeometry(r, 0);
      const am = new THREE.MeshPhongMaterial({ color: 0x556677, emissive: 0x111111 });
      const a = new THREE.Mesh(ag, am);
      a.position.set((Math.random() - 0.5) * 28, (Math.random() - 0.5) * 6, -Math.random() * 60 - 5);
      a.castShadow = true;
      scene.add(a);
      asteroids.push({ mesh: a, vx: (Math.random() - 0.5) * 0.01, vy: (Math.random() - 0.5) * 0.01 });
    }
 
    // State
    const bullets = [], enemies = [], particles = [];
    let playerX = 0, playerY = 0;
    let mouseX = 0, mouseY = 0;
    let shooting = false, shootTimer = 0;
    let spawnTimer = 0;
    let enemiesKilledThisLevel = 0;
    let shieldActive = false;
    let reloading = false, reloadTimer = 0;
    let frameId;
 
    const keys = {};
    const onKey = (e) => {
      keys[e.code] = e.type === "keydown";
      if (e.type === "keydown" && e.code === "Space" && gameStateRef.current === "playing") {
        fireWeapon();
        e.preventDefault();
      }
      if (e.type === "keydown" && e.code === "KeyR") startReload();
      if (e.type === "keydown" && e.code === "KeyE") activateShield();
      if (e.type === "keydown" && e.code === "Escape") togglePause();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
 
    const onMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 8;
    };
    mount.addEventListener("mousemove", onMouseMove);
 
    const onMouseDown = (e) => { if (e.button === 0) shooting = true; };
    const onMouseUp = (e) => { if (e.button === 0) shooting = false; };
    mount.addEventListener("mousedown", onMouseDown);
    mount.addEventListener("mouseup", onMouseUp);
 
    // Touch
    const onTouch = (e) => {
      const t = e.touches[0];
      const rect = mount.getBoundingClientRect();
      mouseX = ((t.clientX - rect.left) / rect.width - 0.5) * 14;
      mouseY = -((t.clientY - rect.top) / rect.height - 0.5) * 8;
    };
    mount.addEventListener("touchmove", onTouch);
 
    const togglePause = () => {
      if (gameStateRef.current === "playing") { gameStateRef.current = "paused"; setGameState("paused"); }
      else if (gameStateRef.current === "paused") { gameStateRef.current = "playing"; setGameState("playing"); }
    };
 
    const activateShield = () => {
      if (shieldCooldownRef.current > 0) return;
      shieldActive = true;
      setShieldCooldown(300);
      setTimeout(() => { shieldActive = false; }, 2000);
    };
 
    const startReload = () => {
      if (reloading || ammoRef.current >= 30) return;
      reloading = true;
      reloadTimer = 120;
    };
 
    const fireWeapon = () => {
      if (ammoRef.current <= 0) { playSound("empty"); return; }
      if (reloading) return;
      const bulletGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6);
      const bulletMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
      const b = new THREE.Mesh(bulletGeo, bulletMat);
      b.position.copy(shipGroup.position);
      b.position.y += 0.2;
      scene.add(b);
      bullets.push({ mesh: b, vy: 0.5, life: 80 });
 
      // Double shot at higher levels
      if (levelRef.current >= 2) {
        const b2 = b.clone();
        b2.position.x += 0.5;
        scene.add(b2);
        bullets.push({ mesh: b2, vy: 0.5, life: 80 });
        const b3 = b.clone();
        b3.position.x -= 0.5;
        scene.add(b3);
        bullets.push({ mesh: b3, vy: 0.5, life: 80 });
      }
 
      ammoRef.current = Math.max(0, ammoRef.current - 1);
      setAmmo(ammoRef.current);
      playSound("shoot");
    };
 
    const spawnEnemy = () => {
      const lvl = LEVELS[levelRef.current];
      const types = ["basic", "zigzag", "tank", "fast"];
      const type = types[Math.floor(Math.random() * (levelRef.current < 2 ? 1 : levelRef.current < 4 ? 3 : 4))];
      const colors = { basic: 0xff4422, zigzag: 0xff8800, tank: 0xaa00ff, fast: 0xffdd00 };
      const sizes = { basic: 0.5, zigzag: 0.4, tank: 0.8, fast: 0.3 };
      const healths = { basic: 1, zigzag: 1, tank: 3, fast: 1 };
 
      const eg = new THREE.IcosahedronGeometry(sizes[type], 1);
      const em = new THREE.MeshPhongMaterial({ color: colors[type], emissive: new THREE.Color(colors[type]).multiplyScalar(0.3) });
      const e = new THREE.Mesh(eg, em);
      e.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 3 + 2, -8);
      e.castShadow = true;
      scene.add(e);
 
      // Enemy health bar
      const barGeo = new THREE.PlaneGeometry(1, 0.12);
      const barMat = new THREE.MeshBasicMaterial({ color: 0x00ff44, side: THREE.DoubleSide });
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.y = sizes[type] + 0.2;
      e.add(bar);
 
      enemies.push({ mesh: e, bar, type, hp: healths[type], maxHp: healths[type], speed: lvl.speed, angle: 0, phase: Math.random() * Math.PI * 2, shootTimer: Math.random() * 120 });
    };
 
    const explode = (pos, color = 0xff6600, count = 18) => {
      for (let i = 0; i < count; i++) {
        const pg = new THREE.SphereGeometry(0.06 + Math.random() * 0.1, 4, 4);
        const pm = new THREE.MeshBasicMaterial({ color });
        const p = new THREE.Mesh(pg, pm);
        p.position.copy(pos);
        const spd = 0.05 + Math.random() * 0.1;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        scene.add(p);
        particles.push({ mesh: p, vx: Math.sin(phi) * Math.cos(theta) * spd, vy: Math.cos(phi) * spd * 1.5, vz: Math.sin(phi) * Math.sin(theta) * spd, life: 40 + Math.random() * 30 });
      }
      playSound("explosion");
    };
 
    const hitPlayer = () => {
      if (shieldActive) return;
      healthRef.current = Math.max(0, healthRef.current - 1);
      setHealth(healthRef.current);
      setShowHit(true);
      setTimeout(() => setShowHit(false), 400);
      playSound("hit");
      comboRef.current = 0;
      setCombo(0);
      if (healthRef.current <= 0) {
        gameStateRef.current = "gameover";
        setGameState("gameover");
      }
    };
 
    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);
 
    let lastTime = 0;
    const animate = (time) => {
      frameId = requestAnimationFrame(animate);
      const dt = time - lastTime; lastTime = time;
      if (gameStateRef.current !== "playing") { renderer.render(scene, camera); return; }
 
      // Stars scroll
      stars.rotation.y += 0.0003;
 
      // Asteroids
      asteroids.forEach(a => {
        a.mesh.rotation.x += 0.005; a.mesh.rotation.y += 0.003;
        a.mesh.position.z += 0.05;
        if (a.mesh.position.z > 15) a.mesh.position.z = -60;
      });
 
      // Player movement
      const targetX = mouseX + (keys["KeyA"] ? -2 : keys["KeyD"] ? 2 : 0);
      const targetY = mouseY + (keys["KeyW"] ? 1.5 : keys["KeyS"] ? -1.5 : 0);
      playerX += (targetX - playerX) * 0.08;
      playerY += (targetY - playerY) * 0.08;
      playerX = Math.max(-7, Math.min(7, playerX));
      playerY = Math.max(-3.5, Math.min(3, playerY));
      shipGroup.position.x = playerX;
      shipGroup.position.y = playerY;
      shipGroup.rotation.z = -(playerX - shipGroup.position.x) * 0.5;
      shipGroup.rotation.x = (playerY - shipGroup.position.y) * 0.3;
      engine.material.color.setHex(Math.sin(time * 0.01) > 0 ? 0x00ffff : 0x0088ff);
 
      // Shield cooldown reduction tracker
      if (shieldCooldownRef.current > 0) {
        setShieldCooldown(prev => Math.max(0, prev - 1));
      }
 
      // Shoot
      if (shooting) {
        shootTimer++;
        if (shootTimer % (levelRef.current >= 3 ? 6 : 10) === 0) fireWeapon();
      }
 
      // Reload
      if (reloading) {
        reloadTimer--;
        if (reloadTimer <= 0) {
          ammoRef.current = 30;
          setAmmo(30);
          reloading = false;
        }
      }
 
      // Auto reload
      if (ammoRef.current === 0 && !reloading) startReload();
 
      // Spawn enemies
      const lvlConfig = LEVELS[levelRef.current];
      spawnTimer += dt;
      if (spawnTimer > lvlConfig.spawnRate && enemies.length < lvlConfig.enemies) {
        spawnTimer = 0;
        spawnEnemy();
      }
 
      // Enemy bullet pool
      const eBullets = gameRef.current.eBullets || (gameRef.current.eBullets = []);
 
      // Update enemies
      for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        en.mesh.rotation.x += 0.02; en.mesh.rotation.y += 0.015;
 
        if (en.type === "zigzag") {
          en.angle += 0.04;
          en.mesh.position.x += Math.sin(en.angle) * 0.12;
        } else if (en.type === "fast") {
          en.mesh.position.x += Math.sin(en.phase + time * 0.002) * 0.08;
        }
 
        en.mesh.position.z += en.speed * (en.type === "fast" ? 2 : 1);
 
        // Enemy shooting
        en.shootTimer--;
        if (en.shootTimer <= 0 && levelRef.current >= 2) {
          en.shootTimer = 90 + Math.random() * 60;
          const ebg = new THREE.SphereGeometry(0.08, 4, 4);
          const ebm = new THREE.MeshBasicMaterial({ color: 0xff2200 });
          const eb = new THREE.Mesh(ebg, ebm);
          eb.position.copy(en.mesh.position);
          scene.add(eb);
          const dx = shipGroup.position.x - en.mesh.position.x;
          const dy = shipGroup.position.y - en.mesh.position.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          eBullets.push({ mesh: eb, vx: dx / dist * 0.12, vy: dy / dist * 0.1, vz: 0.15, life: 80 });
        }
 
        // Health bar
        en.bar.scale.x = en.hp / en.maxHp;
        en.bar.material.color.setHex(en.hp / en.maxHp > 0.5 ? 0x00ff44 : 0xff4400);
 
        // Enemy off screen
        if (en.mesh.position.z > 12) {
          scene.remove(en.mesh);
          enemies.splice(i, 1);
          hitPlayer();
          continue;
        }
 
        // Bullet collision
        let killed = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          const dx = b.mesh.position.x - en.mesh.position.x;
          const dy = b.mesh.position.y - en.mesh.position.y;
          const dz = b.mesh.position.z - en.mesh.position.z;
          if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 0.7) {
            scene.remove(b.mesh);
            bullets.splice(j, 1);
            en.hp--;
            if (en.hp <= 0) {
              explode(en.mesh.position.clone(), [0xff6600, 0xffaa00, 0xff00cc, 0xffdd00][Math.floor(Math.random() * 4)]);
              scene.remove(en.mesh);
              enemies.splice(i, 1);
              scoreRef.current += (10 * (levelRef.current + 1)) * Math.max(1, comboRef.current);
              killsRef.current++;
              enemiesKilledThisLevel++;
              comboRef.current++;
              if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
              comboTimerRef.current = setTimeout(() => { comboRef.current = 0; setCombo(0); }, 3000);
              syncState();
              killed = true;
              break;
            }
          }
        }
        if (killed) continue;
 
        // Player collision
        const pd = Math.sqrt(
          Math.pow(en.mesh.position.x - shipGroup.position.x, 2) +
          Math.pow(en.mesh.position.y - shipGroup.position.y, 2) +
          Math.pow(en.mesh.position.z - shipGroup.position.z, 2)
        );
        if (pd < 1.0) {
          explode(en.mesh.position.clone(), 0xff0000, 10);
          scene.remove(en.mesh);
          enemies.splice(i, 1);
          hitPlayer();
        }
      }
 
      // Enemy bullets
      for (let i = eBullets.length - 1; i >= 0; i--) {
        const eb = eBullets[i];
        eb.mesh.position.x += eb.vx;
        eb.mesh.position.y += eb.vy;
        eb.mesh.position.z += eb.vz;
        eb.life--;
        if (eb.life <= 0) { scene.remove(eb.mesh); eBullets.splice(i, 1); continue; }
        const pd2 = Math.sqrt(
          Math.pow(eb.mesh.position.x - shipGroup.position.x, 2) +
          Math.pow(eb.mesh.position.y - shipGroup.position.y, 2) +
          Math.pow(eb.mesh.position.z - shipGroup.position.z, 2)
        );
        if (pd2 < 0.6) {
          scene.remove(eb.mesh);
          eBullets.splice(i, 1);
          hitPlayer();
        }
      }
 
      // Bullets update
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.mesh.position.y += b.vy;
        b.mesh.rotation.x += 0.1;
        b.life--;
        if (b.life <= 0) { scene.remove(b.mesh); bullets.splice(i, 1); }
      }
 
      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.mesh.position.x += p.vx; p.mesh.position.y += p.vy; p.mesh.position.z += p.vz;
        p.vy -= 0.002;
        p.life--;
        p.mesh.material.opacity = p.life / 60;
        p.mesh.material.transparent = true;
        if (p.life <= 0) { scene.remove(p.mesh); particles.splice(i, 1); }
      }
 
      // Level progression
      const targetKills = LEVELS[levelRef.current].enemies * 2;
      if (enemiesKilledThisLevel >= targetKills) {
        enemiesKilledThisLevel = 0;
        if (levelRef.current < LEVELS.length - 1) {
          levelRef.current++;
          setLevel(levelRef.current);
          playSound("levelup");
          healthRef.current = Math.min(3, healthRef.current + 1);
          setHealth(healthRef.current);
          ammoRef.current = 30; setAmmo(30);
        } else {
          gameStateRef.current = "win";
          setGameState("win");
        }
      }
 
      renderer.render(scene, camera);
    };
 
    gameRef.current.cleanup = () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("resize", onResize);
      mount.removeEventListener("mousemove", onMouseMove);
      mount.removeEventListener("mousedown", onMouseDown);
      mount.removeEventListener("mouseup", onMouseUp);
      mount.removeEventListener("touchmove", onTouch);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
 
    frameId = requestAnimationFrame(animate);
  }, [playSound, syncState]);
 
  const startGame = useCallback(() => {
    scoreRef.current = 0; healthRef.current = 3; levelRef.current = 0;
    killsRef.current = 0; ammoRef.current = 30; comboRef.current = 0;
    setShieldCooldown(0);
    syncState();
    gameStateRef.current = "playing";
    setGameState("playing");
    initGame();
  }, [initGame, syncState]);
 
  const resumeGame = useCallback(() => {
    gameStateRef.current = "playing";
    setGameState("playing");
  }, []);
 
  useEffect(() => {
    return () => { if (gameRef.current.cleanup) gameRef.current.cleanup(); };
  }, []);
 
  const levelInfo = LEVELS[level] || LEVELS[LEVELS.length - 1];
  const healthBars = [1, 2, 3];
 
  return (
    <div className="relative w-full bg-gray-950 overflow-hidden select-none" style={{ height: "600px", fontFamily: "'Courier New', monospace" }}>
      {/* Game canvas */}
      <div ref={mountRef} className="absolute inset-0 cursor-crosshair" />
 
      {/* Hit flash */}
      {showHit && (
        <div className="absolute inset-0 pointer-events-none" style={{ background: "rgba(255,0,0,0.25)", animation: "none" }} />
      )}
 
      {/* HUD */}
      {gameState === "playing" && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-2" style={{ background: "rgba(0,5,20,0.75)", borderBottom: "1px solid rgba(0,200,255,0.2)" }}>
            {/* Health */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-cyan-400 mr-1">HP</span>
              {healthBars.map(i => (
                <div key={i} className="w-6 h-6 rounded-sm flex items-center justify-center" style={{ background: i <= health ? "rgba(0,255,100,0.8)" : "rgba(255,255,255,0.1)", border: "1px solid rgba(0,255,100,0.3)", transition: "background 0.2s" }}>
                  {i <= health && <span style={{ fontSize: 12 }}>♥</span>}
                </div>
              ))}
            </div>
 
            {/* Score + Level */}
            <div className="text-center">
              <div className="text-xs text-cyan-400">SCORE</div>
              <div className="text-lg font-bold text-white">{score.toLocaleString()}</div>
            </div>
 
            <div className="text-center">
              <div className="text-xs text-cyan-400">LEVEL</div>
              <div className="text-base font-bold" style={{ color: "#aaddff" }}>{levelInfo.label}</div>
            </div>
 
            {/* Ammo */}
            <div className="text-right">
              <div className="text-xs text-cyan-400">AMMO</div>
              <div className="flex gap-0.5 justify-end flex-wrap" style={{ maxWidth: 90 }}>
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-3 rounded-sm" style={{ background: i < ammo ? "#00eeff" : "rgba(255,255,255,0.1)" }} />
                ))}
              </div>
              {ammo === 0 && <div className="text-xs text-yellow-400 animate-pulse">RELOADING...</div>}
            </div>
          </div>
 
          {/* Combo */}
          {combo >= 2 && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 text-center pointer-events-none">
              <div className="text-2xl font-bold" style={{ color: "#ffdd00", textShadow: "0 0 12px #ffaa00" }}>
                x{combo} COMBO!
              </div>
            </div>
          )}
 
          {/* Kill counter */}
          <div className="absolute bottom-16 left-4 text-xs" style={{ color: "rgba(0,200,255,0.6)" }}>
            KILLS: {kills}
          </div>
 
          {/* Controls hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
            <div className="text-xs" style={{ color: "rgba(100,180,255,0.4)" }}>
              MOUSE/WASD – move • CLICK/SPACE – fire • R – reload • E – shield • ESC – pause
            </div>
          </div>
 
          {/* Shield indicator */}
          <div className="absolute bottom-12 right-4 text-xs text-cyan-400">
            SHIELD {shieldCooldown > 0 ? `(${Math.ceil(shieldCooldown / 60)}s)` : "[E] READY"}
          </div>
        </div>
      )}
 
      {/* MENU */}
      {gameState === "menu" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "rgba(0,5,20,0.92)" }}>
          <div className="text-6xl font-bold mb-2 tracking-widest" style={{ color: "#00eeff", textShadow: "0 0 30px #0088ff" }}>
            VOID STRIKE
          </div>
          <div className="text-sm mb-12 tracking-widest" style={{ color: "rgba(0,200,255,0.5)" }}>
            3D SPACE SHOOTER
          </div>
 
          <div className="grid grid-cols-2 gap-4 mb-10 text-xs" style={{ color: "rgba(0,200,255,0.6)", maxWidth: 360 }}>
            {[["MOUSE", "Aim ship"], ["CLICK/SPACE", "Fire"], ["WASD", "Extra movement"], ["R", "Reload ammo"], ["E", "Activate shield"], ["ESC", "Pause game"]].map(([k, v]) => (
              <div key={k} className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-xs font-bold" style={{ background: "rgba(0,150,255,0.2)", border: "1px solid rgba(0,200,255,0.3)", color: "#00eeff" }}>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
 
          <button onClick={startGame} className="px-12 py-4 text-lg font-bold tracking-widest rounded-lg mb-4 transition-all hover:scale-105 active:scale-95" style={{ background: "rgba(0,100,200,0.3)", border: "2px solid #00eeff", color: "#00eeff", boxShadow: "0 0 20px rgba(0,200,255,0.3)" }}>
            LAUNCH
          </button>
 
          <div className="mt-4 flex gap-3">
            {LEVELS.map((l, i) => (
              <div key={i} className="text-center px-3 py-2 rounded" style={{ background: "rgba(0,50,100,0.3)", border: "1px solid rgba(0,150,255,0.2)" }}>
                <div className="text-xs font-bold" style={{ color: "#00eeff" }}>{l.label}</div>
                <div className="text-xs" style={{ color: "rgba(100,180,255,0.5)" }}>{l.enemies * 2} kills</div>
              </div>
            ))}
          </div>
        </div>
      )}
 
      {/* PAUSE */}
      {gameState === "paused" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "rgba(0,5,20,0.85)" }}>
          <div className="text-4xl font-bold mb-8 tracking-widest" style={{ color: "#00eeff" }}>PAUSED</div>
          <div className="mb-6 text-center" style={{ color: "rgba(0,200,255,0.6)" }}>
            <div className="text-xl font-bold text-white">{score.toLocaleString()}</div>
            <div className="text-sm">Score so far</div>
          </div>
          <button onClick={resumeGame} className="px-10 py-3 font-bold tracking-widest rounded-lg mb-3 transition-all hover:scale-105" style={{ background: "rgba(0,100,200,0.3)", border: "2px solid #00eeff", color: "#00eeff" }}>
            RESUME
          </button>
          <button onClick={startGame} className="px-10 py-3 font-bold tracking-widest rounded-lg transition-all hover:scale-105" style={{ background: "rgba(100,0,0,0.2)", border: "1px solid rgba(255,100,100,0.4)", color: "#ff6666" }}>
            RESTART
          </button>
        </div>
      )}
 
      {/* GAME OVER */}
      {gameState === "gameover" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "rgba(10,0,0,0.92)" }}>
          <div className="text-5xl font-bold mb-2 tracking-widest" style={{ color: "#ff2200", textShadow: "0 0 20px #ff0000" }}>
            DESTROYED
          </div>
          <div className="text-sm mb-8 tracking-widest" style={{ color: "rgba(255,100,100,0.5)" }}>MISSION FAILED</div>
          <div className="grid grid-cols-3 gap-6 mb-10">
            {[["SCORE", score.toLocaleString(), "#fff"], ["KILLS", kills, "#ff8844"], ["LEVEL", levelInfo.label, "#aaddff"]].map(([label, val, col]) => (
              <div key={label} className="text-center px-6 py-4 rounded-lg" style={{ background: "rgba(30,0,0,0.5)", border: "1px solid rgba(255,50,50,0.2)" }}>
                <div className="text-xs mb-1" style={{ color: "rgba(255,150,150,0.6)" }}>{label}</div>
                <div className="text-2xl font-bold" style={{ color: col }}>{val}</div>
              </div>
            ))}
          </div>
          <button onClick={startGame} className="px-12 py-4 text-lg font-bold tracking-widest rounded-lg transition-all hover:scale-105 active:scale-95" style={{ background: "rgba(150,0,0,0.3)", border: "2px solid #ff2200", color: "#ff6644", boxShadow: "0 0 20px rgba(255,0,0,0.2)" }}>
            TRY AGAIN
          </button>
          <button onClick={() => setGameState("menu")} className="mt-3 px-8 py-2 text-sm font-bold tracking-widest rounded-lg transition-all hover:scale-105" style={{ background: "transparent", border: "1px solid rgba(100,150,255,0.3)", color: "rgba(100,150,255,0.6)" }}>
            MAIN MENU
          </button>
        </div>
      )}
 
      {/* WIN */}
      {gameState === "win" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "rgba(0,10,5,0.92)" }}>
          <div className="text-5xl font-bold mb-2 tracking-widest" style={{ color: "#00ff88", textShadow: "0 0 20px #00ff44" }}>
            VICTORY
          </div>
          <div className="text-sm mb-8 tracking-widest" style={{ color: "rgba(0,255,100,0.5)" }}>ALL WAVES DEFEATED</div>
          <div className="grid grid-cols-3 gap-6 mb-10">
            {[["FINAL SCORE", score.toLocaleString(), "#00ff88"], ["TOTAL KILLS", kills, "#ffcc00"], ["LIVES LEFT", health, "#ff4444"]].map(([label, val, col]) => (
              <div key={label} className="text-center px-6 py-4 rounded-lg" style={{ background: "rgba(0,20,10,0.5)", border: "1px solid rgba(0,255,100,0.2)" }}>
                <div className="text-xs mb-1" style={{ color: "rgba(0,255,100,0.5)" }}>{label}</div>
                <div className="text-2xl font-bold" style={{ color: col }}>{val}</div>
              </div>
            ))}
          </div>
          <button onClick={startGame} className="px-12 py-4 text-lg font-bold tracking-widest rounded-lg transition-all hover:scale-105 active:scale-95" style={{ background: "rgba(0,100,50,0.3)", border: "2px solid #00ff88", color: "#00ff88", boxShadow: "0 0 20px rgba(0,255,100,0.2)" }}>
            PLAY AGAIN
          </button>
          <button onClick={() => setGameState("menu")} className="mt-3 px-8 py-2 text-sm font-bold tracking-widest rounded-lg transition-all hover:scale-105" style={{ background: "transparent", border: "1px solid rgba(100,150,255,0.3)", color: "rgba(100,150,255,0.6)" }}>
            MAIN MENU
          </button>
        </div>
      )}
 
      {/* Mute button */}
      <button
        onClick={() => setMuted(m => !m)}
        className="absolute top-14 right-4 px-2 py-1 text-xs rounded transition-all hover:scale-105 z-50"
        style={{ background: "rgba(0,5,20,0.7)", border: "1px solid rgba(0,200,255,0.3)", color: "rgba(0,200,255,0.7)" }}
      >
        {muted ? "🔇" : "🔊"}
      </button>
    </div>
  );
}