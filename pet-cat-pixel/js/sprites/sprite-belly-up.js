import {ear,coat,eye,muzzle,paw,tail} from './detail.js'
export function bellyUp(g,c,a){
  tail(g,c,[[43,51],[61,65],[62,51],[58,44+a.frame%4]])
  g.fillEllipse(36,44,19,20,c.shade);g.fillEllipse(35,42,18,20,c.base)
  g.fillEllipse(35,44-a.breath,13,17,c.light)
  g.dither(23,52,25,6,c.base,1,c.light)
  for(const s of [-1,1]) ear(g,c,34+s*12,11-a.angry*3,-s,a.twitch)
  g.fillEllipse(34,22,18,13,c.base);coat(g,c,34,11)
  eye(g,c,26,22,3,a);eye(g,c,42,22,3,a);muzzle(g,34,28,a,.7)
  for(const s of [-1,1]){
    const step=(s===1?a.knead:2-a.knead)
    paw(g,c,35+s*18,38-step-a.angry*5,true)
    paw(g,c,35+s*13,60+step,true)
  }
}
