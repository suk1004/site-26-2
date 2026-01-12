$(document).ready(function(){

  let $fadeContainer = $(".sub3"),
      $img = $fadeContainer.find(".su3 ul li"),
      $text = $fadeContainer.find(".su3 ul li .sub3Main"),
      $leftBtn = $fadeContainer.find(".service-btn .service-btn-left"),
      $rightBtn = $fadeContainer.find(".service-btn .service-btn-right"),
      oldIndex=0,
      newIndex=0,
      count = $img.length;

  function changeVisual(newIndex){
    if(oldIndex != newIndex){
      $img.eq(oldIndex).removeClass("imgVisible");
      $img.eq(newIndex).addClass("imgVisible");
      $text.eq(oldIndex).removeClass("sub3Visible");
      $text.eq(newIndex).addClass("sub3Visible");
    };
    oldIndex = newIndex;
  };

  function changeAuto(){
    newIndex++;
    if(newIndex>count-1){ 
      newIndex=0;
    }
    changeVisual(newIndex);
  };
  timerAuto = setInterval(changeAuto,7000);

  $leftBtn.click(function(){
    newIndex--;
    if(newIndex<0){ 
      newIndex=count-1;
    }
    changeVisual(newIndex);
  });

  $rightBtn.click(function(){
    newIndex++;
    if(newIndex>count-1){ 
      newIndex=0;
    }
    changeVisual(newIndex);
  });

  $(".sub3").mouseenter(function(){
    clearInterval(timerAuto);
  })
  .mouseleave(function(){
    timerAuto = setInterval(changeAuto,5000);
  });

});