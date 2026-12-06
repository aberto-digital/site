(function(){
  var WA='https://wa.me/5511991233627?text=';
  var NOME=document.body.getAttribute('data-nicho')||'';
  document.querySelectorAll('a.wa').forEach(function(a){
    a.href=WA+encodeURIComponent(a.getAttribute('data-msg')||('Oi! Vim pela página de '+NOME+' da abertodigital.'));
    a.target='_blank';a.rel='noopener';
  });
  var ped=document.getElementById('ped'),pf=document.getElementById('pedf'),ult=null;
  var URL_DEMO=document.body.getAttribute('data-demo');
  function abre(e){if(!ped||!URL_DEMO)return;ult=document.activeElement;if(!pf.src||pf.getAttribute('src')!==URL_DEMO)pf.src=URL_DEMO;ped.hidden=false;document.body.style.overflow='hidden';ped.querySelector('.x').focus();if(e)e.preventDefault()}
  function fecha(){if(!ped)return;ped.hidden=true;document.body.style.overflow='';if(ult)ult.focus()}
  document.querySelectorAll('[data-demo-abre]').forEach(function(b){b.addEventListener('click',abre)});
  if(ped){ped.addEventListener('click',function(e){if(e.target===ped||e.target.hasAttribute('data-px'))fecha()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ped.hidden)fecha()})}
  var cf=document.getElementById('cFat');
  if(cf){
    var f=function(v){return 'R$ '+Math.round(v).toLocaleString('pt-BR')};
    var calc=function(){
      var fat=+document.getElementById('cFat').value||0,tx=+document.getElementById('cTx').value||0,pg=+document.getElementById('cPg').value||0,mens=+document.getElementById('cMens').value||0,sh=(+document.getElementById('cShare').value||0)/100;
      // cenário: parte do faturamento (sh) migra para o canal próprio
      var antes=fat*tx/100;
      var depois=fat*(1-sh)*tx/100+fat*sh*pg/100+mens;
      document.getElementById('oAntes').textContent=f(antes);
      document.getElementById('oDepois').textContent=f(depois);
      var eco=antes-depois;
      document.getElementById('oEco').textContent=(eco>=0?f(eco):'Sem economia')+(eco>=0?' por mês':'');
      document.getElementById('oAno').textContent=eco>=0?'≈ '+f(eco*12)+' por ano no seu bolso':'Aumente a parte de pedidos diretos ou confira a taxa do seu contrato.';
    };
    document.querySelectorAll('.conta input').forEach(function(i){i.addEventListener('input',calc)});calc();
  }
})();
