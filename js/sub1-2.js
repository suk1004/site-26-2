$(function(){

  let earthWidth = $('.earth-contain ul li').width()+33; 

  $(".earth-btn .earth-leftBtn").click(function(){
    $(".earth-contain ul").stop().animate({left:"+="+earthWidth+"px"},500,function(){
      $(".earth-contain ul li:last-child").prependTo(".earth-contain ul"); 
      $(this).css({left:-earthWidth+"px"}); 
    });
  });

  $(".earth-btn .earth-rightBtn").click(function(){
    $(".earth-contain ul").stop().animate({left:"-="+earthWidth+"px"},500,function(){
      $(".earth-contain ul li:first-child").appendTo(".earth-contain ul"); 
      $(this).css({left:-earthWidth+"px"});
    });
  });

});