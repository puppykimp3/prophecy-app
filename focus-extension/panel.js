const el=id=>document.getElementById(id);
async function update(action){
 const s=await chrome.runtime.sendMessage(action);
 if(s.error){el('status').textContent=s.error;return}
 el('status').textContent=s.active?'차단 중':s.enabled?'자동 차단 대기':'차단 꺼짐';
 el('list').value=(s.hosts||[]).join('\n');
 el('skip').disabled=!s.active;
}
el('save').onclick=async()=>{
 try{
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  const [check]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>Array.from(document.scripts).some(s=>s.src===new URL('focus-v1.js',location.href).href)?location.hostname:''});
  if(!check.result)throw Error();
  const hosts=el('list').value.trim().split(/\s+/).filter(Boolean).map(v=>new URL(/^https?:\/\//i.test(v)?v:'https://'+v).hostname);
  if(hosts.some(h=>!h.includes('.')||!h.match(/^[a-z0-9.-]+$/)))throw Error();
  await update({type:'save',hosts:[...new Set([check.result,...hosts])]});
 }catch{el('status').textContent='예언 웹 탭과 입력한 도메인을 확인하세요.'}
};
el('skip').onclick=()=>update({type:'skip'});
el('off').onclick=()=>{if(confirm('이후 구간도 모두 끌까요?'))update({type:'off'})};
update({type:'status'});