import {cats,views,viewNames,accessories} from './cats-data.js'
import {icon} from './icons.js'
import {ChipAudio} from './audio-8bit.js'
import {Stage} from './stage.js'
import {showPoster} from './poster-pixel.js'
const $=s=>document.querySelector(s),now=()=>performance.now(),date=()=>new Date().toLocaleDateString('sv-SE')
let records={}
try{records=JSON.parse(localStorage.getItem('neko-biyori-v1'))||{}}catch{}
const state={cat:0,view:views[0],tool:0,accessory:-1,locked:false,down:false,point:{x:90,y:150},actionUntil:0,slapUntil:0,purrUntil:0}
const stage=new Stage($('#room'),state),audio=new ChipAudio()
window.addEventListener('pointerdown',()=>audio.unlock(),{once:true})
let timer,last,distance=0,pointer=null,lastSpark=0
function stats(){
  const id=cats[state.cat].id
  const r=records[id]??={score:0,today:0,day:date(),accessory:-1}
  if(r.day!==date()){r.day=date();r.today=0}
  return r
}
function save(){try{localStorage.setItem('neko-biyori-v1',JSON.stringify(records))}catch{}}
function say(text){$('#message').textContent=text}
function buttons(id,names,keys,fn,portraits=false){
  return names.map((name,i)=>{
    const b=document.createElement('button')
    if(keys)b.append(icon(keys[i],portraits?cats[i]:null))
    if(id!=='#views')b.append(name)
    b.title=name;b.setAttribute('aria-label',name)
    b.onclick=()=>{audio.play('click');fn(i)}
    $(id).append(b);return b
  })
}
function active(list,k){list.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))}
const catBtns=buttons('#cats',cats.map(c=>c.breed),cats.map(()=>''),i=>{
  clearTimeout(timer);state.cat=i;state.tool=0;state.locked=false;state.accessory=stats().accessory
  state.actionUntil=state.slapUntil=state.purrUntil=0;stage.particles=[]
  $('#drawer').hidden=true;go(0);say('伸了个懒腰，等你摸摸。');refresh()
},true)
const toolBtns=buttons('#tools',['抚摸','逗猫棒','小鱼干','装扮'],['hand','wand','fish','dress'],i=>{
  if(i===3){$('#drawer').hidden=!$('#drawer').hidden;refresh();return}
  $('#drawer').hidden=true;state.tool=i
  if(i && !state.locked)go(2)
  say(['沿着猫背，轻轻划一划。','晃晃羽毛，看它伸爪。','点一下猫咪，喂它小鱼干。'][i]);refresh()
})
const viewBtns=buttons('#views',[...viewNames,'锁定自动镜头'],['top','side','front','belly','auto'],i=>{
  clearTimeout(timer)
  if(i===4){state.locked=!state.locked;if(!state.locked)advance();say(state.locked?'镜头已锁定。':'自动镜头已开启。')}
  else {state.locked=true;go(i);say(['轻轻摸一摸我的背。','这里这里，耳朵后面。','想和你贴贴。','摸肚皮要先熟起来哦。'][i])}
  refresh()
})
const dressBtns=buttons('#wardrobe',['卸下',...accessories],null,i=>{
  state.accessory=i-1;stats().accessory=i-1;save();refresh();stage.draw()
})
$('#closeDrawer').onclick=()=>{$('#drawer').hidden=true;refresh()}
$('#sound').onclick=()=>{
  audio.muted=!audio.muted;$('#sound').replaceChildren(icon(audio.muted?'mute':'sound'))
  $('#sound').setAttribute('aria-label',audio.muted?'开启声音':'静音');audio.play('click')
}
$('#photo').onclick=()=>{audio.play('click');showPoster(stage,state,stats())}
document.querySelectorAll('[data-icon]').forEach(b=>b.prepend(icon(b.dataset.icon)))
function refresh(){
  const {score}=stats()
  active(catBtns,state.cat);active(toolBtns,$('#drawer').hidden?state.tool:3);active(dressBtns,state.accessory+1)
  active(viewBtns.slice(0,4),views.indexOf(state.view))
  const lock=viewBtns[4];lock.setAttribute('aria-pressed',String(state.locked));lock.replaceChildren(icon(state.locked?'lock':'auto'))
  lock.setAttribute('aria-label',state.locked?'恢复自动镜头':'锁定自动镜头')
  $('#name').textContent=cats[state.cat].name
  $('#level').textContent='Lv.'+(score>=80?3:score>=28?2:1)
  $('#score').textContent=score+'/100';$('.meter i').style.width=score+'%'
  $('#stage').dataset.view=state.view;$('#room').setAttribute('aria-label',viewNames[views.indexOf(state.view)])
}
function go(i){if(views[i]!==state.view)stage.transition(views[i]);refresh()}
function advance(){
  if(state.locked||state.down)return
  const score=stats().score
  const target=score>=80?3:score>=55||state.tool!==0?2:score>=28?1:0
  if(views[target]!==state.view){go(target);audio.play('meow')}
}
const canvas=$('#room')
canvas.onpointerdown=e=>{
  if(pointer!==null)return
  const pt=stage.point(e)
  if(!stage.hit(pt)&&state.tool!==1)return
  clearTimeout(timer);pointer=e.pointerId;state.point=last=pt;distance=0;state.down=true
  canvas.setPointerCapture(pointer);stage.draw()
}
canvas.onpointermove=e=>{
  if(pointer!==null&&e.pointerId!==pointer)return
  const pt=stage.point(e);state.point=pt
  if(state.down && stage.hit(pt)){
    distance+=Math.hypot(pt.x-last.x,pt.y-last.y)
    if(state.tool===0&&distance>4&&now()-lastSpark>270){
      stage.burst('heart',pt);lastSpark=now()
    }
  }
  last=pt
}
canvas.onpointercancel=()=>{state.down=false;pointer=null}
canvas.onpointerup=e=>{
  if(e.pointerId!==pointer)return
  state.down=false;pointer=null
  const r=stats(),prior=r.score,t=state.tool
  if(state.view==='belly-up'&&t===0&&r.score<80){
    $('#stage').animate([{transform:'translateX(-2px)'},{transform:'translateX(3px)'},{transform:'translateX(-2px)'},{transform:'none'}],{duration:150,iterations:2})
    state.slapUntil=now()+700;audio.play('slap');say('啪！我们再熟一点嘛。');return
  }
  if(t===0&&distance<4&&state.view==='top-back'){say('顺着背毛划一划，它会很开心。');return}
  r.score=Math.min(100,r.score+[7,6,9][t]);if(t===0)r.today++
  state.actionUntil=now()+950;state.purrUntil=t===0?now()+650:0
  audio.play(['purr','meow','eat'][t]);stage.burst(t===2?'crumb':'heart',state.point)
  if((prior<28&&r.score>=28)||(prior<80&&r.score>=80))audio.play('level')
  say(['呼噜噜……再摸一下。','扑到了！羽毛是我的。','咔哧，好香的小鱼干。'][t])
  save();refresh();timer=setTimeout(advance,350)
}
state.accessory=stats().accessory;say('沿着猫背，轻轻划一划。');refresh()
