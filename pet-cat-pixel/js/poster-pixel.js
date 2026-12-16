import {cats,viewNames,views} from './cats-data.js'
import {icon} from './icons.js'
export async function showPoster(stage,state,stats){
  const panel=document.querySelector('#poster'),c=document.createElement('canvas')
  c.width=1080;c.height=1440
  const ctx=c.getContext('2d'),frame=stage.canvas,cat=cats[state.cat]
  ctx.imageSmoothingEnabled=false
  const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  const label=(str,x,y,font,color)=>{ctx.font=font;ctx.fillStyle=color;ctx.fillText(str,x,y)}
  box(0,0,1080,1440,'#f9ecd3');box(26,26,1028,1388,'#a88765');box(31,31,1018,1378,'#fff2d9')
  label('NEKO BIYORI   /   CAT DIARY',68,88,'bold 31px monospace','#9b6048')
  label('猫咪日和',790,90,'bold 43px sans-serif','#573e33')
  const z=Math.max(1,Math.floor(948/frame.width))
  const cropH=Math.min(frame.height,Math.floor(1034/z))
  const cropY=Math.round((frame.height-cropH)*.52)
  const w=frame.width*z,h=cropH*z,x=Math.floor((1080-w)/2),y=126+Math.floor((1034-h)/2)
  box(60,122,960,1042,'#c4a583');box(65,127,950,1032,'#edd6b4')
  for(let j=130;j<1155;j+=18)for(let i=71;i<1010;i+=18)box(i,j,3,3,'#dfc19d')
  box(x-4,y-4,w+8,h+8,'#99765a');ctx.drawImage(frame,0,cropY,frame.width,cropH,x,y,w,h)
  label(cat.name+' · '+cat.breed,66,1236,'bold 55px sans-serif','#573e33')
  ctx.drawImage(icon('heart'),760,1190,50,50)
  label('Lv.'+(stats.score>=80?3:stats.score>=28?2:1),822,1232,'bold 44px monospace','#ae644e')
  const quote=['在这里晒太阳，刚好等到你。','耳朵借你，轻轻摸一下。','再靠近一点点，就一点点。','今天的肚皮，只给你摸。'][views.indexOf(state.view)]
  label(quote,68,1305,'34px sans-serif','#775a49')
  box(68,1330,944,2,'#caab88')
  label(viewNames[views.indexOf(state.view)]+'  /  今日撸猫 '+stats.today+' 次',68,1380,'26px sans-serif','#806451')
  label(new Date().toLocaleDateString('sv-SE').replaceAll('-','.'),787,1380,'bold 29px monospace','#9b6048')
  const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'))
  const link=panel.querySelector('a'),url=URL.createObjectURL(blob)
  panel.querySelector('img').src=url;link.href=url;link.download=cat.name+'的猫咪日和.png'
  panel.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
  panel.showModal()
}
