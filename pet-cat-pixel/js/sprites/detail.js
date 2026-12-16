import {palette as p} from '../cats-data.js'
import {ink} from '../pixel-grid.js'
const edge=ink('#3b2318')
export function finish(g,c) {
  const base=g.data.slice()
  for(let y=2;y<g.h-2;y++) for(let x=2;x<g.w-2;x++){
    const i=y*g.w+x
    if(base[i]===c.base && !base[i-g.w] && x%9<7) g.setPx(x,y,c.id==='coal'?p.gold:c.light)
  }
  g.outline(c.id==='coal'?p.line:edge)
}
export function ear(g,c,x,y,flip=1,twitch=0) {
  const q=(a,b,d,e,f,h,k)=>g.fillTri(x+a*flip,y+b,x+d*flip,y+e,x+f*flip,y+h,k)
  q(-7,12,-5+twitch,-5,9,10,c.shade)
  q(-6,10,-5+twitch,-4,7,10,c.light)
  q(-4,8,-4+twitch,0,4,9,p.pink)
  q(-3,7,-3+twitch,3,2,8,p.rose)
}
export function coat(g,c,x,y,back=false) {
  if(c.id==='orange'){
    if(!back){
      for(const s of [-1,1]){
        g.line(x,y+5,x+s*3,y+2,c.mark)
        g.line(x+s*3,y+2,x+s*6,y+6,c.mark)
      }
    }
    for(const s of [-1,1]){
      g.fillTri(x+2*s,y+1,x+7*s,y-1,x+4*s,y+7,c.mark)
      g.fillTri(x+8*s,y-1,x+12*s,y+1,x+8*s,y+5,c.shade)
      if(back) for(let i=0;i<3;i++){
        g.fillTri(x+15*s,y+9+i*5,x+16*s,y+12+i*5,x+7*s,y+13+i*5,c.shade)
      }
    }
    if(back) g.fillCapsule(x,y+5,x,y+21,2,c.shade)
  } else if(c.id==='cow'||c.id==='calico'){
    g.fillEllipse(x-7,y+4,8,5,c.mark);g.fillEllipse(x-10,y+8,5,5,c.mark)
    g.fillEllipse(x+10,y+8,4,5,c.id==='calico'?p.cocoa:c.mark)
    if(back) g.fillEllipse(x+6,y+20,8,7,c.mark)
  } else if(c.id==='ragdoll'){
    for(const s of [-1,1]) g.fillTri(x+s*14,y+2,x+s*4,y+3,x+s*10,y+14,c.mark)
  } else {
    for(const s of [-1,1]) g.line(x+5*s,y+2,x+3*s,y+4,c.light)
  }
}
export function eye(g,c,x,y,r,a) {
  if(a.blink||a.smile) {
    g.line(x-r,y,x-1,y-2,p.line);g.line(x,y-2,x+r,y,p.line);return
  }
  g.fillEllipse(x,y,r,r+1,p.line);g.fillEllipse(x,y+1,r-1,r,c.eye)
  const dx=Math.round(a.gazeX*(r>4?2:1)),dy=Math.round(a.gazeY)
  g.fillEllipse(x+dx,y+dy,Math.max(1,r-2),r-1,p.dark)
  g.rect(x-2+dx,y-2+dy,2,2,p.white);g.setPx(x+2,y+2,p.milk)
}
export function muzzle(g,x,y,a,size=1) {
  const r=Math.round(5*size)
  for(const s of [-1,1]){
    g.fillEllipse(x+s*3,y,r,3,p.milk)
    g.line(x+s*12,y-2,x+s*19,y-4,p.cocoa)
    g.line(x+s*13,y,x+s*19,y+1,p.cocoa)
    g.setPx(x+s*5,y-1,p.cocoa)
  }
  if(a.eat) {g.fillEllipse(x,y+3,3,3,p.line);g.rect(x-1,y+4,3,1,p.pink)}
  else for(const s of [-1,1]) {g.setPx(x+s,y+2,p.line);g.line(x+2*s,y+3,x+4*s,y+2,p.line)}
  g.fillTri(x-2,y-1,x+2,y-1,x,y+1,p.nose)
}
export function paw(g,c,x,y,pads=false){
  g.fillEllipse(x,y,6,5,c.shade);g.fillEllipse(x,y-1,6,4,c.light)
  if(pads){g.fillEllipse(x,y+1,3,2,p.pink);for(const i of [-3,0,3])g.rect(x+i-1,y-3,2,2,p.nose)}
  else for(const i of [-2,2])g.setPx(x+i,y+2,c.shade)
}
export function tail(g,c,points) {
  g.fillBezierThick(points,4,c.shade)
  g.fillBezierThick(points.map(([x,y])=>[x,y-1]),3,c.base)
  if(c.id==='orange'||c.id==='coal'){
    const [[a,b],[d,e],[f,h],[u,v]]=points
    for(const t of [.34,.56,.78]){
      const k=1-t,x=k**3*a+3*k*k*t*d+3*k*t*t*f+t**3*u
      const y=k**3*b+3*k*k*t*e+3*k*t*t*h+t**3*v
      g.fillEllipse(x,y,2,3,c.mark)
      g.rect(x-1,y-2,2,1,c.shade)
    }
  }
  const [x,y]=points[3];g.fillEllipse(x,y-1,3,3,c.mark)
}
