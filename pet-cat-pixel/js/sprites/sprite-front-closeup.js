import {ear,coat,eye,muzzle,paw} from './detail.js'
import {palette as p} from '../cats-data.js'
export function frontCloseup(g,c,a){
  const b=a.breath
  g.fillEllipse(36,58,21,9,c.shade);g.fillEllipse(35,55,19,9,c.light)
  for(const s of [-1,1]) ear(g,c,36+s*20,13+b,-s,a.twitch*(s===1))
  g.fillEllipse(36,34+b,29,23,c.shade);g.fillEllipse(36,32+b,29,22,c.base)
  for(const s of [-1,1]){
    g.fillTri(36+s*24,29+b,36+s*32,33+b,36+s*25,37+b,c.base)
    g.fillTri(36+s*22,34+b,36+s*31,39+b,36+s*18,43+b,c.light)
    g.fillTri(36+s*20,38+b,36+s*27,44+b,36+s*14,47+b,c.light)
    g.fillEllipse(36+s*16,43+b,9,5,c.light)
    g.rect(36+s*19-2,42+b,5,2,p.pink)
    g.line(36+s*20,24+b,36+s*13,23+b,c.shade)
  }
  coat(g,c,36,13+b)
  if(c.id==='ragdoll'){
    for(const s of [-1,1]){
      g.fillEllipse(36+s*13,31+b,10,9,c.mark)
      g.fillTri(36+s*6,29+b,36+s*9,17+b,36+s*18,22+b,c.mark)
    }
  }
  eye(g,c,23,33+b,6,a);eye(g,c,49,33+b,6,a)
  muzzle(g,36,44+b,a,1.3)
  for(const s of [-1,1]){
    const reach=(a.play||a.pet)&&s===(a.gazeX<0?-1:1)
    paw(g,c,36+s*15,61-(s===1?a.knead:0)-(reach?8:0),reach)
  }
}
