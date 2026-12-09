const greetingElement = document.getElementById("greeting");
const hour = new Date().getHours();
let greeting;
if (hour < 12) {
    greeting = "Good Morning";
} else if (hour < 17) {
    greeting = "Good Afternoon";
} else {
    greeting = "Good Evening";
}
greetingElement.textContent = greeting + "! Welcome to my portfolio.";
document.getElementById("year").textContent =
    new Date().getFullYear();
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "C Programming"
];
const skillsList = document.getElementById("skillsList");
skills.forEach(function (skill) {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsList.appendChild(li);
});

const projectsList = document.getElementById("projectsList");
projects.forEach(function (project) {
    const article = document.createElement("article");
    article.className = "project-card";
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title + " screenshot";
    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;
    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = "View Project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.addEventListener("click", function (event) {
        const answer = confirm("Do you want to open this project?");
        if (!answer) {
            event.preventDefault();
        }
    });
    article.appendChild(img);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(link);
    projectsList.appendChild(article);
});
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("msg").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 3) {
        formMsg.textContent = "Name must have at least 3 characters.";
    } else if (!emailPattern.test(email)) {
        formMsg.textContent = "Please enter a valid email address.";
    } else if (message.length < 10) {
        formMsg.textContent = "Message must have at least 10 characters.";
    } else {
        formMsg.textContent =
            "Thank you, " + name + "! Your message is ready to send.";
        contactForm.reset();
    }
});
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
alert("Welcome to my Personal Portfolio!");