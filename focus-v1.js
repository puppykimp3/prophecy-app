(()=>{
 const root=document.createElement('div');
 document.body.append(root);
 const ui=root.attachShadow({mode:'open'});
 ui.innerHTML=`<style>
 button,dialog{font:15px system-ui;color:#fafafa;background:#19191c;border:1px solid #434349;border-radius:15px;padding:12px}
 button{cursor:pointer}#open{position:fixed;right:0;top:42%;z-index:20;border-radius:16px 0 0 16px;font-size:12px;padding:11px 6px}
 dialog{width:min(330px,82vw);max-height:75dvh;overflow:auto;padding:20px;line-height:1.6}
 dialog::backdrop{background:#000a}#close{float:right;padding:5px 10px}h2{margin:0}
 strong{display:block;font-size:32px;font-variant-numeric:tabular-nums}
 summary{cursor:pointer;padding:10px 0}p,details{font-size:14px;color:#ceced4}
 #start{background:#dbfbc7;color:#172515;width:100%;font-weight:bold}
 </style><button id="open">집중</button>
 <dialog aria-label="집중 모드"><button id="close">닫기</button><h2>집중 모드</h2>
 <p>평일 16:00–18:15 · 21:10–22:00<br>기기 현지 시각 기준</p>
 <strong id="clock"></strong><p id="task"></p>
 <button id="start"></button><p id="note"></p>
 <details><summary>아이폰 앱 제한 설정</summary>
 설정 → 스크린 타임 → 앱 및 웹 사이트 활동을 켜세요. 항상 허용에서 전화와 필수 앱을 확인하고 다운타임에서 요일별로 월~금 16:00–18:15를 설정하세요. 차단 옵션이 보이면 켜세요. 두 번째 구간은 직접 다운타임을 켜고 22시에 꺼 주세요. 촬영 후 휴대폰을 다른 방에 두세요. 예언은 아이폰의 차단 상태를 확인하거나 변경하지 않습니다.</details>
 <details><summary>PC 웹사이트 제한 설정</summary>
 예언 전용 확장 프로그램 설치 후 이 페이지에서 확장 버튼을 눌러 허용 사이트를 지정하세요. 확장에서 평일 자동 차단을 켜야 작동합니다. 이미 열린 페이지와 다른 프로그램에는 적용되지 않습니다. 긴급 해제는 확장 메뉴에서 가능합니다.</details>
 </dialog>`;
 const el=id=>ui.getElementById(id), key='creator.focus.until.v1';
 function render(){
  const d=new Date(), m=d.getHours()*60+d.getMinutes(), day=d.getDay();
  const slot=day>0&&day<6 && (m>=960&&m<1095?1095:m>=1270&&m<1320?1320:0);
  const end=slot?new Date(d).setHours(0,slot,0,0):0;
  const left=Math.max(0,Math.ceil((Math.max(end,Number(localStorage.getItem(key))||0)-d)/1000));
  const stamp=[Math.floor(left/60),left%60].map(v=>String(v).padStart(2,'0')).join(':');
  el('clock').textContent=left?stamp:'준비 완료';
  el('open').textContent=left?stamp:'집중';
  el('task').textContent=slot===1095?(m<985?'레퍼런스 한 편에서 적용할 점 하나 적기':['','기획안과 도입 문구 3개','구현 과정 녹화','전체 가편집','18시까지 릴스 게시','다음 편 개선점 기록'][day]):slot?(m<1310?'오늘 작업물 보완':'결과물과 다음 행동 기록'):'한 가지 작업만 정하고 시작하세요.';
  el('start').hidden=!!slot;
  el('start').textContent=left?'개인 타이머 종료':'25분 타이머 시작';
  el('note').textContent=slot?'정규 집중 시간입니다. 창을 닫아도 남은 시간이 유지됩니다.':'개인 타이머는 이 기기에서만 작동하며 웹사이트를 차단하지 않습니다.';
  el('start').onclick=()=>{localStorage.setItem(key,String(left?0:Date.now()+1500000));render()};
 }
 el('open').onclick=()=>{render();el('close').parentNode.showModal()};
 el('close').onclick=()=>el('close').parentNode.close();
 render();setInterval(render,1000);
})();