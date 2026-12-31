(function(){
  var M = window.MANGAS || [];
  var q = new URLSearchParams(location.search);
  function el(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild;}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function achar(id){for(var i=0;i<M.length;i++) if(M[i].id===id) return M[i]; return null;}
  function capa(m){
    return '<div class="capa" style="--c:'+m.cor+'"><img src="'+m.capa+'" alt="Capa de '+esc(m.titulo)+'" loading="lazy" onerror="this.remove()">'+
      '<div class="vazia">'+esc(m.titulo)+'</div></div>';
  }
  function nomePag(n){return String(n).padStart(3,'0');}
  var raiz = document.getElementById('app');
  var pagina = document.body.dataset.pagina;

  if(pagina==='inicio'){
    var h='<section class="hero"><h1>Mangás</h1><p>Histórias em quadrinhos feitas por Anderson. Escolha um mangá para começar a ler.</p></section><div class="grade">';
    M.forEach(function(m){
      h+='<a class="card" style="--c:'+m.cor+'" href="manga.html?m='+m.id+'">'+capa(m)+
         '<div class="info"><div class="genero">'+esc(m.genero)+'</div><h2>'+esc(m.titulo)+'</h2><p>'+esc(m.sinopse)+'</p></div></a>';
    });
    raiz.innerHTML=h+'</div>';
  }

  if(pagina==='manga'){
    var m=achar(q.get('m'));
    if(!m){raiz.innerHTML='<p class="aviso">Mangá não encontrado. <a href="./">Voltar ao início</a></p>';return;}
    document.title=m.titulo+' · Mangás';
    var prim=null; m.capitulos.forEach(function(c){ if(!prim && c.paginas>0) prim=c; });
    var h='<div class="manga-cab" style="--c:'+m.cor+'">'+capa(m)+'<div><div class="genero">'+esc(m.genero)+'</div><h1>'+esc(m.titulo)+'</h1><p>'+esc(m.sinopse)+'</p>'+
      (prim?'<a class="botao" style="--c:'+m.cor+'" href="ler.html?m='+m.id+'&c='+prim.numero+'">Começar a ler</a>':'<span class="botao off">Páginas em breve</span>')+'</div></div>';
    if(m.video){
      h+='<h3>'+esc(m.video.titulo||'Vídeo')+'</h3><div class="video"><video controls playsinline preload="metadata"'+(m.video.imagem?' poster="'+m.video.imagem+'"':'')+' src="'+m.video.arquivo+'"></video></div>';
    }
    h+='<h3>Capítulos</h3><ul class="caps">';
    m.capitulos.forEach(function(c){
      if(c.paginas>0) h+='<li><a href="ler.html?m='+m.id+'&c='+c.numero+'">'+esc(c.titulo)+' <small>'+c.paginas+' páginas</small></a></li>';
      else h+='<li><span>'+esc(c.titulo)+' <small>em breve</small></span></li>';
    });
    raiz.innerHTML=h+'</ul>';
  }

  if(pagina==='ler'){
    var m=achar(q.get('m')); var n=parseInt(q.get('c')||'1',10);
    var cap=null, idx=-1;
    if(m) m.capitulos.forEach(function(c,i){ if(c.numero===n){cap=c;idx=i;} });
    if(!m||!cap){raiz.innerHTML='<p class="aviso">Capítulo não encontrado. <a href="./">Voltar ao início</a></p>';return;}
    document.title=cap.titulo+' · '+m.titulo;
    document.documentElement.style.setProperty('--c',m.cor);
    var t=document.getElementById('titulo-leitor'); t.textContent=m.titulo; t.href='manga.html?m='+m.id;
    var sel=document.getElementById('sel-cap');
    m.capitulos.forEach(function(c){ if(c.paginas>0){var o=document.createElement('option');o.value=c.numero;o.textContent=c.titulo;if(c.numero===n)o.selected=true;sel.appendChild(o);} });
    sel.onchange=function(){location.href='ler.html?m='+m.id+'&c='+sel.value;};
    if(!cap.paginas){raiz.innerHTML='<p class="aviso">As páginas deste capítulo chegam em breve.</p>';return;}
    var h='<div class="leitor">';
    if(cap.comCapa) h+='<img src="'+m.capa+'" alt="Capa" loading="eager" decoding="async">';
    for(var i=1;i<=cap.paginas;i++){
      h+='<img src="'+cap.pasta+'/'+nomePag(i)+'.'+(cap.ext||'jpg')+'" alt="Página '+i+'" loading="'+(i<3?'eager':'lazy')+'" decoding="async">';
    }
    h+='</div><nav class="nav-caps">';
    var ant=null,prox=null;
    for(var j=idx-1;j>=0;j--) if(m.capitulos[j].paginas>0){ant=m.capitulos[j];break;}
    for(var k=idx+1;k<m.capitulos.length;k++) if(m.capitulos[k].paginas>0){prox=m.capitulos[k];break;}
    if(ant) h+='<a href="ler.html?m='+m.id+'&c='+ant.numero+'">← '+esc(ant.titulo)+'</a>';
    h+='<a href="manga.html?m='+m.id+'">Capítulos</a>';
    if(prox) h+='<a href="ler.html?m='+m.id+'&c='+prox.numero+'">'+esc(prox.titulo)+' →</a>';
    raiz.innerHTML=h+'</nav>';
  }
})();
