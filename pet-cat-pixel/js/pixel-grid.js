const colors = ['#00000000']
const lookup = new Map()
export function ink(hex) {
  if (!lookup.has(hex)) {
    if (colors.length >= 256) throw Error('像素调色板已满')
    lookup.set(hex, colors.push(hex) - 1)
  }
  return lookup.get(hex)
}
const bayer = [0, 2, 3, 1]
export class PixelGrid {
  constructor(w,h) {
    this.w=w; this.h=h
    this.data=new Uint8Array(w*h)
    this.image=new ImageData(w,h)
  }
  setPx(x,y,c) {
    x=Math.round(x); y=Math.round(y)
    if(x>=0 && x<this.w && y>=0 && y<this.h) this.data[y*this.w+x]=c
  }
  rect(x,y,w,h,c) {
    for(let j=0;j<h;j++) for(let i=0;i<w;i++) this.setPx(x+i,y+j,c)
  }
  fillEllipse(x,y,rx,ry,c) {
    if(rx<=0 || ry<=0) return
    for(let j=-Math.floor(ry);j<=ry;j++) {
      const dx=Math.floor(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry))))
      this.rect(x-dx,y+j,2*dx+1,1,c)
    }
  }
  line(x,y,u,v,c) {
    const n=Math.max(1,Math.abs(u-x),Math.abs(v-y))
    for(let i=0;i<=n;i++) this.setPx(x+(u-x)*i/n,y+(v-y)*i/n,c)
  }
  fillCapsule(x,y,u,v,r,c) {
    const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)))
    for(let i=0;i<=n;i++) this.fillEllipse(x+(u-x)*i/n,y+(v-y)*i/n,r,r,c)
  }
  fillTri(x1,y1,x2,y2,x3,y3,c) {
    const edge=(x,y,a,b,u,v)=>(x-a)*(v-b)-(y-b)*(u-a)
    for(let y=Math.min(y1,y2,y3);y<=Math.max(y1,y2,y3);y++)
      for(let x=Math.min(x1,x2,x3);x<=Math.max(x1,x2,x3);x++) {
        const s=edge(x,y,x1,y1,x2,y2), t=edge(x,y,x2,y2,x3,y3), u=edge(x,y,x3,y3,x1,y1)
        if(Math.min(s,t,u)>=0 || Math.max(s,t,u)<=0) this.setPx(x,y,c)
      }
  }
  fillRoundedRect(x,y,w,h,r,c) {
    this.rect(x+r,y,w-r*2,h,c); this.rect(x,y+r,w,h-r*2,c)
    for(const u of [x+r,x+w-r-1]) for(const v of [y+r,y+h-r-1]) this.fillEllipse(u,v,r,r,c)
  }
  fillBezierThick(points,r,c) {
    const [[a,b],[d,e],[f,g],[h,j]]=points
    for(let i=0;i<=32;i++){
      const t=i/32,k=1-t
      this.fillEllipse(k*k*k*a+3*k*k*t*d+3*k*t*t*f+t*t*t*h,k*k*k*b+3*k*k*t*e+3*k*t*t*g+t*t*t*j,r,r,c)
    }
  }
  dither(x,y,w,h,c,level=1,mask) {
    for(let j=y;j<y+h;j++) for(let i=x;i<x+w;i++)
      if(bayer[(i&1)+2*(j&1)]<level && (!mask || this.data[j*this.w+i]===mask)) this.setPx(i,j,c)
  }
  outline(c) {
    const base=this.data.slice(),w=this.w
    for(let y=1;y<this.h-1;y++) for(let x=1;x<w-1;x++){
      const i=y*w+x
      if(!base[i] && (base[i-w]||base[i+w]||base[i-1]||base[i+1])) this.data[i]=c
    }
  }
  blit(src,x,y) {
    for(let j=0;j<src.h;j++) for(let i=0;i<src.w;i++){
      const c=src.data[j*src.w+i]; if(c) this.setPx(i+x,j+y,c)
    }
  }
  paint(ctx) {
    const rgba=colors.map((v,i)=>i?[1,3,5].map(k=>parseInt(v.slice(k,k+2),16)).concat(255):[0,0,0,0])
    const out=this.image.data
    for(let i=0;i<this.data.length;i++){
      const c=rgba[this.data[i]],p=i*4
      out[p]=c[0];out[p+1]=c[1];out[p+2]=c[2];out[p+3]=c[3]
    }
    ctx.imageSmoothingEnabled=false; ctx.putImageData(this.image,0,0)
  }
}
