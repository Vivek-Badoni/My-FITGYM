const pages = [
  ["index", "Home"],
  ["exercises", "Exercises"],
  ["planner", "My plan"],
  ["workout", "Workout"],
  ["progress", "Progress"],
  ["diet", "Diet"],
  ["guide", "Guide"],
];
const here = location.pathname.split("/").pop() || "index.html";
document.body.insertAdjacentHTML(
  "afterbegin",
  "<nav>" +
    pages
      .map(
        (p) =>
          `<a href="${p[0]}.html" class="${here == p[0] + ".html" ? "on" : ""}">${p[1]}</a>`,
      )
      .join("") +
    "</nav>",
);
const $ = (id) => document.getElementById(id);
const video = (n) =>
  "https://www.youtube.com/results?search_query=" +
  encodeURIComponent(n + " proper form");
function load() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    return null;
  }
}
