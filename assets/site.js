(function(){
  var drawer=document.getElementById("mob-drawer"),overlay=document.getElementById("mob-overlay"),openBtn=document.getElementById("menu-toggle"),closeBtn=document.getElementById("mob-close");
  if(!drawer||!openBtn){return;}
  var mq=window.matchMedia("(max-width:900px)");
  function setOpen(o){
    drawer.classList.toggle("open",o);overlay.classList.toggle("open",o);
    openBtn.setAttribute("aria-expanded",o?"true":"false");
    document.documentElement.style.overflow=o?"hidden":"";
    if(o){closeBtn.focus();}else{openBtn.focus();}
  }
  openBtn.addEventListener("click",function(){setOpen(true);});
  closeBtn.addEventListener("click",function(){setOpen(false);});
  overlay.addEventListener("click",function(){setOpen(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&drawer.classList.contains("open")){setOpen(false);}});
  var onChange=function(){if(!mq.matches&&drawer.classList.contains("open")){setOpen(false);}};
  if(mq.addEventListener){mq.addEventListener("change",onChange);}else{mq.addListener(onChange);}
})();
