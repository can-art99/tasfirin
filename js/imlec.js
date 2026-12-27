/* ============ FARE İMLECİ ============ */
// Yalnız fareyle oynanırken görünür: fırın eldiveni, basılı tutunca kapanır. Telefonda hiçbir şey değişmez.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  const AC='M17,45L15,31C8,27 3,20 6,16C9,13 13,17 15,20L12,8C11,2 19,1 20,7L22,15C24,11 33,11 35,17C39,22 37,28 34,33L33,45Z';
  const KAPA='M17,45L15,34C9,31 7,25 9,19C10,13 17,11 22,12C28,10 35,13 36,19C39,24 37,30 34,34L33,45Z';
  // 32 noktadan büyük imleci tarayıcı pencere kenarında gizler, o yüzden 32'de kalır.
  const ciz32=(yol,k,kapali)=>{const c=document.createElement('canvas');c.width=c.height=32*k;const eg=g,eo=olc;g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.scale(k*.66,k*.66);olc=1;
    try{boya(P2(yol),'#e8705a',{g:0,w:3});if(kapali)cizgi('M13,25C17,29 23,29 26,25C28,22 25,19 22,21L18,22',2.2,INK);else cizgi('M19,24l11,0M20,29l9,0',2,'#b9473a');boya(kutu(13,37,23,9,3),'#fff3dc',{g:0,w:2.8})}finally{g=eg;olc=eo}
    return `url(${c.toDataURL()})`};
  const kural=(sec,yol,kapali)=>{const a=ciz32(yol,1,kapali),b=ciz32(yol,2,kapali);return `${sec}{cursor:${a} 10 3,pointer!important;cursor:image-set(${a} 1x,${b} 2x) 10 3,pointer!important}`};
  const st=document.createElement('style');st.textContent=kural('html,html *',AC,false)+kural('html.tut,html.tut *',KAPA,true);document.head.append(st);
  const tut=v=>document.documentElement.classList.toggle('tut',v);
  addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')tut(true)},true);
  for(const t of['pointerup','pointercancel','blur'])addEventListener(t,()=>tut(false),true);
}
