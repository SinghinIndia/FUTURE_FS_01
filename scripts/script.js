var typed = new Typed('#element', {
      strings: ['Frontend Developer', 'Graphic Designer', 'Web Designer'],
      typeSpeed: 100,
      backSpeed:100,
      backDelay:1000,
    loop:true
    });

    const readBtn=document.querySelector('#readMoreBtn');
    const fullText= document.querySelector('.fullText');

    readBtn.addEventListener(("click"), ()=>{
        if(fullText.style.display==="none"||fullText.style.display===""){
            fullText.style.display="block";
            readBtn.textContent="Read Less";
        }else{
            fullText.style.display="none";
            readBtn.textContent="Read More";
        }
    })


    const directionalElements = document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-in-up, .fade-in-down');

    const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
        entry.target.classList.add('show');
        }
    });
    }, { threshold: 0.3 });

    directionalElements.forEach(el => observer.observe(el));


// Contact form submission
const contactForm = document.querySelector("#contact form");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent default form submission

    // Collect form data
    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        mobile: document.getElementById("mobile").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    // Send email using EmailJS
    emailjs.send("service_7b1se9j", "template_fbi7twj", formData)
    .then(() => {
        alert("Message Sent Successfully!");  // Success feedback
        contactForm.reset(); // Clear the form
    }, (error) => {
        alert("Failed to send message. Error: " + JSON.stringify(error));
    });
});




   

