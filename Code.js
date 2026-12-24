const ADMIN_EMAIL = 'kesekretariatan.ppmalhadi@gmail.com';
const APP = {
  name: 'SIM Santri Al-Hadi',
  timezone: 'Asia/Jakarta',
  sheets: {
    MASTER_SANTRI:['ID_SANTRI','NOMOR_INDUK','NAMA_LENGKAP','NIK','NO_KK','NISN_NIM','TEMPAT_LAHIR','TANGGAL_LAHIR','JENIS_KELAMIN','ANAK_KE','JUMLAH_SAUDARA','STATUS_KELUARGA','NO_WA_SANTRI','EMAIL','RT','RW','DUSUN','DESA','KECAMATAN','KABUPATEN','PROVINSI','KODE_POS','ALAMAT','RIWAYAT_PENYAKIT','UKURAN_BAJU','BERKAS_KK','BERKAS_KTP_KTM','PERNYATAAN_SETUJU','NAMA_PENANDA_TANGAN','TANGGAL_PERNYATAAN','DOCUMENT_FILE_ID','DOCUMENT_URL','DOCUMENT_NAME','TANGGAL_DAFTAR','STATUS_SANTRI','TANGGAL_STATUS','CREATED_AT','UPDATED_AT','UPDATED_BY'],
    DATA_KELUARGA:['ID_KELUARGA','ID_SANTRI','NAMA_AYAH','PEKERJAAN_AYAH','PENGHASILAN_AYAH','WA_AYAH','NAMA_IBU','PEKERJAAN_IBU','PENGHASILAN_IBU','WA_IBU','NAMA_WALI','HUBUNGAN_WALI','WA_WALI'],
    DATA_AKADEMIK:['ID_AKADEMIK','ID_SANTRI','STATUS_PENDIDIKAN','NAMA_KAMPUS','FAKULTAS','PROGRAM_STUDI','SEMESTER','TAHUN_MASUK','ORGANISASI','KEAHLIAN'],
    DATA_KEPESANTRENAN:['ID_KEPESANTRENAN','ID_SANTRI','STATUS_TINGGAL','PROGRAM_SANTRI','TANGGAL_MASUK','GEDUNG_ID','KAMAR_ID'],
    MASTER_KOMPLEK:['KOMPLEK_ID','NAMA_KOMPLEK','JENIS_KELAMIN','KETERANGAN','STATUS'],
    MASTER_GEDUNG:['GEDUNG_ID','NAMA_GEDUNG','KETERANGAN','STATUS'],
    MASTER_KAMAR:['KAMAR_ID','KOMPLEK_ID','GEDUNG_ID','NAMA_KAMAR','JENIS_KELAMIN','KAPASITAS','STATUS'],
    RIWAYAT_KAMAR:['ID_RIWAYAT','ID_SANTRI','GEDUNG_ID','KAMAR_ID','TANGGAL_MULAI','TANGGAL_SELESAI','STATUS','DICATAT_OLEH'],
    MASTER_PROGRAM:['PROGRAM_ID','NAMA_PROGRAM','KETERANGAN','STATUS'],
    DOKUMEN_SANTRI:['ID_DOKUMEN','ID_SANTRI','JENIS_DOKUMEN','FILE_ID','FILE_URL','TANGGAL_UPLOAD','UPLOADED_BY'],
    RIWAYAT_STATUS:['ID_RIWAYAT','ID_SANTRI','STATUS_LAMA','STATUS_BARU','TANGGAL_PERUBAHAN','ALASAN','DICATAT_OLEH'],
    RIWAYAT_PERUBAHAN:['ID_PERUBAHAN','ID_SANTRI','NAMA_TABEL','FIELD_DIUBAH','NILAI_LAMA','NILAI_BARU','WAKTU','DIUBAH_OLEH'],
    MASTER_DIVISI:['DIVISI_ID','NAMA_DIVISI','KETERANGAN','STATUS'],
    LOG_AKTIVITAS:['ID_LOG','WAKTU','AKTIVITAS','DETAIL'],
    KONFIGURASI:['KEY','VALUE','KETERANGAN'],
    MASTER_REFERENSI:['KATEGORI','KODE','LABEL','STATUS'],
    LOG_INTEGRASI:['ID_LOG','WAKTU','PLATFORM','ARAH','STATUS','JUMLAH_DATA','PESAN'],
    ARSIP_ALUMNI:['ID_ARSIP','ID_SANTRI','NOMOR_INDUK','NAMA_LENGKAP','TANGGAL_ALUMNI','ALASAN'],
    REKAM_KEAKTIFAN:['ID_REKAM','PERIODE','ID_SANTRI','NOMOR_INDUK','NAMA_LENGKAP','JENIS_KELAMIN','PROGRAM_SANTRI','KOMPLEK','NAMA_KAMAR','STATUS_KEAKTIFAN','TANGGAL_REKAM','DICATAT_OLEH','UPDATED_AT']
  }
};

function doGet(e) {
  const p=(e && e.parameter) || {};
  const t=HtmlService.createTemplateFromFile('Index');
  t.view=p.view || 'admin';
  t.key=p.key || '';
  return t.evaluate().setTitle(APP.name).addMetaTag('viewport','width=device-width, initial-scale=1');
}
function include(n){return HtmlService.createHtmlOutputFromFile(n).getContent();}


