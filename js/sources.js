(function(){
  var TYP={akt:"Akty i księgi metrykalne",ksiega:"Księgi ludności i dokumenty urzędowe",nagrobek:"Nagrobki",prasa:"Prasa i obwieszczenia",wtorne:"Opracowania wtórne"};
  var ORDER=["akt","ksiega","nagrobek","prasa","wtorne"];
  function norm(v){return String(v==null?"":v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u0142/g,"l").replace(/\s+/g," ").trim();}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined&&txt!=="")e.textContent=txt;return e;}

  var Z=window.ZRODLA||[];
  Z.forEach(function(z){z.h=norm([z.os,z.ev,z.t,z.a,z.b,z.n,TYP[z.typ]].join(" "));});

  // poziomy wiarygodności osób
  var lev=[0,0,0],none=[];
  OSOBY.forEach(function(o){
    var keys=[1].concat(Object.keys(o.tablica||{}).map(Number));
    keys.forEach(function(k){
      var nm0=k===1?o.imie:((o.tablica[k]||[])[0]||"");
      if(/nieznan/i.test(nm0))return;
      var es=Z.filter(function(z){return z.l===o.id&&z.s.indexOf(k)>-1;});
      var l=!es.length?0:(es.some(function(z){return z.typ!=="wtorne";})?2:1);
      lev[l]++;
      if(!l){var nm=k===1?o.imie:(o.tablica[k]||[])[0];if(nm&&!/nieznan/i.test(nm))none.push({o:o,k:k,n:nm});}
    });
  });
  var tot=lev[0]+lev[1]+lev[2];
  document.getElementById("stat").textContent=Z.length+" przypisów \u00B7 "+tot+" osób w tablicach";

  var legend=document.getElementById("legend");
  [[2,"Źródło pierwotne","akt, księga, nagrobek, prasa"],[1,"Tylko opracowanie wtórne","np. Wielcy.pl, cudze drzewa: do potwierdzenia w akcie"],[0,"Brak przypisu w bazie","dane są, ale źródło nie zostało jeszcze wpisane"]].forEach(function(x){
    var d=el("div","lg");
    var b=el("b");var dt=el("span","dot");dt.dataset.lv=String(x[0]);b.appendChild(dt);b.appendChild(document.createTextNode(lev[x[0]]+" os. ("+Math.round(100*lev[x[0]]/tot)+"%)"));
    d.appendChild(b);d.appendChild(document.createTextNode(x[1]));d.appendChild(el("small","",x[2]));legend.appendChild(d);
  });

  // filtry
  var counts={},active=null;
  Z.forEach(function(z){counts[z.typ]=(counts[z.typ]||0)+1;});
  var chips=document.getElementById("chips");
  function chip(label,key,n){
    var b=el("button","chip");b.type="button";b.dataset.k=key||"";
    b.appendChild(document.createTextNode(label));b.appendChild(el("b","",String(n)));
    b.addEventListener("click",function(){active=key;render();});chips.appendChild(b);
  }
  chip("Wszystkie",null,Z.length);
  ORDER.forEach(function(t){if(counts[t])chip(TYP[t],t,counts[t]);});

  function entry(z){
    var li=el("li");
    var w=el("div","s-who");
    w.appendChild(el("span","s-sosa","#"+z.s.join(",")));
    w.appendChild(document.createTextNode(z.os));
    w.appendChild(el("span","s-ev",z.ev));
    li.appendChild(w);
    li.appendChild(el("div","s-t",z.t));
    var meta=[];if(z.a)meta.push(z.a);if(z.b)meta.push(z.b);
    if(meta.length||z.u){
      var m=el("div","s-meta",meta.join(" \u00B7 "));
      if(z.u){if(meta.length)m.appendChild(document.createTextNode(" \u00B7 "));var a=el("a","","skan / indeks \u2192");a.href=z.u;a.target="_blank";a.rel="noopener";m.appendChild(a);}
      li.appendChild(m);
    }
    if(z.n)li.appendChild(el("div","s-n",z.n));
    return li;
  }
  var list=document.getElementById("list"),noneEl=document.getElementById("none"),q=document.getElementById("q");
  function render(){
    var query=norm(q.value);
    chips.querySelectorAll(".chip").forEach(function(b){b.classList.toggle("on",(b.dataset.k||null)===active);});
    list.innerHTML="";var shown=0;
    OSOBY.forEach(function(o){
      var mine=Z.filter(function(z){return z.l===o.id&&(!active||z.typ===active)&&(!query||z.h.indexOf(query)!==-1);});
      if(!mine.length)return;
      shown+=mine.length;
      var h=el("h2"),a=el("a","",o.imie+" ("+o.daty+")");a.href="osoba.html?id="+encodeURIComponent(o.id);h.appendChild(a);
      list.appendChild(h);
      var prim=mine.filter(function(z){return z.typ!=="wtorne";}),sec=mine.filter(function(z){return z.typ==="wtorne";});
      if(prim.length){var ul=el("ul","src");prim.forEach(function(z){ul.appendChild(entry(z));});list.appendChild(ul);}
      if(sec.length){
        var box=el("div","sec");box.appendChild(el("h3","","Opracowania wtórne (nie są aktami)"));
        var ul2=el("ul","src");sec.forEach(function(z){ul2.appendChild(entry(z));});box.appendChild(ul2);list.appendChild(box);
      }
    });
    noneEl.classList.toggle("hide",shown>0);
  }
  q.addEventListener("input",render);
  render();

  // do zbadania
  document.getElementById("todoSum").textContent="Do zbadania: osoby bez przypisu ("+none.length+")";
  var body=document.getElementById("todoBody");
  body.appendChild(el("p","","Osoby z tablic przodków, przy których w bazie nie ma jeszcze żadnego przypisu. To lista kolejnych kwerend archiwalnych."));
  OSOBY.forEach(function(o){
    var mine=none.filter(function(x){return x.o===o;});
    if(!mine.length)return;
    body.appendChild(el("h3","",o.imie+" ("+mine.length+")"));
    body.appendChild(el("p","",mine.map(function(x){return x.n+" (#"+x.k+")";}).join(", ")));
  });
})();
