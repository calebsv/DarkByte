window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 800);
});

const text = "DarkByte";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    document.getElementById("logo").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}

window.onload = typeEffect;

window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
  });

  const counters = document.querySelectorAll('.counter');

const animateCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  const suffix = counter.getAttribute('data-suffix') || '';
  let current = 0;

  const duration = 2000; // duração total (ms)
  const increment = target / (duration / 16);

  const update = () => {
    current += increment;

    if (current < target) {
      counter.innerText = formatNumber(current) + suffix;
      requestAnimationFrame(update);
    } else {
      counter.innerText = formatNumber(target) + suffix;
    }
  };

  update();
};

const formatNumber = (num) => {
  return Math.floor(num).toLocaleString('pt-BR');
};

// 👇 Intersection Observer
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      obs.unobserve(entry.target); // roda só uma vez
    }
  });
}, {
  threshold: 0.5
});

counters.forEach(counter => {
  observer.observe(counter);
});


function animateOnScroll() {
  const elements = document.querySelectorAll('.fadein');
  
  elements.forEach(element => {
    const position = element.getBoundingClientRect();
    
    if (position.top < window.innerHeight - 50) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', animateOnScroll);

const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("overlay");

  btn.addEventListener("click", () => {
    btn.classList.toggle("active"); // anima o botão
    menu.classList.toggle("translate-x-full");
    overlay.classList.toggle("hidden");
  });

  overlay.addEventListener("click", () => {
    btn.classList.remove("active");
    menu.classList.add("translate-x-full");
    overlay.classList.add("hidden");
  });
