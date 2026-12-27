(function(){
var key="illinois-home-tools-theme", root=document.documentElement;
var media=window.matchMedia("(prefers-color-scheme: dark)");
var stored=null;
try{stored=localStorage.getItem(key);}catch(e){}
function apply(t){
 root.setAttribute("data-theme",t);
 var b=document.getElementById("theme-toggle");
 if(b){b.setAttribute("aria-pressed",t==="dark"?"true":"false");b.textContent=t==="dark"?"Light mode":"Dark mode";b.setAttribute("aria-label",t==="dark"?"Light mode":"Dark mode");}
}
apply(stored==="dark"||stored==="light"?stored:(media.matches?"dark":"light"));
document.addEventListener("DOMContentLoaded",function(){
 apply(root.getAttribute("data-theme"));
 var b=document.getElementById("theme-toggle");
 if(b)b.addEventListener("click",function(){
  var next=root.getAttribute("data-theme")==="dark"?"light":"dark";
  stored=next;apply(next);
  try{localStorage.setItem(key,next);}catch(e){}
 });
});
if(media.addEventListener)media.addEventListener("change",function(e){
 if(stored!=="dark"&&stored!=="light")apply(e.matches?"dark":"light");
});
})();
