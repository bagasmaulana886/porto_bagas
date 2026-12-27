'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#utama');
const pop = $('#pop');
const menu = $('#menu');
const key = 'bagas.rt04.demo.v1';
const rupiah = value => 'Rp ' + value.toLocaleString('id-ID');
const tanggal = new Date();
const format = options => tanggal.toLocaleDateString('id-ID', {timeZone: 'Asia/Jakarta', ...options});
const hari = format({weekday:'long'});
const hariIni = format({day:'numeric', month:'long', year:'numeric'});
const bulan = format({month:'long', year:'numeric'});
const jenisKelamin = {L:'Laki-laki', P:'Perempuan'};
const statusSurat = ['Menunggu verifikasi','Diproses','Selesai'];
const statusLaporan = ['Diterima','Ditangani','Selesai'];
const statusIuran = ['Belum bayar','Menunggu verifikasi','Lunas'];
const halaman = {beranda:'Beranda', keluarga:'Data warga', surat:'E-Surat', kas:'Kas & iuran', laporan:'Lapor warga', ronda:'Ronda'};
const nama = id => contohKeluarga[id].anggota[0].nama;
const keluarga = () => contohKeluarga.slice(0, state.setuju ? 19 : 18);
const admin = () => state.peran === 'pengurus';
const link = (href, label, cls='act') => `<a class="${cls}" href="#${href}">${label}</a>`;
const tombol = (act, label, id='', cls='btn') => `<button type="button" class="${cls}" data-act="${act}" data-id="${id}">${label}</button>`;
const status = (labels, index) => `<span class="status s${index}">${labels[index]}</span>`;
const kosong = () => ({
  peran:'warga', setuju:false, persen:false,
  surat:[{kk:0, tipe:3, tahap:2},{kk:3, tipe:0, tahap:1},{kk:2, tipe:1, tahap:0}],
  laporan:[{kk:1, tipe:2, tahap:2},{kk:0, tipe:0, tahap:1}],
  iuran:contohKeluarga.map((_,i) => i===1 ? 1 : (i>=2 && i<=13 ? 2 : 0)),
  pindah:false
});
let state=kosong();
try {
  const stored = JSON.parse(sessionStorage.getItem(key));
  if (stored) {
    const integer = (i, max) => Number.isInteger(i) && i>=0 && i<max;
    const valid = items => Array.isArray(items) && items.length<=50 &&
      items.every(x => integer(x.kk,19) && integer(x.tipe,4) && integer(x.tahap,3));
    if (valid(stored.surat) && valid(stored.laporan) && ['warga','pengurus'].includes(stored.peran)
      && stored.iuran?.length===19 && stored.iuran.every(i=>integer(i,3))) state=stored;
  }
} catch { /* Demo tetap berjalan di memori ketika penyimpanan tab dibatasi. */ }
function simpan() {
  try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
}
function route() {
  const page=location.hash.slice(1);
  return Object.hasOwn(halaman,page) ? page : 'beranda';
}
let timer;
function pesan(msg) {
  clearTimeout(timer); $('#notice').textContent=msg;
  timer=setTimeout(()=>$('#notice').textContent='',4300);
}
function dialog(title, html) {
  pop.innerHTML=`<div class="dialog-head"><h2 id="judul-dialog">${title}</h2>
    <button type="button" aria-label="Tutup" data-act="tutup">×</button></div>${html}`;
  if(!pop.open) pop.showModal();
  pop.scrollTop=0;
}
function confirmAction(title, text, action, label, id='') {
  dialog(title,`<p>${text}</p><div class="actions">${tombol(action,label,id)}${tombol('tutup','Batal','','outline')}</div>`);
}
function menuTutup() {
  menu.classList.remove('open');
  $('.menu-trigger').setAttribute('aria-expanded','false');
}
function render() {
  const page=route();
  menuTutup();
  document.querySelectorAll('[data-role]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.role===state.peran)));
  menu.innerHTML=Object.entries(halaman).map(([slug,label])=>
    `<a href="#${slug}" ${page===slug?'aria-current="page"':''}>${slug==='keluarga'&&!admin()?'Keluarga saya':label}</a>`).join('');
  const content={beranda, keluarga:daftarKeluarga, surat:()=>layanan('surat'), kas, laporan:()=>layanan('laporan'), ronda:jadwalRonda};
  document.title=(page==='beranda'?'Portal RT 04':halaman[page])+' · Demo Bagas Maulana';
  main.innerHTML=(page==='beranda'?'':link('beranda','← Kembali ke dashboard','act back'))+content[page]();
}
function pindah() {
  if(pop.open) pop.close();
  render();
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function ubah(msg) {
  if(pop.open)pop.close();
  simpan(); render(); pesan(msg);
}
function heading(title, sub, action='') {
  return `<div class="subhead"><div><h1>${title}</h1><p>${sub}</p></div>${action}</div>`;
}
function beranda() {
  const tugas=state.surat.filter(x=>x.tahap<2).length;
  return `<div class="portal-stream">
    <section class="greeting">
      <img class="neighbourhood" src="/rt04/lingkungan.svg" alt="" width="780" height="390">
      <div class="greeting-copy">
        <p class="local-date"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M7 3v5M17 3v5"/></svg>${hari}, ${hariIni}</p>
        <h1>${admin()?'Pengurus':'Portal Warga'} <span>RT 04</span></h1>
        <p class="address">${admin()? 'Kelola layanan warga Perumahan Asri.' : 'Perumahan Asri, Kelurahan Mandiri Agung'}</p>
        ${admin()?link('keluarga',state.setuju?'Lihat data warga':'Periksa pendaftaran','btn join-link'):tombol('ajuan','Ajukan surat','','btn join-link')}
      </div>
    </section>
    <section id="penduduk" aria-label="Statistik penduduk">${statistik()}</section>
    <section>
      <div class="section-lead"><h2>${admin()?'Tugas pengurus':'Layanan saya'}</h2><p class="small">${admin()?'Admin RT 04':nama(0)+' · '+contohKeluarga[0].alamat}</p></div>
      <div class="quick">
        ${[['surat','Surat pengantar',admin()?tugas+' permohonan aktif':state.surat.filter(x=>x.kk===0).length+' surat diajukan'],
            ['kas','Iuran '+bulan,admin()?state.iuran.filter(x=>x===1).length+' menunggu verifikasi':statusIuran[state.iuran[0]]],
            ['laporan','Laporan warga',state.laporan.filter(x=>x.tahap!==2&&(admin()||x.kk===0)).length+' laporan aktif']].map(([href,t,s])=>
          link(href,'<strong>'+t+'</strong><span>'+s+'</span>','quick-link')).join('')}
      </div>
    </section>
    <section><div class="section-lead"><h2>Kas RT</h2>${link('kas','Lihat buku kas →')}</div>${saldo()}</section>
    <div class="buletin">
      <section><h2>Pengumuman</h2>${agenda.map(([time,title,detail])=>`<details><summary>${title}<small>${time}</small></summary><p>${detail}</p></details>`).join('')}</section>
      <section><h2>Ronda malam ini</h2><p>${hari}, 22.00–04.00 WIB</p><p>${petugas(jadwal.findIndex(x=>x[0]===hari))}</p>${link('ronda','Lihat jadwal seminggu →')}</section>
    </div>
  </div>`;
}
function statistik() {
  const people=keluarga().flatMap(k=>k.anggota);
  const total=people.length;
  const ratio=n=>100*n/total;
  const nilai=n=>`<b>${state.persen?ratio(n).toLocaleString('id-ID',{maximumFractionDigits:1})+'%':n}</b>${state.persen?'':' jiwa'}`;
  const laki=people.filter(p=>p.jk==='L').length;
  const gender=[laki,total-laki];
  const anak=people.filter(p=>p.umur<18).length;
  const lansia=people.filter(p=>p.umur>=60).length;
  return `<div class="section-lead"><div><h2>Data penduduk</h2><p class="small">RT 04 / RW 01 · Data fiktif</p></div>
    <div class="chart-tools">${admin()?link('keluarga','Lihat keluarga →'):''}
    <div class="chart-switch" role="group" aria-label="Satuan grafik">
      <button data-act="jumlah" aria-pressed="${!state.persen}">Jumlah</button>
      <button data-act="persen" aria-pressed="${!!state.persen}">Persentase</button>
    </div></div></div>
    <div class="census">
      <dl class="population-totals">
        <div><dt>Jumlah penduduk</dt><dd><strong>${total}</strong> jiwa</dd></div>
        <div><dt>Jumlah KK</dt><dd><strong>${keluarga().length}</strong> keluarga</dd></div>
      </dl>
      <div class="gender-plot"><h3>Jenis kelamin</h3><div class="donut-body">
        <svg viewBox="0 0 120 120" width="146" height="146" class="population-ring" aria-hidden="true">
        ${gender.map((n,i)=>`<circle class="slice segment-${i}" cx="60" cy="60" r="48" fill="none" stroke-width="19" pathLength="100" stroke-dasharray="${ratio(n)-.9} 100" stroke-dashoffset="${(i?-ratio(laki):0)-.45}" transform="rotate(-90 60 60)"/>`).join('')}</svg>
        <dl class="legend">${gender.map((n,i)=>`<div class="segment-${i}"><dt>${i?'Perempuan':'Laki-laki'}</dt><dd>${nilai(n)}</dd></div>`).join('')}</dl>
      </div></div>
      <div class="age-plot"><h3>Kelompok usia</h3><dl class="age-list">
        ${[['Anak-anak','0–17 tahun',anak],['Dewasa','18–59 tahun',total-anak-lansia],['Lansia','60+ tahun',lansia]].map(([label,range,n])=>
          `<div><dt>${label} <span>${range}</span></dt><dd>${nilai(n)}</dd><dd class="age-track" aria-hidden="true"><span style="width:${ratio(n)}%"></span></dd></div>`).join('')}
      </dl></div>
    </div>`;
}

function anggota(k) {
  return `<div class="members">${k.anggota.map((orang,i)=>`<div class="entry"><div><b>${orang.nama}</b><small>${i===0?'Kepala keluarga':'Anggota keluarga'}</small></div>
     <span>${jenisKelamin[orang.jk]} · ${orang.umur} tahun</span></div>`).join('')}</div>`;
}
function daftarKeluarga() {
  if(!admin()){
    const k=keluarga()[0];
    return heading('Keluarga saya',k.kode+' · '+k.alamat+' · '+k.hunian)+
      `<section class="paper"><h2>${k.anggota.length} anggota keluarga</h2>${anggota(k)}</section>
       <p class="hint">Pilih peran Pengurus untuk melihat daftar seluruh keluarga fiktif.</p>`;
  }
  const baru=contohKeluarga[18];
  return heading('Data warga',keluarga().length+' keluarga aktif · Perumahan Asri')+
    (!state.setuju?`<div class="pending"><div><strong>1 pendaftaran baru</strong><p>${nama(18)} · ${baru.anggota.length} orang · ${baru.alamat}</p></div>${tombol('periksa','Periksa keluarga')}</div>`:'')+
    `<label class="search">Cari nama atau alamat<input id="cari" type="search" placeholder="Misalnya, Budi atau Melati No. 6" autocomplete="off"></label>
    <div class="list">${keluarga().map(k=>`<details data-kk="${k.id}"><summary>${nama(k.id)} · ${k.anggota.length} orang<small>${k.kode} · ${k.alamat} · ${k.hunian}</small></summary>${anggota(k)}</details>`).join('')}</div>
    <p class="hint" id="kosong" hidden>Tidak ada keluarga yang cocok. Coba cari nama lain.</p>`;
}
function petugas(i) {
  const shift=jadwal[i][1].slice();
  if(state.pindah && [0,1].includes(i)) shift[0]=1-i;
  return shift.map(nama).join(', ');
}
function jadwalRonda() {
  return heading('Jadwal ronda','Pos ronda Jalan Melati · 22.00–04.00 WIB',admin()?tombol('tukar','Tukar petugas'):'')+
    `<section class="paper schedules">${jadwal.map(([h],i)=>`<div class="entry ${hari===h?'today':''}"><strong>${h}${hari===h?'<small>Malam ini</small>':''}</strong>
    <div>${petugas(i)}</div></div>`).join('')}</section>`;
}
function buat(tipe) {
  const surat=tipe==='surat';
  const list=surat?contohSurat:contohLaporan;
  const info=pos=>list[pos].slice(1).join(' · ');
  dialog(surat?'Ajukan surat':'Lapor warga',`
    <p>${nama(0)} · ${contohKeluarga[0].alamat}</p>
    <form data-form="${tipe}">
      <label>${surat?'Jenis surat':'Masalah lingkungan'}
      <select name="pilihan">${list.map(([jenis],i)=>`<option value="${i}">${jenis}</option>`).join('')}</select></label>
      <div class="hint"><b>${surat?'Keperluan':'Lokasi dan keterangan'}</b><p id="keterangan">${info(0)}</p></div>
      <p>Setelah dikirim, pilih peran Pengurus untuk memproses ${surat?'surat':'laporan'} ini.</p>
      <div class="actions"><button type="submit" class="btn">${surat?'Kirim pengajuan':'Kirim laporan'}</button>${tombol('tutup','Batal','','outline')}</div>
    </form>`);
  pop.querySelector('select').onchange=e=>$('#keterangan').textContent=info(e.target.value);
}
function layanan(tipe) {
  const surat=tipe==='surat';
  const title=surat?'Surat pengantar':'Lapor warga';
  const labels=surat?statusSurat:statusLaporan;
  const contoh=surat?contohSurat:contohLaporan;
  const steps=surat?['Proses surat','Setujui surat']:['Tangani laporan','Selesaikan'];
  return heading(title,admin()?'Daftar pengajuan semua keluarga.':'Riwayat '+(surat?'surat':'laporan')+' keluarga '+nama(0)+'.',
    admin()?'':tombol(surat?'ajuan':'lapor',surat?'Ajukan surat':'Buat laporan'))+
    `<section class="paper records">${state[tipe].map(({kk,tipe:k,tahap},i)=>{
      if(!admin()&&kk!==0)return '';
      const action=tahap<2&&admin()?tombol('lanjut-'+tipe,steps[tahap],i,'outline'):surat&&tahap===2?tombol('cetak-surat','Lihat surat',i,'outline'):'';
      return `<div class="entry"><div><small>${admin()?nama(kk)+' · ':''}${surat?'SP':'LP'}-${String(i+1).padStart(3,'0')}</small>
       <h2>${contoh[k][0]}</h2><p>${contoh[k].slice(1).join(' · ')}</p></div><div class="flow">${status(labels,tahap)}${action}</div></div>`;
    }).reverse().join('')}</section>`;
}
function transaksi() {
  const jumlah=state.iuran.filter(i=>i===2).length;
  return [['Iuran '+jumlah+' keluarga',jumlah*60000],['Hasil bazar warga',1250000],['Perbaikan lampu jalan',-375000],['Perlengkapan kebersihan',-182000]];
}
function saldo() {
  const awal=3420000;
  const masuk=transaksi().reduce((v,[,n])=>v+Math.max(0,n),0);
  const keluar=transaksi().reduce((v,[,n])=>v-Math.min(n,0),0);
  return `<dl class="cash-ledger">${[['Saldo awal',awal],['Pemasukan',masuk],['Pengeluaran',keluar],['Saldo akhir',awal+masuk-keluar]].map(([k,v])=>`<div><dt>${k}</dt><dd>${rupiah(v)}</dd></div>`).join('')}</dl>`;
}
function buku() {
  return `<div class="ledger">${transaksi().map(([desc,n])=>`<div class="entry"><b>${desc}</b><strong>${n>0?'+':'−'} ${rupiah(Math.abs(n))}</strong></div>`).join('')}</div>`;
}
function kas() {
  const items=keluarga().filter(k=>admin()||k.id===0).sort((a,b)=>(state.iuran[b.id]===1)-(state.iuran[a.id]===1));
  return heading('Kas & iuran',bulan,tombol('cetak-kas','Lihat laporan'))+
    saldo()+`<section class="paper"><h2>Buku kas</h2>${buku()}</section>
    <section class="paper"><h2>${admin()?'Iuran keluarga':'Iuran saya'}</h2><p>Rp 60.000 per KK · Kebersihan, keamanan, dan kas</p>
    ${items.map(k=>{
      const bayar=state.iuran[k.id];
      const action=admin()&&bayar===1?tombol('konfirmasi','Verifikasi iuran',k.id,'outline'):
        !admin()&&bayar===0?tombol('bayar','Simulasikan pembayaran'):'';
      return `<div class="entry"><div><b>${nama(k.id)}</b><small>${k.alamat}</small></div>
      <div class="flow">${status(statusIuran,bayar)}${action}</div></div>`;
    }).join('')}</section>`;
}
function cetak(id) {
  const surat=Number.isInteger(id);
  const item=state.surat[id];
  if(surat&&(!item||item.tahap!==2||(!admin()&&item.kk!==0)))return;
  const detail=surat?`<p>Nomor DEMO-${String(id+1).padStart(3,'0')}/RT04</p>
    <p>Ketua RT 04 RW 01 menerangkan bahwa <b>${nama(item.kk)}</b> tinggal di ${contohKeluarga[item.kk].alamat}, Perumahan Asri.</p>
    <p>Pengurusan <b>${contohSurat[item.tipe][0]}</b></p><p>${contohSurat[item.tipe][1]}</p>`:
    `<p>Periode ${bulan}</p>${saldo()}${buku()}`;
  dialog(surat?'Surat pengantar':'Laporan kas bulanan',`
    <div class="document">
      <div class="kop"><img src="/rt04/lambang.svg" width="58" height="58" alt=""><b>RT 04 / RW 01<br>Perumahan Asri</b></div>
      <strong>CONTOH · DATA FIKTIF · TIDAK BERLAKU</strong>
      <h2>${surat?'Surat Pengantar':'Laporan Kas Bulanan'}</h2>${detail}
      <div class="sign">${hariIni}<br>Ketua RT 04<br><br><b>Ardi Pranata</b></div>
    </div>
    <div class="actions">${tombol('cetak','Cetak / Simpan PDF')}${tombol('tutup','Tutup','','outline')}</div>`);
}


window.addEventListener('hashchange',pindah);
$('.skip').addEventListener('click',e=>{
  e.preventDefault();
  main.focus();
  main.scrollIntoView();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.classList.contains('open')){
    menuTutup(); $('.menu-trigger').focus();
  }
});
document.addEventListener('input',e=>{
  if(e.target.id!=='cari')return;
  const query=e.target.value.trim().toLocaleLowerCase('id-ID');
  let count=0;
  document.querySelectorAll('[data-kk]').forEach(row=>{
    row.hidden=!row.textContent.toLocaleLowerCase('id-ID').includes(query);
    if(!row.hidden)count++;
  });
  $('#kosong').hidden=count!==0;
});
pop.addEventListener('submit',e=>{
  e.preventDefault();
  const tipe=e.target.dataset.form;
  if(admin()||!['surat','laporan'].includes(tipe))return;
  if(state[tipe].length>=50){
    pop.close();
    pesan('Daftar penuh. Pilih Ulangi demo untuk memulai lagi.');
    return;
  }
  state[tipe].push({kk:0,tipe:Number(e.target.elements.pilihan.value),tahap:0});
  simpan(); pop.close();
  if(route()!==tipe)location.hash=tipe;
  else pindah();
  pesan((tipe==='surat'?'Pengajuan':'Laporan')+' terkirim. Pilih Pengurus untuk memprosesnya.');
});
document.addEventListener('click',e=>{
  const el=e.target.closest('button');
  if(!el){
    if(!e.target.closest('#menu')||e.target.closest('a'))menuTutup();
    return;
  }
  const {role,act,id}=el.dataset;
  if(role){
    if(role===state.peran){menuTutup();return;}
    state.peran=role;
    simpan(); pindah();
    pesan(admin()?'Anda sekarang berperan sebagai pengurus.':'Anda kembali sebagai warga, '+nama(0)+'.');
    return;
  }
  if(act==='menu'){
    el.setAttribute('aria-expanded',String(menu.classList.toggle('open')));
    return;
  }
  menuTutup();
  switch(act){
    case 'tutup': pop.close();break;
    case 'reset':
      confirmAction('Ulangi demo?', 'Semua perubahan di tab ini akan dihapus dan data contoh akan kembali seperti semula.', 'ulang','Ya, ulangi');
      break;
    case 'ulang':
      state=kosong();
      ubah('Data contoh sudah dikembalikan.');
      location.hash='beranda';
      window.scrollTo(0,0);
      break;
    case 'jumlah':
    case 'persen':
      state.persen=act==='persen';
      simpan(); $('#penduduk').innerHTML=statistik();
      $(`[data-act="${act}"]`).focus({preventScroll:true});
      break;
    case 'periksa':
      if(admin()&&!state.setuju)dialog('Pendaftaran keluarga',`<p>${contohKeluarga[18].alamat} · ${contohKeluarga[18].hunian}</p>${anggota(contohKeluarga[18])}
        <div class="actions">${tombol('setuju','Setujui keluarga')}${tombol('tutup','Batal','','outline')}</div>`);
      break;
    case 'setuju':
      if(admin()&&!state.setuju){
        state.setuju=true;
        ubah('Keluarga disetujui. Jumlah penduduk di dashboard sudah diperbarui.');
      }
      break;
    case 'ajuan': if(!admin())buat('surat'); break;
    case 'lapor': if(!admin())buat('laporan'); break;
    case 'lanjut-surat':
    case 'lanjut-laporan': {
      const surat=act==='lanjut-surat';
      const item=state[surat?'surat':'laporan'][id];
      if(admin()&&item&&item.tahap<2){
        item.tahap++;
        ubah((surat?'Surat':'Laporan')+' berhasil diperbarui.');
      }
      break;
    }
    case 'bayar':
      if(!admin()&&!state.iuran[0])confirmAction('Simulasikan pembayaran?', 'Gunakan bukti transfer contoh senilai Rp 60.000. Tidak ada uang yang dikirim. Pengurus bisa memverifikasi iuran ini.', 'kirim-bayar','Kirim bukti contoh');
      break;
    case 'kirim-bayar':
      if(!admin()&&!state.iuran[0]){
        state.iuran[0]=1;
        ubah('Bukti contoh terkirim. Pilih Pengurus untuk memverifikasi iuran.');
      }
      break;
    case 'konfirmasi':
      if(admin()&&state.iuran[id]===1)confirmAction('Verifikasi iuran',`Terima iuran ${nama(id)} sebesar Rp 60.000 untuk ${bulan}?`,'lunas','Terima iuran',id);
      break;
    case 'lunas':
      if(admin()&&state.iuran[id]===1){
        state.iuran[id]=2;
        ubah('Iuran lunas. Saldo kas bertambah Rp 60.000.');
      }
      break;
    case 'tukar':
      if(admin())confirmAction('Tukar jadwal ronda?',`Tukar jadwal ${nama(state.pindah?1:0)} pada Senin dengan ${nama(state.pindah?0:1)} pada Selasa?`,'pindahkan','Tukar jadwal');
      break;
    case 'pindahkan':
      if(admin()){
        state.pindah=!state.pindah;
        ubah('Jadwal Senin dan Selasa diperbarui.');
      }
      break;
    case 'cetak-surat': cetak(Number(id)); break;
    case 'cetak-kas': cetak(); break;
    case 'cetak': window.print(); break;
  }
});
render();
