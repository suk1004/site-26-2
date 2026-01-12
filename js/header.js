$(function(){

  //scroll,goto-top
  $(window).scroll(function(){
    let pos = $(this).scrollTop();

    if(pos > 50){
      $("body").addClass("active");
    }else{
      $("body").removeClass("active");
    };
  });

  //header
  $(".gnb").hover(function(){
    $(this).find(".sub").stop().slideDown();
    $(".sub-bgbox").stop().slideDown();
    $("body").addClass("active");
  }, function(){
    $(this).find(".sub").stop().slideUp();
    $(".sub-bgbox").stop().slideUp();
    $("body").removeClass("active");
  });

  //login modal
$(".login").click(function(){
    $(".log").show();
    $("body").addClass("modal-open");
  });

  $(".btn-close").click(function(){
    $(".log").hide();
    $("body").removeClass("modal-open");
  });
});




