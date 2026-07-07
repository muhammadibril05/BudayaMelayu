/*==========================================
            STICKY NAVBAR
==========================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.classList.add("active");

    }else{

        navbar.classList.remove("active");

    }

});


/*==========================================
            MOBILE MENU
==========================================*/

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", ()=>{

    navLinks.classList.toggle("active");

});


/*==========================================
        CLOSE MENU AFTER CLICK
==========================================*/

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});


/*==========================================
            BACK TO TOP
==========================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        backToTop.style.display="block";

    }else{

        backToTop.style.display="none";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*==========================================
            FAQ ACCORDION
==========================================*/

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const btn=item.querySelector(".faq-question");

    btn.addEventListener("click",()=>{

        item.classList.toggle("active");

        const answer=item.querySelector(".faq-answer");

        if(item.classList.contains("active")){

            answer.style.maxHeight=answer.scrollHeight+"px";

        }else{

            answer.style.maxHeight=null;

        }

    });

});


/*==========================================
        ACTIVE MENU ON SCROLL
==========================================*/

const sections=document.querySelectorAll("section");

const nav=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.clientHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    nav.forEach(a=>{

        a.classList.remove("active");

        if(a.getAttribute("href")==="#"+current){

            a.classList.add("active");

        }

    });

});



/*==========================================
        IMAGE HOVER EFFECT
==========================================*/

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transition=".4s";

    });

});


/*==========================================
            PRELOADER
==========================================*/

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


/*==========================================
            CONSOLE
==========================================*/

console.log("Website Budaya Melayu Berhasil Dimuat");