/** Jalankan sekali. Membuat tabel, konfigurasi dan kunci tautan viewer. */
function setupDatabase(){
  const ss=SpreadsheetApp.getActive();
  Object.keys(APP.sheets).forEach(n=>{
    let sh=ss.getSheetByName(n); if(!sh) sh=ss.insertSheet(n);
    const h=APP.sheets[n];
    if(sh.getLastRow()===0){
      sh.getRange(1,1,1,h.length).setValues([h]).setBackground('#173f35').setFontColor('#e5c36a').setFontWeight('bold');
      sh.setFrozenRows(1); sh.autoResizeColumns(1,h.length);
    } else {
      const old=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
      const missing=h.filter(x=>!old.includes(x));
      if(missing.length) sh.getRange(1,old.length+1,1,missing.length).setValues([missing]).setBackground('#173f35').setFontColor('#e5c36a').setFontWeight('bold');
    }
  });
  // Nomor induk 18 digit wajib disimpan sebagai teks, bukan angka.
  ss.getSheetByName('MASTER_SANTRI').getRange('B:B').setNumberFormat('@');
  seed_('KONFIGURASI',[
    ['NAMA_PESANTREN','Pondok Pesantren Mahasiswa Al-Hadi Yogyakarta','Nama lembaga'],
    ['PREFIX_NOMOR_INDUK','','Isi sesuai ketentuan resmi pesantren bila diperlukan; nomor induk dimasukkan manual.']
  ]);
  seed_('MASTER_PROGRAM',[
    ['PRG-001','Reguler','Program reguler','AKTIF'],
    ['PRG-002','PBSB','Program PBSB','AKTIF'],
    ['PRG-003','ITC','IKANU Training Center','AKTIF']
  ]);
  seed_('MASTER_KOMPLEK',[
    ['KPL-MUH','Muhajirin','L','Kompleks putra','AKTIF'],
    ['KPL-ANS','Anshor','L','Kompleks putra','AKTIF'],
    ['KPL-FAT','Fathimah','P','Kompleks putri','AKTIF'],
    ['KPL-SHA','As-Ashofah','P','Kompleks putri','AKTIF'],
    ['KPL-RAU','Ar-Raudhah','P','Kompleks putri','AKTIF']
  ]);
  seed_('MASTER_KAMAR',[
    ['M_01','KPL-MUH','KPL-MUH','M_01','L',3,'AKTIF'],
    ['M_02','KPL-MUH','KPL-MUH','M_02','L',3,'AKTIF'],
    ['M_03','KPL-MUH','KPL-MUH','M_03','L',3,'AKTIF'],
    ['M_04','KPL-MUH','KPL-MUH','M_04','L',3,'AKTIF'],
    ['M_05','KPL-MUH','KPL-MUH','M_05','L',3,'AKTIF'],
    ['M_06','KPL-MUH','KPL-MUH','M_06','L',3,'AKTIF'],
    ['M_07','KPL-MUH','KPL-MUH','M_07','L',3,'AKTIF'],
    ['M_08','KPL-MUH','KPL-MUH','M_08','L',3,'AKTIF'],
    ['M_09','KPL-MUH','KPL-MUH','M_09','L',3,'AKTIF'],
    ['M_10','KPL-MUH','KPL-MUH','M_10','L',3,'AKTIF'],
    ['M_11','KPL-MUH','KPL-MUH','M_11','L',3,'AKTIF'],
    ['M_12','KPL-MUH','KPL-MUH','M_12','L',3,'AKTIF'],
    ['M_13','KPL-MUH','KPL-MUH','M_13','L',3,'AKTIF'],
    ['M_14','KPL-MUH','KPL-MUH','M_14','L',3,'AKTIF'],
    ['M_15','KPL-MUH','KPL-MUH','M_15','L',3,'AKTIF'],
    ['M_16','KPL-MUH','KPL-MUH','M_16','L',3,'AKTIF'],
    ['M_17','KPL-MUH','KPL-MUH','M_17','L',3,'AKTIF'],
    ['M_18','KPL-MUH','KPL-MUH','M_18','L',3,'AKTIF'],
    ['M_19','KPL-MUH','KPL-MUH','M_19','L',3,'AKTIF'],
    ['M_20','KPL-MUH','KPL-MUH','M_20','L',3,'AKTIF'],
    ['A_01','KPL-ANS','KPL-ANS','A_01','L',3,'AKTIF'],
    ['A_02','KPL-ANS','KPL-ANS','A_02','L',3,'AKTIF'],
    ['A_03','KPL-ANS','KPL-ANS','A_03','L',3,'AKTIF'],
    ['A_04','KPL-ANS','KPL-ANS','A_04','L',3,'AKTIF'],
    ['F_01','KPL-FAT','KPL-FAT','F_01','P',3,'AKTIF'],
    ['F_02','KPL-FAT','KPL-FAT','F_02','P',3,'AKTIF'],
    ['S_01','KPL-SHA','KPL-SHA','S_01','P',3,'AKTIF'],
    ['S_02','KPL-SHA','KPL-SHA','S_02','P',3,'AKTIF'],
    ['S_03','KPL-SHA','KPL-SHA','S_03','P',3,'AKTIF'],
    ['S_04','KPL-SHA','KPL-SHA','S_04','P',3,'AKTIF'],
    ['S_05','KPL-SHA','KPL-SHA','S_05','P',3,'AKTIF'],
    ['S_06','KPL-SHA','KPL-SHA','S_06','P',3,'AKTIF'],
    ['R_01','KPL-RAU','KPL-RAU','R_01','P',3,'AKTIF'],
    ['R_02','KPL-RAU','KPL-RAU','R_02','P',3,'AKTIF'],
    ['R_03','KPL-RAU','KPL-RAU','R_03','P',3,'AKTIF'],
    ['R_04','KPL-RAU','KPL-RAU','R_04','P',3,'AKTIF']
  ]);
  seed_('MASTER_REFERENSI',[
    ['JENIS_KELAMIN','L','Laki-laki','AKTIF'],['JENIS_KELAMIN','P','Perempuan','AKTIF'],
    ['STATUS_SANTRI','CALON_SANTRI','Calon Santri','AKTIF'],['STATUS_SANTRI','AKTIF','Aktif','AKTIF'],
    ['STATUS_SANTRI','CUTI','Cuti','AKTIF'],['STATUS_SANTRI','NONAKTIF','Nonaktif','AKTIF'],
    ['STATUS_SANTRI','ALUMNI','Alumni','AKTIF'],['STATUS_SANTRI','KELUAR','Keluar','AKTIF']
  ]);
  const props=PropertiesService.getScriptProperties();
  if(!props.getProperty('DIVISI_VIEW_KEY')) props.setProperty('DIVISI_VIEW_KEY',Utilities.getUuid()+Utilities.getUuid());
  if(!props.getProperty('PENGASUH_VIEW_KEY')) props.setProperty('PENGASUH_VIEW_KEY',Utilities.getUuid()+Utilities.getUuid());
  SpreadsheetApp.flush();
  return 'Struktur database siap. Akun sekretariat diverifikasi melalui email Google. Jalankan getViewerLinks() untuk membuat tautan baca divisi dan pengasuh.';
}
function seed_(n,rows){const s=SpreadsheetApp.getActive().getSheetByName(n);if(s.getLastRow()<=1)s.getRange(2,1,rows.length,rows[0].length).setValues(rows);}

/** Simpan hash password admin di Script Properties. Panggil sekali dari editor dengan password kuat. */



function requireAdmin_(token){
  const email=String(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
  if(email!==ADMIN_EMAIL) throw new Error('Akses ditolak. Silakan buka aplikasi menggunakan akun Google sekretariat yang terdaftar.');
}
function getViewerLinksForBase(viewerBaseUrl){
  const base=String(viewerBaseUrl||'').trim();
  if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(base))
    throw new Error('Masukkan URL deployment VIEWER yang valid (akhiri dengan /exec).');
  const p=PropertiesService.getScriptProperties();
  const div=base+'?view=divisi&key='+encodeURIComponent(p.getProperty('DIVISI_VIEW_KEY')||'');
  const peng=base+'?view=pengasuh&key='+encodeURIComponent(p.getProperty('PENGASUH_VIEW_KEY')||'');
  Logger.log('LINK DIVISI: '+div); Logger.log('LINK PENGASUH: '+peng);
  return {divisi:div,pengasuh:peng};
}
function getViewerLinks(){
  const base=ScriptApp.getService().getUrl();
  if(!base) throw new Error('Deploy Web App terlebih dahulu agar URL tersedia.');
  const p=PropertiesService.getScriptProperties();
  const div=base+'?view=divisi&key='+encodeURIComponent(p.getProperty('DIVISI_VIEW_KEY'));
  const peng=base+'?view=pengasuh&key='+encodeURIComponent(p.getProperty('PENGASUH_VIEW_KEY'));
  Logger.log('LINK DIVISI: '+div); Logger.log('LINK PENGASUH: '+peng);
  return {divisi:div,pengasuh:peng};
}
function rotateViewerKeys(){
  const p=PropertiesService.getScriptProperties();
  p.setProperty('DIVISI_VIEW_KEY',Utilities.getUuid()+Utilities.getUuid());
  p.setProperty('PENGASUH_VIEW_KEY',Utilities.getUuid()+Utilities.getUuid());
  return getViewerLinks();
}
function validateViewer_(view,key){
  const p=PropertiesService.getScriptProperties();
  const prop=view==='divisi'?'DIVISI_VIEW_KEY':view==='pengasuh'?'PENGASUH_VIEW_KEY':'';
  if(!prop || !key || key!==p.getProperty(prop)) throw new Error('Tautan tidak valid atau sudah dicabut.');
}

