/* Anuncios (Google AdSense) no criador de mockup.
   Para ligar: preencha CLIENT (ca-pub-XXXXXXXXXXXXXXXX) e SLOT (numero do bloco de anuncio) abaixo.
   Enquanto CLIENT estiver vazio, NADA aparece e nada e carregado.
   Os anuncios so aparecem no site publicado (dominio proprio aprovado no AdSense), nunca nas gravacoes de video. */
(function(){
  const CLIENT = '';   // ex.: 'ca-pub-1234567890123456'
  const SLOT   = '';   // ex.: '1234567890'
  /* PREVIA: abra o site com ?adsdemo=1 para ver ONDE os anuncios vao aparecer (caixas de exemplo, sem anuncio real) */
  if(/[?&]adsdemo=1/.test(location.search)){
    const mk=(css,txt)=>{ const d=document.createElement('div'); d.style.cssText=css; d.innerHTML='<div style="font:600 10px system-ui;opacity:.55;letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px">Publicidade</div><div style="display:flex;align-items:center;justify-content:center;border:1px dashed #8a8f98;border-radius:8px;background:repeating-linear-gradient(45deg,#ffffff0d,#ffffff0d 8px,#ffffff05 8px,#ffffff05 16px);color:#aab;font:600 12px system-ui;text-align:center;padding:8px;height:calc(100% - 18px)">'+txt+'</div>'; return d; };
    const t=setInterval(()=>{ const pane=document.getElementById('paneD'); if(!pane) return; clearInterval(t);
      const box=mk('height:200px;margin:12px 0 0','Exemplo de anúncio<br>300 x 250'); box.className='sec'; const first=pane.querySelector('.sec'); if(first&&first.nextSibling) pane.insertBefore(box,first.nextSibling); else pane.appendChild(box); },500);
    return; }
  if(!CLIENT) return;
  if(/[?&](rec|demo|static)=/.test(location.search)) return;       // nunca nos videos / roteiros
  if(!/^https?:$/.test(location.protocol) || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return; // so no site publicado
  const s=document.createElement('script'); s.async=true; s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(CLIENT); document.head.appendChild(s);
  const t=setInterval(()=>{ const pane=document.getElementById('paneD'); if(!pane) return; clearInterval(t);
    const box=document.createElement('div'); box.className='sec'; box.style.cssText='min-height:100px;text-align:center';
    box.innerHTML='<p class="sub2" style="margin:0 0 6px;opacity:.6;font-size:11px">Publicidade</p><ins class="adsbygoogle" style="display:block" data-ad-client="'+CLIENT+'" data-ad-slot="'+SLOT+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    pane.appendChild(box); try{ (window.adsbygoogle=window.adsbygoogle||[]).push({}); }catch(e){} },500);
})();
