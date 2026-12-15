import {ink} from './pixel-grid.js'
export const palette=Object.fromEntries(Object.entries({
  line:'#49352e',milk:'#fff0ca',white:'#fff9e2',pink:'#e99886',rose:'#b96864',gold:'#f6c66e',
  dark:'#423a42',green:'#808f65',mint:'#bcc699',blue:'#95bfbd',amber:'#ebb65c',red:'#b95143',
  cocoa:'#815941',paper:'#f9e3b7',peach:'#e9bd8a',nose:'#bd7067'
}).map(([key,v])=>[key,ink(v)]))
const rows=[
 ['orange','大橘','栗栗','#dfa05b','#b87546','#f2bf79','#a36339','#9a9d66'],
 ['ragdoll','布偶','云朵','#efe1c3','#cab99f','#fff3d9','#916f5e','#80b9c7'],
 ['calico','三花','花卷','#f1dfbd','#ccb394','#fff3d8','#a56942','#98ac75'],
 ['coal','煤球','芝麻','#5d5965','#474650','#79717b','#423f4b','#efbc61'],
 ['cow','奶牛','点点','#e7dfce','#bdb5a8','#fff1d9','#515058','#aac58c']
]
export const cats=rows.map(([id,breed,name,base,shade,light,mark,eye])=>({
 id,breed,name,base:ink(base),shade:ink(shade),light:ink(light),mark:ink(mark),eye:ink(eye)
}))
export const views=['top-back','side-glance','front-closeup','belly-up']
export const viewNames=['俯看猫背','回头蹭蹭','大头贴贴','软软肚皮']
export const accessories=['圣诞帽','红围巾','墨镜','蝴蝶结','小皇冠']
