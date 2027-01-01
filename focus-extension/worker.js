function slot(d){
 const m=d.getHours()*60+d.getMinutes();
 if(d.getDay()===0||d.getDay()===6)return 0;
 const end=m>=960&&m<1095?1095:m>=1270&&m<1320?1320:0;
 return end?new Date(d).setHours(0,end,0,0):0;
}
async function sync(action){
 const state=await chrome.storage.local.get(['enabled','hosts','skip']);
 const end=slot(new Date());
 if(action?.type==='save'){
  if(!Array.isArray(action.hosts)||!action.hosts.length)throw Error('허용할 사이트가 필요합니다.');
  Object.assign(state,{enabled:true,hosts:action.hosts,skip:0});
 }
 if(action?.type==='off')state.enabled=false;
 if(action?.type==='skip')state.skip=end;
 const active=!!(state.enabled&&end&&state.skip!==end);
 const addRules=active?[{id:1,priority:1,action:{type:'block'},condition:{regexFilter:'^https?://',resourceTypes:['main_frame'],excludedRequestDomains:state.hosts}}]:[];
 await chrome.declarativeNetRequest.updateSessionRules({removeRuleIds:[1],addRules});
 if(action)await chrome.storage.local.set(state);
 await chrome.action.setBadgeText({text:active?'ON':''});
 return {...state,active};
}
let queue=Promise.resolve();
function refresh(action){
 queue=queue.catch(()=>{}).then(()=>sync(action));
 return queue;
}
function boot(){
 chrome.alarms.create('clock',{when:Math.ceil(Date.now()/60000)*60000,periodInMinutes:1});
 refresh();
}
chrome.runtime.onInstalled.addListener(boot);
chrome.runtime.onStartup.addListener(boot);
chrome.alarms.onAlarm.addListener(()=>refresh());
chrome.runtime.onMessage.addListener((a,s,send)=>{
 refresh(a).then(send,e=>send({error:e.message}));
 return true;
});