function getPublicData(view,key){
  validateViewer_(view,key);
  const active=rows_('MASTER_SANTRI').filter(r=>String(r.STATUS_SANTRI)==='AKTIF');
  const families=rows_('DATA_KELUARGA'), placements=rows_('RIWAYAT_KAMAR').filter(x=>!x.TANGGAL_SELESAI);
  const rooms=rows_('MASTER_KAMAR'), complexes=rows_('MASTER_KOMPLEK');
  const students=active.map(r=>{
    const f=families.find(x=>String(x.ID_SANTRI)===String(r.ID_SANTRI))||{};
    const pl=placements.find(x=>String(x.ID_SANTRI)===String(r.ID_SANTRI))||{};
    const room=rooms.find(x=>String(x.KAMAR_ID)===String(pl.KAMAR_ID))||{};
    const complex=complexes.find(x=>String(x.KOMPLEK_ID)===String(room.KOMPLEK_ID))||{};
    return {NAMA_LENGKAP:r.NAMA_LENGKAP,NOMOR_INDUK:r.NOMOR_INDUK||'',JENIS_KELAMIN:r.JENIS_KELAMIN,
      NO_WA_SANTRI:r.NO_WA_SANTRI,NAMA_WALI:f.NAMA_WALI||f.NAMA_AYAH||f.NAMA_IBU||'',WA_WALI:f.WA_WALI||f.WA_AYAH||f.WA_IBU||'',
      KOMPLEK:complex.NAMA_KOMPLEK||'',NAMA_KAMAR:room.NAMA_KAMAR||'',STATUS_SANTRI:'AKTIF'};
  }).sort((a,b)=>String(a.NAMA_LENGKAP).localeCompare(String(b.NAMA_LENGKAP),'id'));
  const male=students.filter(s=>s.JENIS_KELAMIN==='L'), female=students.filter(s=>s.JENIS_KELAMIN==='P');
  const roomMap=rooms.map(room=>{
    const complex=complexes.find(c=>String(c.KOMPLEK_ID)===String(room.KOMPLEK_ID))||{};
    const occupants=students.filter(s=>String(s.NAMA_KAMAR)===String(room.NAMA_KAMAR)&&String(s.KOMPLEK)===String(complex.NAMA_KOMPLEK));
    return {KOMPLEK:complex.NAMA_KOMPLEK||'',NAMA_KAMAR:room.NAMA_KAMAR,KAPASITAS:Number(room.KAPASITAS)||3,
      PENGHUNI:occupants.map(s=>s.NAMA_LENGKAP),JUMLAH:occupants.length};
  });
  return {role:view,dashboard:dashboard_(),monitoring:view==='pengasuh'?monitoringSummary_('2027','year'):null,students:students,male:male,female:female,rooms:roomMap};
}
/** Membuat sheet rekam keaktifan saat pertama kali dipakai; tidak mengubah sheet lain. */
function ensureActivitySheet_(){
  const ss=SpreadsheetApp.getActive();
  let sh=ss.getSheetByName('REKAM_KEAKTIFAN');
  const headers=APP.sheets.REKAM_KEAKTIFAN;
  if(!sh){sh=ss.insertSheet('REKAM_KEAKTIFAN');sh.getRange(1,1,1,headers.length).setValues([headers]).setBackground('#173f35').setFontColor('#e5c36a').setFontWeight('bold');sh.setFrozenRows(1);sh.autoResizeColumns(1,headers.length);}
  else if(sh.getLastRow()===0){sh.getRange(1,1,1,headers.length).setValues([headers]);sh.setFrozenRows(1);}
  else {const old=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];const missing=headers.filter(x=>!old.includes(x));if(missing.length)sh.getRange(1,old.length+1,1,missing.length).setValues([missing]);}
  return sh;
}
function validPeriod_(period){
  const s=String(period||'');if(!/^202[7-9]-(0[1-9]|1[0-2])$|^20[3-9]\d-(0[1-9]|1[0-2])$/.test(s))throw new Error('Periode rekam keaktifan dimulai Januari 2027. Pilih bulan tahun 2027 atau sesudahnya.');return s;
}
function getMonthlyRoster(token,period){
  requireAdmin_(token);period=validPeriod_(period);ensureActivitySheet_();
  const existing=rows_('REKAM_KEAKTIFAN').filter(r=>String(r.PERIODE)===period);
  if(existing.length)return {period:period,exists:true,rows:existing.sort((a,b)=>String(a.NAMA_LENGKAP).localeCompare(String(b.NAMA_LENGKAP),'id'))};
  const master=rows_('MASTER_SANTRI');const families=rows_('DATA_KEPESANTRENAN');
  const rooms=rows_('MASTER_KAMAR'),complexes=rows_('MASTER_KOMPLEK'),placements=rows_('RIWAYAT_KAMAR').filter(x=>!x.TANGGAL_SELESAI);
  const list=master.filter(s=>String(s.STATUS_SANTRI||'AKTIF')!=='ALUMNI').map(s=>{
    const kep=families.find(x=>String(x.ID_SANTRI)===String(s.ID_SANTRI))||{};
    const pl=placements.find(x=>String(x.ID_SANTRI)===String(s.ID_SANTRI))||{};
    const room=rooms.find(x=>String(x.KAMAR_ID)===String(pl.KAMAR_ID))||{};
    const comp=complexes.find(x=>String(x.KOMPLEK_ID)===String(room.KOMPLEK_ID))||{};
    const st=String(s.STATUS_SANTRI||'AKTIF');
    return {ID_REKAM:'',PERIODE:period,ID_SANTRI:s.ID_SANTRI,NOMOR_INDUK:s.NOMOR_INDUK||'',NAMA_LENGKAP:s.NAMA_LENGKAP||'',JENIS_KELAMIN:s.JENIS_KELAMIN||'',PROGRAM_SANTRI:kep.PROGRAM_SANTRI||'',KOMPLEK:comp.NAMA_KOMPLEK||'',NAMA_KAMAR:room.NAMA_KAMAR||'',STATUS_KEAKTIFAN:['AKTIF','CUTI','NONAKTIF','KELUAR'].includes(st)?st:'AKTIF'};
  }).sort((a,b)=>String(a.NAMA_LENGKAP).localeCompare(String(b.NAMA_LENGKAP),'id'));
  return {period:period,exists:false,rows:list};
}
function saveMonthlyRoster(token,period,records){
  requireAdmin_(token);period=validPeriod_(period);ensureActivitySheet_();
  if(!Array.isArray(records)||!records.length)throw new Error('Tidak ada daftar santri yang akan direkam.');
  const allowed=['AKTIF','BARU','CUTI','NONAKTIF','KELUAR'];
  const sh=SpreadsheetApp.getActive().getSheetByName('REKAM_KEAKTIFAN');
  const data=sh.getDataRange().getValues(),headers=data[0],ix={};headers.forEach((h,i)=>ix[h]=i);
  const rowIndex={};for(let i=1;i<data.length;i++){const key=String(data[i][ix.PERIODE])+'|'+String(data[i][ix.ID_SANTRI]);rowIndex[key]=i+1;}
  const now=new Date(),email=String(Session.getActiveUser().getEmail()||ADMIN_EMAIL);
  const updates=[],adds=[];
  records.forEach(r=>{
    if(!r.ID_SANTRI) return;
    const status=String(r.STATUS_KEAKTIFAN||'AKTIF').toUpperCase();if(!allowed.includes(status))throw new Error('Status keaktifan tidak dikenal: '+status);
    const key=period+'|'+String(r.ID_SANTRI);const obj={ID_REKAM:r.ID_REKAM||Utilities.getUuid(),PERIODE:period,ID_SANTRI:r.ID_SANTRI,NOMOR_INDUK:r.NOMOR_INDUK||'',NAMA_LENGKAP:r.NAMA_LENGKAP||'',JENIS_KELAMIN:r.JENIS_KELAMIN||'',PROGRAM_SANTRI:r.PROGRAM_SANTRI||'',KOMPLEK:r.KOMPLEK||'',NAMA_KAMAR:r.NAMA_KAMAR||'',STATUS_KEAKTIFAN:status,TANGGAL_REKAM:rowIndex[key]?data[rowIndex[key]-1][ix.TANGGAL_REKAM]||now:now,DICATAT_OLEH:email,UPDATED_AT:now};
    const row=headers.map(h=>obj[h]===undefined?'':obj[h]);
    if(rowIndex[key])updates.push({row:rowIndex[key],values:row});else adds.push(row);
  });
  updates.forEach(x=>sh.getRange(x.row,1,1,headers.length).setValues([x.values]));
  if(adds.length)sh.getRange(sh.getLastRow()+1,1,adds.length,headers.length).setValues(adds);
  log_('REKAM_KEAKTIFAN',period+'; '+records.length+' santri diproses');
  return {period:period,saved:updates.length+adds.length,updated:updates.length,added:adds.length,summary:monitoringSummary_(period.slice(0,4),'month',period)};
}
function monitoringSummary_(year,mode,period){
  ensureActivitySheet_();year=String(year||'2027');mode=mode||'year';
  const all=rows_('REKAM_KEAKTIFAN').filter(r=>String(r.PERIODE||'').startsWith(year));
  let chosen=all;
  if(mode==='month')chosen=all.filter(r=>String(r.PERIODE)===String(period));
  else if(mode==='semester'){const sem=String(period||year+'-1').slice(-1)==='2'?'2':'1';const months=all.filter(r=>Number(String(r.PERIODE).slice(5,7))>=(sem==='1'?1:7)&&Number(String(r.PERIODE).slice(5,7))<=(sem==='1'?6:12));const latest=[...new Set(months.map(r=>String(r.PERIODE)))].sort().pop();chosen=latest?months.filter(r=>String(r.PERIODE)===latest):[];}
  else if(mode==='year'){
    const latest=[...new Set(all.map(r=>String(r.PERIODE)))].sort().pop();chosen=latest?all.filter(r=>String(r.PERIODE)===latest):[];
  }
  const count=s=>chosen.filter(r=>String(r.STATUS_KEAKTIFAN)===s).length;
  const active=count('AKTIF')+count('BARU');
  const monthly={};all.forEach(r=>{const k=String(r.PERIODE);if(!monthly[k])monthly[k]={period:k,active:0,male:0,female:0,newStudents:0,inactive:0};const st=String(r.STATUS_KEAKTIFAN);if(st==='AKTIF'||st==='BARU'){monthly[k].active++;if(r.JENIS_KELAMIN==='L')monthly[k].male++;if(r.JENIS_KELAMIN==='P')monthly[k].female++;}if(st==='BARU')monthly[k].newStudents++;if(['NONAKTIF','KELUAR','CUTI'].includes(st))monthly[k].inactive++;});
  const series=Object.keys(monthly).sort().map(k=>monthly[k]);
  return {year:year,mode:mode,period:period||'',recordCount:chosen.length,active:active,newStudents:count('BARU'),cuti:count('CUTI'),nonactive:count('NONAKTIF'),keluar:count('KELUAR'),male:chosen.filter(r=>(r.STATUS_KEAKTIFAN==='AKTIF'||r.STATUS_KEAKTIFAN==='BARU')&&r.JENIS_KELAMIN==='L').length,female:chosen.filter(r=>(r.STATUS_KEAKTIFAN==='AKTIF'||r.STATUS_KEAKTIFAN==='BARU')&&r.JENIS_KELAMIN==='P').length,series:series,latestPeriod:series.length?series[series.length-1].period:''};
}
function getMonitoringSummary(token,year,mode,period){requireAdmin_(token);return monitoringSummary_(year,mode,period);}

