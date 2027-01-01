
import $ from "jquery";

$("#login-button").click(function(event){
    event.preventDefault();

$('form').fadeOut(500);
$('.wrapper').addClass('form-success');
});


/*!
    * Start Bootstrap - Creative v6.0.2 (https://startbootstrap.com/themes/creative)
    * Copyright 2013-2020 Start Bootstrap
    * Licensed under MIT (https://github.com/BlackrockDigital/startbootstrap-creative/blob/master/LICENSE)
    */

  
    // Smooth scrolling using jQuery easing
    $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function() {
      if (window.location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && window.location.hostname == this.hostname) {
        var target = $(this.hash);
        target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
        if (target.length) {
          $('html, body').animate({
            scrollTop: (target.offset() - 72)
          }, 1000, "easeInOutExpo");
          return false;
        }
      }
    });
  
 
  
    // Collapse Navbar
     $('body').scroll({
    target: '#mainNav',
    offset: 75
  });

// Close the mobile menu after tapping a navigation link.
// Native listener: the navbar markup is rendered by React after this
// module loads, and the bundled jQuery is a different instance than
// window.jQuery, so a delegated native listener is the reliable path.
document.addEventListener('click', function (event) {
  const link = event.target.closest('.navbar-collapse .nav-link');
  if (!link) return;
  const menu = document.getElementById('navbarResponsive');
  if (!menu || !menu.classList.contains('show')) return;
  const $jq = window.jQuery;
  if ($jq && typeof $jq.fn.collapse === 'function') {
    $jq(menu).collapse('hide');
  } else {
    menu.classList.remove('show');
  }
});
    var navbarCollapse = function() {
        if($("#mainNav").offset()){
      if ($("#mainNav").offset().top > 100) {
        $("#mainNav").addClass("navbar-scrolled");
      } else {
        $("#mainNav").removeClass("navbar-scrolled");
      }
    }
    };
    // Collapse now if page is not at top
    navbarCollapse();
    // Collapse the navbar when page is scrolled
    $(window).scroll(navbarCollapse);
  
    
    
  

  

  

  
