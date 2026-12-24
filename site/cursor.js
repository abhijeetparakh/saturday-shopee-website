// "Welcome To Saturday Shopee" circling the mouse pointer, as on the old website.
// Runs only where there is a mouse, so phones are not affected.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('div');
  box.className = 'trail';
  box.setAttribute('aria-hidden', 'true');
  const letters = [...'Welcome To Saturday Shopee'].map(c => {
    const s = document.createElement('span');
    s.textContent = c;
    box.append(s);
    return { s, x: 0, y: 0 };
  });
  let mx = 0, my = 0, turn = 20, last = 0, seen = 0, on = false;
  const words = 'a, button, p, h1, h2, address, li, blockquote, figure, table, img';

  function step() {
    if (!still) turn -= 0.4;
    letters.forEach((l, i) => {
      const to = i ? letters[i - 1] : { x: mx, y: my };
      l.x += (to.x - l.x) * (still ? 1 : 0.3);
      l.y += (to.y - l.y) * (still ? 1 : 0.3);
    });
  }
  function frame(now) {
    if (now - last > 200) last = now - 25;   // after a pause, carry on without a jump
    while (now - last >= 25) { step(); last += 25; }
    // Letters that pass over words or buttons turn faint, so the page stays easy to read.
    const look = now - seen > 80;
    if (look) seen = now;
    letters.forEach((l, i) => {
      const a = (turn + i) / 10, x = l.x + 125 * Math.cos(a), y = l.y + 26 * Math.sin(a);
      if (look) l.s.style.opacity = document.elementFromPoint(x, y)?.closest(words) ? .12 : 1;
      l.s.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });
    if (on) requestAnimationFrame(frame);
  }
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (on) return;
    for (const l of letters) { l.x = mx; l.y = my; }
    on = true;
    document.body.append(box);
    requestAnimationFrame(frame);
  });
  document.documentElement.addEventListener('mouseleave', () => { on = false; box.remove(); });
}
