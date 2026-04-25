const BtnEl = document.querySelector('#btn');
const LightBtnEl = document.querySelector('#light-btn');
const hamburger = document.getElementById('hamburger');
const closeBtn = document.getElementById('closeBtn');
const navBar = document.getElementById('navBar');

function toggleMode() {
    document.body.classList.toggle('dark-mode');
    BtnEl.classList.toggle('hidden');
    LightBtnEl.classList.toggle('hidden');
}

BtnEl.addEventListener('click', toggleMode);
LightBtnEl.addEventListener('click', toggleMode);

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navBar.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        navBar.classList.remove('active');
        document.body.style.overflow = '';
    });
}

document.addEventListener('click', (e) => {
    if (navBar && navBar.classList.contains('active')) {
        if (!navBar.contains(e.target) && !hamburger.contains(e.target)) {
            navBar.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 360) {
        navBar.classList.remove('active');
        document.body.style.overflow = '';
    }
});



document.querySelectorAll(".like").forEach(icon => {
  icon.addEventListener("click", () => {
    icon.classList.toggle("active");

    if (icon.classList.contains("active")) {
      icon.classList.remove("fa-regular");
      icon.classList.add("fa-solid");
    } else {
      icon.classList.remove("fa-solid");
      icon.classList.add("fa-regular");
    }
  });
});
