(function(){
  var C=window.CONTACT||{},CARDS=window.CARDS||[],PR=window.PRICING||[];
  function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function mail(sub){return 'mailto:'+C.email+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent('Hi '+C.owner+',\n\nI need help with: '+(sub.replace(/^Free Estimate Request( - )?/,''))+'\n\nName:\nPhone:\nArea in Jacksonville:\n')}
  // contact info always comes from CONTACT (js/data.js)
  function fill(){
    $$('[data-tel]').forEach(function(a){a.href='tel:'+C.tel});$$('[data-sms]').forEach(function(a){a.href='sms:'+C.tel});
    $$('[data-email]').forEach(function(a){if(a.id!=='svc-modal-email'){a.href='mailto:'+C.email+'?subject=Free%20Estimate%20Request';if(/@/.test(a.textContent))a.textContent='✉️ '+C.email}});
    $$('[data-fb]').forEach(function(a){a.href=C.facebook});$$('[data-nd]').forEach(function(a){a.href=C.nextdoor});
    var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
  }
  // ----- mobile menu -----
  var btn=$('#hbg'),mn=$('#mob-nav'),dim=$('#mob-dim'),mo=false;
  function setM(o){mo=o;btn.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);mn.classList.toggle('open',o);dim.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''}
  if(btn){btn.addEventListener('click',function(e){e.stopPropagation();setM(!mo)});dim.addEventListener('click',function(){setM(false)});$$('a',mn).forEach(function(a){a.addEventListener('click',function(){setM(false)})});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mo)setM(false)})}
  function priceOf(id){return PR.filter(function(p){return p.id===id})[0]}
  // ----- service photo cards + popup (home page) -----
  var grid=$('#svc-grid');
  if(grid){
    CARDS.forEach(function(s){
      var p=priceOf(s.price),from=(s.extra&&!p.from_)?'':p.from_;
      var b=document.createElement('button');b.type='button';b.className='svc-card';b.setAttribute('aria-label','View '+s.name);
      b.innerHTML='<img class="svc-img" src="'+s.photos[0][0]+'" alt="'+esc(s.name)+'" loading="lazy"/><div class="svc-body"><div class="svc-name">'+esc(s.name)+'</div><div class="svc-desc">'+esc(s.desc)+'</div><div class="svc-price-tag">'+esc(from)+'</div><div class="svc-action">See Photos &amp; Prices</div></div>';
      b.addEventListener('click',function(){openSvc(s.id)});grid.appendChild(b);
    });
    var M=$('#svc-modal'),img=$('#svc-modal-img'),stage=$('#svc-modal-stage'),cnt=$('#svc-modal-count'),dots=$('#svc-gal-dots'),pv=$('#svc-gal-prev'),nx=$('#svc-gal-next'),cur=[],ix=0,x0=null;
    function show(){var p=cur[ix];img.src=p[0];img.alt=($('#svc-modal-name').textContent)+' photo '+(ix+1);stage.hidden=!p[1];stage.textContent=p[1]||'';cnt.textContent=(ix+1)+' / '+cur.length;dots.innerHTML=cur.length>1?cur.map(function(_,i){return '<div class="svc-gal-dot'+(i===ix?' on':'')+'"></div>'}).join(''):''}
    function step(d){ix=(ix+d+cur.length)%cur.length;show()}
    window.openSvc=function(id){
      var s=CARDS.filter(function(c){return c.id===id})[0];if(!s)return;var p=priceOf(s.price);
      $('#svc-modal-name').textContent=s.name;$('#svc-modal-desc').textContent=s.desc;$('#svc-modal-from').textContent=p.from_;
      var rows=(s.extra||[]).concat(p.ranges.slice(0,7).map(function(r){return [r.label,r.price]}));
      $('#svc-modal-prices').innerHTML=rows.map(function(r){return '<div><span>'+esc(r[0])+'</span><b>'+esc(r[1])+'</b></div>'}).join('');
      $('#svc-modal-email').href=mail('Free Estimate Request - '+s.name);
      cur=s.photos;ix=0;pv.classList.toggle('hide',cur.length<2);nx.classList.toggle('hide',cur.length<2);show();
      M.classList.add('open');document.body.style.overflow='hidden';
    };
    function close(){M.classList.remove('open');document.body.style.overflow=''}
    $('#svc-modal-close').addEventListener('click',close);M.addEventListener('click',function(e){if(e.target===M)close()});
    pv.addEventListener('click',function(){step(-1)});nx.addEventListener('click',function(){step(1)});
    document.addEventListener('keydown',function(e){if(!M.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'&&cur.length>1)step(-1);if(e.key==='ArrowRight'&&cur.length>1)step(1)});
    var g=$('#svc-modal-gallery');g.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});g.addEventListener('touchend',function(e){if(x0===null||cur.length<2)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)step(dx<0?1:-1);x0=null});
  }
  // ----- pricing menu (home page) -----
  var pl=$('#pr-list');
  if(pl){
    pl.innerHTML=PR.map(function(p){
      var rows=p.ranges.map(function(r){return '<div class="pr-row"><span>'+esc(r.label)+'</span><b>'+esc(r.price)+'</b></div>'}).join('');
      var photo=p.card?'<button type="button" class="btn btn-dk" onclick="openSvc(\''+p.card+'\')">📷 See Photos</button>':'';
      return '<div class="pr" id="pr-'+p.id+'"><button type="button" class="pr-h" aria-expanded="false"><span class="pr-ic">'+p.icon+'</span><span><div class="pr-n">'+esc(p.name)+'</div><div class="pr-t">'+esc(p.tag)+'</div></span><span class="pr-f">'+esc(p.from_)+'</span><span class="pr-chev">›</span></button><div class="pr-b">'+rows+'<div class="pr-act"><a class="btn btn-or" href="tel:'+C.tel+'">📞 Call</a><a class="btn btn-dk" href="sms:'+C.tel+'">💬 Text</a><a class="btn btn-em" href="'+mail('Free Estimate Request - '+p.name)+'">📧 Free Estimate</a>'+photo+'</div></div></div>';
    }).join('');
    var benchmark=window.PRICE_BENCHMARK;
    if(benchmark){
      pl.insertAdjacentHTML('beforeend','<p class="fine" style="margin-top:14px">'+esc(benchmark.text)+' <a href="'+esc(benchmark.source)+'" target="_blank" rel="noopener noreferrer">'+esc(benchmark.sourceLabel)+'</a> · Checked '+esc(benchmark.checked)+'.</p>');
    }
    $$('.pr-h',pl).forEach(function(h){h.addEventListener('click',function(){var d=h.parentNode,o=!d.classList.contains('open');d.classList.toggle('open',o);h.setAttribute('aria-expanded',o)})});
  }
  // ----- gallery page -----
  var gw=$('#gal-wrap');
  if(gw){
    gw.innerHTML=CARDS.map(function(s){return '<div class="gal-h">'+s.icon+' '+esc(s.name)+'</div><div class="gal-grid">'+s.photos.map(function(p,i){return '<button class="gal-it" data-s="'+s.id+'" data-i="'+i+'"><img src="'+p[0]+'" alt="'+esc(s.name)+'" loading="lazy"/>'+(p[1]?'<span>'+esc(p[1])+'</span>':'')+'</button>'}).join('')+'</div>'}).join('');
    var lb=$('#lb'),li=$('#lb-img'),lc=$('#lb-cap');
    $$('.gal-it',gw).forEach(function(b){b.addEventListener('click',function(){var s=CARDS.filter(function(c){return c.id===b.dataset.s})[0],p=s.photos[b.dataset.i];li.src=p[0];li.alt=s.name;lc.textContent=s.name+(p[1]?' · '+p[1]:'');lb.hidden=false;document.body.style.overflow='hidden'})});
    function lx(){lb.hidden=true;document.body.style.overflow=''}$('#lb-x').addEventListener('click',lx);lb.addEventListener('click',function(e){if(e.target===lb)lx()});document.addEventListener('keydown',function(e){if(e.key==='Escape')lx()});
  }
  fill();
  if(location.hash&&$(location.hash)){setTimeout(function(){$(location.hash).scrollIntoView()},50)}
})();
