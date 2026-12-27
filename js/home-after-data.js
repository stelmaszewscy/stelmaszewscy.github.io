(function(){
  var oak=document.getElementById("oak"),list=document.getElementById("oakList");
  RODZINY.filter(function(f){return f.id!=="stelmaszewski";}).forEach(function(f){
    var url="rodzina.html?id="+encodeURIComponent(f.id);
    var a=document.createElement("a");a.className="oak-btn";a.href=url;a.textContent=f.nazwisko;
    a.style.left=f.poz[0]+"%";a.style.top=f.poz[1]+"%";a.title="Ród "+f.nazwisko;
    oak.appendChild(a);
    var b=document.createElement("a");b.href=url;b.textContent=f.nazwisko;list.appendChild(b);
  });
})();

(function(){
  var root=document.getElementById("schemat");
  if(!root||!window.OSOBY)return;
  var DRZEWO={n:"Adam Stelmaszewski",adam:true,k:[
    {n:"Tata",anon:true,k:[
      {n:"Franciszek Stelmaszewski",d:"1915-1980",k:[{o:"jan-stelmaszewski"},{o:"ewa-biernacka"}]},
      {n:"Maria Teresa Swiniarska",d:"1929-2018",k:[{o:"jan-medard-swiniarski"},{o:"stanislawa-kasprowicz"}]}]},
    {n:"Mama",anon:true,k:[
      {n:"Wiktor Czajka",d:"1928-2020",k:[{o:"stanislaw-czajka"},{o:"teodozja-czapiewska"}]},
      {n:"Halina Kiełczyńska-Czajka",d:"1927-2020",k:[{o:"jan-kielczynski"},{o:"stanislawa-jasinska"}]}]}]};
  function txt(n,d){var f=document.createDocumentFragment(),s=document.createElement("span");
    s.textContent=n;f.appendChild(s);
    if(d){var sm=document.createElement("small");sm.textContent=d;f.appendChild(sm);}return f;}
  function node(x){
    var li=document.createElement("li"),box;
    if(x.o){
      var p=OSOBY.find(function(y){return y.id===x.o;});
      box=document.createElement("a");box.href="osoba.html?id="+encodeURIComponent(x.o);
      box.className="sbox link";box.title=p.rola+": "+p.imie;box.appendChild(txt(p.imie,p.daty));
    }else{
      box=document.createElement("span");
      box.className="sbox"+(x.anon?" anon":"")+(x.adam?" adam":"");box.appendChild(txt(x.n,x.d));
    }
    li.appendChild(box);
    if(x.k){var ul=document.createElement("ul");x.k.forEach(function(c){ul.appendChild(node(c));});li.appendChild(ul);}
    return li;
  }
  var ul=document.createElement("ul");ul.appendChild(node(DRZEWO));root.appendChild(ul);
})();

(function(){
  var box=document.getElementById("schematBox");
  if(!box)return;
  if(window.matchMedia("(min-width:700px)").matches)box.open=true;
  window.addEventListener("beforeprint",function(){box.open=true;});
})();
