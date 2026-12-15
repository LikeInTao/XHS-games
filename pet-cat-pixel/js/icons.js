import {PixelGrid,ink} from './pixel-grid.js'
import {palette as p} from './cats-data.js'
const tones={x:p.line,o:p.gold,r:p.red,b:p.blue,g:p.green,w:p.white,t:p.peach,f:p.pink}
const shapes={
 paw:['  xx  xx',' xttxxttx',' xttxxttx','  xx  xx','xx      xx','xtx xx xtx','xx xffx xx','  xffffx',' xffffffx',' xffffffx','  xx  xx'],
 hand:['    xx','   xwwx','   xwwx xx','   xwwxxwwxx','  xxwwwwwwwx',' xwwwwwwwwwwx',' xwwwwwwwwwwx','  xwwwwwwwwx','   xwwwwwwwx','    xxxxxxx'],
 wand:['       xx','     xxbgx','    xbbggx','    xbggx','     xgx','     x','    x','   xt','  xt',' xt','xt'],
 fish:['      xx','    xxooox','  xxxooooox','xoxoooooxwox','xoooooooowox','xoxooooooox','  xxxoooox','     xxxx'],
 dress:['  xx   xx',' xrrx xrrx','xrrrf frrrx','xrrrfxfrrrx',' xrrxxrrrx','  xx  xxx','  xrx xrx',' xrrx xrrx'],
 camera:['    xxxx','   xoooox',' xxxxxxxxxx',' xwwwwwwwwx',' xwwwxxwrox',' xwwxwwxwwx',' xwwxwwxwwx',' xwwwxxwwwx',' xxxxxxxxxx'],
 sound:['     x','    xx  x','   xox   x',' xxxox x x',' xooox x x',' xxxox x x','   xox   x','    xx  x','     x'],
 mute:['     x','    xx','   xox  x x',' xxxox   x',' xooox  x x',' xxxox','   xox','    xx'],
 heart:[' xx xx','xrrxrrx','xrwrrrx',' xrrrx','  xrx','   x'],
 lock:['   xxx','  x   x','  x   x',' xxxxxxx',' xwoooox',' xooxoox',' xooooox',' xxxxxxx'],
 auto:['   xxxx','  x    x',' x     xx',' x    xxx','       xx',' xx',' xxx    x',' xx     x','  x    x','   xxxx'],
 top:['  xx   xx','  xtxxxtx','  xtttttx','   xtttx','  xtttttx','  xtototx','  xttotxx','   xxxx x'],
 side:['  xx xx','  xtxxtx','  xwxwtx','   xtttxxx','    xtttttx','    xtttttx','   xwxtttxx','   xxxxxxx'],
 front:[' xx     xx',' xtxxxxx tx',' xtttttttx',' xwxtttxwx',' xwwtxtwwx','  xttf t x','   xxxxxx'],
 belly:['  xx xx','  xtxxtx','   xttx',' xfxttxfx','  xtwwtx','  xtwwtx',' xfxttxfx','  xx  xx'],
}
export function glyph(grid,key,x,y){
 const rows=shapes[key]||shapes.paw
 rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(tones[v])grid.setPx(x+i,y+j,tones[v])}))
}
export function icon(key,cat){
 const node=document.createElement('canvas');node.width=node.height=16;node.setAttribute('aria-hidden','true')
 const g=new PixelGrid(16,16)
 if(cat){
   g.fillTri(1,2,2,9,7,6,cat.mark);g.fillTri(9,6,14,2,14,9,cat.mark)
   g.fillEllipse(8,9,7,5,cat.base);g.fillEllipse(5,7,3,2,cat.mark)
   g.rect(4,9,2,1,p.line);g.rect(10,9,2,1,p.line);g.setPx(8,11,p.nose)
 }else glyph(g,key,2,2)
 g.paint(node.getContext('2d'));return node
}
