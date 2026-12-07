$(function () {
  $("body").addClass("js-ready");
  // ----- Footer year & dates -----
  $('#year').text(new Date().getFullYear());
  $('#today').text(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));

  // ----- Age from date of birth (bio page) -----
  if ($('#age').length) {
    var dob = new Date(2004, 7, 15); // 15 Aug 2004
    var now = new Date();
    var age = now.getFullYear() - dob.getFullYear();
    if (now < new Date(now.getFullYear(), dob.getMonth(), dob.getDate())) age--;
    $('#age').text(age + ' years');
  }

  // ----- Dark mode (remembered across pages) -----
  var $body = $('body');
  if (localStorage.getItem('theme') === 'dark') {
    $body.addClass('dark');
    $('#themeToggle').html('&#9728;');
  }
  $('#themeToggle').on('click', function () {
    $body.toggleClass('dark');
    var dark = $body.hasClass('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    $(this).html(dark ? '&#9728;' : '&#9790;');
  });

  // ----- Mobile menu -----
  $('.nav-toggle').on('click', function () {
    $('.nav-links').toggleClass('open');
  });

  // ----- Print -----
  $('#printBtn').on('click', function () { window.print(); });

  // ----- Collapsible sections -----
  $('.collapsible').on('click', function () {
    $(this).toggleClass('collapsed').next('.collapse-body').slideToggle(250);
  });

  // ----- Scroll reveal, skill bars & back-to-top -----
  function onScroll() {
    var bottom = $(window).scrollTop() + $(window).height();

    $('.reveal').not('.visible').each(function () {
      if ($(this).offset().top < bottom - 60) $(this).addClass('visible');
    });

    $('.skill').not('.done').each(function () {
      var $s = $(this);
      if ($s.offset().top < bottom - 40) {
        $s.addClass('done').find('.fill').css('width', $s.data('level') + '%');
      }
    });

    $('#toTop').toggleClass('show', $(window).scrollTop() > 300);
  }
  $(window).on('scroll resize', onScroll);
  onScroll();

  $('#toTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 400);
  });
});
