
"use strict";
var TEXTS={
 easy:["the quick brown fox jumps over the lazy dog","we type fast when we practice every single day","a calm mind and steady hands win the race","sun and rain make the green fields grow tall"],
 medium:["Typing speed grows with daily practice, patience, and a relaxed posture at the keyboard.","The river bends around the old town, where markets open before the sun is fully up.","Good software is built in small steps: write, test, fix, and then write a little more."],
 hard:["Order #4821 shipped on 12/03/2026 — total: $1,299.50 (incl. 18% tax)!","function add(a, b) { return a + b; } // 100% tested @v2.0","Email: user_name99@example-mail.com; pass phrase: 7!xQ#29zL"]};
var KEY="tousi108",histData=load(),target="",typed="",startedAt=null,timer=null,finished=true,totalKeys=0,correctKeys=0;
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(s))return s}catch(e){}return[]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(histData))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function renderPrompt(){
 var h="";
 for(var i=0;i<target.length;i++){
  var cls=i<typed.length?(typed[i]===target[i]?"ok":"bad"):(i===typed.length?"cur":"todo");
  h+='<span class="'+cls+'">'+esc(target[i])+"</span>";
 }
 $("prompt").innerHTML=h||'<span class="todo">Press New test to begin.</span>';
}
function stats(){
 var mins=startedAt?(Date.now()-startedAt)/60000:0;
 var correct=0;for(var i=0;i<typed.length;i++)if(typed[i]===target[i])correct++;
 var wpm=mins>0.01?Math.round((correct/5)/mins):0;
 var acc=totalKeys?Math.round(correctKeys/totalKeys*100):100;
 $("wpm").textContent=wpm;$("acc").textContent=acc+"%";$("chars").textContent=typed.length;
 return{wpm:wpm,acc:acc,correct:correct};
}
function finish(reason){
 if(finished)return;finished=true;if(timer)clearInterval(timer);
 var s=stats();
 $("result").innerHTML="<b>Test finished ("+reason+"):</b> "+s.wpm+" WPM · "+s.acc+"% accuracy · "+s.correct+"/"+target.length+" correct characters.";
 histData.push({when:new Date().toLocaleString(),level:$("level").value,wpm:s.wpm,acc:s.acc,chars:typed.length});
 histData=histData.slice(-20);save();renderHistory();
}
function start(){
 var pool=TEXTS[$("level").value]||TEXTS.medium;
 target=pool[Math.floor(Math.random()*pool.length)];
 typed="";startedAt=null;finished=false;totalKeys=0;correctKeys=0;
 $("typing").value="";$("err").textContent="";$("result").textContent="";
 $("timeLeft").textContent=$("duration").value;
 if(timer)clearInterval(timer);
 renderPrompt();stats();
 try{$("typing").focus()}catch(e){}
}
$("typing").addEventListener("input",function(){
 if(finished){$("err").textContent="Press New test first, then type.";$("typing").value="";return}
 var val=$("typing").value;
 if(!startedAt&&val.length){
  startedAt=Date.now();var dur=parseInt($("duration").value,10)||60;
  timer=setInterval(function(){
   var left=dur-Math.floor((Date.now()-startedAt)/1000);
   $("timeLeft").textContent=Math.max(0,left);stats();
   if(left<=0)finish("time up");
  },250);
 }
 if(val.length>typed.length){ // new keystroke(s)
  for(var i=typed.length;i<val.length;i++){totalKeys++;if(val[i]===target[i])correctKeys++}
 }
 typed=val.slice(0,target.length);
 if(val.length>target.length)$("typing").value=typed;
 renderPrompt();stats();
 if(typed.length>=target.length)finish("text completed");
});
$("startBtn").addEventListener("click",start);
$("clearBtn").addEventListener("click",function(){histData=[];save();renderHistory()});
function renderHistory(){
 if(!histData.length){$("history").innerHTML='<p class="empty">No finished tests yet.</p>';return}
 var best=Math.max.apply(null,histData.map(function(h){return h.wpm}));
 $("history").innerHTML="<p>Best: <b>"+best+" WPM</b> · Tests: "+histData.length+"</p><table><tr><th>When</th><th>Level</th><th>WPM</th><th>Accuracy</th><th>Chars</th></tr>"+
  histData.slice().reverse().map(function(h){return "<tr><td>"+esc(h.when)+"</td><td>"+esc(h.level)+"</td><td>"+h.wpm+"</td><td>"+h.acc+"%</td><td>"+h.chars+"</td></tr>"}).join("")+"</table>";
}
renderPrompt();renderHistory();
