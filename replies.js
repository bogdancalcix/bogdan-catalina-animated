(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const api = 'https://gfkpxyxgrfaumyqalgpg.supabase.co/functions/v1/mywedding-api';
  const filters = {
    all: () => true,
    yes: r => r.attending,
    no: r => !r.attending,
    guests: r => r.attending,
    shuttle: r => r.attending && r.shuttle,
    diet: r => r.attending && r.dietary?.trim()
  };
  const count = r => r.attending ? Math.max(1, Number(r.guest_count)||1) : 0;
  const stamp = new Intl.DateTimeFormat('ro-RO',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Rome'});
  const date = r => stamp.format(new Date(r.submitted_at));
  const plain = value => String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const buttons = [...document.querySelectorAll('[data-filter]')];
  let replies=[], filter='all', password='', pending;
  function add(parent,tag,value,cls){
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    node.textContent=value??'';
    parent.append(node);
    return node;
  }
  function card(r){
    const article=document.createElement('article');
    const top=add(article,'div','','top');
    add(top,'h2',r.full_name);
    add(top,'span',r.attending ? count(r)+(count(r)===1?' persoană':' persoane') : 'Nu vine',r.attending?'tag':'tag no');
    add(top,'time',date(r)+' · '+String(r.lang||'ro').toUpperCase());
    if(r.attending){
      const list=add(article,'dl');
      for(const [key,value] of [['Însoțitori',r.guest_names],['Meniu și alergii',r.dietary],['Autocar',r.shuttle?'Da':'Nu']]){
        if(value){add(list,'dt',key);add(list,'dd',value)}
      }
    }
    if(r.message) add(article,'blockquote',r.message);
    return article;
  }
  function render(){
    const q=plain($('search').value.trim());
    const shown=replies.filter(filters[filter]).filter(r=>plain([r.full_name,r.guest_names,r.message,r.dietary,r.lang].join(' ')).includes(q));
    for(const button of buttons){
      const key=button.dataset.filter;
      const selection=replies.filter(filters[key]);
      button.firstElementChild.textContent=['guests','shuttle'].includes(key)?selection.reduce((n,r)=>n+count(r),0):selection.length;
      button.setAttribute('aria-pressed',String(filter===key));
    }
    $('status').textContent=shown.length+' din '+replies.length+' răspunsuri';
    $('rows').replaceChildren(...shown.map(card));
    if(!shown.length) add($('rows'),'p',replies.length?'Niciun răspuns pentru această selecție.':'Nu ați primit încă răspunsuri.');
    $('export').disabled=!replies.length;
  }
  function lock(){
    pending?.abort();
    pending=null;
    password='';replies=[];filter='all';
    $('dashboard').hidden=true;
    $('gate').hidden=false;
    $('password').value=$('search').value=$('error').textContent=$('notice').textContent='';
    $('rows').replaceChildren();
    $('status').textContent='';
    buttons.forEach(b=>b.firstElementChild.textContent='');
    $('refresh').disabled=$('login').querySelector('button').disabled=false;
    $('password').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  async function load(key){
    if(pending||!key)return;
    const controller=pending=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    const login=!password;
    const button=login?$('login').querySelector('button'):$('refresh');
    const original=login?'Intră':'Reîncarcă';
    button.disabled=true;button.textContent='Se încarcă…';
    $('error').textContent=$('notice').textContent='';
    try{
      const response=await fetch(api,{method:'POST',cache:'no-store',credentials:'omit',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({action:'list_rsvps',wedding_slug:'bogdan-catalina',password:key}),signal:controller.signal});
      const result=await response.json();
      if(pending!==controller)return;
      if(response.status===401||result.error==='unauthorized'){
        lock();$('error').textContent='Parolă incorectă. Încercați din nou.';return;
      }
      if(!response.ok||result.ok!==true||!Array.isArray(result.replies))throw Error();
      replies=result.replies.sort((a,b)=>Date.parse(b.submitted_at)-Date.parse(a.submitted_at));
      render();
      password=key;$('password').value='';
      $('gate').hidden=true;$('dashboard').hidden=false;
      if(login){window.scrollTo(0,0);$('dashboard').querySelector('h1').focus({preventScroll:true})}
    }catch{
      if(pending===controller)$(login?'error':'notice').textContent=login?'Nu am putut încărca răspunsurile. Încercați din nou.':'Actualizarea a eșuat. Sunt afișate ultimele răspunsuri încărcate.';
    }finally{
      clearTimeout(timeout);
      if(pending===controller)pending=null;
      button.disabled=false;button.textContent=original;
    }
  }
  $('login').addEventListener('submit',e=>{e.preventDefault();load($('password').value.trim())});
  $('lock').onclick=lock;
  window.addEventListener('pagehide',lock);
  $('refresh').onclick=()=>load(password);
  $('search').oninput=render;
  buttons.forEach(b=>b.onclick=()=>{filter=filter===b.dataset.filter?'all':b.dataset.filter;render()});
  $('export').title='Descarcă toate răspunsurile';
  $('export').onclick=()=>{
    const escape=value=>{
      const s=String(value??'');
      return '"'+(/^\s*[=+@-]/.test(s)?"'":'')+s.replace(/"/g,'""')+'"';
    };
    const lines=[['Data','Nume','Vine','Persoane','Însoțitori','Meniu','Autocar','Mesaj','Limba'],
      ...replies.map(r=>[date(r),r.full_name,r.attending?'Da':'Nu',count(r),r.guest_names,r.dietary,r.attending&&r.shuttle?'Da':'Nu',r.message,r.lang])];
    const csv=lines.map(row=>row.map(escape).join(',')).join('\r\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
    a.download='bogdan-catalina-rsvps-'+new Date().toISOString().slice(0,10)+'.csv';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
})();
