
setTimeout(() => {
  let overlay = document.querySelector(".overlay");
  overlay.classList.add("show");
}, 3000);

window.addEventListener('scroll', () => {
  let overlay = document.querySelector(".overlay");
  if (window.scrollY >= 55) {
    overlay.classList.remove('show');
  } else {
    overlay.classList.add('show');
  }
});


const navOpen = document.getElementById("nav-open");
const navClose = document.getElementById("nav-close");
const sidebar = document.querySelector(".sidebar");

navOpen.addEventListener("click", function () {
  sidebar.style.right = "0%";
  console.log("working");
  document.body.classList.add("no-scroll");
  document.querySelector("main")?.classList.add("no-click");
});

navClose.addEventListener("click", function () {
  sidebar.style.right = "-200%";
  console.log("working");
  document.body.classList.remove("no-scroll");
  document.querySelector("main")?.classList.remove("no-click");
});



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    if (navOpen) {
      sidebar.style.right = "-200%";
      document.body.classList.remove("no-scroll");
      document.querySelector("main")?.classList.remove("no-click");
    }
    const targetID = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