function getAdminData(token){
  requireAdmin_(token);
  const students=rows_('MASTER_SANTRI'), families=rows_('DATA_KELUARGA'), rooms=rows_('MASTER_KAMAR'), complexes=rows_('MASTER_KOMPLEK');
  const placements=rows_('RIWAYAT_KAMAR').filter(x=>!x.TANGGAL_SELESAI);
  const enriched=students.map(s=>{
    const f=families.find(x=>String(x.ID_SANTRI)===String(s.ID_SANTRI))||{};
    const p=placements.find(x=>String(x.ID_SANTRI)===String(s.ID_SANTRI))||{};
    const r=rooms.find(x=>String(x.KAMAR_ID)===String(p.KAMAR_ID))||{};
    const k=complexes.find(x=>String(x.KOMPLEK_ID)===String(r.KOMPLEK_ID))||{};
    return Object.assign({},s,{NAMA_WALI:f.NAMA_WALI||f.NAMA_AYAH||f.NAMA_IBU||'',WA_WALI:f.WA_WALI||f.WA_AYAH||f.WA_IBU||'',KOMPLEK:k.NAMA_KOMPLEK||'',NAMA_KAMAR:r.NAMA_KAMAR||''});
  });
  return {dashboard:dashboard_(),students:enriched,complexes:complexes,rooms:rooms,placements:placements};
}

/* ==========================================================
 * EKSPOR DATABASE KHUSUS ADMINISTRATOR PPMAH AL-HADI
 * Membuat XLSX privat; tidak mengubah database sumber.
 * ========================================================== */
function exportFullDatabaseXlsx(token) {
  requireAdmin_(token);
  const source = SpreadsheetApp.getActive();
  const tz = APP.timezone || 'Asia/Jakarta';
  const stamp = Utilities.formatDate(new Date(), tz, 'yyyyMMdd_HHmmss');
  const temp = SpreadsheetApp.create('TEMP_EKSPOR_DATABASE_ALHADI_' + stamp);
  const tempId = temp.getId();
  try {
    const summary = temp.getSheets()[0];
    summary.setName('Ringkasan');
    const counts = {};
    Object.keys(APP.sheets).forEach(name => {
      const target = temp.insertSheet(exportSheetName_(name));
      const sourceSheet = source.getSheetByName(name);
      const headers = APP.sheets[name];
      if (!sourceSheet || sourceSheet.getLastRow() === 0) {
        target.getRange(1,1,1,headers.length).setValues([headers]);
        counts[name] = 0;
        styleExportSheet_(target, headers.length, 1);
        return;
      }
      const values = sourceSheet.getDataRange().getDisplayValues();
      const width = Math.max(headers.length, values[0] ? values[0].length : 0);
      const normalized = values.map(row => {
        const r = row.slice();
        while (r.length < width) r.push('');
        return r;
      });
      if (normalized.length) {
        target.getRange(1,1,normalized.length,width).setNumberFormat('@');
        target.getRange(1,1,normalized.length,width).setValues(normalized);
      }
      counts[name] = Math.max(0, normalized.length - 1);
      styleExportSheet_(target, width, normalized.length);
    });

    const students = rows_('MASTER_SANTRI');
    const active = students.filter(r => String(r.STATUS_SANTRI || '').toUpperCase() === 'AKTIF');
    const male = active.filter(r => String(r.JENIS_KELAMIN).toUpperCase() === 'L').length;
    const female = active.filter(r => String(r.JENIS_KELAMIN).toUpperCase() === 'P').length;
    const alumni = students.filter(r => String(r.STATUS_SANTRI).toUpperCase() === 'ALUMNI').length;
    const monitoringCount = counts.REKAM_KEAKTIFAN || 0;
    const config = rows_('KONFIGURASI');
    const cfg = {};
    config.forEach(r => cfg[String(r.KEY || '')] = r.VALUE || '');
    const summaryRows = [
      ['RINGKASAN DATABASE SANTRI',''],
      ['Nama Pesantren', cfg.NAMA_PESANTREN || APP.name],
      ['Waktu Ekspor', Utilities.formatDate(new Date(), tz, 'dd MMMM yyyy HH:mm:ss')],
      ['Jumlah seluruh data santri', students.length],
      ['Santri aktif', active.length],
      ['Santri putra aktif', male],
      ['Santri putri aktif', female],
      ['Alumni', alumni],
      ['Seluruh rekaman monitoring', monitoringCount],
      ['', ''],
      ['JUMLAH BARIS PER TABEL',''],
    ];
    Object.keys(APP.sheets).forEach(n => summaryRows.push([n, counts[n] || 0]));
    summary.getRange(1,1,summaryRows.length,2).setValues(summaryRows);
    summary.getRange(1,1,1,2).merge().setFontFamily('Times New Roman').setFontSize(16)
      .setFontWeight('bold').setBackground('#173f35').setFontColor('#ffffff');
    summary.getRange(2,1,summaryRows.length-1,2).setFontFamily('Times New Roman').setFontSize(12);
    summary.getRange(2,1,summaryRows.length-1,1).setFontWeight('bold');
    summary.setColumnWidth(1,300); summary.setColumnWidth(2,190); summary.setFrozenRows(1);
    SpreadsheetApp.flush();

    const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    const response = UrlFetchApp.fetch(
      'https://www.googleapis.com/drive/v3/files/' + tempId + '/export?mimeType=' + encodeURIComponent(mime),
      {headers:{Authorization:'Bearer ' + ScriptApp.getOAuthToken()}, muteHttpExceptions:true}
    );
    if (response.getResponseCode() !== 200) {
      throw new Error('Ekspor XLSX gagal (HTTP ' + response.getResponseCode() + '). Periksa otorisasi Google Drive dan UrlFetch.');
    }
    const file = DriveApp.createFile(response.getBlob().setName('Database_Lengkap_PPMAH_AlHadi_' + stamp + '.xlsx'));
    file.setDescription('Ekspor privat seluruh database SIM Santri PPMAH Al-Hadi. Termasuk seluruh kolom dan riwayat monitoring.');
    log_('EXPORT_DATABASE', 'Ekspor database lengkap: ' + file.getName());
    return {ok:true, name:file.getName(), url:file.getDownloadUrl(), total:students.length};
  } finally {
    try { DriveApp.getFileById(tempId).setTrashed(true); } catch(e) {}
  }
}

