(() => {
  const slides=[...document.querySelectorAll('.cover-bg-slider .bg-slide')];
  let index=0,timer;
  function show(n){index=(n+slides.length)%slides.length;slides.forEach((im,k)=>im.classList.toggle('active',k===index));}
  function start(){clearInterval(timer);if(slides.length>1)timer=setInterval(()=>show(index+1),4200)}
  document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):start());
  start();

})();
