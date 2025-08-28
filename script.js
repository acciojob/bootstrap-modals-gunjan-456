//your code here
document.addEventListener("DOMContentLoaded", function () {
  const modalEl = document.getElementById("newton-modal");
  const modal = new bootstrap.Modal(modalEl);

  document.getElementById("open-modal").addEventListener("click", function () {
    modal.show(); 
  });
});