'use strict';

(() => {
  document.documentElement.classList.add('js');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('siteNav');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const expanded = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('is-open', expanded);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  const appearanceControl = document.querySelector('[data-appearance-switch]');
  const appearanceButtons = [...document.querySelectorAll('[data-appearance]')];
  const screenshots = [...document.querySelectorAll('[data-screenshot]')];
  const announcement = document.getElementById('appearanceAnnouncement');
  function setAppearance(value, announce = false) {
    const appearance = value === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.appearance = appearance;
    appearanceButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.appearance === appearance)));
    screenshots.forEach((screenshot) => {
      const source = appearance === 'light' ? screenshot.dataset.lightSrc : screenshot.dataset.darkSrc;
      if (source && screenshot.getAttribute('src') !== source) screenshot.setAttribute('src', source);
    });
    try { localStorage.setItem('corral-site-appearance', appearance); } catch (_) { /* optional preference */ }
    if (announce) announcement.textContent = `Showing Corral in ${appearance} appearance.`;
  }
  let appearance = 'dark';
  try { appearance = localStorage.getItem('corral-site-appearance') || appearance; } catch (_) {}
  setAppearance(appearance);
  appearanceControl.hidden = false;
  // Load the other set of screenshots first, then cross-fade to it.
  async function switchAppearance(value) {
    const sources = new Set(screenshots.map((screenshot) => value === 'light' ? screenshot.dataset.lightSrc : screenshot.dataset.darkSrc).filter(Boolean));
    await Promise.all([...sources].map((source) => {
      const image = new Image();
      image.src = source;
      return image.decode().catch(() => {});
    }));
    if (document.startViewTransition && !motion.matches) document.startViewTransition(() => setAppearance(value, true));
    else setAppearance(value, true);
  }
  appearanceButtons.forEach((button) => button.addEventListener('click', () => switchAppearance(button.dataset.appearance)));

  // Children of a .reveal-children group rise one after another.
  document.querySelectorAll('.reveal-children > :not([data-perch])').forEach((element) => element.classList.add('reveal'));
  const reveals = [...document.querySelectorAll('.reveal')];
  reveals.forEach((element) => {
    const siblings = [...element.parentElement.children].filter((sibling) => sibling.classList.contains('reveal'));
    element.style.setProperty('--d', `${Math.min(siblings.indexOf(element), 6) * 90}ms`);
  });
  let observer;
  if (!motion.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((element) => {
      element.dataset.revealReady = '';
      observer.observe(element);
    });
  }

  // Section 02 plays a short scene. Where the screen is tall enough the
  // section is pinned and the scroll position picks the moment; elsewhere the
  // moment follows the scene's place in the window.
  const flow = document.getElementById('features');
  const scene = flow.querySelector('.mac-screen');
  const caption = flow.querySelector('.mac-caption');
  const steps = [...flow.querySelectorAll('[data-step]')];
  const moments = [
    [0.12, 'work', 'You’re working in Terminal.'],
    [0.28, 'press', 'Press ⌘ ⇧ E, from any app.'],
    [0.46, 'open', 'Corral opens right beside your pointer.'],
    [0.63, 'pick', 'Pick an item. Return copies it.'],
    [0.8, 'paste', 'Paste it right where you were.'],
    [Infinity, 'tray', 'Or click the fox in the menu bar.']
  ];
  const pinned = window.matchMedia('(min-width: 1000px) and (min-height: 700px)');
  let moment = null;
  function showMoment(name, text) {
    if (moment === name) return;
    moment = name;
    flow.dataset.stage = name;
    steps.forEach((step) => step.classList.toggle('on', step.dataset.step === name));
    caption.textContent = text;
    if (!motion.matches && caption.animate) {
      caption.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 350, easing: 'ease-out' });
    }
  }
  let framePending = false;
  function updateScene() {
    framePending = false;
    const view = window.innerHeight || 800;
    let progress;
    if (flow.classList.contains('is-scrubbing') && pinned.matches) {
      const box = flow.getBoundingClientRect();
      progress = -box.top / Math.max(1, box.height - view);
    } else {
      const box = scene.getBoundingClientRect();
      progress = (view * 0.85 - box.top) / (view * 0.75);
    }
    const [, name, text] = moments.find(([end]) => progress < end);
    showMoment(name, text);
  }
  function scheduleScene() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(updateScene);
  }
  function setSceneMotion() {
    const moving = !motion.matches;
    flow.classList.toggle('is-scrubbing', moving);
    window.removeEventListener('scroll', scheduleScene);
    window.removeEventListener('resize', scheduleScene);
    if (moving) {
      window.addEventListener('scroll', scheduleScene, { passive: true });
      window.addEventListener('resize', scheduleScene);
      updateScene();
    } else {
      showMoment('open', moments[2][2]);
    }
  }
  setSceneMotion();
  pinned.addEventListener('change', scheduleScene);

  // Ferris, the Rust crab, has a perch in each section: on the edge of a
  // panel or screenshot. It starts on top of the popup in the hero and hops
  // to the perch of whichever section you're reading, ending beside the fox.
  // While perched it moves with the page, like the panel it sits on.
  const perches = [...document.querySelectorAll('[data-perch]')];
  const ferris = document.createElement('button');
  ferris.type = 'button';
  ferris.className = 'ferris';
  ferris.setAttribute('aria-label', 'Ferris, the Rust crab: Corral 2.0 is built with Rust, using Tauri');
  const hopper = document.createElement('span');
  hopper.className = 'ferris-hop';
  hopper.append(perches[0].querySelector('svg').cloneNode(true));
  const bubble = document.createElement('span');
  bubble.className = 'ferris-bubble';
  bubble.setAttribute('aria-hidden', 'true');
  ferris.append(hopper, bubble);
  document.body.append(ferris);

  function sizeLine() {
    const size = document.querySelector('[data-download-size]:not([hidden])')?.textContent.trim();
    return size ? ` The whole download is ${size}.` : '';
  }
  let quiet;
  function say(text, duration = 5000) {
    clearTimeout(quiet);
    bubble.textContent = text;
    ferris.classList.add('is-talking');
    if (duration) quiet = setTimeout(hush, duration);
  }
  function hush() {
    clearTimeout(quiet);
    ferris.classList.remove('is-talking');
  }
  // The bubble is decoration; what a click says is also read out by screen readers.
  const spoken = document.createElement('span');
  spoken.className = 'sr-only';
  spoken.setAttribute('role', 'status');
  document.body.append(spoken);
  // A click shows what the crab is here for; a second click closes it.
  // Ferris speaks on his own only where there's no text to cover: after the
  // hero delivery, and beside the fox at the end of the page.
  ferris.addEventListener('click', () => {
    const about = `Corral 2.0 is built with Rust, using Tauri. It uses your Mac’s own web view instead of shipping a browser.${sizeLine()}`;
    if (ferris.classList.contains('is-talking') && bubble.textContent === about) hush();
    else {
      say(about, 7000);
      spoken.textContent = about;
    }
  });

  // Of the perches you can see, the one nearest the middle of the window.
  // When none is in view the crab stays on its last perch, scrolling away
  // with it, and hops onto the next one as it comes up.
  function choosePerch(view) {
    let best = null;
    let distance = Infinity;
    for (const candidate of perches) {
      const top = candidate.getBoundingClientRect().top;
      if (top < 40 || top > view * 0.8) continue;
      const gap = Math.abs(top - view * 0.45);
      if (gap < distance) {
        best = candidate;
        distance = gap;
      }
    }
    return best;
  }
  let perch = null;
  let arrived = false;
  const press = window.matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Click';

  // Ferris's first job, with the page at the top: hop onto the headline's
  // selected word, copy it (the word stays where it is), carry the copy back
  // and drop it into Corral's popup, where it becomes the newest item.
  const word = document.querySelector('h1 em');
  const frame = document.querySelector('.popup-frame');
  const slot = frame.querySelector('.popup-new-title');
  const chip = document.createElement('span');
  chip.className = 'ferris-chip';
  chip.textContent = word.textContent;
  hopper.append(chip);
  let intro = null;
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  // The transform that lays the box `from` exactly over the box `to`.
  function cover(to, from) {
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    return `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${(to.height / from.height).toFixed(3)})`;
  }
  // A jump along an arc, between offsets from the crab's perch.
  function leap(run, from, to, duration) {
    const lift = 70 + Math.abs(to.x - from.x) * 0.12;
    const turn = to.x > from.x ? -10 : 10;
    const frames = [];
    for (let i = 0; i <= 12; i += 1) {
      const t = i / 12;
      const x = from.x + (to.x - from.x) * t;
      const y = from.y + (to.y - from.y) * t - 4 * lift * t * (1 - t);
      frames.push({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(turn * Math.sin(Math.PI * t)).toFixed(1)}deg)` });
    }
    ferris.classList.add('is-hopping');
    const animation = hopper.animate(frames, { duration, easing: 'cubic-bezier(.45, 0, .35, 1)', fill: 'forwards' });
    run.animations.push(animation);
    return animation.finished.catch(() => {}).then(() => ferris.classList.remove('is-hopping'));
  }
  // Ends the delivery at once, for example when you scroll away during it.
  function finishIntro() {
    if (!intro) return;
    const run = intro;
    intro = null;
    run.animations.forEach((animation) => animation.cancel());
    ferris.classList.remove('is-hopping', 'is-snipping', 'is-carrying');
    word.classList.remove('is-copied');
    if (run.copied) frame.classList.add('has-copy');
  }
  async function playIntro() {
    if (motion.matches || intro || perch !== perches[0] || window.scrollY > 80) return;
    const run = { animations: [], copied: false };
    intro = run;
    const alive = () => intro === run;
    const home = perches[0].getBoundingClientRect();
    const target = word.getBoundingClientRect();
    // Stand just after the word, feet on its baseline. On a narrow screen
    // there's no room there, so stand on top of the word instead.
    let spot = { x: target.right + 2 - home.left, y: target.bottom - target.height * 0.17 - home.height - home.top };
    if (target.right + 2 + home.width > document.documentElement.clientWidth - 6) {
      spot = { x: target.left + target.width / 2 - home.width / 2 - home.left, y: target.top + target.height * 0.14 - home.height - home.top };
    }
    const seat = { x: 0, y: 0 };
    await leap(run, seat, spot, 760);
    if (!alive()) return;
    ferris.classList.add('is-snipping');
    word.classList.add('is-copied');
    await pause(300);
    if (!alive()) return;
    run.copied = true;
    ferris.classList.add('is-carrying');
    const lift = chip.animate([{ transform: cover(word.getBoundingClientRect(), chip.getBoundingClientRect()) }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2, .75, .25, 1)' });
    run.animations.push(lift);
    await lift.finished.catch(() => {});
    if (!alive()) return;
    ferris.classList.remove('is-snipping');
    word.classList.remove('is-copied');
    await pause(140);
    if (!alive()) return;
    await leap(run, spot, seat, 820);
    if (!alive()) return;
    const into = cover(slot.getBoundingClientRect(), chip.getBoundingClientRect());
    const drop = chip.animate([
      { transform: 'none', opacity: 1 },
      { transform: into, opacity: 1, offset: 0.7 },
      { transform: into, opacity: 0 }
    ], { duration: 620, easing: 'ease-in-out', fill: 'forwards' });
    run.animations.push(drop);
    setTimeout(() => { if (alive()) frame.classList.add('has-copy'); }, 400);
    await drop.finished.catch(() => {});
    if (!alive()) return;
    finishIntro();
    say(`Copied! I’m Ferris, the Rust crab. Corral 2.0 is built with Rust. ${press} me any time.`, 6000);
  }
  function hop(from, to) {
    hopper.getAnimations().filter((animation) => animation.id === 'hop').forEach((animation) => animation.cancel());
    // Coming from far off screen, start the jump from just past the edge.
    const reach = window.innerHeight * 0.6;
    const dx = Math.max(-reach, Math.min(reach, from.left - to.left));
    const dy = Math.max(-reach, Math.min(reach, from.top - to.top));
    ferris.classList.add('is-hopping');
    const jump = hopper.animate([
      { transform: `translate(${dx}px, ${dy}px)` },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 90}px) rotate(${dx > 0 ? -12 : 12}deg)` },
      { transform: 'none' }
    ], { duration: 720, easing: 'ease-in-out' });
    jump.id = 'hop';
    jump.onfinish = () => ferris.classList.remove('is-hopping');
  }
  function placeFerris() {
    const view = window.innerHeight;
    const next = choosePerch(view) || perch || perches[0];
    if (next !== perch) {
      const from = hopper.getBoundingClientRect();
      finishIntro();
      const to = next.getBoundingClientRect();
      if (perch) {
        hush();
        hop(from, to);
      }
      perch = next;
      if (perch === perches[perches.length - 1] && !arrived) {
        arrived = true;
        setTimeout(() => say(`Home, next to the fox. Rust keeps Corral small.${sizeLine()}`), 760);
      }
    }
    const spot = perch.getBoundingClientRect();
    ferris.style.transform = `translate3d(${spot.left.toFixed(1)}px, ${spot.top.toFixed(1)}px, 0)`;
    // The bubble opens to the right unless that would run off the window.
    ferris.classList.toggle('is-right', spot.left + 260 > document.documentElement.clientWidth - 16);
    ferris.classList.toggle('is-high', spot.top < 100);
  }
  // Panels slide in as they appear, so keep following the perch for a moment
  // after each scroll, not only on the scroll event itself.
  let followUntil = 0;
  let following = false;
  function follow() {
    placeFerris();
    if (performance.now() < followUntil) requestAnimationFrame(follow);
    else following = false;
  }
  function moveFerris() {
    followUntil = performance.now() + 1500;
    if (following) return;
    following = true;
    requestAnimationFrame(follow);
  }
  function setFerrisMotion() {
    const travels = !motion.matches;
    document.documentElement.classList.toggle('ferris-travels', travels);
    window.removeEventListener('scroll', moveFerris);
    window.removeEventListener('resize', moveFerris);
    if (!travels) return;
    window.addEventListener('scroll', moveFerris, { passive: true });
    window.addEventListener('resize', moveFerris);
    moveFerris();
  }
  setFerrisMotion();
  // The hero rises into place on load; follow the crab's seat until it lands.
  document.querySelector('.hero-copy').addEventListener('animationend', moveFerris);
  window.addEventListener('load', moveFerris);
  // The delivery starts once the hero has settled and the headline font is in.
  Promise.all([document.fonts ? document.fonts.ready : null, pause(2500)]).then(playIntro);

  motion.addEventListener('change', (event) => {
    setSceneMotion();
    setFerrisMotion();
    if (!event.matches) return;
    reveals.forEach((element) => element.classList.add('is-visible'));
    if (observer) observer.disconnect();
  });

  function formatSize(bytes) {
    const megabytes = bytes / (1024 * 1024);
    if (megabytes >= 10) return `${Math.round(megabytes)} MB`;
    return megabytes >= 1 ? `${megabytes.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  }
  function applyRelease(release) {
    if (!release || typeof release.version !== 'string' || typeof release.url !== 'string') return;
    const version = release.version.replace(/^v/, '');
    if (!/^\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?$/.test(version)) return;
    let url;
    try { url = new URL(release.url); } catch (_) { return; }
    if (url.protocol !== 'https:' || url.hostname !== 'github.com' || !url.pathname.startsWith('/Priyadharshan0903/Corral-Releases/releases/')) return;

    const filename = `Corral-${version}-arm64.dmg`;
    // Retain the HTML's verified DMG if stale or invalid metadata is returned.
    if (release.format !== 'dmg' || release.filename !== filename || !url.pathname.endsWith(`/${filename}`)) return;
    document.querySelectorAll('[data-download]').forEach((link) => {
      link.href = url.href;
      link.setAttribute('aria-label', `Download Corral ${version} for an Apple Silicon Mac, DMG`);
    });
    document.querySelectorAll('[data-version]').forEach((element) => { element.textContent = `v${version}`; });
    if (typeof release.size === 'number' && Number.isFinite(release.size) && release.size > 0) {
      document.querySelectorAll('[data-download-size]').forEach((element) => {
        element.textContent = formatSize(release.size);
        element.hidden = false;
      });
    }
    document.querySelectorAll('[data-download-format]').forEach((element) => { element.textContent = 'DMG download'; });
    const installAction = document.querySelector('[data-install-action]');
    const installDetail = document.querySelector('[data-install-detail]');
    installAction.textContent = 'Open the disk image.';
    installDetail.textContent = 'Open the DMG and drag Corral.app into the Applications folder.';
  }

  const controller = new AbortController();
  const releaseTimeout = setTimeout(() => controller.abort(), 5000);
  fetch('./release.json', { signal: controller.signal, cache: 'no-cache' })
    .then((response) => response.ok ? response.json() : null)
    .then(applyRelease)
    .catch(() => { /* The official release links remain useful without metadata. */ })
    .finally(() => clearTimeout(releaseTimeout));
})();
