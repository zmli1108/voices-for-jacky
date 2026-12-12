// A deterministic, self-contained illustration of the East River at dusk.
(() => {
  const canvas = document.getElementById('sky');
  const c = canvas.getContext('2d');
  if (!c) return;
  let oldSize='';
  function draw(){
    const {width:w,height:h}=canvas.getBoundingClientRect();
    const dpr=Math.min(devicePixelRatio||1,2);
    const key=[w,h,dpr].join(':');
    if(key===oldSize||w===0||h===0) return;
    oldSize=key;
    canvas.width=w*dpr; canvas.height=h*dpr;
    const compact=w<760;
    const scale=compact ? Math.min(w/612,.68) : Math.min(h/405,w/1300);
    const W=w/scale, H=h/scale, left=980-W, top=405-H;
    c.setTransform(scale*dpr,0,0,scale*dpr,-left*scale*dpr,-top*scale*dpr);
    let seed=1536;
    const r=()=> (seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
    const rect=(x,y,b,d,col)=>{c.fillStyle=col;c.fillRect(x,y,b,d)};
    const line=(x,y,X,Y,s,col)=>{c.strokeStyle=col;c.lineWidth=s;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
    const disk=(x,y,a,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,a,0,Math.PI*2);c.fill()};
    const poly=(pts,col)=>{c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=col;c.fill()};
    const gradient=(g,colors)=>{colors.forEach(([p,col])=>g.addColorStop(p,col));return g};
    const night='#102532', ink='#0c202c',warm='#ffd18a';
    rect(left,top,W,H,night);
    c.save();
    // Clouds and the last light above lower Manhattan.
    const haze=gradient(c.createRadialGradient(630,338,0,630,338,565),[
      [0,'#ffc282'],[.15,'#f2a774'],[.29,'#be7862'],[.42,'#805d5c'],[.62,'#334758'],[.84,'#162e3d'],[1,night]]);
    rect(left,top,W,H,haze);
    for(let i=0;i<365;i++){
      const x=110+r()*870,y=top+r()*(276-top),a=r()**4;
      disk(x,y,.24+a*.78,'rgba(255,239,200,'+(.18+r()*.55)+')');
      if(a>.96){line(x-2,y,x+2,y,.55,'#ffe1b9');line(x,y-2.5,x,y+2.5,.6,'#ffe1b9')}
    }
    const mx=621,my=158;
    rect(450,0,350,330,gradient(c.createRadialGradient(mx,my,27,mx,my,157),[[0,'#ffc48860'],[1,'#ffbf8000']]));
    disk(mx,my,37,'#ffe0a7');
    disk(mx-1,my-1,36,'#ffe5b6');
    for(let i=0;i<78;i++){
      const x=r()*850+140,y=117+r()*162;
      const color=r()<.68?'#ffcea023':'#17273b1c';
      for(let j=0;j<6;j++){
        const a=x+r()*48-24,b=y+r()*6;
        line(a,b,a+r()*136,b-r()*5,.4+r()*1.9,color)
      }
    }
    for(const [x,y,a] of [[402,138,6],[424,124,4],[436,144,3.8],[382,154,3.2],[888,172,5],[900,160,3.5]]){
      c.beginPath(); c.moveTo(x-a,y-2);c.quadraticCurveTo(x-2,y-2,x,y+1);c.quadraticCurveTo(x+1,y-3,x+a,y-4); c.lineWidth=1.35;c.strokeStyle='#293442';c.stroke()
    }
    // Distant city, intermediate towers, street-level roofs.
    function building(x,y,b,col,side,lights){
      rect(x,y,b,323-y,col);rect(x+.7*b,y,b*.3,323-y,side);
      if(r()<.55)rect(x+b*.2,y-4,b*.48,4,col);
      if(r()<.3)line(x+.45*b,y,x+.45*b,y-7-r()*8,.82,col);
      for(let a=x+2;a<x+b-2;a+=3.9)for(let j=y+3;j<319;j+=5.2){
        const lit=r();
        if(lit<lights)rect(a,j,1.5+r(),1+r(),lit<lights*.18?'#ffda99':'#ffc78880');
        else if(lit<.43)rect(a,j,1.4,1.3,'#ccdbdf23')
      }
    }
    for(let x=40;x<1000;){
      const b=5+r()*22;building(x,289-r()*58,b,'#805755','#815652',.07);x+=b+1;
    }
    for(let x=58;x<1000;){
      const b=9+r()*17;building(x,297-r()*85,b,'#4d4851','#554b51',.13);x+=b-1;
    }
    for(const [x,y,b] of [[338,216,21],[389,185,14],[417,209,30],[454,176,24],[544,182,24],[574,220,28],[610,236,19],[649,189,19],[687,229,23],[868,214,20],[920,199,28]]){
      building(x,y,b,'#343b48','#43424a',.25);
      line(x+b,y,x+b,318,.8,'#e3a17b90');
    }
    // Tapered tower and antenna of One World Trade Center.
    const tx=508; line(tx,94,tx,157,1.35,'#313744');line(tx,111,tx,146,2.6,'#36404b');disk(tx,94,1.2,'#ffb18d');
    rect(tx-6,139,12,15,'#39404c');poly([484,321,494,146,522,146,533,321],'#263647');
    poly([494,146,522,146,510,320],'#374352');poly([522,146,533,320,511,320],'#6f5151');
    line(494,146,522,146,1.4,'#ffc78d');line(522,146,533,320,1,'#fcb686');
    for(let i=151;i<317;i+=3.1) {
      const k=(i-146)/174;line(494-k*10,i,522+k*11,i,.58,r()<.25?'#ffc59591':'#1c2938ae');
      if(r()<.8)rect(496+r()*22,i,1+r()*7,.9,'#ffca92a1')
    }
    for(let x=55;x<990;){
      const b=10+r()*25;building(x,309-r()*53,b,'#1c303e','#233340',.19);x+=b-1;
    }
    rect(0,315,980,16,'#162b37');
    for(let i=0;i<150;i++)rect(r()*980,314+r()*7,1+r()*3,1.6,'#ffc887ce');
    // Water and broken reflections.
    rect(left,324,W,90,gradient(c.createLinearGradient(0,324,0,408),[[0,'#385063'],[.52,'#1c3747'],[1,'#102532']]));
    for(let i=0;i<2400;i++){
      const x=40+r()*990,y=325+r()*80;
      rect(x,y,r()*37,.35+r()*1.1,r()<.59?'#0e25307e':'#8596a232')
    }
    for(let i=0;i<100;i++){
      const a=100+r()*910,n=3+r()*18;
      for(let j=0;j<n;j++)rect(a+r()*14-7,325+j*2.4+r()*2,1+r()*11,.55+r()*.92,'#f5ae6e65');
    }
    for(let i=0;i<130;i++){
      const y=325+r()*78,x=620+(r()-.5)*(82+(y-325)*1.8);
      rect(x,y,1+r()*29,.6+r()*.83,r()<.3?'#ffd195b0':'#ffc18744')
    }
    // Suspension cables. The farther span is compressed in perspective.
    const deck=x=>284-(x-324)*.085-(x-324)**2*.000077;
    const spans=[[25,235,329,203,36,13],[329,203,775,94,104,9.7],[775,94,1110,161,62,11.8]];
    function cables(dx,dy,color,size,near){
      for(const [a,b,e,f,s,gap] of spans){
        const point=x=>{let t=(x-a)/(e-a);return b+(f-b)*t+4*s*t*(1-t)+dy};
        for(let x=a;x<e;x+=gap){
          const y=point(x);
          if(y<deck(x))line(x+dx,y,x+dx,deck(x),near?.92:.69,color);
        }
        c.beginPath();c.moveTo(a+dx,b+dy);
        c.quadraticCurveTo((a+e)/2+dx,(b+f)/2+2*s+dy,e+dx,f+dy);
        c.strokeStyle=color;c.lineWidth=size;c.stroke();
        if(near)for(let x=a;x<e;x+=gap*1.7)disk(x+dx,point(x)-.8,1.16,warm)
      }
    }
    cables(-36,4,'#27323cbd',1.9,false);
    function tower(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k);
      const outline='#101f29';
      rect(-50,217,96,17,ink);rect(-56,232,111,15,'#101f28');
      poly([-45,222,-40,1,-34,1,-34,-5,21,-5,21,-1,34,-1,41,222],outline);
      poly([-46,222,-41,2,-31,-1,-35,221],'#3b3740');
      rect(-34,32,68,104,'#202732');rect(-35,5,68,30,'#192734');
      for(let j=-27;j<34;j+=28){
        c.beginPath();c.moveTo(j,141);c.lineTo(j,61);c.quadraticCurveTo(j,43,j+12,34);c.quadraticCurveTo(j+24,43,j+24,61);c.lineTo(j+24,141);
        c.fillStyle=gradient(c.createLinearGradient(0,34,0,141),[[0,'#6f585c'],[1,'#bb7964']]);c.fill();
        c.strokeStyle='#0a1824';c.lineWidth=4.4;c.stroke();
        line(j+1,55,j+1,140,1,'#f5b27b');line(j,60,j+23,141,.95,'#202d37')
      }
      for(let j=2;j<220;j+=4){
        line(-42-j*.017,j,-32-j*.012,j,.9,'#91624b70');
        if(j<32||j>139)line(-30,j,32,j,.65,'#49606a38');
        for(let a=-32;a<35;a+=29)rect(a,j,2+r()*2,1,'#5d586044')
      }
      for(let j=-35;j<=30;j+=29)rect(j,30,5,110,'#11222d');
      rect(-43,3,80,4,ink);rect(-43,25,80,3,ink);rect(-40,29,76,1.3,'#664841');
      for(let j=-35;j<=30;j+=30){
        rect(j-3,-5,12,26,ink);rect(j-4,-7,14,3,ink);
        rect(j-4,-7,1,22,'#c18563');rect(j-4,-7,13,.86,'#e69d71')
      }
      line(-42,3,-45,212,1.8,'#f9b16e');line(-33,7,-35,216,.84,'#a96956');
      rect(-47,196,91,5,ink);rect(-48,197,35,1,'#9a6555');
      for(let i=0;i<4;i++)rect(-51-i*2,233+i*4,102+i*4,4,'#0c202b');
      line(-2,-4,-2,-34,1.4,'#192731');
      poly([-2,-34,10,-35,17,-32,23,-33,23,-25,16,-25,9,-27,-2,-26],'#293441');
      for(let i=0;i<3;i++)line(-1,-33+i*2.6,22,-32+i*2.6,.77,'#db8e70');rect(-1,-34,8,5,'#132b3c');
      c.restore()
    }
    tower(322,203,.515);tower(751,94,1);
    cables(-9,3,'#18222c',2.7,false);
    cables(0,0,'#112331',3,true);
    for(let i=1;i<9;i++){
      let x=775-i*22;line(775,98,x,deck(x),.89,'#172832c2');
      x=775+i*21;line(775,98,x,deck(x),1,'#0e1d29cd')
    }
    for(let i=1;i<6;i++)line(329,204,329+i*22,deck(329+i*22),.85,'#1c2d38');
    for(let x=0;x<=985;x+=10){
      const y=deck(x),y2=deck(x+10),b=5+x/78;
      poly([x,y,x+10.4,y2,x+10.4,y2+b,x,y+b],ink);
      line(x,y+b,x+10,y2+b+6,1.7,ink);line(x,y+b+6,x+10,y2+b,1.7,ink);
      line(x,y+b+6,x+10,y2+b+6,2.2,ink);line(x,y-b*.42,x+10,y2-b*.42,1.8,ink);
      line(x,y-b*.42,x,y,1.3,ink);line(x,y+1,x+10,y2+1,.87,'#d09467');
      if(x%40===0){line(x,y-1,x,y-12,.96,ink);disk(x,y-12,1.55,'#ffe5a4');disk(x,y-12,3.3,'#ffd18e2d')}
      if(r()>.35)rect(x,y-2.4,2+r()*4,1.55,'#ffcf8e');
    }
    // Shade only the portion that carries text.
    if(compact){
      rect(left,top,W,H,gradient(c.createLinearGradient(0,0,0,199),[[0,night],[.38,'#102532bc'],[1,'#10253200']]));
    }else{
      rect(left,top,W,H,gradient(c.createLinearGradient(0,0,470,0),[[0,night],[.33,'#102532ed'],[.78,'#10253250'],[1,'#10253200']]));
    }
    c.restore();
    // Paper grain, tiled once on resize.
    const buffer=document.createElement('canvas');buffer.width=buffer.height=150;
    const bc=buffer.getContext('2d'), pix=bc.createImageData(150,150);
    for(let i=0;i<pix.data.length;i+=4){
      const t=r()<.52?255:0;pix.data[i]=pix.data[i+1]=pix.data[i+2]=t;pix.data[i+3]=r()*13
    }
    bc.putImageData(pix,0,0);
    c.resetTransform();rect(0,0,canvas.width,canvas.height,c.createPattern(buffer,'repeat'))
  }
  draw(); new ResizeObserver(draw).observe(canvas);
})();
