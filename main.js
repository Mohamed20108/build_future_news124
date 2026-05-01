/*
task:
   when click to humburger menu show/hide navbar also toggle between bars/x-mark
*/

const navbar = document.querySelector(".navbar");
const bars = document.querySelector(".fa-bars");
const xmark = document.querySelector(".fa-xmark");
const humburgermenu = document.querySelector(".humburger");

humburgermenu.addEventListener("click", () => {
  bars.classList.toggle("active");
  xmark.classList.toggle("active");
  navbar.classList.toggle("active");
});

const themeBtn = document.getElementById("theme-toggle");
const body = document.body;
const icon = themeBtn.querySelector("i");

// 1. تشيك إذا كان المستخدم اختار Dark Mode قبل كدة
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
    icon.classList.replace("fa-moon", "fa-sun"); // تغيير الأيقونة لشمس
}

themeBtn.addEventListener("click", () => {
    // تبديل الكلاس في الـ body
    body.classList.toggle("dark-theme");

    // حفظ الحالة في المتصفح وتغيير الأيقونة
    if (body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        icon.classList.replace("fa-moon", "fa-sun");
    } else {
        localStorage.setItem("theme", "light");
        icon.classList.replace("fa-sun", "fa-moon");
    }
});