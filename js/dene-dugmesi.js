/* ============ KIR PİDESİNİ DENE ============ */
// Yalnız testflight-deneme dalında bulunur, main'e girmez.
// Girişteki düğme 14. günü her şey açık başlatır. Oyuncunun kendi kaydı ne yazılır ne silinir: girişe dönünce oyun yeniden açılır, kayıt olduğu yerden gelir.
(()=>{const b=document.getElementById('dene');let deneme=false,donus=false;
 const yer=()=>{
  if(deneme&&G.ekran==='giris'){if(!donus){donus=true;location.reload()}return}
  const v=G.ekran==='giris'&&!G.panel;b.hidden=!v;
  if(v){const [ax,ay,aw,ah]=BT.ana,X=ox+(ax+aw*.1)*S,Y0=oy+(ay+ah+10)*S;b.style.width=aw*.8*S+'px';b.style.height=54*S+'px';b.style.fontSize=24*S+'px';b.style.transform=rot?`translate(${innerWidth-Y0}px,${X}px) rotate(90deg)`:`translate(${X}px,${Y0}px)`}
  requestAnimationFrame(yer)};
 b.hidden=true;requestAnimationFrame(yer);
 b.onclick=()=>{if(deneme)return;deneme=true;
  window.sakla=()=>{};window.sifirla=()=>{G.ekran='giris'};let n=0;const asil=siparisSec;
  window.siparisSec=a=>!a&&n<2?{s:['kir'],istek:n++?ISTEKLER.find(q=>q.tur==='dilim'):undefined,tanit:1}:asil(a);
  Object.assign(G,{gun:14,para:1000,gonul:70,hikaye:1,bakkal:1,an:null,yeniSor:[],tanis:['bakkal','kasap','manav']});for(const t in KALEM)G.sahip[t]=1;YENI=[];delete bg.firin;
  gunBasla();Object.assign(G.ozet,{konuk:'',hava:''});G.bildirim=[];G.gor='firin';Ses.basla();Ses.cal('tikla');b.blur()}
})();
