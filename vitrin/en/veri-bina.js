/* Kahyon vitrin · İngilizce veri: dijital ofis binası metinleri. Yapı ../bina.js içindeki Türkçe tablolarla aynıdır (S, K, KISA, LB, SCN, TON, U). */
window.KV_EN=window.KV_EN||{};
window.KV_EN.bina=(function(){
var S={c:['c','Working'],b:['','Waiting'],k:['k','Your decision needed']};
var K=[
 {ad:'Specialist desks',ne:'The floor where the file is prepared. Each desk does a single job and records what it did.',m:[
  ['Document intake','c','Receives the incoming document, checks its type and what is missing, and opens the file.'],
  ['Reading','c','Reads the fields in the document and notes which page each field was taken from.'],
  ['Comparison','b','Compares what was read with an independent source; if there is a mismatch, it stops the file.'],
  ['Record','c','Enters the checked information into the record.']]},
 {ad:'Review and team management desks',ne:'The floor where the prepared work is checked by someone other than the person who prepared it, and where teams are managed.',m:[
  ['Independent review','c','Checks the prepared work again from the start, separately from the desk that prepared it.'],
  ['Team management desk','b','Balances the team\'s daily work and follows up the correction of a file that has been stopped.']]},
 {ad:'Line and unit management desks',ne:'The floor with the management desks of the units and of the line. Stuck work comes up here.',m:[
  ['Unit management desk','c','Is responsible for its unit; looks at a stuck file if the desk and the team management desk cannot resolve it.'],
  ['Line coordination desk','c','Watches whether files on the line move on to the next desk; flags work left without an owner and moves it to the right desk.'],
  ['Line management desk','b','Is responsible for the line; makes capacity and resource decisions.']]},
 {ad:'Senior management',ne:'The floor where exceptional matters are assessed. These desks prepare recommendations; the final decision stays with you.',m:[
  ['Daily coordination desk','c','Runs daily coordination; connects the work of the line managers.'],
  ['Planning and capacity desk','c','Balances the workload between teams and takes exceptional files up.'],
  ['General oversight and risk desk','k','Assesses risky and exceptional matters and presents them to you as recommendations; it does not make the decision itself.']]},
 {ad:'Independent Audit',ne:'A separately marked section on the top floor of the main building. It reports to the founders and audits everyone, the General oversight and risk desk included; it reports its findings directly to the founders.',m:[
  ['Chief auditor','c','Heads the audit; reports an important finding directly to the founders.'],
  ['Senior auditors','b','Carry out independent checks on money, documents and authority.'],
  ['Audit desks','c','Scan delay, flow and quality records and collect findings.']]},
 {ad:'Customer company',firm:1,ne:'Documents come from here, and decisions are made here.',m:[]}
];
var KISA=[['Intake','Reading','Comparison','Record'],['Independent review','Team mgmt'],['Unit mgmt','Line coord.','Line mgmt'],['Daily coord.','Planning','Oversight, risk'],['Chief auditor','Senior auditors','Audit desks'],[]];
var LB={FIRMA:'Company',KABUL:'Floor 1 · Intake',OKUMA:'Floor 1 · Reading',KARS:'Floor 1 · Comparison',KAYIT:'Floor 1 · Record',KONTROL:'Floor 2 · Independent review',HAT:'Floor 3 · Line coordination',RISK:'Floor 4 · Oversight and risk',DEN0:'Audit · Chief auditor',DEN1:'Audit · Senior auditors',DEN2:'Audit · Audit desks'};
var SCN=[
 {ad:'Clean delivery',kis:'Clean',ton:'g',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'The delivery note and weighbridge slip arrive from your company; the intake desk opens the file.',c:'file opened · the delivery note says 50 cartons',x:'Delivery note: 50 cartons'},
  {f:'KABUL',to:'OKUMA',t:'Document is read',d:'The reading desk reads the fields and notes which page each field was taken from.',c:'fields and page evidence',x:'Read with page evidence'},
  {f:'OKUMA',to:'KARS',t:'Three sources agree',d:'Order 50, delivery note 50, count 50 cartons: no difference.',c:'comparison table · no difference',x:'50 / 50 / 50 cartons',cmp:1,bd:'Equal'},
  {f:'KARS',to:'KONTROL',t:'Independent review approves',d:'A desk separate from the preparer counts the same documents again from the start and approves.',c:'independent review record · approved',x:'Approved'},
  {f:'KONTROL',to:'HAT',t:'Quality gate',d:'The file is complete, with evidence attached: it passes the gate.',c:'passed the gate · evidence attached',x:'Evidence complete'},
  {f:'HAT',to:'FIRMA',t:'File closes',d:'The file closes; your company is told “delivery recorded”. No decision is needed.',c:'delivery recorded · no decision needed',x:'Delivery recorded',fm:'ok'}]},
 {ad:'Missing cartons',kis:'Cartons',ton:'r',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'The delivery note and weighbridge slip arrive from your company; the intake desk opens the file.',c:'file opened · the delivery note says 48 cartons',x:'Delivery note: 48 cartons'},
  {f:'KABUL',to:'OKUMA',t:'Document is read',d:'The reading desk reads the fields and notes which page each field was taken from.',c:'fields and page evidence',x:'Read with page evidence'},
  {f:'OKUMA',to:'KARS',t:'Difference found',d:'Order 50, delivery note 48, count 46 cartons: the difference is flagged in red.',c:'comparison table · 2 cartons missing',x:'50 / 48 / 46 cartons',cmp:1,bd:'−2',st:'r'},
  {f:'KARS',to:'KONTROL',t:'Checked by a separate pair of eyes',d:'A desk independent of the preparer counts the same documents again from the start and confirms the difference.',c:'independent review record · difference confirmed',x:'Difference confirmed',st:'r'},
  {f:'KONTROL',to:'HAT',t:'Quality gate',d:'Is the file complete, is the evidence attached? If so, it passes the gate; if not, it goes back.',c:'passed the gate · evidence attached',x:'Evidence complete',st:'r'},
  {f:'HAT',to:'RISK',t:'Recommendation prepared',d:'A recommendation is prepared (“ask the supplier for a correction invoice or a shortage record for 2 cartons”) together with a draft record.',c:'recommendation + draft record',x:'Recommendation ready',st:'r'},
  {f:'RISK',to:'FIRMA',t:'You decide',d:'The file returns to you with the recommendation; whether to accept, return or write to the supplier is your decision.',c:'you decide · Independent Audit samples afterwards and does not touch the file',x:'You decide',st:'y',fm:'star'}]},
 {ad:'Missing document',kis:'Document',ton:'y',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'The delivery note arrives from your company; the weighbridge slip is not attached.',c:'file opened · weighbridge slip missing',x:'No weighbridge slip',st:'y'},
  {f:'KABUL',to:'KABUL',t:'File is put on hold',d:'The file moves to “waiting for the company”; the missing document is not guessed.',c:'status: waiting for the company',x:'Waiting for the company',st:'y'},
  {f:'KABUL',to:'FIRMA',t:'One request to the company',d:'One clear request goes to your company: the weighbridge slip is needed, because the number of cartons cannot be verified without it.',c:'request: weighbridge slip (with the reason)',x:'Weighbridge slip requested',st:'y',fm:'ask'},
  {f:'FIRMA',to:'KABUL',t:'Document arrives',d:'Your company sends the weighbridge slip; the file continues from where it stopped.',c:'file reopened · missing item complete',x:'Weighbridge slip received'},
  {f:'KABUL',to:'KARS',t:'Read and compared',d:'The documents are read; order, delivery note and count are put side by side: no difference.',c:'comparison table · no difference',x:'50 / 50 / 50 cartons',cmp:1,bd:'Equal'},
  {f:'KARS',to:'KONTROL',t:'Flow continues',d:'Independent review approves; the file goes through the normal flow to the quality gate.',c:'independent review record · approved',x:'Approved'}]},
 {ad:'Unreadable document',kis:'Reading',ton:'r',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'A photo of the delivery note arrives from your company; the intake desk opens the file.',c:'file opened · photo of the delivery note',x:'Photo of delivery note'},
  {f:'KABUL',to:'OKUMA',t:'Document cannot be read',d:'The photo is blurred and the second page is missing: the reading desk says “unreadable” and does not guess.',c:'unreadable · no field filled in',x:'Unreadable',bd:'?',st:'r'},
  {f:'OKUMA',to:'OKUMA',t:'File waits',d:'The file moves to “waiting for the company”; recording and comparison do not start.',c:'status: waiting for the company',x:'Waiting for the company',st:'y'},
  {f:'OKUMA',to:'FIRMA',t:'A new photo is requested',d:'A clear request goes to your company: both pages of the delivery note to be photographed again, flat and well lit.',c:'request: photograph the delivery note again',x:'New photo requested',st:'y',fm:'ask'},
  {f:'FIRMA',to:'OKUMA',t:'A clear photo arrives',d:'The new photo arrives; the fields are read and each field is entered with its page evidence.',c:'fields and page evidence',x:'Read'},
  {f:'OKUMA',to:'KARS',t:'Flow continues',d:'The comparison is made; if there is no difference, the file moves on to independent review.',c:'comparison table · no difference',x:'50 / 50 / 50 cartons',cmp:1,bd:'Equal'}]},
 {ad:'Audit sampling',kis:'Audit',ton:'g',steps:[
  {f:'FIRMA',to:'KAYIT',t:'A closed delivery',d:'An earlier delivery from your company that closed cleanly sits at the record desk.',c:'closed file · no decision had been needed',x:'Closed file'},
  {f:'KAYIT',to:'DEN2',t:'A sample is chosen',d:'The audit desks choose a sample from among the closed files; they do not touch the file, they read a copy.',c:'sampling record',x:'Taken into the sample'},
  {f:'DEN2',to:'DEN1',t:'Checked again from scratch',d:'The senior auditors compare order, delivery note and count again, independently of the preparer.',c:'audit comparison',x:'50 / 50 / 50 cartons',cmp:1,bd:'Equal'},
  {f:'DEN1',to:'DEN0',t:'Consistent',d:'The three sources are consistent; no finding. The chief auditor confirms the result.',c:'no finding',x:'Consistent'},
  {f:'DEN0',to:'DEN0',t:'Entered in the record',d:'The result is written to the audit record; the founders can see it.',c:'audit record · consistent',x:'Recorded'},
  {f:'DEN0',to:'FIRMA',t:'Your company is informed',d:'Your company is told “the delivery also passed independent review”; nothing is expected from you.',c:'information · no action needed',x:'Passed audit too',fm:'ok'}]}
];
var U={esit:'Equal',firma:'COMPANY',denetim:'AUDIT',kat:'Floor ',denT:'Audit',pickT:'Choose a floor',pickD:'Tap a floor, the Audit section or the company. The desks open here.',
 firmT:'Customer company',firmD:'Documents come from here, and decisions are made here. When a file is ready, it returns here with a recommendation.',
 karar:'You decide',kararF:'Above all the floors and the Audit section are the founders, that is, people.',kararD:'The digital office prepares the work and presents it to you; the decision on money, signature and anything sent outside is always made by a person.',
 scn:'Scenario ',stepAria:function(n){return 'Step '+n+': '},out:'Output: ',next:'Next step',modes:['Floors','Journey of a file'],
 srDen:'Independent Audit section, on the top floor of the main building',srFirm:'Customer company building, the neighbouring building',
 srT1a:'Journey of a file, five scenarios; each starts at the company and returns to it: ',srT1b:'. In a clean delivery no decision is needed; for missing cartons, a missing document and an unreadable document, a single clear request or a decision goes to the company; Independent Audit checks afterwards by sampling. The numbers are illustrative.',
 srT2:'The window lights follow Türkiye time: the company on weekdays from 08:30 to 18:30, and at night only the desks that are working in the office. The display is illustrative.'};
return {S:S,K:K,KISA:KISA,LB:LB,SCN:SCN,U:U,TON:{g:'on track',y:'waiting',r:'problem'}};
})();
