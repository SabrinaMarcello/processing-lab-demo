'use strict';
/* SCORM 1.2 adapter. Standalone GitHub Pages uses browser storage instead. */
window.Tracking = (()=>{
  let api=null,connected=false,finished=false,started=Date.now(),optionalWarning=false;
  const key=LAB.id+':'+location.pathname.replace(/index\.html$/,'');
  function warning(text){const el=document.getElementById('save-warning');el.hidden=false;el.textContent=text;}
  function findAPI(win){for(let i=0;win&&i<25;i++){try{if(win.API)return win.API;if(win.parent===win)break;win=win.parent;}catch(_){break;}}return null;}
  function invoke(method,...args){try{return api[method](...args);}catch(_){return null;}}
  function set(k,v,optional=false){if(!connected||finished)return false;const ok=String(invoke('LMSSetValue',k,String(v)))==='true';if(!ok){if(optional)optionalWarning=true;else warning('The LMS did not accept a progress update. Keep this window open and contact your LMS administrator; your result may not be recorded.');}return ok;}
  function get(k){return connected?String(invoke('LMSGetValue',k)??''):'';}
  function commit(){if(connected&&!finished&&String(invoke('LMSCommit',''))!=='true')warning('The LMS could not confirm saving. Keep this window open; your result may not be recorded.');}
  function time(ms){const s=Math.floor(ms/1000);return String(Math.floor(s/3600)).padStart(4,'0')+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+'.00';}
  function init(){
    api=findAPI(window);if(!api){try{api=findAPI(window.opener);}catch(_){}}
    if(api){connected=String(invoke('LMSInitialize',''))==='true';if(!connected)warning('An LMS was found, but the connection failed. Progress cannot be recorded. Reopen the course from the LMS before continuing.');}
    document.getElementById('tracking-mode').textContent=connected?'LMS connected · SCORM 1.2':api?'LMS connection failed':'Browser demo · progress saved on this device';
    try{if(api){if(!connected)return null;const entry=get('cmi.core.entry');return entry==='ab-initio'?null:JSON.parse(get('cmi.suspend_data')||'null');}return JSON.parse(localStorage.getItem(key)||'null');}catch(_){return null;}
  }
  function save(state){
    const json=JSON.stringify(state);
    if(api){if(!connected)return;
      if(json.length>4096){warning('This session exceeded the SCORM 1.2 resume-data limit. Keep the course open and export your result.');return;}
      set('cmi.suspend_data',json);set('cmi.core.lesson_location',String(state.page));
      const scores=state.attempts.map(a=>a.score),best=scores.length?Math.max(...scores):null;
      set('cmi.core.lesson_status',best>=80?'passed':scores.length?'failed':'incomplete');
      if(best!==null){set('cmi.core.score.min',0);set('cmi.core.score.max',100);set('cmi.core.score.raw',best);}
      set('cmi.core.exit','suspend');set('cmi.core.session_time',time(Date.now()-started));commit();
    }else{try{localStorage.setItem(key,json);}catch(_){warning('Browser storage is unavailable. Your progress works in this open tab but may be lost when you close or reload it.');}}
  }
  function interaction(id,type,response,correct,ok,weight=0){
    if(!connected)return;
    const count=Number(get('cmi.interactions._count'));if(!Number.isInteger(count)||count<0)return;
    const p='cmi.interactions.'+count+'.';
    set(p+'id',id,true);set(p+'type',type,true);set(p+'student_response',response,true);set(p+'correct_responses.0.pattern',correct,true);set(p+'result',ok?'correct':'wrong',true);set(p+'weighting',weight,true);
    const now=new Date();set(p+'time',now.toTimeString().slice(0,8),true);commit();
    if(optionalWarning)warning('The LMS accepted the course connection but did not accept some question-level details. Check the LMS report; overall score and progress are sent separately.');
  }
  function finish(){if(connected&&!finished){set('cmi.core.session_time',time(Date.now()-started));set('cmi.core.exit','suspend');commit();invoke('LMSFinish','');finished=true;}}
  window.addEventListener('pagehide',e=>{if(!e.persisted)finish();});
  return {init,save,interaction,finish,warning,isLMS:()=>!!api,key};
})();
