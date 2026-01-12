let player;

  function onYouTubeIframeAPIReady() {
    player = new YT.Player('mainVideo');
  }

  document.getElementById("btnPlay").addEventListener("click", function(e){
    e.preventDefault();
    if (!player) return;

    player.playVideo();

    document.getElementById("btnPlay").style.display = "none";
    document.getElementById("btnPause").style.display = "inline-block";
  });
  
  document.getElementById("btnPause").addEventListener("click", function(e){
    e.preventDefault();
    if (!player) return;

    player.pauseVideo();

    document.getElementById("btnPause").style.display = "none";
    document.getElementById("btnPlay").style.display = "inline-block";
  });

  document.getElementById("video-close").addEventListener("click", function(e){
  e.preventDefault();
  if (!player) return;

  player.playVideo();

  document.getElementById("btnPlay").style.display = "none";
  document.getElementById("btnPause").style.display = "inline-block";
});

$(function(){
  $("#btnPause").click(function(){
    $(".more-video").addClass("ac");
    $(".mouse-scroll, .play-toggle").hide();
  });

  $("#video-close, #btnPlay").click(function(){
    setTimeout(function(){
    $(".more-video").removeClass("ac");
    $(".mouse-scroll, .play-toggle").show();
    }, 400);
  });

  let bannerWidth = $('.more-video ul li').width()+45; 

  $(".more-video ul li:last").prependTo(".more-video ul");

  $(".more-video ul").css({"left":-bannerWidth+"px"});

  function bannerAuto(){
    $(".more-video ul").stop().animate({left:"-="+bannerWidth+"px"},500,function(){
      $(".more-video ul li:first-child").appendTo(".more-video ul"); 
      $(this).css({left:-bannerWidth+"px"}); 
    });
  };
  
  bannerTimer = setInterval(bannerAuto,4000);

  $(".more-video").hover(function(){
    clearInterval(bannerTimer);
  },function(){
    bannerTimer = setInterval(bannerAuto,4000);
  });

  $(".video-btn .video-leftBtn").click(function(){
    $(".more-video ul").stop().animate({left:"+="+bannerWidth+"px"},500,function(){
      $(".more-video ul li:last-child").prependTo(".more-video ul"); 
      $(this).css({left:-bannerWidth+"px"});
    });
  });

  $(".video-btn .video-rightBtn").click(function(){
    $(".more-video ul").stop().animate({left:"-="+bannerWidth+"px"},500,function(){
      $(".more-video ul li:first-child").appendTo(".more-video ul"); 
      $(this).css({left:-bannerWidth+"px"});
    });
  });

})