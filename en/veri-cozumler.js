/* Kahyon vitrin · İngilizce veri: çözümler sayfası (sektörler ve "kim ne görür"). Yapı ../cozumler.js ile aynıdır. */
window.KV_EN=window.KV_EN||{};
window.KV_EN.cozumler={
SEKTORLER:[
 {ad:'Food',ik:'damla',sorun:[
   'A complaint arrives from a retail chain. The signed delivery slip, the appointment and the temperature record are each looked for in a different place.',
   'In inspection week, forms, certificates and analysis results are gathered from scratch.',
   'A supplier\'s certificate has expired. Nobody has noticed.'],
  biz:'We keep batch and delivery records in a single file. We put the dates in a calendar.',
  adim:['Certificate and batch record','Expiry and certificate calendar','Proof of delivery in one file','Inspection folder ready'],es:[2,3,1]},
 {ad:'Textile',ik:'tekstil',sorun:[
   'The buyer brand arrives for a social compliance audit. Attendance, training and occupational safety records are gathered from scratch.',
   'A fabric or dye supplier\'s test report is out of date. It is noticed just before shipment.',
   'Is the sample approval waiting with the buyer or with you? Nobody knows. Cutting cannot start.'],
  biz:'We keep audit documents ready. We follow the approval queue and document expiry dates.',
  adim:['Supplier test reports in the calendar','Sample approval queue on record','Audit document pack ready','Shipping documents compared'],es:[2,0,1]},
 {ad:'Automotive supply industry',ik:'cark',sorun:[
   'The main customer reports a complaint. The response clock is running, and the documents are with different people.',
   'Every main customer\'s supplier portal asks for a different document pack.',
   'The shipping notice, delivery note and invoice do not match. The job comes back.'],
  biz:'We gather the documents in one file. We remind you of the response deadline. You write the report.',
  adim:['Shipping notice, delivery note and invoice compared','Complaint documents in one file','Reminder of the response deadline','Document pack for the customer portal'],es:[2,3,0]},
 {ad:'Machinery and metal',ik:'anahtar',sorun:[
   'The calibration date of a caliper or gauge has passed. It comes to light during a customer audit.',
   'The customer asks for a measurement report or material certificate. The document is searched for on shipping day.',
   'A fault record stays verbal. Who looked at it and when it was closed is unclear.'],
  biz:'We open a single card for each piece of equipment. We keep shipping documents together with the order.',
  adim:['Equipment card and calibration dates','Fault record: assignment and closure with a photo','Material certificate linked to the order','Shipping document pack ready'],es:[0,3,1]},
 {ad:'Marble and export',ik:'tas',sorun:[
   'Weight or buyer name does not match across the invoice, packing list and transport document. The document comes back.',
   'The dates of origin and movement certificates are tracked separately.',
   'Every country and every buyer asks for different documents.'],
  biz:'We compare the documents with each other before they leave. We remind you of the dates.',
  adim:['Document list by country and buyer','Documents compared with each other','Customs and origin dates in the calendar','Shipping file closed'],es:[1,2,0]},
 {ad:'Construction and contracting',ik:'vinc',sorun:[
   'An attachment to the progress payment file turns out to be missing. The file comes back.',
   'A subcontractor worker\'s insurance or safety document is missing. It is noticed at the site gate.',
   'The site diary, records and photos sit on different phones.'],
  biz:'We list what is missing in progress payment paperwork. We follow subcontractor documents. Amounts and approval stay with you.',
  adim:['Subcontractor documents in the calendar','Site paperwork in one file','Progress payment attachments: missing list','Acceptance record and warranty periods'],es:[2,0,1]},
 {ad:'Logistics and warehousing',ik:'kamyon',sorun:[
   'The documents of many drivers and vehicles expire separately.',
   'Damage or a shortage comes to light at delivery. The photo, signature and record are looked for afterwards.',
   'What the delivery note says and what is counted in the warehouse are not the same. The difference sits on nobody\'s desk.'],
  biz:'We track document expiry dates. We take proof of delivery from the driver\'s phone.',
  adim:['Driver and vehicle documents in the calendar','Trip, delivery note and plate record at the gate','Delivery: photo, signature, record','Count compared with delivery note'],es:[0,2,3]},
 {ad:'Retail and supermarkets',ik:'siparis',sorun:[
   'The system says 48, the shelf has 42. Where the difference started is unknown.',
   'A product nearing its expiry date stays on the shelf; the waste is seen at month-end.',
   'Transfers between stores and supplier returns stay on paper; the documents do not match.'],
  biz:'The true source of stock is your own till and stock program; we follow the paperwork and the difference. The shelf worker scans barcodes with a phone, and the store manager sees only the difference.',
  adim:['Delivery note, count and invoice at goods receipt','Expiry and waste calendar','Store transfer and return recorded','Count difference in front of the manager'],es:[3,1,2]},
 {ad:'General manufacturing',ik:'fabrika',sorun:[
   'Getting documents to the accountant at month-end becomes a job in itself.',
   'Financial seal (mali mühür, used for e-invoicing), licence, insurance and periodic inspection dates are in one person\'s head.',
   'The answer to “who has this one?” is found by phoning around.'],
  biz:'We put dated tasks in a single calendar. We prepare the month-end package for your accountant.',
  adim:['Scattered documents gathered in one place','Dated tasks in one calendar','Month-end accountant package','Everyone can see who has the job'],es:[2,1,3]}
],
BIRIMLER:[
 {ad:'Warehouse',gorur:'Order 22, delivery note 22, counted 20 cartons.',yapar:'It accepts the 20 cartons. It notes the 2 missing cartons. The photo stays in the file.'},
 {ad:'Purchasing',gorur:'The same difference and the photo from the warehouse.',yapar:'A question to the supplier about the short delivery arrives ready. Whether to send it is your decision.'},
 {ad:'Finance',gorur:'That this delivery is 2 cartons short.',yapar:'If the invoice arrives for 22 cartons, a difference alert appears. It is checked before payment.'}
]};