function exportActiveDirectoryXlsx(token) {
  requireAdmin_(token);
  const ss = SpreadsheetApp.getActive();
  const tz = APP.timezone || 'Asia/Jakarta';
  const stamp = Utilities.formatDate(new Date(), tz, 'yyyyMMdd_HHmmss');
  const data = getAdminData(token);
  const active = (data.students || []).filter(s => String(s.STATUS_SANTRI || 'AKTIF').toUpperCase() === 'AKTIF')
    .sort((a,b) => String(a.NAMA_LENGKAP || '').localeCompare(String(b.NAMA_LENGKAP || ''), 'id'));
  const male = active.filter(s => String(s.JENIS_KELAMIN).toUpperCase() === 'L');
  const female = active.filter(s => String(s.JENIS_KELAMIN).toUpperCase() === 'P');
  const temp = SpreadsheetApp.create('TEMP_DIREKTORI_ALHADI_' + stamp);
  const tempId = temp.getId();
  try {
    const summary = temp.getSheets()[0];
    summary.setName('Ringkasan');
    const cfg = {};
    rows_('KONFIGURASI').forEach(r => cfg[String(r.KEY || '')] = r.VALUE || '');
    const summaryRows = [
      ['DIREKTORI SANTRI AKTIF',''],
      ['Nama Pesantren', cfg.NAMA_PESANTREN || APP.name],
      ['Waktu Ekspor', Utilities.formatDate(new Date(), tz, 'dd MMMM yyyy HH:mm:ss')],
      ['Total santri aktif', active.length],
      ['Santri putra', male.length],
      ['Santri putri', female.length]
    ];
    summary.getRange(1,1,summaryRows.length,2).setValues(summaryRows);
    summary.getRange(1,1,1,2).merge().setFontFamily('Times New Roman').setFontSize(16)
      .setFontWeight('bold').setBackground('#173f35').setFontColor('#ffffff');
    summary.getRange(2,1,summaryRows.length-1,2).setFontFamily('Times New Roman').setFontSize(12);
    summary.getRange(2,1,summaryRows.length-1,1).setFontWeight('bold');
    summary.setColumnWidth(1,270); summary.setColumnWidth(2,190); summary.setFrozenRows(1);

    const headers = ['NO','NOMOR_INDUK','NAMA_LENGKAP','JENIS_KELAMIN','NO_WA_SANTRI','NAMA_WALI','WA_WALI','KOMPLEK','NAMA_KAMAR'];
    [[ 'Santri Putra', male ], ['Santri Putri', female ]].forEach(([name, list]) => {
      const sh = temp.insertSheet(name);
      const matrix = [headers].concat(list.map((s,i) => [
        i+1, s.NOMOR_INDUK || '', s.NAMA_LENGKAP || '',
        String(s.JENIS_KELAMIN).toUpperCase()==='L' ? 'Putra' : 'Putri',
        s.NO_WA_SANTRI || '', s.NAMA_WALI || '', s.WA_WALI || '',
        s.KOMPLEK || '', s.NAMA_KAMAR || ''
      ]));
      sh.getRange(1,1,matrix.length,headers.length).setNumberFormat('@').setValues(matrix);
      styleExportSheet_(sh, headers.length, matrix.length);
    });
    SpreadsheetApp.flush();
    const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    const response = UrlFetchApp.fetch(
      'https://www.googleapis.com/drive/v3/files/' + tempId + '/export?mimeType=' + encodeURIComponent(mime),
      {headers:{Authorization:'Bearer ' + ScriptApp.getOAuthToken()}, muteHttpExceptions:true}
    );
    if (response.getResponseCode() !== 200) throw new Error('Ekspor direktori XLSX gagal (HTTP ' + response.getResponseCode() + ').');
    const file = DriveApp.createFile(response.getBlob().setName('Direktori_Santri_Aktif_PPMAH_AlHadi_' + stamp + '.xlsx'));
    file.setDescription('Ekspor privat direktori santri aktif PPMAH Al-Hadi.');
    log_('EXPORT_DIRECTORY', 'Ekspor direktori santri aktif: ' + file.getName());
    return {ok:true, name:file.getName(), url:file.getDownloadUrl(), total:active.length, male:male.length, female:female.length};
  } finally {
    try { DriveApp.getFileById(tempId).setTrashed(true); } catch(e) {}
  }
}

function exportSheetName_(name) {
  return String(name).split('').map(ch => '[]*?:/\\\\'.indexOf(ch) >= 0 ? '_' : ch).join('').slice(0,31) || 'Data';
}
function styleExportSheet_(sheet, cols, rowCount) {
  sheet.setFrozenRows(1);
  sheet.getRange(1,1,1,cols).setFontFamily('Times New Roman').setFontSize(12)
    .setFontWeight('bold').setBackground('#173f35').setFontColor('#ffffff');
  if (rowCount > 1) {
    sheet.getRange(2,1,rowCount-1,cols).setFontFamily('Times New Roman').setFontSize(12);
    sheet.getRange(1,1,rowCount,cols).createFilter();
  }
  sheet.autoResizeColumns(1, Math.min(cols,20));
}


function getStudentForEdit(token,id){
  requireAdmin_(token);
  const s=rows_('MASTER_SANTRI').find(x=>String(x.ID_SANTRI)===String(id));
  if(!s) throw new Error('Santri tidak ditemukan.');
  const f=rows_('DATA_KELUARGA').find(x=>String(x.ID_SANTRI)===String(id))||{};
  const a=rows_('DATA_AKADEMIK').find(x=>String(x.ID_SANTRI)===String(id))||{};
  const p=rows_('DATA_KEPESANTRENAN').find(x=>String(x.ID_SANTRI)===String(id))||{};
  return {id:s.ID_SANTRI,nomorInduk:s.NOMOR_INDUK,nama:s.NAMA_LENGKAP,nik:s.NIK,noKK:s.NO_KK,nisn:s.NISN_NIM,tempatLahir:s.TEMPAT_LAHIR,tanggalLahir:s.TANGGAL_LAHIR,jenisKelamin:s.JENIS_KELAMIN,anakKe:s.ANAK_KE,jumlahSaudara:s.JUMLAH_SAUDARA,statusKeluarga:s.STATUS_KELUARGA,wa:s.NO_WA_SANTRI,email:s.EMAIL,rt:s.RT,rw:s.RW,dusun:s.DUSUN,desa:s.DESA,kecamatan:s.KECAMATAN,kabupaten:s.KABUPATEN,provinsi:s.PROVINSI,kodePos:s.KODE_POS,alamat:s.ALAMAT,riwayatPenyakit:s.RIWAYAT_PENYAKIT,ukuranBaju:s.UKURAN_BAJU,berkasKK:s.BERKAS_KK==='YA',berkasKtpKtm:s.BERKAS_KTP_KTM==='YA',pernyataanSetuju:s.PERNYATAAN_SETUJU==='YA',penandatangan:s.NAMA_PENANDA_TANGAN,tanggalPernyataan:s.TANGGAL_PERNYATAAN,documentUrl:s.DOCUMENT_URL,documentName:s.DOCUMENT_NAME,namaAyah:f.NAMA_AYAH,pekerjaanAyah:f.PEKERJAAN_AYAH,penghasilanAyah:f.PENGHASILAN_AYAH,waAyah:f.WA_AYAH,namaIbu:f.NAMA_IBU,pekerjaanIbu:f.PEKERJAAN_IBU,penghasilanIbu:f.PENGHASILAN_IBU,waIbu:f.WA_IBU,namaWali:f.NAMA_WALI,hubunganWali:f.HUBUNGAN_WALI,waWali:f.WA_WALI,statusPendidikan:a.STATUS_PENDIDIKAN,kampus:a.NAMA_KAMPUS,fakultas:a.FAKULTAS,prodi:a.PROGRAM_STUDI,semester:a.SEMESTER,tahunAkademik:a.TAHUN_MASUK,organisasi:a.ORGANISASI,keahlian:a.KEAHLIAN,statusTinggal:p.STATUS_TINGGAL,program:p.PROGRAM_SANTRI,tanggalMasuk:p.TANGGAL_MASUK};
}

