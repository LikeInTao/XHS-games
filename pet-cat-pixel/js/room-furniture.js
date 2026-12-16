import {ink} from './pixel-grid.js'
const [outline,wood,oak,light,cream,leaf,shade,sage,sky,cloud,mist,hill,roof,terra,rose,linen]=
 ['#705449','#a77a59','#ca996e','#e4bf92','#fff0cf','#758261','#526958','#a5ae77','#a8c9c2','#f6ecd3','#bcc9b0','#90ac93','#af7b66','#c17e61','#d49c7c','#f4dcaf'].map(ink)
export function windowScene(g,x,y){
  g.rect(x-2,y-2,73,66,wood);g.rect(x,y,69,62,light);g.rect(x+3,y+3,63,55,sky)
  for(const [u,v] of [[9,11],[40,5],[54,16]]) {
    g.rect(x+u,y+v,10,2,cloud);g.rect(x+u+3,y+v-2,5,3,cloud)
  }
  for(let i=0;i<63;i++){
    const a=Math.round(29+6*Math.sin(i/12)), b=Math.round(35+4*Math.cos(i/7))
    g.rect(x+3+i,y+a,1,59-a,mist);g.rect(x+3+i,y+b,1,59-b,hill)
  }
  for(const [u,v] of [[8,44],[19,48],[45,42],[56,47]]){
    g.rect(x+u,y+v,8,8,cream);g.fillTri(x+u-2,y+v,x+u+4,y+v-6,x+u+9,y+v,roof)
    g.rect(x+u+3,y+v+2,2,4,wood)
  }
  for(const u of [5,13,49,60]) {
    g.rect(x+u,y+44,2,13,wood)
    g.fillTri(x+u-4,y+49,x+u+1,y+35,x+u+5,y+49,leaf)
  }
  g.rect(x+33,y+2,3,57,wood);g.rect(x+34,y+2,1,57,cream)
  g.rect(x+2,y+28,63,3,wood);g.rect(x+2,y+28,63,1,cream)
  for(const s of [-1,1]){
    const start=s===1?x:x+67
    for(let j=0;j<55;j++){
      const width=Math.round(j<37?17-j*.34:5+(j-37)*.4)
      for(let i=0;i<width;i++) g.setPx(start+i*s,y+j,(i+Math.floor(j/9))%6===0?light:linen)
    }
    g.rect(s===1?x:x+61,y+37,7,2,terra)
  }
  g.rect(x-5,y-4,78,3,outline);g.rect(x-4,y-4,76,1,oak)
  g.rect(x-5,y+59,79,4,wood);g.rect(x-5,y+58,79,2,cream)
}
export function plant(g,x,y,scale=1){
  for(const [dx,dy] of [[-8,-12],[7,-13],[-5,-19],[3,-25],[-11,-21],[12,-19],[6,-8],[-2,-11]]){
    const u=x+Math.round(dx*scale),v=y+Math.round(dy*scale)
    g.line(x,y,u,v,shade)
    g.fillEllipse(u,v,Math.max(2,4*scale),Math.max(2,3*scale),leaf)
    g.line(u-2,v-1,u+1,v-2,sage)
  }
  g.fillTri(x-7,y,x-4,y+10,x+5,y+10,wood);g.fillTri(x-7,y,x+7,y,x+5,y+10,terra)
  g.rect(x-8,y-1,16,3,rose);g.rect(x-6,y,2,2,light)
}
export function shelf(g,x,y){
  g.rect(x,y+2,44,4,wood);g.rect(x-1,y,46,3,oak)
  g.fillTri(x+4,y+5,x+11,y+5,x+4,y+12,wood)
  g.fillTri(x+34,y+5,x+40,y+5,x+40,y+12,wood)
  for(let i=0;i<4;i++){
    const h=[12,15,10,13][i],c=[leaf,terra,wood,sky][i]
    g.rect(x+3+i*4,y-h,4,h,c);g.rect(x+4+i*4,y-4,2,1,linen)
  }
  plant(g,x+32,y-10,.57)
}
export function picture(g,x,y){
  g.rect(x,y,16,20,wood);g.rect(x+1,y+1,14,18,light)
  g.rect(x+3,y+3,10,14,cream);g.line(x+8,y+14,x+8,y+7,leaf)
  g.rect(x+5,y+9,3,2,sage);g.rect(x+9,y+7,3,2,leaf)
  g.fillEllipse(x+8,y+6,2,2,terra)
}
export function basket(g,x,y){
  g.fillEllipse(x,y+4,16,5,wood)
  for(const [u,v,c] of [[-6,-4,sage],[4,-6,terra],[9,-2,cream]]){
    g.fillEllipse(x+u,y+v,5,5,c)
    for(const i of [-2,1])g.line(x+u+i-2,y+v+2,x+u+i+2,y+v-2,light)
  }
  g.fillRoundedRect(x-14,y,29,10,3,oak)
  for(let j=0;j<3;j++)for(let i=0;i<6;i++)g.rect(x-12+i*4+j%2,y+1+j*3,3,1,wood)
  g.rect(x-15,y-1,31,2,light)
}
