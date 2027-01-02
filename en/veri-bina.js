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
  ['Cross-line coordination desk','c','Takes work that falls between two lines and gets it to the right line.'],
  ['Daily coordination desk','c','Runs the office\'s daily coordination.'],
  ['Planning and capacity desk','c','Balances the workload between teams and takes exceptional files up.'],
  ['General oversight and risk desk','k','Assesses risky and exceptional matters and presents them to you as recommendations; it does not make the decision itself.']]},
 {ad:'Independent Audit',ne:'The top floor of the main building, marked separately with gold-tinted glass. It reports to the founders and audits everyone, the General oversight and risk desk included; it reports its findings directly to the founders.',m:[
  ['Chief auditor','c','Heads the audit; reports an important finding directly to the founders.'],
  ['Senior auditors','b','Carry out independent checks on money, documents and authority.'],
  ['Audit desks','c','Scan delay, flow and quality records and collect findings.']]},
 {ad:'Customer company',firm:1,ne:'Documents come from here, and decisions are made here.',m:[]}
];
var TUR=[
 {g:'The document that comes from the company.',c:'A file that has been read, compared and entered into the record; a stopped file if there is a mismatch.',k:'If a difference comes up, you decide what is done.'},
 {g:'The work prepared on Floor 1.',c:'An independent review record and follow-up of the correction of a stopped file.',k:'Approval and rejection stay with you.'},
 {g:'Stuck work that the desk and the team management desk could not resolve.',c:'A file moved on to the next desk; capacity and resource decisions.',k:'Decisions on money, signature and sending anything outside are yours.'},
 {g:'Risky and exceptional matters.',c:'A recommendation presented to you.',k:'The final decision stays with you.'},
 {g:'Delay, flow and quality records; money, documents and authority.',c:'Findings; an important finding is reported directly to the founders.',k:'Approval and decisions on your file still stay with you.'}];
var IS=[
 [['Incoming document','The document type and what is missing','An opened file','Floor 2 · Independent review'],
  ['The document in the file','The fields in the document','The fields read, with a page note for each','Floor 2 · Independent review'],
  ['What was read','Whether it matches an independent source','A stopped file if there is a mismatch','Floor 2 · Independent review'],
  ['Checked information','','Information entered into the record','Independent Audit']],
 [['The prepared work','All of it, from the start','An independent review record','Independent Audit'],
  ['The team\'s daily work','Work balance and the correction of a stopped file','Follow-up of the correction','Independent Audit']],
 [['A file the desk and the team management desk could not resolve','The stuck file','','Independent Audit'],
  ['Files on the line','Whether they move on to the next desk','A flag on ownerless work and its move to the right desk','Independent Audit'],
  ['','The line\'s capacity and resources','Capacity and resource decisions','Independent Audit']],
 [['Work that falls between two lines','Which line the work belongs to','Work that has reached the right line','Independent Audit'],
  ['The work of the line managers','Daily coordination','','Independent Audit'],
  ['The teams\' workload','The balance between teams','Exceptional files taken up','Independent Audit'],
  ['Risky and exceptional matters','An assessment of the matter','A recommendation presented to you; it does not decide itself','Independent Audit']],
 [['Audit findings','The important finding','A direct report to the founders','The founders'],
  ['','Money, documents and authority','An independent check','The founders'],
  ['Delay, flow and quality records','A scan of the records','Collected findings','The founders']]];
