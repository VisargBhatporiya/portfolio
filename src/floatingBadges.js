export function setupFloatingBadges() {
  const container = document.querySelector('#floating-badges-container');
  if (!container) return;

  const techBadges = [
    {
      name: "Manual QA",
      icon: `<span style="font-family: sans-serif; font-weight: 900; font-size: 13px; color: #111; background: #e8d5b7; padding: 2px 6px; border-radius: 4px;">QA</span>`,
      color: "#d5be9b",
      bg: "rgba(35, 28, 18, 0.92)",
      border: "rgba(213, 190, 155, 0.7)",
      rotate: -10,
      baseX: 200,
      baseY: 10
    },
    {
      name: "Postman",
      icon: `<span style="font-family: sans-serif; font-weight: 900; font-size: 12px; color: #fff; background: #ff6c37; padding: 2px 6px; border-radius: 4px;">API</span>`,
      color: "#ff6c37",
      bg: "rgba(56, 22, 10, 0.92)",
      border: "rgba(255, 108, 55, 0.65)",
      rotate: 8,
      baseX: 20,
      baseY: 130
    },
    {
      name: "Selenium",
      icon: `<span style="font-family: sans-serif; font-weight: 900; font-size: 13px; color: #fff; background: #43b02a; padding: 2px 6px; border-radius: 4px;">Se</span>`,
      color: "#43b02a",
      bg: "rgba(18, 45, 14, 0.92)",
      border: "rgba(67, 176, 42, 0.65)",
      rotate: -6,
      baseX: 240,
      baseY: 150
    },
    {
      name: "SQL / SSMS",
      icon: `<span style="font-size: 14px;">🗄️</span>`,
      color: "#cc292b",
      bg: "rgba(45, 10, 10, 0.92)",
      border: "rgba(204, 41, 43, 0.6)",
      rotate: 12,
      baseX: 30,
      baseY: 270
    },
    {
      name: ".NET / Mendix",
      icon: `<span style="font-family: sans-serif; font-weight: 900; font-size: 12px; color: #fff; background: #512bd4; padding: 2px 6px; border-radius: 4px;">.NET</span>`,
      color: "#512bd4",
      bg: "rgba(35, 18, 90, 0.9)",
      border: "rgba(81, 43, 212, 0.6)",
      rotate: -12,
      baseX: 220,
      baseY: 290
    }
  ];

  container.innerHTML = '';

  const badgeElements = techBadges.map((badge, idx) => {
    const el = document.createElement('div');
    el.className = 'tech-sticker-badge';
    el.style.backgroundColor = badge.bg;
    el.style.borderColor = badge.border;
    el.style.color = badge.textColor || "#ffffff";
    el.style.position = 'absolute';
    el.style.left = '0px';
    el.style.top = '0px';
    el.style.transform = `rotate(${badge.rotate}deg)`;

    el.innerHTML = `
      <span class="sticker-icon">${badge.icon}</span>
      <span class="sticker-name">${badge.name}</span>
    `;

    container.appendChild(el);

    return {
      el,
      x: badge.baseX,
      y: badge.baseY,
      targetX: badge.baseX,
      targetY: badge.baseY,
      baseX: badge.baseX,
      baseY: badge.baseY,
      rotate: badge.rotate,
      phase: idx * 1.5
    };
  });

  let mouseX = -1000;
  let mouseY = -1000;
  let isVisible = false;

  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
  }, { threshold: 0.05 });

  observer.observe(container);

  const leftCol = document.querySelector('.expertise-left-col');
  if (leftCol) {
    leftCol.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });
  }

  function animate() {
    if (isVisible) {
      const time = Date.now() * 0.0015;

      badgeElements.forEach((b) => {
        const floatX = Math.sin(time + b.phase) * 10;
        const floatY = Math.cos(time * 0.85 + b.phase) * 10;

        const dx = mouseX - (b.x + 40);
        const dy = mouseY - (b.y + 20);
        const dist = Math.sqrt(dx * dx + dy * dy);

        let pushX = 0;
        let pushY = 0;

        if (dist < 120) {
          const force = (120 - dist) / 120;
          pushX = -(dx / dist) * force * 40;
          pushY = -(dy / dist) * force * 40;
        }

        b.targetX = b.baseX + floatX + pushX;
        b.targetY = b.baseY + floatY + pushY;

        b.x += (b.targetX - b.x) * 0.1;
        b.y += (b.targetY - b.y) * 0.1;

        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0px) rotate(${b.rotate}deg)`;
      });
    }

    requestAnimationFrame(animate);
  }

  animate();
}
