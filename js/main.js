document.addEventListener('DOMContentLoaded',function(){
  var year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();
  document.querySelectorAll('.year').forEach(function(node){node.textContent=new Date().getFullYear();});
  var nav=document.getElementById('mainNav');
  if(nav){nav.querySelectorAll('a[href^="#"]').forEach(function(link){link.addEventListener('click',function(){if(window.bootstrap&&window.innerWidth<992){var instance=bootstrap.Collapse.getInstance(nav);if(instance)instance.hide();}});});}
});
