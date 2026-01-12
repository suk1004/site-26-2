$(document).ready(function(){

  $(".eve-start-box ul li").slice(0,3).show();  

  $(".start-load-more").click(function(){
    $(".eve-start-box ul li:hidden").slice(0,3).fadeIn();
    if($(".eve-start-box ul li:hidden").length == 0){
      $(this).hide();
    }
  });

    $(".eve-end-box ul li").slice(0,3).show();  

  $(".end-load-more").click(function(){
    $(".eve-end-box ul li:hidden").slice(0,3).fadeIn();
    if($(".eve-end-box ul li:hidden").length == 0){
      $(this).hide();
    }
  });

});
