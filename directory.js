(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const words = {
    dir:['声援名录','Directory'],about:['关于 Jacky','About Jacky'],method:['收录说明','Our sources'],
    title:['为 Jacky Liang 发声','Voices for Jacky Liang'],
    intro:['记录公众人物、品牌与社区如何为纽约华人厨师梁杰财发声，支持他的家人。','A record of how public figures, brands and communities have spoken up for the New York chef and supported his family.'],
    shareBtn:['分享','Share'],suggest:['补充或纠错','Suggest an edit'],note:['独立整理的公开资料，非家属官方网站。本站不经手捐款。','An independent archive, unaffiliated with the family. This site does not collect funds.'],
    search:['搜索姓名、品牌或关键词','Search names or brands'], empty:['没有找到匹配的记录','No matching records'],
    help:['试试中英文名字、品牌简称，或清除当前筛选。','Try a different name or clear the filters.'],clear:['清除筛选','Clear filters'],
    all:['全部','All'],p:['公众人物','People'],b:['品牌与机构','Brands & groups'],category:['收录对象','Categories'],
    speak:['公开发声','Spoke out'],donate:['捐款报道','Reported gift'],share:['转发分享','Shared'],pledge:['承诺捐赠','Pledged'],benefit:['公益义卖','Benefit'],aid:['实际行动','Direct support'],
    any:['声援方式','Action'],list:['列表视图','List view'],grid:['卡片视图','Grid view'],
    goTop:['返回顶部','Back to top'],close:['关闭','Close'],menu:['菜单','Menu'],src:['查看来源','Source'],
    links:['公开来源','Sources'],reviewed:['更新于','Updated'],other:['资料补充','Further reading'],
    copied:['链接已复制，可以分享了','Link copied to clipboard'],manual:['复制下方链接分享名录','Copy this link to share the directory'],
    family:['亲属发布的筹款说明','The family’s campaign'],report:['日期为来源的发布或更新日期，活动时间见正文。','Dates refer to the source publication or update. Event dates appear in the summary.']
  };
  const params = new URLSearchParams(location.search);
  let lang = +(params.get('lang')==='en');
  let category = ['p','b'].includes(params.get('type')) ? params.get('type') : 'all';
  const actions=['any','speak','donate','pledge','share','benefit','aid'];
  let tag = actions.includes(params.get('action')) ? params.get('action') : 'any';
  let list=params.get('view')==='list', limit=12, toastTimer;
  $('search').value=params.get('q')||'';
  const t=k=>words[k][lang];
  const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
  const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const when = (date,full=false) => date?new Intl.DateTimeFormat(lang?'en-US':'zh-CN',{year:full?'numeric':undefined,month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z')):'';
  const refLink=(key,label)=>{
    const ref=references[key];
    return '<a class="reference" target="_blank" rel="noopener noreferrer" href="'+esc(ref.url)+'">'+esc(label||ref.name[lang])+'<time>'+when(ref.date,true)+'</time>'+icon('up')+'</a>';
  };
  const repo='https://github.com/zmli1108/voices-for-jacky';
  const suggest=(name='')=>repo+'/issues/new?'+new URLSearchParams({title:(lang?'Source or correction — ':'补充或纠错 · ')+name,body:lang?'Name or brand\n\nPublic source URL\n\nProposed correction or addition\n\nPlease omit private details.':'姓名或品牌\n\n公开来源链接\n\n希望补充或更正的内容\n\n请勿填写未公开的个人信息。'});
  const altName = o => o.name[1]!==o.name[0] ? o.name[1-lang] : (o.type==='b'?(lang?'Brand or organization':'品牌与机构'):(lang?'Public figure':'公众人物'));
  function header(o,i,detail){
    const title=detail?'<h2 id="panel-title">'+esc(o.name[lang])+'</h2>':'<h3><button data-id="'+i+'" aria-haspopup="dialog">'+esc(o.name[lang])+'</button></h3>';
    return '<div class="record-head"><span aria-hidden="true" class="mark tone'+(i%6)+'">'+esc(o.mark)+'</span><div class="identity">'+title+'<span class="alternate">'+esc(altName(o))+'</span></div>'+(o.name[1]===o.name[0]?'':'<span class="kind">'+t(o.type)+'</span>')+'</div>';
  }
  const badges=o=>'<div class="tags">'+o.tags.map(k=>'<span class="tag '+k+'">'+t(k)+'</span>').join('')+'</div>';
  const body=o=>'<p class="summary">'+esc(o.summary[lang])+'</p>';
  function card(o){
    const i=records.indexOf(o), first=references[o.sources[0]];
    return '<article class="record '+(o.type==='b'?'business':'person')+'">'+header(o,i,false)+badges(o)+body(o)+
      '<div class="record-bottom"><span class="meta"><time title="'+t('report')+'" datetime="'+first.date+'">'+when(first.date)+'</time><span class="sep">·</span><span class="publication">'+esc(first.name[lang])+'</span></span>'+
      '<a class="source-link" href="'+esc(first.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(o.name[lang]+' '+t('src')+' · '+first.name[lang])+'">'+t('src')+icon('up')+'</a></div></article>';
  }
  function panel(content){
    $('panelContent').innerHTML=content;
    $('panel').showModal();$('panel').scrollTop=0;
  }
  function info(key){
    let text;
    if(key==='about'){
      text=lang?'<p>Jacky Liang (Liang Jie Cai) was a chef in Brooklyn, a husband, a son and a father. On November 25, 2026, he was attacked on the New York subway on his way home from work. He died on December 4, aged 42.</p><p>People responded with tributes, shared the family’s appeal and organized benefit meals. This archive preserves their words and actions, with links to the public record.</p>':
        '<p>梁杰财（Jacky Liang）是纽约布鲁克林的一名厨师，也是一位丈夫、儿子和父亲。2026 年 11 月 25 日，他在下班回家的地铁途中遇袭，12 月 4 日因伤去世，享年 42 岁。</p><p>有人为他写歌，有人分享家属的求助信息，还有餐厅为他办起义卖午餐。我们把这些公开记录收集在这里，让每一份关心都有出处可循。</p>';
      text+='<h3>'+t('other')+'</h3>'+refLink('gfm',t('family'))+refLink('ecns')+refLink('eater')+'<p class="hint">'+t('note')+'</p>';
    }else{
      text=lang?'<p>We include public statements and acts of support documented by an organization, an event organizer or a named news outlet. Each entry links to a primary source or reporting. Select a name to see all its sources.</p><p>Sharing a link, promising a gift and making a reported donation are distinct. Reports of gifts are attributed to the press. We do not audit transactions or identify people from matching donor names alone.</p><p>Benefits include planned events. Some support community nonprofits. Dates beside source names are publication or update dates.</p><p>This manually reviewed selection is incomplete. Absence implies nothing about anyone’s views. Corrections submitted on GitHub are public. Include a reliable public link and omit private details.</p>':
        '<p>只收录有公开声明、活动公告或具名媒体报道支持的记录。点击姓名或品牌可查看全部出处，点击「查看来源」可直接阅读首篇资料。</p><p>公开发声、转发、承诺捐赠和媒体报道的捐款分开标记。捐款金额引自报道，本站无法核验到账情况，也不会只凭捐款列表里的同名账户确认身份。</p><p>公益义卖包括已公布的活动计划。部分收益用于社区机构，具体受益方见各条说明。来源旁的日期指发布或更新日期。</p><p>名录经人工整理，未收录不代表相关人士没有提供支持。补充和纠错会在 GitHub 公开，请附上可查证的链接，勿提交私人信息。</p>';
      text+=refLinkToSuggest('');
    }
    panel('<h2 id="panel-title">'+t(key)+'</h2>'+text);
  }
  const refLinkToSuggest=name=>'<a class="suggest" href="'+esc(suggest(name))+'" target="_blank" rel="noopener noreferrer">'+t('suggest')+icon('up')+'</a>';
  function details(i){
    const o=records[i];
    panel('<div class="'+(o.type==='b'?'business':'person')+'">'+header(o,i,true)+badges(o)+body(o)+'</div><h3>'+t('links')+'</h3>'+
      o.sources.map(k=>refLink(k)).join('')+'<p class="hint">'+t('report')+'</p>'+refLinkToSuggest(o.name[lang]));
  }
  const normalize=str=>str.normalize('NFKC').toLowerCase().replace(/[\s·.()’'_-]/g,'');
  function sync(){
    const url=new URL(location.href);
    url.search='';
    if(lang)url.searchParams.set('lang','en');
    if(category!=='all')url.searchParams.set('type',category);
    if(tag!=='any')url.searchParams.set('action',tag);
    if($('search').value.trim())url.searchParams.set('q',$('search').value.trim());
    if(list)url.searchParams.set('view','list');
    if(url.href!==location.href)history.replaceState(null,'',url);
  }
  function render(reset=true){
    if(reset)limit=12;
    const term=normalize($('search').value);
    const subset=records.filter(o=>(tag==='any'||o.tags.includes(tag))&&(!term||normalize([...o.name,o.search,...o.summary,...o.tags.flatMap(k=>words[k])].join(' ')).includes(term)));
    const found=subset.filter(o=>category==='all'||o.type===category);
    for(const el of $('types').children){
      const k=el.dataset.type;
      el.setAttribute('aria-pressed',String(category===k));
      el.querySelector('small').textContent=subset.filter(o=>k==='all'||k===o.type).length;
    }
    $('tagText').textContent=t(tag);
    $('action').value=tag;
    $('action').parentElement.classList.toggle('on',tag!=='any');
    $('results').classList.toggle('list',list);
    $('view').innerHTML=icon(list?'grid':'list');
    $('view').title=t(list?'grid':'list');
    $('view').setAttribute('aria-label',$('view').title);
    $('results').innerHTML=found.slice(0,limit).map(card).join('');
    $('more').hidden=found.length<=limit;
    $('more').querySelector('span').textContent=(lang?'Show more':'查看更多')+'  ·  '+Math.min(found.length,limit)+' / '+found.length;
    $('empty').hidden=!!found.length;
    $('status').hidden=!found.length||!(term||tag!=='any');
    $('matches').textContent=lang?(found.length+' result'+(found.length===1?'':'s')):('找到 '+found.length+' 条记录');
    sync();
  }
  function translate(){
    document.documentElement.lang=lang?'en':'zh-Hans';
    document.title=lang?'Voices for Jacky Liang · Public support archive':'为 Jacky Liang 发声 · Voices for Jacky';
    document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));
    $('language').querySelector('span').textContent=lang?'中文':'EN';
    $('language').setAttribute('aria-label',lang?'切换为中文':'Switch to English');
    $('reviewed').textContent=t('reviewed')+' '+when(lastReviewed,true);
    $('search').placeholder=t('search');
    $('types').innerHTML=['all','p','b'].map(k=>'<button data-type="'+k+'">'+(k==='all'?'':icon(k==='p'?'user':'shop'))+t(k)+' <small></small></button>').join('');
    $('action').innerHTML=actions.map(a=>'<option value="'+a+'">'+(a==='any'?(lang?'All actions':'全部方式'):t(a))+'</option>').join('');
    for(const [id,key] of Object.entries({search:'search',results:'dir',action:'any',types:'category',shareBtn:'shareBtn',navBtn:'menu',backTop:'goTop',dismiss:'close'}))$(id).setAttribute('aria-label',t(key));
    document.querySelector('main .suggest').href=suggest();
    render(false)
  }
  function nav(active){
    $('navlinks').classList.toggle('open',active);
    $('navBtn').setAttribute('aria-expanded',String(active));
    $('navBtn').innerHTML=icon(active?'close':'menu');
  }
  $('navBtn').onclick=()=>nav(!$('navlinks').classList.contains('open'));
  document.addEventListener('click',e=>{
    if(!e.target.closest('#navBtn')&&$('navlinks').classList.contains('open'))nav(false);
    const b=e.target.closest('button');
    if(!b)return;
    if(b.hasAttribute('data-info'))info(b.dataset.info);
    if(b.hasAttribute('data-id'))details(+b.dataset.id);
    if(b.hasAttribute('data-type')){category=b.dataset.type;render()}
    if(b.hasAttribute('data-reset')){category='all';tag='any';$('search').value='';render();$('search').focus()}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
  $('search').oninput=()=>render();
  $('action').onchange=e=>{tag=e.target.value;render()};
  $('view').onclick=()=>{list=!list;render(false)};
  $('language').onclick=()=>{lang=1-lang;translate()};
  $('dismiss').onclick=()=>$('panel').close();
  $('panel').onclick=e=>{if(e.target===$('panel'))$('panel').close()};
  $('more').onclick=()=>{
    const i=limit;
    limit+=12;render(false);
    $('results').children[i]?.querySelector('button').focus({preventScroll:true});
  };
  $('shareBtn').onclick=async()=>{
    const url=new URL(location.href);
    url.hash=(category!=='all'||tag!=='any'||$('search').value)?'directory':'';
    if(navigator.share){
      try{await navigator.share({title:document.title,url:url.href});return}
      catch(err){if(err.name==='AbortError')return}
    }
    try{
      await navigator.clipboard.writeText(url.href);
      $('toast').textContent=t('copied');clearTimeout(toastTimer);
      toastTimer=setTimeout(()=>$('toast').textContent='',2500);
    }catch{
      panel('<h2 id="panel-title">'+t('shareBtn')+'</h2><p>'+t('manual')+'</p><input class="copy" readonly value="'+esc(url.href)+'">');
      $('panelContent').querySelector('input').select()
    }
  };
  translate();
})();
