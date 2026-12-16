(() => {
 const garden=document.querySelector('#sunbeams'), flight=document.querySelector('#flight');
 const portrait=matchMedia('(max-width:700px)');
 function decorate(){
  garden.replaceChildren();
  const points=portrait.matches?[[11,84],[18,82],[25,79],[75,79],[82,81],[91,85]]:[[8,79],[16,76],[21,75],[29,72],[73,74],[82,76],[89,76],[96,78]];
  points.forEach(([x,y],i)=>{
    const el=document.createElement('i');
    el.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+i*2.35+'s';
    garden.append(el);
  });
  [5,13,87,92,16,96,7,85].forEach((x,i)=>{
    const el=document.createElement('b');
    el.style.cssText='left:'+x+'%;animation-delay:-'+i*3.1+'s;animation-duration:'+(9+i*.6)+'s';
    garden.append(el);
  });
  const bird='M-14 -7Q-4 -6 0 -1Q5 -7 14 -7Q5 -4 1 1L2 4L0 2L-2 4L-1 1Q-6 -5 -14 -7';
  flight.innerHTML='<svg fill="#543b36" viewBox="0 0 '+(portrait.matches?'620 1170':'1672 941')+' " preserveAspectRatio="none"><g><path d="'+bird+'"/><path style="translate:34px -19px" d="'+bird+'"/></g></svg>';
 }
 decorate();portrait.addEventListener('change',decorate);
})();
