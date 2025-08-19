$(window).scroll(function() {
  
  var sctop = $(window).scrollTop();
  $(".moon").css("transform","translateY("+(sctop*3)+"px)");


  $(".back_mountain").css("transform","translateY("+(sctop*0.3)+"px)");
  $(".front_mountain").css("transform","translateY("+(sctop*0.3)+"px)");
  $(".boat").css("transform","translateX("+(sctop*0.3)+"px)");
  $(".river").css("transform","translateY("+(sctop*0.3)+"px)");
 
  if(sctop>=131){
    $(".main").css("background", "linear-gradient(#376281,#10001f)");
    


  }else{
    $(".main").css("background", "linear-gradient(#200016,#10001f)");

  }
 
  
});
