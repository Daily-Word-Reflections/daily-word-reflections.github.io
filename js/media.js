/* Daily Word standard picture component.
   dwMedia(entry, opts) returns HTML for one picture with caption, or a drawn emblem card when there is no picture or it fails to load.
   entry = {img:{src:"img/saints/thomas", w:800, h:591, cap:{en:"...",ml:"..."}, author, licence, licence_url, source_url}, name, kind, colour}
   kind: saint | martyr | marian | eucharist | father | apologetics | bible | thomas
   src is given WITHOUT extension: the .webp is served, the .jpg is the fallback for very old browsers. */
(function(){
var E={
 cross:'<svg viewBox="0 0 100 100"><path d="M44 10h12v26h26v12H56v42H44V48H18V36h26z" fill="currentColor"/></svg>',
 thomas:'<svg viewBox="0 0 100 100" fill="currentColor"><path d="M46 14h8v22h20v8H54v30h-8V44H26v-8h20z"/><circle cx="50" cy="11" r="5"/><circle cx="77" cy="40" r="5"/><circle cx="23" cy="40" r="5"/><path d="M28 80q22 14 44 0" stroke="currentColor" stroke-width="4" fill="none"/><path d="M50 74l-6 8h12z"/></svg>',
 monstrance:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="38" r="12" fill="currentColor" fill-opacity=".25"/><g stroke-linecap="round">'+Array.from({length:16},function(_,i){var a=i*Math.PI/8,r1=17,r2=i%2?27:32;return'<line x1="'+(50+r1*Math.cos(a)).toFixed(1)+'" y1="'+(38+r1*Math.sin(a)).toFixed(1)+'" x2="'+(50+r2*Math.cos(a)).toFixed(1)+'" y2="'+(38+r2*Math.sin(a)).toFixed(1)+'"/>'}).join('')+'</g><path d="M50 72v14M38 90h24M44 72h12"/><path d="M50 4v-0"/></svg>',
 marian:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4"><path d="M26 74V34l24 26 24-26v40" stroke-linejoin="round"/><path d="M38 20q12-10 24 0" /><circle cx="50" cy="86" r="4" fill="currentColor"/><circle cx="34" cy="84" r="3" fill="currentColor"/><circle cx="66" cy="84" r="3" fill="currentColor"/></svg>',
 book:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4"><path d="M14 24q18-8 36 2v56q-18-10-36-2zM86 24q-18-8-36 2v56q18-10 36-2z" stroke-linejoin="round"/><path d="M68 38v20M60 46h16"/></svg>',
 palm:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M50 92Q48 50 62 12"/><path d="M53 70l-16-8M54 58l-16-9M56 46l-14-10M59 34l-11-10M55 66l15-12M57 54l14-12M60 42l11-12"/></svg>'
};
var KIND={saint:'cross',martyr:'palm',marian:'marian',eucharist:'monstrance',father:'book',bible:'book',apologetics:'cross',thomas:'thomas'};
var COL={saint:'white',martyr:'red',marian:'blue',eucharist:'white',father:'green',bible:'green',apologetics:'violet',thomas:'red'};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function emblem(e){var k=e.kind||'saint',rite=(window.S&&S.rite)||'lat';var key=KIND[k]||'cross';if(key==='cross'&&rite!=='lat')key='thomas';
 return '<div class="dwm-fb dwm-c-'+(e.colour||COL[k]||'white')+'" role="img" aria-label="'+esc(e.name)+'">'+E[key]+'<b>'+esc(e.name)+'</b><small>DAILY WORD</small></div>'}
window.dwEmblem=emblem;
window.dwMedia=function(e,o){o=o||{};var L=o.lang||(window.S&&S.lang)||'en',im=e.img;
 if(!im||!im.src)return '<figure class="dwm"><div class="dwm-frame">'+emblem(e)+'</div></figure>';
 var cap=(im.cap&&(im.cap[L]||im.cap.en))||'',src=esc(im.src),pre=o.base||((window.SITE)||''),ext=/\.(jpe?g|png|webp|gif)$/i.test(im.src);
 var link=im.source_url?' <a href="'+esc(im.source_url)+'" target="_blank" rel="noopener">Source</a>':'';
 var lic=im.licence_url?' <a href="'+esc(im.licence_url)+'" target="_blank" rel="noopener">'+esc(im.licence||'Licence')+'</a>':'';
 return '<figure class="dwm"><div class="dwm-frame">'+(ext?'':'<picture><source type="image/webp" srcset="'+pre+src+'.webp">')+
  '<img src="'+pre+src+(ext?'':'.jpg')+'" alt="'+esc(e.name)+'" loading="'+(o.eager?'eager':'lazy')+'" decoding="async"'+(im.w?' width="'+im.w+'" height="'+im.h+'"':'')+
  ' onerror="dwFail(this)">'+(ext?'':'</picture>')+'</div><figcaption class="dwm-cap">'+esc(cap)+link+lic+'</figcaption></figure>'};
window.dwFail=function(img){var f=img.closest('.dwm'),fr=f.querySelector('.dwm-frame');var n=img.alt;
 fr.innerHTML=emblem({name:n,kind:f.getAttribute('data-kind')||'saint'});var c=f.querySelector('.dwm-cap');if(c)c.remove()};
})();
