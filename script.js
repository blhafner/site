// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
entries.forEach(e => {
if (e.isIntersecting) {
e.target.classList.add('visible');
io.unobserve(e.target);
}
});
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Tilt effect on cards
const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
document.querySelectorAll('.tilt').forEach(card => {
let rAF = null;
const onMove = (e) => {
const rect = card.getBoundingClientRect();
const x = (e.clientX - rect.left) / rect.width; // 0..1
const y = (e.clientY - rect.top) / rect.height; // 0..1
const rotY = clamp((x - 0.5) * 10, -10, 10);
const rotX = clamp((0.5 - y) * 10, -10, 10);
if (!rAF) {
rAF = requestAnimationFrame(() => {
card.style.transform = rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px);
rAF = null;
});
}
};
const reset = () => { card.style.transform = ''; };
card.addEventListener('mousemove', onMove);
card.addEventListener('mouseleave', reset);
});

// Year
document.getElementById('year').textContent = © ${new Date().getFullYear()} Your Name;