var KISA=[['Intake','Reading','Comparison','Record'],['Independent review','Team mgmt'],['Unit mgmt','Line coord.','Line mgmt'],['Cross-line','Daily coord.','Planning','Oversight, risk'],['Chief auditor','Senior auditors','Audit desks'],[]];
var LB={FIRMA:'Company',KABUL:'Floor 1 · Intake',OKUMA:'Floor 1 · Reading',KARS:'Floor 1 · Comparison',KAYIT:'Floor 1 · Record',KONTROL:'Floor 2 · Independent review',HAT:'Floor 3 · Line coordination',RISK:'Floor 4 · Oversight and risk',DEN0:'Audit · Chief auditor',DEN1:'Audit · Senior auditors',DEN2:'Audit · Audit desks'};
var SCN=[
 {ad:'Clean delivery',kis:'Clean',ton:'g',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'The authorised person at your company adds the delivery note and delivery slip to the portal; the intake desk opens the file.',c:'file opened · the delivery note says 22 cartons',x:'Delivery note: 22 cartons'},
  {f:'KABUL',to:'OKUMA',t:'Document is read',d:'The reading desk reads the fields and notes which page each field was taken from.',c:'fields and page evidence',x:'Read with page evidence'},
  {f:'OKUMA',to:'KARS',t:'Three sources agree',d:'Order 22, delivery note 22, count 22 cartons: no difference.',c:'comparison table · no difference',x:'22 / 22 / 22 cartons',cmp:1,bd:'Equal'},
  {f:'KARS',to:'KONTROL',t:'Independent review approves',d:'A desk separate from the preparer counts the same documents again from the start and approves.',c:'independent review record · approved',x:'Approved'},
  {f:'KONTROL',to:'HAT',t:'Quality gate',d:'The file is complete, with evidence attached: it passes the gate.',c:'passed the gate · evidence attached',x:'Evidence complete'},
  {f:'HAT',to:'FIRMA',t:'File closes',d:'The file closes; your company is told “delivery recorded”. No decision is needed.',c:'delivery recorded · no decision needed',x:'Delivery recorded',fm:'ok'}]},
 {ad:'Missing cartons',kis:'Cartons',ton:'r',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'The authorised person at your company adds the delivery note and delivery slip to the portal; the intake desk opens the file.',c:'file opened · the delivery note says 22 cartons',x:'Delivery note: 22 cartons'},
  {f:'KABUL',to:'OKUMA',t:'Document is read',d:'The reading desk reads the fields and notes which page each field was taken from.',c:'fields and page evidence',x:'Read with page evidence'},
  {f:'OKUMA',to:'KARS',t:'Difference found',d:'Order 22, delivery note 22, count 20 cartons: the difference is flagged in red.',c:'comparison table · 2 cartons missing',x:'22 / 22 / 20 cartons',cmp:1,bd:'−2',st:'r'},
  {f:'KARS',to:'KONTROL',t:'Checked by a separate pair of eyes',d:'A desk independent of the preparer counts the same documents again from the start and confirms the difference.',c:'independent review record · difference confirmed',x:'Difference confirmed',st:'r'},
  {f:'KONTROL',to:'HAT',t:'Quality gate',d:'Is the file complete, is the evidence attached? If so, it passes the gate; if not, it goes back.',c:'passed the gate · evidence attached',x:'Evidence complete',st:'r'},
  {f:'HAT',to:'RISK',t:'Recommendation prepared',d:'A recommendation is prepared (“ask the supplier for a correction invoice or a shortage record for 2 cartons”) together with a draft record.',c:'recommendation + draft record',x:'Recommendation ready',st:'r'},
  {f:'RISK',to:'FIRMA',t:'You decide',d:'The file returns to you with the recommendation; whether to accept, return or write to the supplier is your decision.',c:'you decide · Independent Audit samples afterwards and does not touch the file',x:'You decide',st:'y',fm:'star'}]},
 {ad:'Missing document',kis:'Document',ton:'y',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'The delivery note arrives from your company; the delivery slip is not attached.',c:'file opened · delivery slip missing',x:'No delivery slip',st:'y'},
  {f:'KABUL',to:'KABUL',t:'File is put on hold',d:'The file moves to “waiting for the company”; the missing document is not guessed.',c:'status: waiting for the company',x:'Waiting for the company',st:'y'},
  {f:'KABUL',to:'FIRMA',t:'One request to the company',d:'One clear request goes to your company: the delivery slip is needed, because the number of cartons delivered cannot be verified without it.',c:'request: delivery slip (with the reason)',x:'Delivery slip requested',st:'y',fm:'ask'},
  {f:'FIRMA',to:'KABUL',t:'Document arrives',d:'The authorised person at your company adds the delivery slip to the portal; the file continues from where it stopped.',c:'file reopened · missing item complete',x:'Delivery slip received'},
  {f:'KABUL',to:'KARS',t:'Read and compared',d:'The documents are read; order, delivery note and count are put side by side: no difference.',c:'comparison table · no difference',x:'22 / 22 / 22 cartons',cmp:1,bd:'Equal'},
  {f:'KARS',to:'KONTROL',t:'Flow continues',d:'Independent review approves; the file goes through the normal flow to the quality gate.',c:'independent review record · approved',x:'Approved'}]},
 {ad:'Unreadable document',kis:'Reading',ton:'r',steps:[
  {f:'FIRMA',to:'KABUL',t:'Delivery arrives',d:'A photo of the delivery note arrives from your company; the intake desk opens the file.',c:'file opened · photo of the delivery note',x:'Photo of delivery note'},
  {f:'KABUL',to:'OKUMA',t:'Document cannot be read',d:'The photo is blurred and the second page is missing: the reading desk says “unreadable” and does not guess.',c:'unreadable · no field filled in',x:'Unreadable',bd:'?',st:'r'},
  {f:'OKUMA',to:'OKUMA',t:'File waits',d:'The file moves to “waiting for the company”; recording and comparison do not start.',c:'status: waiting for the company',x:'Waiting for the company',st:'y'},
  {f:'OKUMA',to:'FIRMA',t:'A new photo is requested',d:'A clear request goes to your company: both pages of the delivery note to be photographed again, flat and well lit.',c:'request: photograph the delivery note again',x:'New photo requested',st:'y',fm:'ask'},
  {f:'FIRMA',to:'OKUMA',t:'A clear photo arrives',d:'The new photo arrives; the fields are read and each field is entered with its page evidence.',c:'fields and page evidence',x:'Read'},
  {f:'OKUMA',to:'KARS',t:'Flow continues',d:'The comparison is made; if there is no difference, the file moves on to independent review.',c:'comparison table · no difference',x:'22 / 22 / 22 cartons',cmp:1,bd:'Equal'}]},
 {ad:'Audit sampling',kis:'Audit',ton:'g',steps:[
  {f:'FIRMA',to:'KAYIT',t:'A closed delivery',d:'An earlier delivery from your company that closed cleanly sits at the record desk.',c:'closed file · no decision had been needed',x:'Closed file'},
  {f:'KAYIT',to:'DEN2',t:'A sample is chosen',d:'The audit desks choose a sample from among the closed files; they do not touch the file, they read a copy.',c:'sampling record',x:'Taken into the sample'},
  {f:'DEN2',to:'DEN1',t:'Checked again from scratch',d:'The senior auditors compare order, delivery note and count again, independently of the preparer.',c:'audit comparison',x:'22 / 22 / 22 cartons',cmp:1,bd:'Equal'},
  {f:'DEN1',to:'DEN0',t:'Consistent',d:'The three sources are consistent; no finding. The chief auditor confirms the result.',c:'no finding',x:'Consistent'},
  {f:'DEN0',to:'DEN0',t:'Entered in the record',d:'The result is written to the audit record; the founders can see it.',c:'audit record · consistent',x:'Recorded'},
  {f:'DEN0',to:'FIRMA',t:'Your company is informed',d:'Your company is told “the delivery also passed independent review”; nothing is expected from you.',c:'information · no action needed',x:'Passed audit too',fm:'ok'}]}
];
var U={esit:'Equal',firma:'COMPANY',denetim:'AUDIT',kat:'Floor ',denT:'Audit',pickT:'Choose a floor',pickD:'Tap a floor, the Audit section or the company. The desks open here.',
 firmT:'Customer company',firmD:'Documents come from here, and decisions are made here. When a file is ready, it returns here with a recommendation.',
 karar:'You decide',kararF:'Above all the floors and the Audit section are the founders, that is, people.',kararD:'The digital office prepares the work and presents it to you; the decision on money, signature and anything sent outside is always made by a person.',
 scn:'Scenario ',stepAria:function(n){return 'Step '+n+': '},out:'Output: ',next:'Next step',modes:['Floors','Journey of a file','Try it as the company'],
 srDen:'Independent Audit section, on the top floor of the main building',srFirm:'Customer company building, the neighbouring building',
 srT1a:'Journey of a file, five scenarios; each starts at the company and returns to it: ',srT1b:'. In a clean delivery no decision is needed; for missing cartons, a missing document and an unreadable document, a single clear request or a decision goes to the company; Independent Audit checks afterwards by sampling. The numbers are illustrative.',
 srT2:'The window lights change between a day view and a night view. The display is illustrative.',
 tur:'Tour the office',onc:'Previous',son:'Next',dur:'End tour',durak:function(n,t){return 'Stop '+n+' of '+t},
 gir:'What comes in',cik:'What goes out',kar:'Your decision',al:'Receives',bak:'Looks at',ur:'Produces',kon:'Checked by'};
