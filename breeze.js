(() => {
  const menu=document.querySelector('#quick'), cover=document.querySelector('#cover');
  const air=document.querySelector('#air'), linen=document.querySelector('#linen');
  const c=air.getContext('2d'), cloth=linen.getContext('2d');
  const motion=matchMedia('(prefers-reduced-motion: reduce)'), portrait=matchMedia('(max-aspect-ratio:9/10)');
  const {sin,cos,PI,pow,exp}=Math, tau=2*PI;
  const clamp=x=>Math.min(1,Math.max(0,x));
  document.addEventListener('click',e=>{ if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false; });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false;});
  let seed=9182;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  const glints=Array.from({length:27},()=>[random(),random(),random(),random()]);
  let w,h,scale,last=0,task=0,visible=true,start=performance.now(),done=!!location.hash||motion.matches;
  function fit(){
    w=cover.clientWidth;h=cover.clientHeight;scale=Math.min(2,devicePixelRatio,1800/w);
    for(const canvas of [air,linen]){
      canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
      canvas.getContext('2d').scale(scale,scale);
    }
    if(motion.matches)render(0);
  }
  // Two pleated panels. The lower hem catches the breeze before the top gathers.
  function curtain(progress){
    cloth.clearRect(0,0,w,h);
    const steps=100,rows=22;
    for(const side of [0,1]){
      cloth.save();
      if(side){cloth.translate(w,0);cloth.scale(-1,1)}
      let prev;
      for(let j=0;j<=rows;j++){
        const v=j/rows,p=clamp(progress*1.3-.26*(1-v)-side*.035);
        const ease=p*p*(3-2*p), width=w*(.518*(1-ease)+.085*sin(v*4+progress*4)*sin(p*PI)-.015*ease);
        let row=[];
        for(let i=0;i<=steps;i++){
          const u=i/steps,phase=u*37+v*.9+side+sin(v*4+progress*6+u*5)*(.24+.67*p);
          const z=cos(phase)+.27*cos(phase*2+.4);
          const slope=-sin(phase)-.54*sin(2*phase+.4);
          const x=width*u+(1-ease)*w*.0026*z;
          row.push(x);
          if(!i||!j)continue;
          const shade=clamp(.65+.19*z-.15*slope+.08*v);
          const y0=(v-1/rows)*h,y1=v*h;
          cloth.fillStyle='rgba('+(200+55*shade)+','+(183+70*shade)+','+(150+91*shade)+','+(.81-.26*progress)+')';
          cloth.beginPath();cloth.moveTo(prev[i-1]-.65,y0-.6);cloth.lineTo(prev[i]+.65,y0-.6);
          cloth.lineTo(x+.65,y1+.6);cloth.lineTo(row[i-1]-.65,y1+.6);cloth.fill();
        }
        prev=row;
      }
      cloth.restore();
    }
  }
  function swallow(x,y,s,phase){
    c.save();c.translate(x,y);c.rotate(-.16+.14*sin(phase*.5));c.scale(s,s);
    c.fillStyle='#422b42';c.beginPath();
    for(const side of [-1,1]){
      const tip=sin(phase)*5-3;
      c.moveTo(0,1);c.quadraticCurveTo(6*side,-6,14*side,tip);
      c.quadraticCurveTo(5*side,-3,0,2);
    }
    c.fill();c.restore();
  }
  function render(t){
    c.clearRect(0,0,w,h);
    const tall=portrait.matches;
    // Wisteria petals in a light crosswind
    for(const [a,b,d,f] of glints){
      const q=(t/(9+d*9)+a)%1, side=b>.5?1:-1;
      const x=.5+side*(.35+.14*f-.12*q+.045*sin(q*9+f*15));
      const y=q*.87+.04;
      c.save();c.translate(x*w,y*h);c.rotate(q*11+b*26);
      c.scale((.25+Math.abs(sin(q*14+f)))*(tall?.72:1),tall?.72:1);
      c.globalAlpha=.78*sin(q*PI);
      c.fillStyle=f>.6?'#945396':f>.3?'#da9cb9':'#ab7bbb';
      c.beginPath();c.moveTo(-5,0);c.bezierCurveTo(-3,-6,5,-4,6,1);c.quadraticCurveTo(-3,4,-5,0);c.fill();
      c.restore();
    }
    for(let i=0;i<3;i++){
      const progress=(t%24)/24;
      const x=.014+progress*(tall?.29:.32)-i*.051;
      const y=(tall?.516:.505)+i*.018-.022*sin(progress*5+i*.38);
      c.globalAlpha=.78*clamp((1-progress)*8)*clamp(progress*10);
      swallow(x*w,y*h,(tall?.46:.76)*(1-i*.11),t*3.1+i*2);
    }
    c.globalAlpha=1;
  }
  function animate(now){
    task=0;
    if(!visible||document.hidden||motion.matches)return;
    const t=(now-start)/1000;
    if(!done){
      if(t<2.1)curtain(t/2.1);
      else{done=true;linen.hidden=true;linen.width=1}
    }
    if(now-last>32){last=now;render(t+6)}
    task=requestAnimationFrame(animate);
  }
  function sync(){
    cancelAnimationFrame(task);
    if(motion.matches||!visible){done=true;linen.hidden=true;air.hidden=true;return}
    air.hidden=false;linen.hidden=done;task=requestAnimationFrame(animate);
  }
  function scroll(){
    const n=clamp(scrollY/cover.offsetHeight);
    cover.style.setProperty('--shift',motion.matches?'0px':(n*h*.14)+'px');
  }
  fit();sync();scroll();
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(cover);
  new ResizeObserver(fit).observe(cover);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',sync);
  window.addEventListener('scroll',scroll,{passive:true});
})();
