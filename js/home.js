// maszyna do pisania
(function(){
  var lines=["Księga rodowa. Zapisy ze źródeł.","Wielkopolska, Mazowsze, ziemia lubawska, Kielecczyzna, Wołyń.","Bez gdybania. Tylko dokumenty."];
  var el=document.getElementById("type"),i=0,j=0,del=false;
  function tick(){
    var s=lines[i];
    el.textContent=s.slice(0,j);
    if(!del&&j<s.length){j++;setTimeout(tick,60);}
    else if(!del){del=true;setTimeout(tick,1600);}
    else if(j>0){j--;setTimeout(tick,25);}
    else{del=false;i=(i+1)%lines.length;setTimeout(tick,300);}
  }
  tick();
})();

// liczniki
document.querySelectorAll("[data-n]").forEach(function(el){
  var end=+el.dataset.n,t=0,step=Math.max(1,Math.ceil(end/60));
  var iv=setInterval(function(){
    t+=step; if(t>=end){t=end;clearInterval(iv);}
    el.textContent=end>=1000?t.toLocaleString("pl-PL")+"+":t;
  },25);
});

// filtr linii — wyszukiwanie w kartach i pełnych danych osób
var q = document.getElementById("q");
var none = document.getElementById("none");

function normalizeSearch(value) {
  return String(value == null ? "" : value)
    .toLocaleLowerCase("pl-PL")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/\s+/g, " ")
    .trim();
}

function filterLines() {
  var grid = document.getElementById("grid");
  if (!grid || !q) return;
  var cards = grid.querySelectorAll(".card");
  var query = normalizeSearch(q.value);
  var shown = 0;

  cards.forEach(function(card) {
    var haystack = normalizeSearch(card.getAttribute("data-search") || card.textContent);
    var matches = !query || haystack.indexOf(query) !== -1;
    card.classList.toggle("hide", !matches);
    if (matches) shown++;
  });

  if (none) none.classList.toggle("hide", shown > 0 || cards.length === 0);
}

if (q) q.addEventListener("input", filterLines);

// wyszukiwanie po rodach i miejscach
var qExtra = document.getElementById("qExtra");
function searchExtra() {
  if (!qExtra || !window.RODZINY || !window.MIEJSCA || !q) return;
  var query = normalizeSearch(q.value);
  if (query.length < 3) { qExtra.classList.add("hide"); qExtra.innerHTML = ""; return; }
  var rody = RODZINY.filter(function(f) {
    if (f.id === "stelmaszewski") return false;
    var t = [f.nazwisko, f.zalozyciel].concat(f.opis || []);
    (f.linia || []).forEach(function(n) {
      t.push(n.n, n.m || "", n.z || "");
      (n.r || []).forEach(function(s) { t.push(s[0]); });
    });
    (f.boczne || []).forEach(function(b) { b.dzieci.forEach(function(c) { t.push(c.n); }); });
    return normalizeSearch(t.join(" ")).indexOf(query) !== -1;
  });
  var miejsca = MIEJSCA.filter(function(m) {
    return normalizeSearch([m.nazwa, m.okres].concat(m.opis || []).join(" ")).indexOf(query) !== -1;
  });
  qExtra.innerHTML = "";
  function block(title, items) {
    if (!items.length) return;
    var h = document.createElement("h4"); h.textContent = title; qExtra.appendChild(h);
    var ul = document.createElement("ul");
    items.forEach(function(it) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = it.href; a.textContent = it.label; li.appendChild(a);
      if (it.note) { var sp = document.createElement("span"); sp.textContent = " \u00B7 " + it.note; li.appendChild(sp); }
      ul.appendChild(li);
    });
    qExtra.appendChild(ul);
  }
  block("Rody (" + rody.length + ")", rody.map(function(f) {
    return { href: "rodzina.html?id=" + encodeURIComponent(f.id), label: f.nazwisko, note: "protoplasta: " + f.zalozyciel };
  }));
  block("Miejsca na mapie (" + miejsca.length + ")", miejsca.map(function(m) {
    return { href: "#miejsce-" + m.id, label: m.nazwa, note: m.okres };
  }));
  qExtra.classList.toggle("hide", !rody.length && !miejsca.length);
}
if (q) q.addEventListener("input", searchExtra);

// data w starym stylu
var m=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
var d=new Date();
document.getElementById("date").textContent="Anno "+d.getFullYear()+", "+d.getDate()+" "+m[d.getMonth()];
document.getElementById("year").textContent=d.getFullYear();