function getAlumniReport(token,year){
  requireAdmin_(token);
  const all=rows_('MASTER_SANTRI').filter(r=>String(r.STATUS_SANTRI)==='ALUMNI');
  const filtered=year?all.filter(r=>{
    const d=r.TANGGAL_STATUS?new Date(r.TANGGAL_STATUS):null;
    return d && !isNaN(d) && String(d.getFullYear())===String(year);
  }):all;
  return filtered.sort((a,b)=>String(a.NAMA_LENGKAP).localeCompare(String(b.NAMA_LENGKAP),'id'))
    .map(r=>({NOMOR_INDUK:r.NOMOR_INDUK||'',NAMA_LENGKAP:r.NAMA_LENGKAP||'',JENIS_KELAMIN:r.JENIS_KELAMIN||'',TAHUN_MASUK:String(r.NOMOR_INDUK||'').slice(12,14)||'',TANGGAL_ALUMNI:r.TANGGAL_STATUS||'',STATUS:'ALUMNI'}));
}
function getDashboard(token){requireAdmin_(token);return dashboard_();}
function dashboard_(){
  const a=rows_('MASTER_SANTRI'), total=a.length;
  const count=s=>a.filter(r=>String(r.STATUS_SANTRI)===s).length;
  const male=a.filter(r=>String(r.JENIS_KELAMIN)==='L').length;
  const female=a.filter(r=>String(r.JENIS_KELAMIN)==='P').length;
  // Dashboard menampilkan snapshot jumlah santri aktif per bulan,
  // bukan jumlah formulir/pendaftaran baru. Tidak membuat sheet otomatis.
  const months={};
  const activitySheet=SpreadsheetApp.getActive().getSheetByName('REKAM_KEAKTIFAN');
  if(activitySheet && activitySheet.getLastRow()>1){
    const values=activitySheet.getDataRange().getValues();
    const headers=values[0].map(String),ix={};headers.forEach((h,i)=>ix[h]=i);
    if(ix.PERIODE!==undefined && ix.STATUS_KEAKTIFAN!==undefined){
      values.slice(1).forEach(row=>{
        const period=String(row[ix.PERIODE]||'');
        if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(period))return;
        if(!months[period])months[period]={period:period,count:0,male:0,female:0};
        const st=String(row[ix.STATUS_KEAKTIFAN]||'');
        if(st==='AKTIF'||st==='BARU'){
          months[period].count++;
          if(ix.JENIS_KELAMIN!==undefined){if(row[ix.JENIS_KELAMIN]==='L')months[period].male++;if(row[ix.JENIS_KELAMIN]==='P')months[period].female++;}
        }
      });
    }
  }
  const trend=Object.keys(months).sort().slice(-12).map(k=>months[k]);
  return {total,active:count('AKTIF'),alumni:count('ALUMNI'),calon:count('CALON_SANTRI'),cuti:count('CUTI'),nonaktif:count('NONAKTIF'),keluar:count('KELUAR'),male,female,
    malePct:total?Math.round(male/total*100):0,femalePct:total?Math.round(female/total*100):0,trend:trend};
}
function searchStudents(token,q){
  requireAdmin_(token); const term=String(q||'').toLowerCase();
  return rows_('MASTER_SANTRI').filter(r=>!term||[r.NAMA_LENGKAP,r.NOMOR_INDUK,r.NISN_NIM].some(v=>String(v||'').toLowerCase().includes(term))).slice(0,500);
}
/** Nomor induk wajib diisi sesuai ketentuan resmi pesantren; tidak dibuat otomatis. */

