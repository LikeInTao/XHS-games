import {palette as p} from '../cats-data.js'
const anchors=[
 [[31,10],[32,34],[32,18],[44,15],[32,10]],
 [[27,14],[28,40],[24,26],[39,20],[27,14]],
 [[36,12],[36,55],[36,33],[55,20],[36,12]],
 [[34,9],[34,32],[34,22],[46,16],[34,9]]
]
export function accessorize(g,v,n,a){
 if(n<0)return
 const [u,k]=anchors[v][n], x=u+(v===1&&a.pet?2:0), y=k+(v===3?0:a.breath)
 if(n===0){
   g.fillTri(x-11,y+4,x-3,y-7,x+9,y+2,p.red)
   g.fillTri(x-4,y-7,x+9,y+3,x+12,y+5,p.red)
   g.rect(x-11,y+3,21,4,p.peach);g.rect(x-12,y+3,22,3,p.white)
   g.fillEllipse(x+12,y+5,3,3,p.peach);g.fillEllipse(x+12,y+4,3,2,p.white)
 }else if(n===1){
   g.fillRoundedRect(x-12,y-2,25,5,2,p.red)
   g.rect(x+4,y,5,9,p.red);g.rect(x+4,y+6,5,1,p.gold)
   g.rect(x-8,y-1,8,1,p.pink)
 }else if(n===2){
   const centers=[[x-8,x+8],[x-9,x+6],[x-13,x+13],[x-8,x+8]][v]
   const r=[5,5,8,5][v]
   g.rect(centers[0]-r,y-r+2,centers[1]-centers[0]+2*r+1,2,p.dark)
   for(const u of centers){
     if(v===0){g.rect(u-r,y-r+2,r*2,2,p.cocoa);continue}
     g.fillRoundedRect(u-r,y-r,2*r+1,2*r+2,2,p.dark)
     g.line(u-r+2,y-1,u-r+5,y-4,p.white)
   }
 }else if(n===3){
   for(const s of [-1,1]){
     g.fillTri(x,y,x+s*7,y-4,x+s*7,y+4,p.rose)
     g.fillTri(x+s*2,y,x+s*6,y-3,x+s*6,y+2,p.pink)
   }
   g.rect(x-1,y-1,3,3,p.red)
 }else{
   g.rect(x-8,y-1,17,5,p.amber)
   for(const dx of [-8,0,8])g.fillTri(x+dx-1,y-4,x+dx,y-6,x+Math.round(dx*.55),y+1,p.gold)
   g.rect(x-8,y+3,17,1,p.cocoa);g.rect(x-1,y,3,2,p.red)
 }
}
