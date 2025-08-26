$(function () {
   $('.hamburger').click(function () {
      $('.hiddenmenu').toggle()
      $('.hamburger span').toggleClass('on')
   })

   let pageOT = $('.section1').offset().top

   $(window).resize(function () {
      pageOT = $('.section1').offset().top
   })
   $(window).scroll(function () {
      if ($(window).scrollTop() > 0) {
         $('header').addClass('scroll')
      } else {
         $('header').removeClass('scroll')
      }
   })


})