var D={mod:'Try it as the company',tel:'The company phone: sample screen',dosya:'Delivery note · Sample Foods',ted:'Sample Foods Ltd.',
 adim:'Step ',kimde:'With: ',ilr:'File progress',icerik:'Screen content',arkaBas:'IN THE BUILDING NOW',
 dur:{g:'Done',y:'Waiting',r:'Problem'},devam:'Continue',yukle:'Upload the delivery note',bastan:'Try again',bas:'Restart',
 irsB:'DELIVERY NOTE',tarih:'Date',miktar:'Quantity',ted2:'Supplier',urun:'Product',urunD:'Olive oil, 1 L',
 sip:'ORDER',irs:'NOTE',depo:'STOCK',koli:'cartons',fark:'Difference: 2 cartons.',farkK:'Red: a problem.',ikinci:'The second check saw the same difference.',
 siparis:'Order: ',irsaliye:'Delivery note: ',depoK:'Warehouse record: ',bildirim:'NOTIFICATION',
 soru:'There seem to be 2 cartons missing. What should be done?',secAria:'Choose one of the two options',
 sec:[{id:'ek',ad:'Ask the supplier for an extra shipment',kisa:'Extra shipment requested'},{id:'dz',ad:'Correct the warehouse record',kisa:'Correction of the warehouse record'}],
 logAria:'Audit record',logSon:'Your decision is recorded; audit record:',logKarar:'Decision: ',
 log:[['Document arrived','Company'],['Read, prepared for the record','Digital team'],['Compared: 2-carton difference','Digital team'],['Independent review: difference confirmed','Review'],['One question put to the company','Kahyon']],siz:'You',
 x:['Delivery note: 22 cartons','Read with page evidence','22 / 22 / 20 cartons','Difference confirmed','Your decision'],
 srT3:'Try it as the company: on the phone you upload the delivery note; at the same time the building moves the file through the reading, comparison and independent review desks. Order 22, delivery note 22, warehouse record 20 cartons; the company gets a single question with two options, and after your choice the file does not close at once: the supplier\'s reply and the delivery of the missing items are awaited, the review desk confirms the correction, and only then does the file close and an audit record appear. The numbers are illustrative.',
 p:[
  {t:'New delivery note',kim:'Company',r:'y',rm:'Waiting',m:'Upload a photo of the delivery note from the warehouse. The digital team prepares the rest.',a:'The neighbouring building is the company: the document will leave from here. Start from the phone.'},
  {t:'Document received',kim:'Digital team',r:'y',rm:'Preparing',m:'The note is attached to a file; the digital team is preparing it.',a:'The document left the company and arrived on the first floor of the main building, at the intake desk.'},
  {t:'Being read',kim:'Digital team',r:'y',rm:'Preparing',m:'The fields are being read; each one is noted with its place in the document.',a:'The reading desk reads the fields and notes which page each one came from.'},
  {t:'Compared',kim:'Digital team',r:'r',rm:'Problem: a difference',m:'Three records side by side: the note matches the order, the warehouse record is short.',a:'The digital team put the order, the note and the warehouse record side by side and marked the difference in red.'},
  {t:'Independent review',kim:'Review',r:'r',rm:'Problem confirmed',m:'Another desk counted the same three records again and reached the same result.',a:'A desk other than the one that prepared the file counted again and confirmed the difference.'},
  {t:'Your decision',kim:'You',r:'y',rm:'Waiting for you',m:'The file is back with you, with a recommendation. The team does not choose for you.',a:'The file returned from the building to the company; a notification reached your phone. The team does not choose.'},
  ],
 tail:{
  ek:[
   {t:'Extra shipment requested',kim:'You',r:'y',rm:'Waiting for the supplier',m:'The extra-shipment letter was prepared from your choice; your authorised person sent it to the supplier. The file stays open and waits for the reply.',a:'The record desk prepared the extra-shipment letter; the company\'s authorised person sends it. The file is not closed; it is waiting for the supplier\'s reply.',x:'Waiting for the supplier',s:5},
   {t:'Supplier replied',kim:'Supplier',r:'y',rm:'Waiting for the goods',m:'The supplier said the 2 missing cartons will be sent. A reply alone does not close the file; the goods must arrive and be confirmed.',a:'The supplier\'s reply was added to the file. The missing goods have not arrived yet, so the file stays open.',x:'Reply received, goods awaited',s:5},
   {t:'Missing goods received',kim:'Warehouse',r:'y',rm:'Waiting for review',m:'The 2 missing cartons reached the warehouse and were counted. The correction is confirmed by the review desk, not by whoever prepared it.',a:'The warehouse counted the 2 cartons; the intake desk attached the count to the file, and it is on its way to the review desk.',x:'2 cartons received',s:5},
   {t:'Correction confirmed',kim:'Review',r:'g',rm:'Confirmed',m:'The review desk, independently of the preparer, counted the three records again: order, note and warehouse 22 / 22 / 22.',a:'A desk other than the one that prepared the file counted the received cartons and the documents again from the start and confirmed the correction.',x:'22 / 22 / 22 confirmed',s:6,k:'uc'},
   {t:'File closed',kim:'Kahyon',r:'g',rm:'Done',m:'',a:'After the confirmation the file closed and is back with the company; every step is in the audit record. The decision stayed with you.',x:'File closed',s:7,k:'log'}],
  dz:[
   {t:'Warehouse record corrected',kim:'Warehouse',r:'y',rm:'Waiting for review',m:'Your choice was applied to the file. Your warehouse supervisor corrected the record from 20 to 22; the correction document was added. No one approves their own correction; the file stays open until it is confirmed.',a:'Your warehouse supervisor corrected the record and the correction document was added to the file. The file is not closed; the review desk\'s confirmation is awaited.',x:'Correction written',s:5},
   {t:'Correction confirmed',kim:'Review',r:'g',rm:'Confirmed',m:'The review desk checked the correction document and the records again, independently: order, note and warehouse 22 / 22 / 22.',a:'A desk other than the one that prepared the file compared the corrected record with the documents and confirmed it.',x:'22 / 22 / 22 confirmed',s:6,k:'uc'},
   {t:'File closed',kim:'Kahyon',r:'g',rm:'Done',m:'',a:'After the confirmation the file closed and is back with the company; every step is in the audit record. The decision stayed with you.',x:'File closed',s:7,k:'log'}]},
 logT:{
  ek:[['Request sent to the supplier','You'],['Supplier replied','Supplier'],['2 missing cartons received','Warehouse'],['Correction confirmed: 22 / 22 / 22','Review'],['File closed','Kahyon']],
  dz:[['Warehouse record corrected, review awaited','Warehouse'],['Correction confirmed: 22 / 22 / 22','Review'],['File closed','Kahyon']]}};
return {S:S,K:K,KISA:KISA,LB:LB,SCN:SCN,U:U,D:D,TUR:TUR,IS:IS,TON:{g:'on track',y:'waiting',r:'problem'}};
})();
