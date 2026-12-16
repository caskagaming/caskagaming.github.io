// Dil seçimi: önce ziyaretçinin seçimi, yoksa tarayıcının dili.
(function(){
  var k=document.documentElement,s=null;
  try{s=localStorage.getItem('dil')}catch(e){}
  function sec(d){
    k.dataset.dil=d;k.lang=d;
    document.querySelectorAll('.dil button').forEach(function(b){b.setAttribute('aria-pressed',b.value===d)});
    document.querySelectorAll('video').forEach(function(v){if(v.dataset.d!==d)v.pause()});
    var t=document.querySelector('title');if(t&&t.dataset[d])document.title=t.dataset[d];
  }
  var d=s||((navigator.language||'tr').toLowerCase().indexOf('tr')===0?'tr':'en');
  k.dataset.dil=d;
  document.addEventListener('DOMContentLoaded',function(){
    sec(d);
    document.querySelectorAll('.dil button').forEach(function(b){b.addEventListener('click',function(){
      sec(b.value);try{localStorage.setItem('dil',b.value)}catch(e){}
    })});
  });
})();
