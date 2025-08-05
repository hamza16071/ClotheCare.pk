// Simple alert on button click (for demo only)
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.querySelector("button");
  if (btn) {
    btn.addEventListener("click", function () {
      alert("Thank you for reaching out!");
    });
  }
});
