import {PixelGrid,ink} from './pixel-grid.js'
import {windowScene,plant,shelf,picture,basket} from './room-furniture.js'
import {plantStand,windowStillLife,yarn} from './room-props.js'
const [wall,stripe,sprig,wood,edge,grain,base,sun,light,fringe,rim,clay,ring,mat,pattern,shadow]=
 ['#eed9b7','#e8cfac','#dec19b','#d7a879','#ad7d5e','#c5946d','#bc8a68','#edc991','#f5d8a0','#f1d6a9','#a56e58','#cb9077','#e5ae8c','#edc6a0','#dbac87','#b48567'].map(ink)
export function roomGeometry(w,h,view){
  const v=['top-back','side-glance','front-closeup','belly-up'].indexOf(view)
  return {v,horizon:Math.round(h*[.38,.43,.44,.33][v]),cx:Math.round(w*.49),cy:Math.round(h*.67)}
}
export function room(w,h,view){
  const g=new PixelGrid(w,h),{v,horizon,cx,cy}=roomGeometry(w,h,view)
  g.rect(0,0,w,horizon,wall)
  for(let x=0;x<w;x+=11){
    g.rect(x,0,1,horizon,stripe)
    for(let y=8+(x%2)*7;y<horizon;y+=15){
      g.setPx(x+5,y,sprig);g.setPx(x+4,y-1,sprig);g.setPx(x+6,y-2,sprig)
    }
  }
  const windowX=18-v*5
  windowScene(g,windowX,horizon-76)
  windowStillLife(g,windowX+32,horizon-18)
  shelf(g,w-58,horizon-48);picture(g,w-82,horizon-72)
  g.rect(0,horizon-7,w,8,base);g.rect(0,horizon-7,w,2,light)
  g.rect(0,horizon,w,h-horizon,wood)
  for(let j=0,y=horizon;j<30 && y<h;j++){
    const step=9+j*2
    const lit=(x,k)=> x+k*.48>35 && x+k*.48<104 && Math.abs(x+k*.48-68)>2 && k%84>3
    for(let k=0;k<step;k++)for(let x=0;x<w;x++)if(lit(x,y-horizon+k))g.setPx(x,y+k,sun)
    g.rect(0,y,w,1,grain);g.rect(0,y+1,w,1,sun)
    for(let x=(j*34)%71-71;x<w;x+=71){
      g.rect(x,y+1,1,step-1,base)
      for(const [u,t,l] of [[8,3,13],[21,4,5],[40,6,9],[50,5,3]]) {
        g.rect(x+u,y+t+(j%3),l,1,lit(x+u,y-horizon+t)?light:grain)
      }
    }
    y+=step
  }
  const rx=Math.floor(w*.44),ry=Math.min(45,Math.round(h*.156))+[2,-3,-6,4][v]
  for(let i=0;i<110;i++){
    const a=i*Math.PI/55,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry
    g.line(x,y,x+Math.cos(a)*4,y+Math.sin(a)*4,fringe)
  }
  for(const [inset,c] of [[0,rim],[2,fringe],[4,clay],[7,ring],[9,clay],[11,fringe],[13,mat]]){
    g.fillEllipse(cx,cy,rx-inset,ry-Math.round(inset*.72),c)
  }
  for(let i=0;i<70;i++){
    const a=i*Math.PI/35,x=cx+Math.cos(a)*(rx-6),y=cy+Math.sin(a)*(ry-4)
    g.line(x-1,y,x+1,y+1,fringe)
  }
  for(let y=-ry+10;y<ry-10;y+=5)for(let x=-rx+10;x<rx-10;x+=7){
    const u=x+((y+ry)%2)*3
    if((u/(rx-14))**2+(y/(ry-10))**2<.97)g.line(cx+u,cy+y,cx+u+2,cy+y,pattern)
  }
  plantStand(g,w-22,horizon+11)
  plant(g,w-22,horizon-17,1.12)
  basket(g,10,h-28)
  yarn(g,w-38,cy+ry+17)
  g.fillEllipse(cx,cy+21,30,7,pattern)
  return g
}
const fairy=[ink('#ffe8a0'),ink('#e59479'),ink('#b6c68c')]
export function atmosphere(g,f,festive){
  for(let i=0;i<13;i++){
    const x=(i*31+Math.floor(f/8))%g.w,y=(i*47-Math.floor(f/5))%g.h
    if((i+f)%19<15)g.rect(x,y,i%4===0?2:1,1,light)
  }
  if(festive)for(let x=0;x<g.w;x++){
    const y=4+Math.round(3*Math.sin(x/13))
    g.setPx(x,y,edge)
    if(x%12===6)g.rect(x,y+1,2,3,fairy[(Math.floor(x/12)+Math.floor(f/4))%3])
  }
}