function saveStudentDocument_(upload, studentId){
  if(!upload || !upload.data) return {};
  const name=String(upload.name||'dokumen-santri').replace(/[\\/:*?"<>|#%{}[\]]/g,'_').slice(0,120);
  const mime=String(upload.mimeType||'application/pdf');
  const allowed=['application/pdf','image/jpeg','image/png'];
  if(!allowed.includes(mime)) throw new Error('Dokumen harus berupa PDF, JPG, atau PNG.');
  const bytes=Utilities.base64Decode(String(upload.data));
  if(bytes.length>10*1024*1024) throw new Error('Ukuran dokumen maksimal 10 MB.');
  const props=PropertiesService.getScriptProperties();
  let folderId=props.getProperty('SANTRI_DOC_FOLDER_ID'), folder;
  if(folderId){try{folder=DriveApp.getFolderById(folderId);}catch(e){folder=null;}}
  if(!folder){folder=DriveApp.createFolder('SIM Santri Al-Hadi - Dokumen Santri');props.setProperty('SANTRI_DOC_FOLDER_ID',folder.getId());}
  const blob=Utilities.newBlob(bytes,mime,studentId+'_'+name);
  const file=folder.createFile(blob);
  return {DOCUMENT_FILE_ID:file.getId(),DOCUMENT_URL:file.getUrl(),DOCUMENT_NAME:name};
}

function saveStudent(token,p){
  requireAdmin_(token); p=p||{};
  if(!/^\d{18}$/.test(String(p.nomorInduk||'').trim())) throw new Error('Nomor induk harus 18 digit: 12 digit NSPP + 2 digit tahun + 4 digit nomor urut.');
  if(!String(p.nama||'').trim()) throw new Error('Nama lengkap wajib diisi.');
  if(p.id) return updateStudent_(p);
  const lock=LockService.getScriptLock();lock.waitLock(15000);
  try{
    const masterSh=SpreadsheetApp.getActive().getSheetByName('MASTER_SANTRI');
    const masterHeaders=masterSh.getRange(1,1,1,masterSh.getLastColumn()).getValues()[0];
    const nomorCol=masterHeaders.indexOf('NOMOR_INDUK')+1;
    const existingNomors=masterSh.getLastRow()>1?masterSh.getRange(2,nomorCol,masterSh.getLastRow()-1,1).getDisplayValues().flat():[];
    if(existingNomors.some(v=>String(v).trim()===String(p.nomorInduk).trim())) throw new Error('Nomor induk sudah terdaftar.');
    const now=new Date(),id=Utilities.getUuid();
    const documentData=saveStudentDocument_(p.documentUpload,id);
    append_('MASTER_SANTRI',{ID_SANTRI:id,NOMOR_INDUK:String(p.nomorInduk).trim(),NAMA_LENGKAP:String(p.nama).trim(),
      NIK:p.nik||'',NO_KK:p.noKK||'',NISN_NIM:p.nisn||'',TEMPAT_LAHIR:p.tempatLahir||'',TANGGAL_LAHIR:p.tanggalLahir||'',
      JENIS_KELAMIN:p.jenisKelamin||'',ANAK_KE:p.anakKe||'',JUMLAH_SAUDARA:p.jumlahSaudara||'',STATUS_KELUARGA:p.statusKeluarga||'',NO_WA_SANTRI:p.wa||'',EMAIL:p.email||'',
      RT:p.rt||'',RW:p.rw||'',DUSUN:p.dusun||'',DESA:p.desa||'',KECAMATAN:p.kecamatan||'',KABUPATEN:p.kabupaten||'',PROVINSI:p.provinsi||'',KODE_POS:p.kodePos||'',ALAMAT:p.alamat||'',RIWAYAT_PENYAKIT:p.riwayatPenyakit||'',UKURAN_BAJU:p.ukuranBaju||'',BERKAS_KK:p.berkasKK==='on'?'YA':'TIDAK',BERKAS_KTP_KTM:p.berkasKtpKtm==='on'?'YA':'TIDAK',PERNYATAAN_SETUJU:p.pernyataanSetuju==='on'?'YA':'TIDAK',NAMA_PENANDA_TANGAN:p.penandatangan||'',TANGGAL_PERNYATAAN:p.tanggalPernyataan||now,DOCUMENT_FILE_ID:documentData.DOCUMENT_FILE_ID||'',DOCUMENT_URL:documentData.DOCUMENT_URL||'',DOCUMENT_NAME:documentData.DOCUMENT_NAME||'',TANGGAL_DAFTAR:now,
      STATUS_SANTRI:'AKTIF',TANGGAL_STATUS:now,CREATED_AT:now,UPDATED_AT:now,UPDATED_BY:'SEKRETARIAT'});
    append_('RIWAYAT_STATUS',{ID_RIWAYAT:Utilities.getUuid(),ID_SANTRI:id,STATUS_LAMA:'',STATUS_BARU:'AKTIF',TANGGAL_PERUBAHAN:now,ALASAN:'Pendaftaran awal',DICATAT_OLEH:'SEKRETARIAT'});
    append_('DATA_KELUARGA',{ID_KELUARGA:Utilities.getUuid(),ID_SANTRI:id,NAMA_AYAH:p.namaAyah||'',PEKERJAAN_AYAH:p.pekerjaanAyah||'',PENGHASILAN_AYAH:p.penghasilanAyah||'',WA_AYAH:p.waAyah||'',NAMA_IBU:p.namaIbu||'',PEKERJAAN_IBU:p.pekerjaanIbu||'',PENGHASILAN_IBU:p.penghasilanIbu||'',WA_IBU:p.waIbu||'',NAMA_WALI:p.namaWali||'',HUBUNGAN_WALI:p.hubunganWali||'',WA_WALI:p.waWali||''});
    append_('DATA_AKADEMIK',{ID_AKADEMIK:Utilities.getUuid(),ID_SANTRI:id,STATUS_PENDIDIKAN:p.statusPendidikan||'',NAMA_KAMPUS:p.kampus||'',FAKULTAS:p.fakultas||'',PROGRAM_STUDI:p.prodi||'',SEMESTER:p.semester||'',TAHUN_MASUK:p.tahunAkademik||'',ORGANISASI:p.organisasi||'',KEAHLIAN:p.keahlian||''});
    append_('DATA_KEPESANTRENAN',{ID_KEPESANTRENAN:Utilities.getUuid(),ID_SANTRI:id,STATUS_TINGGAL:p.statusTinggal||'',PROGRAM_SANTRI:p.program||'',TANGGAL_MASUK:p.tanggalMasuk||now,GEDUNG_ID:'',KAMAR_ID:''});
    log_('CREATE_STUDENT',p.nomorInduk+' - '+p.nama);
    return {ok:true,id:id,nomorInduk:p.nomorInduk};
  }finally{lock.releaseLock();}
}
function updateStudent_(p){
  const id=String(p.id), current=rows_('MASTER_SANTRI').find(r=>String(r.ID_SANTRI)===id);
  if(!current) throw new Error('Data santri yang akan diubah tidak ditemukan.');
  const duplicate=rows_('MASTER_SANTRI').some(r=>String(r.NOMOR_INDUK)===String(p.nomorInduk).trim()&&String(r.ID_SANTRI)!==id);
  if(duplicate) throw new Error('Nomor induk sudah digunakan santri lain.');
  const now=new Date();
  const documentData=saveStudentDocument_(p.documentUpload,id);
  updateById_('MASTER_SANTRI','ID_SANTRI',id,{DOCUMENT_FILE_ID:documentData.DOCUMENT_FILE_ID||current.DOCUMENT_FILE_ID||'',DOCUMENT_URL:documentData.DOCUMENT_URL||current.DOCUMENT_URL||'',DOCUMENT_NAME:documentData.DOCUMENT_NAME||current.DOCUMENT_NAME||'',NOMOR_INDUK:String(p.nomorInduk).trim(),NAMA_LENGKAP:String(p.nama).trim(),NIK:p.nik||'',NO_KK:p.noKK||'',NISN_NIM:p.nisn||'',TEMPAT_LAHIR:p.tempatLahir||'',TANGGAL_LAHIR:p.tanggalLahir||'',JENIS_KELAMIN:p.jenisKelamin||'',ANAK_KE:p.anakKe||'',JUMLAH_SAUDARA:p.jumlahSaudara||'',STATUS_KELUARGA:p.statusKeluarga||'',NO_WA_SANTRI:p.wa||'',EMAIL:p.email||'',RT:p.rt||'',RW:p.rw||'',DUSUN:p.dusun||'',DESA:p.desa||'',KECAMATAN:p.kecamatan||'',KABUPATEN:p.kabupaten||'',PROVINSI:p.provinsi||'',KODE_POS:p.kodePos||'',ALAMAT:p.alamat||'',RIWAYAT_PENYAKIT:p.riwayatPenyakit||'',UKURAN_BAJU:p.ukuranBaju||'',BERKAS_KK:p.berkasKK==='on'?'YA':'TIDAK',BERKAS_KTP_KTM:p.berkasKtpKtm==='on'?'YA':'TIDAK',PERNYATAAN_SETUJU:p.pernyataanSetuju==='on'?'YA':'TIDAK',NAMA_PENANDA_TANGAN:p.penandatangan||'',TANGGAL_PERNYATAAN:p.tanggalPernyataan||'',UPDATED_AT:now,UPDATED_BY:'SEKRETARIAT'});
  const f=rows_('DATA_KELUARGA').find(x=>String(x.ID_SANTRI)===id)||{}, a=rows_('DATA_AKADEMIK').find(x=>String(x.ID_SANTRI)===id)||{}, k=rows_('DATA_KEPESANTRENAN').find(x=>String(x.ID_SANTRI)===id)||{};
  if(f.ID_KELUARGA) updateById_('DATA_KELUARGA','ID_KELUARGA',f.ID_KELUARGA,{NAMA_AYAH:p.namaAyah||'',PEKERJAAN_AYAH:p.pekerjaanAyah||'',PENGHASILAN_AYAH:p.penghasilanAyah||'',WA_AYAH:p.waAyah||'',NAMA_IBU:p.namaIbu||'',PEKERJAAN_IBU:p.pekerjaanIbu||'',PENGHASILAN_IBU:p.penghasilanIbu||'',WA_IBU:p.waIbu||'',NAMA_WALI:p.namaWali||'',HUBUNGAN_WALI:p.hubunganWali||'',WA_WALI:p.waWali||''});
  if(a.ID_AKADEMIK) updateById_('DATA_AKADEMIK','ID_AKADEMIK',a.ID_AKADEMIK,{STATUS_PENDIDIKAN:p.statusPendidikan||'',NAMA_KAMPUS:p.kampus||'',FAKULTAS:p.fakultas||'',PROGRAM_STUDI:p.prodi||'',SEMESTER:p.semester||'',TAHUN_MASUK:p.tahunAkademik||'',ORGANISASI:p.organisasi||'',KEAHLIAN:p.keahlian||''});
  if(k.ID_KEPESANTRENAN) updateById_('DATA_KEPESANTRENAN','ID_KEPESANTRENAN',k.ID_KEPESANTRENAN,{STATUS_TINGGAL:p.statusTinggal||'',PROGRAM_SANTRI:p.program||'',TANGGAL_MASUK:p.tanggalMasuk||''});
  log_('UPDATE_STUDENT',p.nomorInduk+' - '+p.nama); return {ok:true,id:id,nomorInduk:p.nomorInduk};
}

function changeStudentStatus(token,id,status,reason){
  requireAdmin_(token);
  const allowed=['AKTIF','CUTI','NONAKTIF','ALUMNI','KELUAR'];
  if(!allowed.includes(status)) throw new Error('Status tidak valid.');
  if(!String(reason||'').trim()) throw new Error('Alasan perubahan status wajib diisi.');
  const sh=SpreadsheetApp.getActive().getSheetByName('MASTER_SANTRI'),v=sh.getDataRange().getValues(),h=v[0];
  const ix=h.indexOf('ID_SANTRI'),is=h.indexOf('STATUS_SANTRI');
  for(let i=1;i<v.length;i++) if(String(v[i][ix])===String(id)){
    const old=String(v[i][is]),now=new Date();
    sh.getRange(i+1,is+1).setValue(status);
    sh.getRange(i+1,h.indexOf('TANGGAL_STATUS')+1).setValue(now);
    sh.getRange(i+1,h.indexOf('UPDATED_AT')+1).setValue(now);
    sh.getRange(i+1,h.indexOf('UPDATED_BY')+1).setValue('SEKRETARIAT');
    append_('RIWAYAT_STATUS',{ID_RIWAYAT:Utilities.getUuid(),ID_SANTRI:id,STATUS_LAMA:old,STATUS_BARU:status,TANGGAL_PERUBAHAN:now,ALASAN:reason,DICATAT_OLEH:'SEKRETARIAT'});
    if(status==='ALUMNI') append_('ARSIP_ALUMNI',{ID_ARSIP:Utilities.getUuid(),ID_SANTRI:id,NOMOR_INDUK:v[i][h.indexOf('NOMOR_INDUK')],NAMA_LENGKAP:v[i][h.indexOf('NAMA_LENGKAP')],TANGGAL_ALUMNI:now,ALASAN:reason});
    log_('CHANGE_STATUS',id+' '+old+' -> '+status);return {ok:true};
  }
  throw new Error('Santri tidak ditemukan.');
}

function saveComplex(token,p){
  requireAdmin_(token); p=p||{};
  if(!String(p.name||'').trim()) throw new Error('Nama kompleks wajib diisi.');
  const id=p.id||Utilities.getUuid();
  upsert_('MASTER_KOMPLEK','KOMPLEK_ID',id,{KOMPLEK_ID:id,NAMA_KOMPLEK:String(p.name).trim(),JENIS_KELAMIN:p.gender||'',KETERANGAN:p.note||'',STATUS:p.status||'AKTIF'});
  log_('SAVE_COMPLEX',p.name); return {ok:true,id:id};
}
function saveRoom(token,p){
  requireAdmin_(token); p=p||{};
  if(!p.complexId||!String(p.name||'').trim()) throw new Error('Kompleks dan nama kamar wajib diisi.');
  const cap=Number(p.capacity||3); if(cap<0||!Number.isFinite(cap)) throw new Error('Kapasitas tidak valid.');
  const id=p.id||Utilities.getUuid();
  const complex=rows_('MASTER_KOMPLEK').find(x=>String(x.KOMPLEK_ID)===String(p.complexId));
  if(!complex) throw new Error('Kompleks tidak ditemukan.');
  upsert_('MASTER_KAMAR','KAMAR_ID',id,{KAMAR_ID:id,KOMPLEK_ID:p.complexId,GEDUNG_ID:p.complexId,NAMA_KAMAR:String(p.name).trim(),JENIS_KELAMIN:p.gender||complex.JENIS_KELAMIN||'',KAPASITAS:cap,STATUS:p.status||'AKTIF'});
  log_('SAVE_ROOM',p.name+' kapasitas '+cap); return {ok:true,id:id};
}
function assignRoom(token,studentId,roomId){
  requireAdmin_(token);
  const room=rows_('MASTER_KAMAR').find(x=>String(x.KAMAR_ID)===String(roomId));
  if(!room) throw new Error('Kamar tidak ditemukan.');
  const student=rows_('MASTER_SANTRI').find(x=>String(x.ID_SANTRI)===String(studentId));
  if(!student) throw new Error('Santri tidak ditemukan.');
  if(room.JENIS_KELAMIN && student.JENIS_KELAMIN && room.JENIS_KELAMIN!==student.JENIS_KELAMIN) throw new Error('Jenis kelamin santri tidak sesuai dengan kamar.');
  const current=rows_('RIWAYAT_KAMAR').find(x=>String(x.ID_SANTRI)===String(studentId)&&!x.TANGGAL_SELESAI);
  const occupants=rows_('RIWAYAT_KAMAR').filter(x=>String(x.KAMAR_ID)===String(roomId)&&!x.TANGGAL_SELESAI&&String(x.ID_SANTRI)!==String(studentId)).length;
  if(Number(room.KAPASITAS)>=0 && occupants>=Number(room.KAPASITAS)) throw new Error('Kapasitas kamar sudah penuh. Ubah kapasitas kamar terlebih dahulu jika memang diperlukan.');
  const now=new Date();
  if(current) updateById_('RIWAYAT_KAMAR','ID_RIWAYAT',current.ID_RIWAYAT,{TANGGAL_SELESAI:now,STATUS:'PINDAH'});
  append_('RIWAYAT_KAMAR',{ID_RIWAYAT:Utilities.getUuid(),ID_SANTRI:studentId,GEDUNG_ID:room.GEDUNG_ID||room.KOMPLEK_ID,KAMAR_ID:roomId,TANGGAL_MULAI:now,TANGGAL_SELESAI:'',STATUS:'AKTIF',DICATAT_OLEH:'SEKRETARIAT'});
  log_('ASSIGN_ROOM',student.NAMA_LENGKAP+' -> '+room.NAMA_KAMAR); return {ok:true};
}
function upsert_(sheet,key,id,obj){
  const sh=SpreadsheetApp.getActive().getSheetByName(sheet);
  const last=sh.getLastRow(), lastCol=sh.getLastColumn();
  if(last<2){append_(sheet,obj);return;}
  const h=sh.getRange(1,1,1,lastCol).getValues()[0], ix=h.indexOf(key);
  if(ix<0) throw new Error('Kolom kunci '+key+' tidak ditemukan pada '+sheet+'.');
  const keys=sh.getRange(2,ix+1,Math.max(last-1,0),1).getDisplayValues();
  for(let i=0;i<keys.length;i++){
    if(String(keys[i][0])===String(id)){
      const row=sh.getRange(i+2,1,1,lastCol).getValues()[0];
      h.forEach((k,j)=>{if(obj[k]!==undefined)row[j]=obj[k];});
      sh.getRange(i+2,1,1,lastCol).setValues([row]);
      return;
    }
  }
  append_(sheet,obj);
}
function updateById_(sheet,key,id,obj){upsert_(sheet,key,id,obj);}

function rows_(n){const s=SpreadsheetApp.getActive().getSheetByName(n);if(!s||s.getLastRow()<2)return[];const v=s.getDataRange().getValues(),h=v.shift();return v.filter(r=>r.some(x=>x!=='')).map(r=>{const o={};h.forEach((k,i)=>o[k]=r[i] instanceof Date?r[i].toISOString():r[i]);return o;});}
function append_(n,o){
  const s=SpreadsheetApp.getActive().getSheetByName(n);
  const h=s.getRange(1,1,1,s.getLastColumn()).getValues()[0];
  const row=h.map(k=>o[k]===undefined?'':o[k]);
  s.getRange(s.getLastRow()+1,1,1,h.length).setValues([row]);
}
function log_(a,d){append_('LOG_AKTIVITAS',{ID_LOG:Utilities.getUuid(),WAKTU:new Date(),AKTIVITAS:a,DETAIL:d});}
