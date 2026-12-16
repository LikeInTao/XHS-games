import {ear,coat,eye,muzzle,paw,tail} from './detail.js'
export function sideGlance(g,c,a){
  const b=a.breath, h=a.pet?2:0
  tail(g,c,[[49,52],[67,61],[68,42],[63,35+a.frame%4]])
  g.fillEllipse(39,46,22,17,c.shade);g.fillEllipse(40,43-b,21,17,c.base)
  coat(g,c,40,31-b,true)
  g.fillEllipse(27,43,12,17,c.light)
  for(const s of [-1,1]) paw(g,c,27+s*7,59-(s===1?a.knead:0))
  ear(g,c,15+h,15+b,1);ear(g,c,38+h,12+b,-1,a.twitch)
  g.fillEllipse(26+h,28+b,20,16,c.shade);g.fillEllipse(25+h,26+b,20,15,c.base)
  coat(g,c,25+h,14+b)
  eye(g,c,15+h,27+b,3,a);eye(g,c,30+h,26+b,4,a)
  muzzle(g,21+h,33+b,a,.8)
}
