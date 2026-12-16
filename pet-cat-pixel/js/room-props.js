import {ink} from './pixel-grid.js'
const [umber,oak,edge,honey,sage,mint,cream,clay,rose,brick,linen]=
 ['#88644f','#b28260','#936e55','#d5a779','#7b8970','#a5b08c','#fae1ae','#c48264','#dea184','#a76f5b','#eed3a2'].map(ink)
export function plantStand(g,x,y){
  g.fillEllipse(x,y+2,16,3,ink('#bf936e'))
  for(const i of [-11,10]){
    g.rect(x+i,y-13,3,16,edge)
    g.rect(x+i,y-12,1,14,honey)
  }
  g.rect(x-11,y-4,23,3,oak)
  g.rect(x-15,y-17,30,4,edge);g.rect(x-14,y-18,29,2,honey)
  for(let i=0;i<3;i++){
    g.rect(x-7+i*4,y-10-i%2,3,6+i%2,[sage,clay,linen][i])
    g.rect(x-6+i*4,y-6,1,1,cream)
  }
}
export function windowStillLife(g,x,y){
  // Stack two cloth-bound books and a small ceramic mug on the sill.
  g.rect(x,y-3,16,3,sage);g.rect(x+1,y-2,14,1,cream)
  g.rect(x+2,y-6,12,3,clay);g.rect(x+3,y-5,10,1,linen)
  g.fillRoundedRect(x+20,y-7,7,7,2,brick)
  g.rect(x+21,y-6,5,4,rose);g.rect(x+21,y-7,5,1,umber)
  g.rect(x+27,y-6,2,1,brick);g.rect(x+28,y-5,1,2,brick);g.rect(x+26,y-3,2,1,brick)
}
export function yarn(g,x,y){
  g.fillBezierThick([[x,y+1],[x+14,y-2],[x+7,y+12],[x+24,y+6]],1,brick)
  g.fillEllipse(x,y+5,8,2,oak)
  g.fillEllipse(x,y,7,6,brick);g.fillEllipse(x-1,y-1,6,5,clay)
  for(const [u,v,l] of [[-5,-1,5],[-4,1,6],[-2,2,6],[1,3,4]]){
    g.line(x+u,y+v,x+u+l,y+v-3,rose)
  }
  g.rect(x-4,y-3,3,1,linen)
}
