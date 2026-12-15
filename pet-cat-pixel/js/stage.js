import {PixelGrid} from './pixel-grid.js'
import {cats,views,palette as p} from './cats-data.js'
import {room,roomGeometry,atmosphere} from './pixel-room.js'
import {topBack} from './sprites/sprite-top-back.js'
import {sideGlance} from './sprites/sprite-side-glance.js'
import {frontCloseup} from './sprites/sprite-front-closeup.js'
import {bellyUp} from './sprites/sprite-belly-up.js'
import {accessorize} from './sprites/sprite-accessories.js'
import {finish} from './sprites/detail.js'
import {glyph} from './icons.js'
const poses=[topBack,sideGlance,frontCloseup,bellyUp]
export class Stage {
  constructor(canvas,state){
    this.canvas=canvas;this.ctx=canvas.getContext('2d');this.s=state
    this.sprite=new PixelGrid(72,72);this.particles=[];this.f=0
    new ResizeObserver(()=>this.resize()).observe(canvas.parentElement)
    this.resize();this.clock=setInterval(()=>this.draw(),125)
  }
  resize(){
    const box=this.canvas.parentElement,z=Math.max(1,Math.round(box.clientWidth/185))
    const w=Math.max(1,Math.floor(box.clientWidth/z)),h=Math.max(1,Math.floor(box.clientHeight/z))
    this.canvas.width=w;this.canvas.height=h;this.canvas.style.width=w*z+'px';this.canvas.style.height=h*z+'px'
    this.screen=new PixelGrid(w,h);this.bg=null;this.draw()
  }
  get center(){
    const {cx,cy}=roomGeometry(this.screen.w,this.screen.h,this.s.view)
    return [cx,cy-5]
  }
  point(event){
    const r=this.canvas.getBoundingClientRect()
    return {x:Math.round((event.clientX-r.x)*this.screen.w/r.width),y:Math.round((event.clientY-r.y)*this.screen.h/r.height)}
  }
  hit(point){
    const [x,y]=this.center
    return ((point.x-x)/35)**2+((point.y-y)/36)**2<=1
  }
  burst(kind,point){
    for(let i=0;i<7;i++)this.particles.push({kind,x:point.x,y:point.y,dx:(Math.random()-.5)*3,dy:-1-Math.random()*1.8,life:8+i%3})
  }
  draw(){
    const s=this.s,g=this.screen,v=views.indexOf(s.view),cat=cats[s.cat],now=performance.now()
    if(!this.bg||this.view!==s.view){this.bg=room(g.w,g.h,s.view);this.view=s.view}
    g.data.set(this.bg.data);atmosphere(g,this.f,s.accessory===0)
    const [cx,cy]=this.center,a={
      frame:this.f,breath:Math.floor(this.f/5)%2,knead:Math.floor(this.f/2)%3,
      blink:this.f%42===0,twitch:Math.random()<.085?2:0,
      gazeX:Math.max(-1,Math.min(1,(s.point.x-cx)/16)),gazeY:Math.sign(s.point.y-cy),
      pet:s.down&&s.tool===0,smile:s.down&&s.tool===0&&v===1,
      play:s.tool===1&&(s.down||now<s.actionUntil)&&this.f%4<3,
      eat:s.tool===2&&now<s.actionUntil&&this.f%2===0,angry:Number(now<s.slapUntil)
    }
    const sp=this.sprite
    sp.data.fill(0);poses[v](sp,cat,a);accessorize(sp,v,s.accessory,a);finish(sp,cat)
    const shake=a.angry?(this.f%2?2:-2):0,purr=now<s.purrUntil?this.f%2:0
    g.blit(sp,cx-36+shake+purr,cy-36)
    if(s.down||((s.tool===1||s.tool===2)&&now<s.actionUntil)){
      const {x,y}=s.point
      if(a.pet)for(let i=-6;i<=6;i++)g.setPx(x+i,y+4+Math.floor(Math.abs(i)/3)+this.f%3,p.milk)
      glyph(g,['hand','wand','fish'][s.tool],x-3,y-5+this.f%2)
    }
    if(a.angry)glyph(g,'paw',cx+9,cy-8-this.f%3)
    for(const q of this.particles){
      if(q.kind==='crumb')g.rect(q.x,q.y,2,1,p.gold)
      else if(q.life%3===0)glyph(g,'heart',q.x,q.y)
      else {g.line(q.x,q.y,q.x,q.y-3,p.rose);g.rect(q.x-2,q.y,2,2,p.rose)}
      q.x+=q.dx;q.y+=q.dy;q.life--
    }
    this.particles=this.particles.filter(q=>q.life>0)
    const age=now-(this.changed??-999)
    if(age<320&&this.previous?.length===g.data.length){
      for(let i=0;i<g.data.length;i++)if(((i*97+(i%g.w)*11)%257)/257>age/320)g.data[i]=this.previous[i]
    }
    g.paint(this.ctx);this.f++
  }
  transition(view){
    this.previous=this.screen.data.slice();this.changed=performance.now();this.s.view=view;this.draw()
  }
}