// losowa myśl archiwisty
var facts=[
  "Metryka nie kłamie, ale pisarz bywał zmęczony.",
  "Nazwisko potrafi zmienić pisownię trzy razy w jednym pokoleniu.",
  "Brak wpisu to też informacja.",
  "Dobry przypis jest wart więcej niż piękna legenda.",
  "Granice parafii nie pytały rodzin o zdanie."
];
document.getElementById("fact").textContent="\u201E"+facts[Math.floor(Math.random()*facts.length)]+"\u201D";
  // renderowanie kart osób z dane.js (jeśli #grid jest pusty)
(function(){
  var grid=document.getElementById("grid");
  if(grid && !grid.children.length && window.OSOBY){
    OSOBY.forEach(function(o){
      var a=document.createElement("a");
      a.className="card";
      a.href="osoba.html?id="+encodeURIComponent(o.id);
      a.innerHTML=
        '<div class="where">'+(o.region||o.rola)+'</div>'+
        '<h3>'+o.imie+'</h3>'+
        '<div class="dates">'+o.daty+'</div>'+
        '<p>'+o.krotko+'</p>';
      a.setAttribute("data-search", [
        o.imie, o.daty, o.dp, o.rola, o.region, o.miejsca, o.zawod,
        o.krotko, (o.opis || []).join(" "), (o.zrodla || []).join(" "),
        o.tablica ? Object.keys(o.tablica).map(function(key) {
          return o.tablica[key].join(" ");
        }).join(" ") : ""
      ].join(" "));
      grid.appendChild(a);
    });
    filterLines();
  }
})();

// interaktywna mapa miejsc
(function(){
  if(!window.MIEJSCA) return;
  var layer=document.getElementById("map-pins");
  var panel=document.getElementById("place-panel");
  var pNum=document.getElementById("place-num");
  var pName=document.getElementById("place-name");
  var pPeriod=document.getElementById("place-period");
  var pBody=document.getElementById("place-body");
  var pLinks=document.getElementById("place-links");

  function openPlace(m){
    layer.querySelectorAll(".pin").forEach(function(b){
      b.classList.toggle("active", Number(b.dataset.id)===m.id);
    });
    panel.classList.toggle("gold", Boolean(m.zlota));
    pNum.textContent=m.id;
    pName.textContent=m.nazwa;
    pPeriod.textContent=m.okres ? "\u00B7 "+m.okres : "";

    pBody.innerHTML="";
    if(m.opis && m.opis.length){
      m.opis.forEach(function(txt){
        var p=document.createElement("p");
        p.textContent=txt;
        pBody.appendChild(p);
      });
    }else{
      var empty=document.createElement("p");
      empty.className="place-empty";
      empty.textContent="Karta miejsca gotowa do uzupełnienia w pliku dane.js.";
      pBody.appendChild(empty);
    }

    pLinks.innerHTML="";
    if(m.osoby && m.osoby.length && window.OSOBY){
      var label=document.createElement("span");
      label.textContent="Powiązane karty: ";
      pLinks.appendChild(label);
      m.osoby.forEach(function(oid){
        var os=OSOBY.find(function(x){return x.id===oid;});
        if(os){
          var link=document.createElement("a");
          link.href="osoba.html?id="+encodeURIComponent(os.id);
          link.textContent=os.imie;
          pLinks.appendChild(link);
        }
      });
      pLinks.classList.remove("hide");
    }else{
      pLinks.classList.add("hide");
    }
  }

MIEJSCA.forEach(function(m){
    var btn=document.createElement("button");
    btn.type="button";
    var sideClass=(m.strona==="lewo")?" side-left":"";
    btn.className="pin"+(m.zlota?" gold":"")+sideClass;
    btn.dataset.id=m.id;
    btn.style.left=m.x+"%";
    btn.style.top=m.y+"%";
    btn.innerHTML='<span class="pin-num">'+m.id+'</span><span class="pin-lbl">'+m.nazwa+'</span>';
    btn.addEventListener("click",function(){
      openPlace(m);
      if(history.replaceState) history.replaceState(null,"","#miejsce-"+m.id);
    });
    layer.appendChild(btn);
  });

  function fromHash(isFirst){
    var h=/^#miejsce-(\d+)$/.exec(location.hash);
    var pl=h&&MIEJSCA.find(function(x){return x.id===Number(h[1]);});
    if(pl){
      openPlace(pl);
      var box=document.querySelector(".map-box");
      if(box) box.scrollIntoView({behavior:isFirst?"auto":"smooth",block:"start"});
    }else if(isFirst){
      openPlace(MIEJSCA[0]);
    }
  }
  window.addEventListener("hashchange",function(){fromHash(false);});
  fromHash(true);
})();
