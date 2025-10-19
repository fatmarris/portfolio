// Menu burger
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// le text "Développeuse Web Frontend" s'ecrit en boucle
const text = "Développeuse Web Frontend";
  let i = 0;
  let speed = 100; // vitesse d'écriture (ms)

  function typeWriter() {
    if (i < text.length) {
      document.getElementById("typewriter").innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    } else {
      // Quand le texte est fini, on attend un peu puis on recommence
      setTimeout(() => {
        document.getElementById("typewriter").innerHTML = "";
        i = 0;
        typeWriter();
      }, 1500); // pause avant de recommencer
    }
  }
typeWriter();

// Scroll events sur la navbar
const nav = document.getElementById("navbar");

window.addEventListener('scroll', () => {
  if(window.scrollY > 120){
    nav.style.top = 0;
    nav.style.width = "100%";
    nav.style.borderRadius = "0";
    nav.style.padding = "20px";
  }
  else{
    nav.style.top = "30px";
    nav.style.width = "70%";
    nav.style.borderRadius = "50px";
    nav.style.padding = "10px";
  }
})


// Dark mode toggle 
let lightmode = localStorage.getItem('lightmode')
const themeSwitch = document.getElementById('theme-switch')
const enablelightmode = () => {
    document.body.classList.add('lightmode')
    localStorage.setItem('lightmode', 'active')
    }
const disablelightmode = () =>  {
    document.body.classList.remove('lightmode')
    localStorage.setItem('lightmode', null)
    }
    if(lightmode === "active") enablelightmode()
        themeSwitch.addEventListener('click', () => {
            lightmode = localStorage.getItem('lightmode')
            lightmode !== "active" ? enablelightmode() : disablelightmode()
    })
