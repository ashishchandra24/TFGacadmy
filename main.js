const cursor = document.querySelector(".cursor");
const cursorb = document.querySelector(".cursor-blur");
if (window.innerWidth <= 768) {
    cursor.style.display = "none";
    cursorb.style.display = "none";
}
// Sirf desktop par custom cursor chalao
if (window.innerWidth > 768) {
    window.addEventListener("mousemove", (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursorb.style.left = (e.clientX - 250) + "px";
        cursorb.style.top = (e.clientY - 250) + "px";
    });
}
gsap.to(".nav", {
  backgroundColor: "#000",
  duration: 3,
  height: "90px",
  scrollTrigger: {
    trigger: ".nav",
    scroller: "body",
    start: "top -10%",
    end: "top -140px",
    scrub: 2,
  },
});

gsap.to(".main", {
  backgroundColor: "#000",
  scrollTrigger: {
    trigger: ".main",
    scroller: "body",
    start: "top -25%",
    end: "top -60%",
    scrub: 2,
  },
});

gsap.to(".slidertextcard h2", {
  top: "-80px",
  duration: .8,
  scrollTrigger: {
    trigger: ".slidertextcard h2",
    scroller: "body",
    start: "top 80%",   // Jab section ka top viewport ke 80% par aaye
    end: "top 0%",     // Itne area tak animation active rahe
    toggleActions: "play reverse play reverse",
  }
});

// smooth img
const images = document.querySelectorAll(".imgbx img");
const dots = document.querySelectorAll(".dot");

let current = 0;
setInterval(() => {
    images[current].classList.remove("active");
    dots[current].classList.remove("active");

    current = (current + 1) % images.length;

    images[current].classList.add("active");
    dots[current].classList.add("active");
}, 3000);

//txet
const h2 = document.querySelectorAll(".textsl2 h2");
let count = 0;
setInterval(() => {
    h2[count].classList.remove("act");
    count = (count + 1) % h2.length;
    h2[count].classList.add("act");
}, 3000);

// move qoutes
gsap.from("#left", {
    x: -100,
    y: -50,
    opacity: 0,
    scrollTrigger: {
        trigger: ".txetslider",
        start: "top 80%",
        end: "top 30%",
        scrub: 1,
    }
});
gsap.from("#right", {
    x: 100,
    y: 50,
    opacity: 0,
    scrollTrigger: {
        trigger: ".txetslider",
        start: "top 80%",
        end: "top 30%",
        scrub: 1,
    }
});

const menu = document.querySelector("#menu");

let open = false;

menu.addEventListener("click",()=>{

    if(!open){

        menu.classList.remove("ri-menu-3-line");
        menu.classList.add("ri-close-line");

        gsap.to(".mobile-menu",{
            left:0,
            duration:.6,
            ease:"power3.out"
        });

        gsap.to(".mobile-menu a",{
            opacity:1,
            y:0,
            duration:.6,
            stagger:.12,
            delay:.2
        });

        open=true;

    }else{

        menu.classList.remove("ri-close-line");
        menu.classList.add("ri-menu-3-line");

        gsap.to(".mobile-menu",{
            left:"-100%",
            duration:.6,
            ease:"power3.in"
        });

        gsap.set(".mobile-menu a",{
            opacity:0,
            y:30
        });

        open=false;

    }

});
