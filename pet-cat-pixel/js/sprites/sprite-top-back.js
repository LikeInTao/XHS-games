import {ear,coat,tail,paw} from './detail.js'
import {palette as p} from '../cats-data.js'
export function topBack(g,c,a){
  const b=a.breath,t=[-2,0,2,0][a.frame%4]
  tail(g,c,[[37,53],[46,70],[62+t,64],[61+t,49+t]])
  for(const s of [-1,1]) paw(g,c,32+15*s,57+(s===1?a.knead:0))
  g.fillEllipse(32,45,20,18,c.shade)
  g.fillEllipse(31,43-b,20,18,c.base)
  g.fillEllipse(24,39-b,9,12,c.light)
  g.fillEllipse(41,49,8,11,c.shade)
  g.fillEllipse(40,47,9,11,c.base)
  coat(g,c,32,31-b,true)
  g.dither(19,53,28,5,c.shade,1,c.base)
  for(const s of [-1,1]) {
    ear(g,c,32+s*13,12+b,-s,s===1?a.twitch:0)
    g.fillTri(32+s*19,22+b,32+s*11,13+b,32+s*6,24+b,c.mark)
  }
  g.fillEllipse(32,24+b,18,13,c.shade)
  g.fillEllipse(31,22+b,18,12,c.base)
  for(const s of [-1,1]){
    g.fillTri(32+s*16,20+b,32+s*18,8+b,32+s*9,17+b,c.shade)
    g.line(32+s*17,11+b,32+s*16,17+b,c.light)
  }
  for(const s of [-1,1]) {
    g.fillTri(32+s*15,22+b,32+s*21,24+b,32+s*14,27+b,c.light)
    g.fillTri(32+s*15,26+b,32+s*19,29+b,32+s*11,31+b,c.base)
  }
  coat(g,c,32,12+b)
  for(const [x,y] of [[21,29],[25,32],[32,33],[38,31]]){
    g.line(x,y+b,x+2,y+1+b,c.light)
  }
  g.dither(21,31+b,22,3,c.shade,1,c.base)
  for(const [x,y] of [[20,39],[23,47],[35,56],[25,28],[43,42],[37,23]]) {
    g.line(x,y+b,x+2,y-1+b,c.light)
  }
  if(a.pet) g.line(28,39+a.frame%9,34,40+a.frame%9,p.milk)
}
