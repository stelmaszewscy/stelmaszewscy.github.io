(function(){
  var app=document.getElementById("app");
  var id=new URLSearchParams(location.search).get("id");
  var i=RODZINY.findIndex(function(x){return x.id===id;});
  if(i<0){app.innerHTML='<p>Nie znaleziono takiego rodu. <a href="index.html#rody">Wróć do księgi</a>.</p>';return;}
  var f=RODZINY[i];
  document.title="Ród "+f.nazwisko+" - Księga rodzinna Stelmaszewskich";
  function sp(name,year,years){return "\u221E "+(year?year+" ":"")+name+(years?" ("+years+")":"");}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined&&txt!=="")e.textContent=txt;return e;}

  app.appendChild(el("div","role","Ród \u00B7 protoplasta: "+f.zalozyciel));
  app.appendChild(el("h1","",f.nazwisko));
  app.appendChild(el("div","stat","W bazie: ok. "+f.liczba+" os."));

  app.appendChild(el("h2","","O rodzie"));
  var box=el("div","lead");
  f.opis.forEach(function(t){box.appendChild(el("p","",t));});
  app.appendChild(box);

  if(f.id==="stelmaszewski"){var back=document.getElementById("backLink");if(back)back.href="index.html#stelmaszewscy";}
  app.appendChild(el("h2","","Drzewo potomków (uproszczone)"));
  app.appendChild(el("p","note",f.id==="stelmaszewski"?"Przedstawiono obie żony protoplasty, dzieci z każdego małżeństwa, rodzeństwo kolejnych pokoleń oraz znane małżeństwa rodzeństwa.":"Pokazana jest tylko linia od protoplasty do pradziadka lub prababci. Rodzeństwo jest zwinięte, a liczba przy nim to potomkowie w bazie."));

  var ol=el("ol","chain");
  f.linia.forEach(function(n,k){
    var last=k===f.linia.length-1;
    var proto=n.n===f.zalozyciel||(f.id==="stelmaszewski"&&k===0);
    var li=el("li",(proto?"first ":"")+(last?"last":""));
    li.appendChild(el("div","gen",proto?"Protoplasta":(last?"Pokolenie "+(k+1)+" \u00B7 linia rodzinna":"Pokolenie "+(k+1))));
    li.appendChild(el("span","nm",n.n));
    if(n.d)li.appendChild(el("span","d",n.d));
    if(n.m)li.appendChild(el("span","m",n.m));
    if(n.malzenstwa&&n.malzenstwa.length){
      var marriages=el("div","marriages");
      n.malzenstwa.forEach(function(m,mi){
        var card=el("section","marriage-card");
        card.style.setProperty("--marriage-hue",String([38,12,78,350,48,22][mi%6]));
        card.appendChild(el("div","marriage-title","Małżonek "+(mi+1)+": "+m.z));
        if(m.w||m.zd)card.appendChild(el("span","marriage-meta",[m.w?"ślub: "+m.w:"",m.zd||""].filter(Boolean).join(" · ")));
        if(m.dzieci&&m.dzieci.length){
          var children=el("ul","marriage-children");
          m.dzieci.forEach(function(ch){children.appendChild(el("li","",ch));});
          card.appendChild(children);
        }
        marriages.appendChild(card);
      });
      li.appendChild(marriages);
    }else if(n.z)li.appendChild(el("span","z",sp(n.z,n.w,n.zd)));
    if(n.r&&n.r.length&&!n.ukryjR){
      var det=el("details"),sum=el("summary","","Rodzeństwo ("+n.r.length+")");
      det.appendChild(sum);
      var ul=el("ul","sib");
      n.r.forEach(function(s){
        var siblingClass=Number.isInteger(s[4])?"marriage-mark":"";
        var sli=el("li",siblingClass,s[0]+(s[1]?" ("+s[1]+")":""));
        if(Number.isInteger(s[4]))sli.style.setProperty("--marriage-hue",String([38,12,78,350,48,22][s[4]%6]));
        if(s[2]>0)sli.appendChild(el("span","c","+"+s[2]+" potomków"));
        (s[3]||[]).forEach(function(m){sli.appendChild(el("span","sp",sp(m[0],m[1],m[2])));});
        (f.boczne||[]).forEach(function(b){if(b.rodzic===s[0]){var bl=el("a","sp","zobacz dzieci \u2193");bl.href="#"+b.id;sli.appendChild(bl);}});
        ul.appendChild(sli);
      });
      det.appendChild(ul);li.appendChild(det);
    }
    if(last){
      var o=(window.OSOBY||[]).find(function(x){return x.id===f.osoba;});
      var a=el("a","go",(o?o.rola+": ":"")+"strona osoby \u2192");
      a.href="osoba.html?id="+encodeURIComponent(f.osoba);
      li.appendChild(a);
    }
    ol.appendChild(li);
  });
  app.appendChild(ol);
  (f.boczne||[]).forEach(function(b){
    var h=el("h2","",b.tytul);h.id=b.id;app.appendChild(h);
    if(b.opis)app.appendChild(el("p","note",b.opis));
    var grid=el("div","stel-branch");
    b.dzieci.forEach(function(c){
      var card=el(c.linia?"a":"div","stel-child");
      if(c.linia)card.href="osoba.html?id="+encodeURIComponent(f.osoba);
      card.appendChild(el("strong","",c.n));
      if(c.d)card.appendChild(el("small","",c.d));
      (c.m||[]).forEach(function(m){card.appendChild(el("span","stel-spouse",sp(m[0],m[1],m[2])));});
      if(c.p)card.appendChild(el("span","stel-status","+"+c.p+" potomków"));
      if(c.linia)card.appendChild(el("span","stel-spouse","Linia rodzinna: strona osoby \u2192"));
      grid.appendChild(card);
    });
    app.appendChild(grid);
  });
  if(f.dzieci){app.appendChild(el("h2","","Dzieci Jana i Ewy"));
    app.appendChild(el("p","note","Kafelki dzieci zachowują układ i treść skrótową znane z dotychczasowej sekcji na stronie głównej."));
    var branch=el("div","stel-branch");branch.id="stel-tree";app.appendChild(branch);
    var sc=document.createElement("script");sc.src="dane-2.js?v=20261215-7";sc.onload=function(){(window.STELMASZEWSCY||[]).forEach(function(p){var a=el("a","stel-child");a.href="osoba-2.html?id="+encodeURIComponent(p.id);a.appendChild(el("strong","",p.imie));if(p.daty)a.appendChild(el("small","",p.daty));if(p.krotko)a.appendChild(el("em","",p.krotko));if(p.malzonek)a.appendChild(el("span","stel-spouse","Małżonek: "+p.malzonek.imie));a.appendChild(el("span","stel-status",p.dzieci&&p.dzieci.length?"Karta rodzinna":"Otwórz kartę osoby"));branch.appendChild(a);});};document.body.appendChild(sc);
  }

  var inne=RODZINY.filter(function(x){return x.osoba===f.osoba&&x.id!==f.id;});
  var mp=(window.MIEJSCA||[]).filter(function(m){return (m.osoby||[]).indexOf(f.osoba)>-1;});
  if(inne.length||mp.length){
    app.appendChild(el("h2","","Powiązania"));
    var os=(window.OSOBY||[]).find(function(x){return x.id===f.osoba;});
    function lista(label,items){
      var p=el("p","",label+" ");
      items.forEach(function(x,k){
        var a=el("a","",x.t);a.href=x.h;
        if(k)p.appendChild(document.createTextNode(", "));
        p.appendChild(a);
      });
      app.appendChild(p);
    }
    if(inne.length)lista("Inne rody prowadzące do tej samej osoby"+(os?" ("+os.imie+")":"")+":",inne.map(function(x){return {t:x.nazwisko,h:"rodzina.html?id="+encodeURIComponent(x.id)};}));
    if(mp.length)lista("Miejsca na mapie:",mp.map(function(m){return {t:m.nazwa,h:"index.html#miejsce-"+m.id};}));
  }

  if(f.id!=="stelmaszewski"){
    var navRody=RODZINY.filter(function(x){return x.id!=="stelmaszewski";});
    var ni=navRody.findIndex(function(x){return x.id===f.id;});
    if(ni>=0&&navRody.length>1){
      var prev=navRody[(ni+navRody.length-1)%navRody.length],next=navRody[(ni+1)%navRody.length];
      var nav=el("div","nav");
      var a1=el("a","","\u2190 "+prev.nazwisko);a1.href="rodzina.html?id="+encodeURIComponent(prev.id);
      var a2=el("a","",next.nazwisko+" \u2192");a2.href="rodzina.html?id="+encodeURIComponent(next.id);
      nav.appendChild(a1);nav.appendChild(a2);app.appendChild(nav);
    }
  }
})();

window.addEventListener("beforeprint",function(){document.querySelectorAll("details").forEach(function(d){d.open=false;});});
