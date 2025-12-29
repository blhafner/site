// Scroll reveal
(function () {
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (e) {
if (e.isIntersecting) {
e.target.classList.add('visible');
io.unobserve(e.target);
}
});
}, { threshold: 0.12 });
revealEls.forEach(function (el) { io.observe(el); });
} else {
revealEls.forEach(function (el) { el.classList.add('visible'); });
}
})();

// Tilt effect on cards
(function () {
function clamp(n, min, max) { return Math.min(Math.max(n, min), max); }
document.querySelectorAll('.tilt').forEach(function (card) {
var rAF = null;
function onMove(e) {
var rect = card.getBoundingClientRect();
var x = (e.clientX - rect.left) / rect.width;
var y = (e.clientY - rect.top) / rect.height;
var rotY = clamp((x - 0.5) * 10, -10, 10);
var rotX = clamp((0.5 - y) * 10, -10, 10);
if (!rAF) {
rAF = requestAnimationFrame(function () {
card.style.transform = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-2px)';
rAF = null;
});
}
}
function reset() { card.style.transform = ''; }
card.addEventListener('mousemove', onMove);
card.addEventListener('mouseleave', reset);
});
})();

// Year
(function () {
var el = document.getElementById('year');
if (el) el.textContent = '© ' + new Date().getFullYear() + ' Your Name';
})();
