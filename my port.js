var menuToggle = document.getElementById("menuToggle");

var navMenu = document.querySelector(".nav-menu");

var form = document.getElementById("contactform");

var status = document.getElementById("form-status");

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('show'));
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
      var target =  document.querySelector(this.getAttribute('href'));
      
    if(target) target.scrollIntoView({behavior: 'smooth'});
    });
}); 

form.addEventListener('submit', async function(e) {
    e.preventDefault();
    var data = new FormData(form);
    status.innerHTML = "sending..";
    try{
        var response = await fetch(form.action, {
  method: form.method,
  body: data,
   headers: {"Accept" : "application/json"}     
        });
        if(response.ok) {
            status.innerHTML = "☑️ Message sent! I'll reply soon";
            status.style.color = "#80ffd6";
            form.reset();
        }else {
            var result = await response.json();
            status.innerHTML = "❌" + (result.errors?.[0]?.message ||  "Something went wrong");
      status.style.color = "#ff6b6b";
        }
        
    }catch(err){
        status.innerHTML ="❌ Network error.Please try again";
        status.style.color = "#ff6b6b";
    }
});
