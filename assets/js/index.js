// Toggle Menu Functionaliy Start
document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".hamburger-icon").addEventListener("click", function () {
    document.body.classList.add("menuToggle");
  });

  document.querySelector(".close-menu-icon").addEventListener("click", function () {
    document.body.classList.remove("menuToggle");
  });
});
// Toggle Menu Functionaliy End

// Header Scroll JS Start
document.addEventListener("DOMContentLoaded", function () {
  window.addEventListener("scroll", function () {
    var header = document.querySelector(".main-header");
    if (window.scrollY > 0) {
      header.classList.add("fixed-header");
    } else {
      header.classList.remove("fixed-header");
    }
  });
});
// Header Scroll JS Start

// AOS JS Start
AOS.init();
// AOS JS Start

 
// Animation for Cards JS Start

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}


function checkKeyFeaturesInView() {
  const keyFeaturesTexts = document.querySelectorAll('.key-features-text');
  keyFeaturesTexts.forEach(el => {
      if (isElementInViewport(el)) {
          el.classList.add('animate-border');
      }
  });
}


window.addEventListener('scroll', checkKeyFeaturesInView);


checkKeyFeaturesInView();


// Animation for Cards JS End

// Toggle Form  JS Start
function showLogin() {
  document.getElementById("toggle-login").style.backgroundColor = "#fd288d";
  document.getElementById("toggle-login").style.color = "#fff";
  document.getElementById("toggle-signup").style.backgroundColor = "#fff";
  document.getElementById("toggle-signup").style.color = "#000";
  document.getElementById("signup-panel").style.display = "none";
  document.getElementById("login-panel").style.display = "block";
}

function showSignup() {
  document.getElementById("toggle-login").style.backgroundColor = "#fff";
  document.getElementById("toggle-login").style.color = "#000";
  document.getElementById("toggle-signup").style.backgroundColor = "#fd288d";
  document.getElementById("toggle-signup").style.color = "#fff";
  document.getElementById("login-panel").style.display = "none";
  document.getElementById("signup-panel").style.display = "block";
}

// Toggle Form  JS End








