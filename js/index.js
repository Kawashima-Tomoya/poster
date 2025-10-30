function PageTopAnime() {
  let scroll = $(window).scrollTop();

  if (scroll >= 100) {
    //上から100pxスクロールしたら
    $("#move-d").addClass("hide"); 
    $("#move-t").removeClass("hide"); 
  } else {
    if ($("#move-d").hasClass("hide")) {
      //すでに#moveにgo-topというクラス名がついていたら
      $("#move-d").removeClass("hide"); 
      $("#move-t").addClass("hide"); 
    }
  }
}

// 画面をスクロールをしたら動かしたい場合の記述
$(window).scroll(function () {
  PageTopAnime();
});

$(window).on('load', function () {
	PageTopAnime();
});