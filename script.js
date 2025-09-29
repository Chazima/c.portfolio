document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("main section");
  const links = document.querySelectorAll("nav a");

  // Show only home on load
  document.querySelector("#home").classList.add("active");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      
      // Hide all sections
      sections.forEach(sec => sec.classList.remove("active"));
      
      // Show selected section
      const target = document.querySelector(link.getAttribute("href"));
      target.classList.add("active");
    });
  });
});


