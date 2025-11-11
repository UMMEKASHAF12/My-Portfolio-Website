const buttons = document.querySelectorAll(".get-started-btn");
const modal = document.getElementById("formModal");
const planInput = document.getElementById("plan");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    let planName = btn.getAttribute("data-plan");
    if (planInput) planInput.value = planName;
    if (modal) modal.style.display = "flex"; 
  });
});

if (modal) {
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}
// 1. Get Started Form (startForm)
const startForm = document.getElementById("startForm");
if (startForm) {
  startForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let linkedin = document.getElementById("linkedin").value;
    let plan = document.getElementById("plan").value;

    let message = 
`Hello! I’m interested in your LinkedIn services. 👋

Name: ${name}
Email: ${email}
LinkedIn: ${linkedin}
Plan: ${plan}`;

    let whatsappURL = `https://wa.me/923432687416?text=${encodeURIComponent(message)}`;

    console.log("Get Started form submitted successfully!");
    window.open(whatsappURL, "_blank");
    modal.style.display = "none"; 
  });
}
// 2. Contact Form (contactForm)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("contactName").value;
    let phone = document.getElementById("contactPhone").value;
    let email = document.getElementById("contactEmail").value;
    let subject = document.getElementById("contactSubject").value;
    let message = document.getElementById("contactMessage").value;

    let whatsappMessage = 
`I have a query regarding your services. 👋

Name: ${name}
Phone: ${phone}
Email: ${email}
Subject: ${subject}
Message: ${message}`;

    let whatsappURL = `https://wa.me/923432687416?text=${encodeURIComponent(whatsappMessage)}`;

    console.log("Contact form submitted successfully!");
    window.open(whatsappURL, "_blank");
  });
}
//navbar
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
// Newsletter Subscription Form
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var email = document.getElementById("newsletterEmail").value.trim();
    if (!email) {
        alert("Please enter your email.");
        return;
    }

    var scriptURL = "https://script.google.com/macros/s/AKfycbwx0QIc_jA7MLZvs-mWZEzfCz4k6-V_JL3fqVIFL7YLeotXJ9qqSOaVxpkMXi8NPJ1k/exec";

    fetch(scriptURL, {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: "email=" + encodeURIComponent(email)
    })
    .then(response => response.text())
    .then(data => {
        console.log("Server Response:", data); // see response in console
        if (data === "Success") {
            alert("Thank you! Your email has been subscribed.");
            document.getElementById("newsletterEmail").value = "";
        } else {
            alert("Oops! Something went wrong: " + data);
        }
    })
    .catch(err => {
        alert("Oops! Something went wrong.");
        console.error(err);
    });
});
