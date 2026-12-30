// Draw once per layout change. The celestial sphere uses no external image files.
(() => {
  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {PI, sin, cos, sqrt} = Math;
  const turn = PI * 2;
  function draw() {
    const {clientWidth:w, clientHeight:h} = canvas;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.scale(scale,scale);
    let seed = 1776;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    function dot(x,y,r,alpha, color='#ffda98') {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x,y,r,0,turn);
      ctx.fill();
    }
    function glow(x,y,r,color,alpha) {
      const grad=ctx.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,color);
      grad.addColorStop(1,color+'00');
      ctx.globalAlpha=alpha;
      ctx.fillStyle=grad;
      ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    function stroke(alpha,width=0.7,color='#f3c376') {
      ctx.globalAlpha=alpha;
      ctx.strokeStyle=color;
      ctx.lineWidth=width;
      ctx.stroke();
    }
    function ring(r,alpha,width,ry=r,rotation=0) {
      ctx.beginPath();
      ctx.ellipse(0,0,r,ry,rotation,0,turn);
      stroke(alpha,width);
    }
    function star(x,y,r) {
      glow(x,y,13*r,'#f69c36',.24);
      glow(x,y,4*r,'#ffb755',.75);
      ctx.beginPath();
      ctx.moveTo(x-5*r,y); ctx.lineTo(x+5*r,y);
      ctx.moveTo(x,y-6*r); ctx.lineTo(x,y+6*r);
      stroke(.68,.5,'#ffe0a7');
      dot(x,y,r,.98,'#fff9de');
    }
    const small=w<=620;
    const radius=small?w*.254:Math.min(w*.18,h*.355,270);
    const cx=small?w/2:w/2+Math.min(w*.23,340);
    const cy=small?h-w*.33:h*.50;
    for(let i=0;i<w*h/430;i++){
      const x=random()*w, y=random()*h, depth=small?y/h:x/w;
      dot(x,y,.2+random()**4,.06+random()*.72*depth, i%3?'#fff0cb':'#a1cbef');
    }
    ctx.translate(cx,cy);
    ctx.scale(radius/220,radius/220);
    ctx.globalCompositeOperation='lighter';
    glow(-20,-12,333,'#124473',.44);
    // The meridian scale and orbital paths frame the network.
    for(const [r,a] of [[227,.56],[233,.28],[254,.38],[258,.19],[286,.18],[345,.07]]) ring(r,a,.65);
    for(let i=0;i<360;i++){
      const t=turn*i/360, len=i%10?i%5?3:7:12;
      ctx.beginPath();
      ctx.moveTo(cos(t)*252,sin(t)*252);
      ctx.lineTo(cos(t)*(252-len),sin(t)*(252-len));
      stroke(i%5?.42:.84,.68);
      if (!(i%30)) dot(cos(t)*258,sin(t)*258,1.8,.95);
    }
    for (const [angle,b] of [[-.44,108],[.67,156],[-1.12,188],[.12,197]]) {
      ring(330,.41,.8,b,angle);
      ring(330,.2,.5,b+4,angle);
      const t=random()*turn;
      star(330*cos(t)*cos(angle)-b*sin(t)*sin(angle),330*cos(t)*sin(angle)+b*sin(t)*cos(angle),2.3);
    }
    // Orthographic projection of a tilted graticule.
    ctx.rotate(-.31);
    function project(u,v,r=220) {
      const x=cos(v)*sin(u), y=sin(v), z=cos(v)*cos(u);
      return [x*r,(y*.94+z*.341)*r,z*.94-y*.341];
    }
    for(let j=-9;j<18;j++){
      ctx.beginPath();
      for(let i=0;i<=240;i++){
        const t=turn*i/240;
        const [x,y]=j<0?project(t,(j+5)*PI/10):project(PI*j/18,t);
        ctx.lineTo(x,y);
      }
      stroke(j===-5?.65:.27,j===-5?1:.58);
    }
    ring(220,.84,1.2);
    for(let i=0;i<2800;i++){
      const t=random()*turn, r=220+random()**4*12;
      dot(cos(t)*r,sin(t)*r,.24+random()*.64,.1+random()*.58);
    }
    const points=[];
    for(let i=0;i<420;i++) {
      const v=Math.asin(random()*2-1), u=random()*turn;
      const [x,y,z]=project(u,v,220-(random()**3)*60);
      points.push({x,y,z});
    }
    for (let i=0;i<points.length;i++){
      const {x,y,z}=points[i];
      for(let j=0;j<i;j++){
        const p=points[j];
        const d=sqrt((x-p.x)**2+(y-p.y)**2+((z-p.z)*170)**2);
        if(d>84) continue;
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.lineTo(p.x,p.y);
        stroke((1-d/96)*(z>0?.63:.26),.7);
      }
      dot(x,y,.5+random()*1.5,z>0?.9:.46);
      if(i%10===0 && z>-.5) star(x,y,1+random()*2.6);
    }
    for(let i=0;i<25;i++){
      const t=random()*turn;
      const r=258+random()*116;
      star(cos(t)*r,sin(t)*r,.55+random()*1.65);
    }
    for(let i=0;i<6200;i++){
      const t=random()*turn,r=sqrt(random())*219;
      dot(cos(t)*r,sin(t)*r,.25+random()*.6,random()*.58);
    }
    glow(0,0,86,'#ffae4c',.18);
    star(0,0,4.5);
  }
  let timer;
  draw();
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer=setTimeout(draw,110);
  }).observe(canvas);
})();
