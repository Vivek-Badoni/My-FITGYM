// Cards slide up when they come on screen
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(30px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 600, easing: "ease-out" },
      );
      watcher.unobserve(entry.target);
    });
  });
  document
    .querySelectorAll(".hero, .card")
    .forEach((el) => watcher.observe(el));
}
