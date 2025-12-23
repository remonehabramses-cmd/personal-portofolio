var Allsections = document.querySelectorAll("section")
var AllLinks = document.querySelectorAll("nav a")

window.addEventListener("scroll",function(){
 scrollRefresh()
})
scrollRefresh()
function scrollRefresh(){
    var goalSection; 
 for(let i = 0 ; i<Allsections.length; i++){
  if(this.scrollY>=Allsections[i].offsetTop){
    goalSection = Allsections[i].getAttribute("id")
  }
 }
 for (let i = 0; i < AllLinks.length; i++) {
  if(AllLinks[i].getAttribute("href")== `#${goalSection}`){
    AllLinks[i].classList.add("active")
  }else{
    AllLinks[i].classList.remove("active")
  }
  
 }
}


if(localStorage.getItem("mode")){
if(localStorage.getItem("mode")=="dark"){
    document.querySelector("html").classList.add("dark")

}else{
      document.querySelector("html").classList.remove("dark")

}

}
else{
  localStorage.setItem("mode","dark")
}
document.getElementById("theme-toggle-button").addEventListener("click",function(){
  document.querySelector("html").classList.toggle("dark")
  if (localStorage.getItem("mode")== "dark"){
    localStorage.setItem("mode","light")
  }
  else{
    localStorage.setItem("mode","dark")
  }
})

document.getElementById("settings-toggle").addEventListener("click",function(){
  document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
  document.getElementById("settings-toggle").classList.toggle("show")
})



var scrollBtn = document.getElementById("scroll-to-top");

window.onscroll = function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
};


scrollBtn.onclick = function () {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
};
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var i = 0;
while (i < filterButtons.length) {
  filterButtons[i].addEventListener("click", function () {

    var j = 0;
    while (j < filterButtons.length) {
      filterButtons[j].classList.remove("active");
      filterButtons[j].setAttribute("aria-pressed", "false");
      j++;
    }

    
    this.classList.add("active");
    this.setAttribute("aria-pressed", "true");

    var selectedFilter = this.getAttribute("data-filter");

    
    var k = 0;
    while (k < portfolioItems.length) {
      var itemType = portfolioItems[k].getAttribute("data-category");

      if (selectedFilter === "all" || itemType === selectedFilter) {
        portfolioItems[k].style.display = "";
      } else {
        portfolioItems[k].style.display = "none";
      }

      k++;
    }
  });

  i++;
}

const testimonialCards = document.querySelectorAll(".testimonial-card");
const indicators = document.querySelectorAll(".carousel-indicator");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");

const visibleCount = 3;
const totalSlides = testimonialCards.length - visibleCount + 1;

let currentIndex = 0;

function showSlide(index) {
 
  if (index >= totalSlides) {
    index = 0;
  }
  if (index < 0) {
    index = totalSlides - 1;
  }


  for (let i = 0; i < testimonialCards.length; i++) {
    testimonialCards[i].style.display = "none";
  }

  for (let i = index; i < index + visibleCount; i++) {
    testimonialCards[i].style.display = "block";
  }


  for (let i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-accent");
    indicators[i].setAttribute("aria-selected", "false");
  }

 
  indicators[index].classList.add("bg-accent");
  indicators[index].setAttribute("aria-selected", "true");

  currentIndex = index;
}


nextBtn.onclick = function () {
  showSlide(currentIndex + 1);
};


prevBtn.onclick = function () {
  showSlide(currentIndex - 1);
};


for (let i = 0; i < indicators.length; i++) {
  indicators[i].onclick = function () {
    showSlide(i);
  };
}


showSlide(0);
var colorOptions = document.getElementsByClassName("color-option");
var fontOptions = document.getElementsByClassName("font-option");
var resetBtn = document.getElementById("reset-settings");
var STORAGE_COLOR = "site-color";
var STORAGE_FONT = "site-font";

for (var i = 0; i < colorOptions.length; i++) {
  colorOptions[i].onclick = function () {
    for (var j = 0; j < colorOptions.length; j++) {
      colorOptions[j].classList.remove("active");
    }
    this.classList.add("active");
    var color = this.getAttribute("data-color");
    document.documentElement.style.setProperty("--main-color", color);
    localStorage.setItem(STORAGE_COLOR, color);
  };
}

for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].onclick = function () {
    for (var j = 0; j < fontOptions.length; j++) {
      fontOptions[j].classList.remove("active");
      document.body.classList.remove("font-" + fontOptions[j].getAttribute("data-font"));
    }
    this.classList.add("active");
    var font = this.getAttribute("data-font");
    document.body.classList.add("font-" + font);
    localStorage.setItem(STORAGE_FONT, font);
  };
}

function loadSettings() {
  var savedColor = localStorage.getItem(STORAGE_COLOR);
  if (savedColor) {
    document.documentElement.style.setProperty("--main-color", savedColor);
    for (var i = 0; i < colorOptions.length; i++) {
      if (colorOptions[i].getAttribute("data-color") === savedColor) {
        colorOptions[i].classList.add("active");
      }
    }
  }

  var savedFont = localStorage.getItem(STORAGE_FONT);
  if (savedFont) {
    document.body.classList.add("font-" + savedFont);
    for (var i = 0; i < fontOptions.length; i++) {
      if (fontOptions[i].getAttribute("data-font") === savedFont) {
        fontOptions[i].classList.add("active");
      }
    }
  }
}

resetBtn.onclick = function () {
  localStorage.removeItem(STORAGE_COLOR);
  localStorage.removeItem(STORAGE_FONT);

  document.documentElement.style.setProperty("--main-color", "#6366f1");

  for (var i = 0; i < fontOptions.length; i++) {
    document.body.classList.remove("font-" + fontOptions[i].getAttribute("data-font"));
    fontOptions[i].classList.remove("active");
  }
  for (var i = 0; i < colorOptions.length; i++) {
    colorOptions[i].classList.remove("active");
  }
};

window.addEventListener("load", function() {
  loadSettings();
  showSlide(0);
});
