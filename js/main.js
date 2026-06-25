// Preloader
$(window).on('load', function () {
  $('#preloder').delay(300).fadeOut('slow');
});

$(document).ready(function () {

  // Header scroll
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 50) {
      $('#header').addClass('scrolled');
    } else {
      $('#header').removeClass('scrolled');
    }
  });

  // Mobile menu
  $('.hamburger').on('click', function () {
    $('nav').toggleClass('active');
    $('.overlay').toggleClass('active');
  });

  $('.overlay').on('click', function () {
    $('nav').removeClass('active');
    $('.overlay').removeClass('active');
  });

  $('nav ul li a').on('click', function () {
    $('nav').removeClass('active');
    $('.overlay').removeClass('active');
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav ul li a');

  function setActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 200;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  $(window).on('scroll', setActiveLink);

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up, .fade-in-left, .fade-in-right, .fade-in-scale').forEach(el => {
    observer.observe(el);
  });

  // Smooth scroll
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    if (target.length) {
      $('html, body').animate({
        scrollTop: target.offset().top - 80
      }, 600);
    }
  });

});
