// Simple JS for theme toggle + donation redirect
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Fake donation redirect
document.getElementById("donateBtn").addEventListener("click", () => {
  window.location.href = "receipt.html";
});
document.getElementById("donateQuick").addEventListener("click", () => {
  window.location.href = "receipt.html";
});
