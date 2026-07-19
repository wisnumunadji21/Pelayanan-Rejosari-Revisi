const services = [
    { id:'skd', name:'Surat Keterangan Domisili', icon:'home', desc:'Surat keterangan tempat tinggal untuk keperluan administrasi', syarat:['Fotokopi KTP','Fotokopi KK','Pas Foto 3x4 (1 lembar)'] },
    { id:'sktm', name:'Surat Keterangan Tidak Mampu', icon:'shield-check', desc:'Untuk pengajuan bantuan sosial, keringanan biaya, atau beasiswa', syarat:['Fotokopi KTP','Fotokopi KK','Surat pengantar RT/RW','Penghasilan orang tua (jika pelajar)'] },
    { id:'sp-ktp', name:'Surat Pengantar KTP', icon:'credit-card', desc:'Pengantar untuk pembuatan atau perpanjangan KTP di Disdukcapil', syarat:['Fotokopi KK','Fotokopi KTP lama (jika ada)','Akta kelahiran'] },
    { id:'sp-kk', name:'Surat Pengantar KK', icon:'users', desc:'Pengantar untuk pembuatan, perubahan, atau penambahan anggota KK', syarat:['Fotokopi KK lama','Fotokopi KTP kepala keluarga','Surat nikah/akta kelahiran'] },
    { id:'sku', name:'Surat Keterangan Usaha', icon:'briefcase', desc:'Keterangan untuk keperluan pinjaman modal, bantuan UMKM, atau ijin usaha', syarat:['Fotokopi KTP','Fotokopi KK','Foto lokasi usaha','Surat pengantar RT/RW'] },
    { id:'skp', name:'Surat Keterangan Pindah', icon:'truck', desc:'Untuk keperluan pindah domisili ke kelurahan/desa lain', syarat:['Fotokopi KTP seluruh anggota keluarga','Fotokopi KK','Surat pengantar RT/RW asal'] },
    { id:'sk-kehilangan', name:'Surat Keterangan Kehilangan', icon:'search-x', desc:'Laporan kehilangan dokumen atau barang untuk pembuatan surat baru', syarat:['Fotokopi KTP','Surat pengantar RT/RW','Keterangan saksi (minimal 1 orang)'] },
    { id:'sk-beda-nama', name:'Surat Keterangan Beda Nama', icon:'file-diff', desc:'Untuk penyesuaian nama yang berbeda antar dokumen', syarat:['Fotokopi KTP','Fotokopi KK','Fotokopi Akta Kelahiran','Fotokopi Ijazah','Dokumen yang namanya beda'] },
];

const faqData = [
    { q:'Apakah saya harus datang ke kantor kalurahan?', a:'Tidak perlu untuk tahap pengajuan. Cukup isi formulir online. Saat surat jadi, Anda datang membawa KTP asli.' },
    { q:'Berapa lama proses pembuatan surat?', a:'Umumnya 1-3 hari kerja. Jika berkas kurang lengkap, petugas akan menghubungi via WhatsApp.' },
    { q:'Format file apa yang diterima?', a:'JPG, PNG, dan PDF. Maksimal 5MB per file. Pastikan foto/scan berkas jelas.' },
    { q:'Bagaimana cara cek status?', a:'Gunakan nomor tiket yang Anda terima di halaman "Cek Status" pada website ini.' },
    { q:'Apakah layanan ini gratis?', a:'Ya, 100% gratis. Jika ada pihak yang meminta biaya, laporkan melalui fitur Pengaduan.' },
    { q:'Saya salah mengisi data, apa yang harus dilakukan?', a:'Hubungi petugas via WhatsApp segera. Jika belum diproses, data bisa diperbaiki.' },
];

let currentStep = 1;
let selectedSurat = null;
let uploadedFiles = [];

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderServices();
    renderSuratOptions();
    renderFAQ();
    initObserver();
    initNavScroll();
});

function renderServices() {
    document.getElementById('serviceGrid').innerHTML = services.map((s, i) => `
        <div class="svc-card bg-white rounded-2xl border border-slate-100 p-5 observe cursor-pointer" style="animation-delay:${i*0.08}s" onclick="document.getElementById('ajukan').scrollIntoView({behavior:'smooth'}); setTimeout(()=>{selectSurat('${s.id}')},600)">
            <div class="svc-ico w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <i data-lucide="${s.icon}" class="w-6 h-6 text-blue-700"></i>
            </div>
            <h3 class="font-semibold text-sm mb-1">${s.name}</h3>
            <p class="text-xs text-slate-500 leading-relaxed">${s.desc}</p>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderSuratOptions() {
    document.getElementById('suratOptions').innerHTML = services.map(s => `
        <label class="flex items-start gap-3 p-3.5 rounded-xl border-2 border-slate-200 hover:border-blue-300 cursor-pointer transition-all has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50/50" id="opt-${s.id}">
            <input type="radio" name="jenisSurat" value="${s.id}" onchange="selectSurat('${s.id}')" class="mt-0.5 w-4 h-4 text-blue-700 border-slate-300 focus:ring-blue-500">
            <div>
                <div class="text-sm font-medium text-slate-800">${s.name}</div>
                <div class="text-[11px] text-slate-400 mt-0.5">${s.syarat.length} syarat</div>
            </div>
        </label>
    `).join('');
}

function selectSurat(id) {
    selectedSurat = services.find(s => s.id === id);
    if (!selectedSurat) return;
    if (currentStep !== 2) goStep(2);
    document.getElementById('suratDetail').classList.remove('hidden');
    document.getElementById('suratDetailTitle').textContent = selectedSurat.name;
    document.getElementById('suratDetailDesc').textContent = selectedSurat.desc;
    document.getElementById('suratDetailSyarat').innerHTML = selectedSurat.syarat.map(sy => `<li class="text-xs text-blue-700 flex items-start gap-1.5"><i data-lucide="check" class="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0"></i>${sy}</li>`).join('');
    lucide.createIcons();
}

function renderFAQ() {
    document.getElementById('faqContainer').innerHTML = faqData.map((f, i) => `
        <div class="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <button onclick="toggleFAQ(${i})" class="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors">
                <span class="text-sm font-medium text-slate-800 pr-4">${f.q}</span>
                <i data-lucide="chevron-down" class="w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300" id="faqIcon${i}"></i>
            </button>
            <div class="faq-answer px-5 pb-0" id="faqAns${i}">
                <p class="text-sm text-slate-500 leading-relaxed pb-4">${f.a}</p>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function toggleFAQ(i) {
    const ans = document.getElementById('faqAns'+i);
    const ico = document.getElementById('faqIcon'+i);
    const isOpen = ans.classList.contains('open');
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('[id^="faqIcon"]').forEach(c => c.style.transform = '');
    if (!isOpen) { ans.classList.add('open'); ico.style.transform = 'rotate(180deg)'; }
}

function goStep(step) {
    if (step > currentStep) {
        if (currentStep === 1 && !validateStep1()) return;
        if (currentStep === 2 && !selectedSurat) { showToast('Pilih jenis surat terlebih dahulu','warn'); return; }
    }
    if (step === 4) buildReview();
    document.querySelectorAll('[id^="formStep"]').forEach(el => el.classList.add('hidden'));
    document.getElementById('formStep'+step).classList.remove('hidden');
    for (let i = 1; i <= 4; i++) {
        const ind = document.getElementById('stepInd'+i);
        const circle = ind.querySelector('div');
        const text = ind.querySelector('span');
        if (i < step) {
            circle.className = 'w-8 h-8 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center';
            circle.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
            if(text) text.className = 'text-xs font-medium text-green-600 hidden sm:inline';
        } else if (i === step) {
            circle.className = 'w-8 h-8 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center';
            circle.textContent = i;
            if(text) text.className = 'text-xs font-medium text-blue-900 hidden sm:inline';
        } else {
            circle.className = 'w-8 h-8 rounded-full bg-slate-200 text-slate-400 text-xs font-bold flex items-center justify-center';
            circle.textContent = i;
            if(text) text.className = 'text-xs font-medium text-slate-400 hidden sm:inline';
        }
        if (i < 4) {
            document.getElementById('stepLine'+i).className = i < step ? 'w-8 sm:w-16 h-0.5 bg-green-500 mx-2' : 'w-8 sm:w-16 h-0.5 bg-slate-200 mx-2';
        }
    }
    currentStep = step;
    window.scrollTo({ top: document.getElementById('ajukan').offsetTop - 100, behavior: 'smooth' });
}

function validateStep1() {
    const fields = ['fNik','fKk','fNama','fTmplahir','fTgllahir','fAlamat','fRt','fRw','fHp'];
    for (const id of fields) {
        const el = document.getElementById(id);
        if (!el.value.trim()) {
            el.focus(); el.classList.add('ring-2','ring-red-400');
            setTimeout(()=>el.classList.remove('ring-2','ring-red-400'), 2000);
            showToast('Lengkapi semua field yang wajib diisi','warn'); return false;
        }
    }
    if (document.getElementById('fNik').value.length !== 16) { showToast('NIK harus 16 digit','warn'); return false; }
    return true;
}

function buildReview() {
    document.getElementById('reviewBox').innerHTML = `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <div><span class="text-slate-400">NIK</span><div class="font-medium mt-0.5">${document.getElementById('fNik').value}</div></div>
            <div><span class="text-slate-400">No. KK</span><div class="font-medium mt-0.5">${document.getElementById('fKk').value}</div></div>
            <div><span class="text-slate-400">Nama</span><div class="font-medium mt-0.5">${document.getElementById('fNama').value}</div></div>
            <div><span class="text-slate-400">TTL</span><div class="font-medium mt-0.5">${document.getElementById('fTmplahir').value}, ${formatDate(document.getElementById('fTgllahir').value)}</div></div>
            <div class="sm:col-span-2"><span class="text-slate-400">Alamat</span><div class="font-medium mt-0.5">${document.getElementById('fAlamat').value} — RT ${document.getElementById('fRt').value}/RW ${document.getElementById('fRw').value}</div></div>
            <div><span class="text-slate-400">No. HP</span><div class="font-medium mt-0.5">${document.getElementById('fHp').value}</div></div>
            <div><span class="text-slate-400">Jenis Surat</span><div class="font-medium mt-0.5 text-blue-700">${selectedSurat?.name || '-'}</div></div>
            ${document.getElementById('fKet').value ? `<div class="sm:col-span-2"><span class="text-slate-400">Keterangan</span><div class="font-medium mt-0.5">${document.getElementById('fKet').value}</div></div>` : ''}
            <div class="sm:col-span-2"><span class="text-slate-400">Berkas</span><div class="font-medium mt-0.5">${uploadedFiles.length > 0 ? uploadedFiles.map(f=>f.name).join(', ') : 'Belum ada berkas'}</div></div>
        </div>`;
}

function formatDate(d) {
    if (!d) return '-';
    const m = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    const p = d.split('-'); return parseInt(p[2])+' '+m[parseInt(p[1])-1]+' '+p[0];
}

// ==========================================
// UPLOAD BERKAS (FIX: ERROR HANDLING KUAT)
// ==========================================
function handleFileSelect(e) {
    Array.from(e.target.files).forEach(f => {
        var isImage = f.type.startsWith('image/');
        var isPdf = f.type === 'application/pdf';

        if (!isImage && !isPdf) {
            showToast(f.name + ' bukan gambar atau PDF', 'warn');
            return;
        }
        if (f.size > 5 * 1024 * 1024) {
            showToast(f.name + ' melebihi 5MB', 'warn');
            return;
        }

        var reader = new FileReader();
        reader.onload = function(ev) {
            var originalDataUrl = ev.target.result;

            if (isImage) {
                try {
                    var img = new Image();
                    img.onload = function() {
                        try {
                            var canvas = document.createElement('canvas');
                            var MAX_WIDTH = 800;
                            var scale = Math.min(1, MAX_WIDTH / img.width);
                            canvas.width = Math.round(img.width * scale);
                            canvas.height = Math.round(img.height * scale);
                            var ctx = canvas.getContext('2d');
                            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                            var compressed = canvas.toDataURL('image/jpeg', 0.6);
                            var ukuranKb = Math.round(compressed.length * 0.75 / 1024);
                            uploadedFiles.push({
                                name: f.name.replace(/\.[^/.]+$/, '.jpg'),
                                size: ukuranKb * 1024,
                                dataUrl: compressed
                            });
                        } catch(e) {
                            // Jika kompresi gagal, pakai file asli
                            console.warn('Kompresi gagal, pakai asli:', f.name, e);
                            uploadedFiles.push({ name: f.name, size: f.size, dataUrl: originalDataUrl });
                        }
                        renderFileList();
                    };
                    img.onerror = function() {
                        // Jika gambar gagal dimuat, pakai file asli
                        console.warn('Gambar gagal dimuat, pakai asli:', f.name);
                        uploadedFiles.push({ name: f.name, size: f.size, dataUrl: originalDataUrl });
                        renderFileList();
                    };
                    img.src = originalDataUrl;
                } catch(e) {
                    // Jika Image() gagal dibuat, pakai file asli
                    console.warn('Error membuat Image, pakai asli:', f.name, e);
                    uploadedFiles.push({ name: f.name, size: f.size, dataUrl: originalDataUrl });
                    renderFileList();
                }
            } else {
                // PDF langsung disimpan
                uploadedFiles.push({ name: f.name, size: f.size, dataUrl: originalDataUrl });
                renderFileList();
            }
        };
        reader.onerror = function() {
            showToast('Gagal membaca file ' + f.name, 'warn');
        };
        reader.readAsDataURL(f);
    });
}

function renderFileList() {
    document.getElementById('fileList').innerHTML = uploadedFiles.map((f,i) => `
        <div class="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
            <i data-lucide="file" class="w-4 h-4 text-slate-400 flex-shrink-0"></i>
            <span class="text-xs text-slate-700 flex-1 truncate">${f.name}</span>
            <span class="text-[10px] text-slate-400">${(f.size/1024).toFixed(0)}KB</span>
            <button onclick="uploadedFiles.splice(${i},1);renderFileList();" class="p-1 hover:bg-red-50 rounded-lg"><i data-lucide="x" class="w-4 h-4 text-red-400"></i></button>
        </div>
    `).join('');
    lucide.createIcons();
}

function submitSurat() {
    if (!document.getElementById('fAgree').checked) { showToast('Centang pernyataan terlebih dahulu','warn'); return; }
    
    var btn = document.getElementById('btnSubmit');
    btn.disabled = true;
    btn.innerHTML = '<svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg> Mengirim...';

    var tiket = 'SRJ-2025-' + Math.random().toString(36).substring(2,8).toUpperCase();

    try {
        var berkasData = uploadedFiles.map(function(f) { return { nama: f.name, data: f.dataUrl }; });

        var data = {
            tiket: tiket,
            nik: document.getElementById('fNik').value,
            kk: document.getElementById('fKk').value,
            nama: document.getElementById('fNama').value,
            tempat_lahir: document.getElementById('fTmplahir').value,
            tgl_lahir: document.getElementById('fTgllahir').value,
            alamat: document.getElementById('fAlamat').value,
            rt: document.getElementById('fRt').value,
            rw: document.getElementById('fRw').value,
            hp: document.getElementById('fHp').value,
            jenis_surat: selectedSurat.name,
            keterangan: document.getElementById('fKet').value,
            status: 'menunggu',
            tanggal_ajuan: new Date().toISOString(),
            berkas: berkasData
        };

        db.ref('pengajuan/' + tiket).set(data).then(function() {
            document.getElementById('tiketResult').textContent = tiket;
            openModal('suksesModal');
            document.getElementById('suratForm').reset();
            uploadedFiles = [];
            renderFileList();
            selectedSurat = null;
            document.getElementById('suratDetail').classList.add('hidden');
            goStep(1);
        }).catch(function(err) {
            console.error('GAGAL SIMPAN:', err);
            var errMsg = 'Gagal menyimpan data.';
            if (String(err).indexOf('PERMISSION_DENIED') > -1) {
                errMsg = 'Akses database ditolak. Cek aturan Realtime Database di Firebase Console.';
            } else if (String(err).indexOf('payload') > -1) {
                errMsg = 'Data terlalu besar. Kurangi jumlah/ukuran berkas yang diupload.';
            } else {
                errMsg += ' Coba kirim ulang. Error: ' + String(err).substring(0, 100);
            }
            showToast(errMsg, 'warn');
        }).finally(function() {
            btn.disabled = false;
            btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Kirim Pengajuan';
            lucide.createIcons();
        });

    } catch(e) {
        console.error('ERROR SUBMIT:', e);
        showToast('Terjadi kesalahan saat mengirim. Coba lagi.', 'warn');
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Kirim Pengajuan';
        lucide.createIcons();
    }
}

function cekStatus() {
    var code = document.getElementById('tiketInput').value.trim().toUpperCase();
    var box = document.getElementById('statusResult');
    if (!code) return;
    box.classList.remove('hidden');
    box.innerHTML = '<div class="text-center py-4"><svg class="animate-spin w-6 h-6 text-white/50 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg></div>';
    db.ref('pengajuan/' + code).once('value').then(function(snap) {
        var d = snap.val();
        if (!d) {
            box.innerHTML = '<div class="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center gap-3"><i data-lucide="x-circle" class="w-5 h-5 text-red-400 flex-shrink-0"></i><div><div class="text-sm font-medium text-red-300">Tiket tidak ditemukan</div><div class="text-xs text-red-400/70 mt-0.5">Pastikan nomor tiket benar</div></div></div>';
            lucide.createIcons(); return;
        }
        var sm = { menunggu:{l:'Menunggu Verifikasi',c:'status-menunggu'}, proses:{l:'Sedang Diproses',c:'status-proses'}, selesai:{l:'Selesai (Siap Diambil)',c:'status-selesai'}, ditolak:{l:'Ditolak',c:'status-ditolak'} };
        var st = sm[d.status]||sm.menunggu;
        var steps=['Pengajuan','Verifikasi','Proses Surat','Surat Jadi'];
        var si = d.status==='menunggu'?0:d.status==='proses'?2:d.status==='selesai'?4:0;
        var tgl = new Date(d.tanggal_ajuan).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
        box.innerHTML = '<div class="bg-white/5 rounded-xl p-5 border border-white/10"><div class="flex items-center justify-between mb-4"><div><div class="text-white font-semibold text-sm">'+d.jenis_surat+'</div><div class="text-white/40 text-xs mt-0.5">'+d.nama+' · '+tgl+'</div></div><span class="status-badge '+st.c+'">'+st.l+'</span></div><div class="flex items-center gap-1 mb-4">'+steps.map(function(s,i){return '<div class="flex-1 text-center"><div class="w-7 h-7 mx-auto rounded-full '+(i<si?'bg-green-500 text-white':i===si?'bg-blue-500 text-white':'bg-white/10 text-white/30')+' flex items-center justify-center text-[10px] font-bold mb-1">'+(i<si?'✓':i+1)+'</div><div class="text-[9px] '+(i<=si?'text-white/60':'text-white/20')+'">'+s+'</div></div>';}).join('')+'</div><div class="bg-white/5 rounded-lg p-3 flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0"></i><span class="text-xs text-white/60">'+(d.catatan_admin||'Silakan tunggu proses verifikasi oleh petugas.')+'</span></div></div>';
        lucide.createIcons();
    }).catch(function() {
        box.innerHTML = '<div class="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-300">Terjadi kesalahan jaringan.</div>';
    });
}

function submitPengaduan(e) { e.preventDefault(); closeModal('pengaduanModal'); e.target.reset(); showToast('Pengaduan berhasil dikirim.','ok'); }
function openModal(id) { var m=document.getElementById(id); m.classList.remove('hidden'); m.classList.add('flex'); document.body.style.overflow='hidden'; }
function closeModal(id) { var m=document.getElementById(id); m.classList.add('hidden'); m.classList.remove('flex'); document.body.style.overflow=''; }
function toggleMobile() { document.getElementById('mobileMenu').classList.toggle('open'); }

function showToast(msg, type) {
    type = type || 'ok';
    var box = document.getElementById('toastBox');
    var t = document.createElement('div');
    t.className = (type==='ok'?'bg-green-600':'bg-amber-500') + ' text-white text-sm px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 anim-fade';
    t.innerHTML = '<i data-lucide="'+(type==='ok'?'check-circle-2':'alert-triangle')+'" class="w-4 h-4"></i> ' + msg;
    box.appendChild(t);
    lucide.createIcons();
    setTimeout(function() { t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(function(){t.remove()},300); }, 5000);
}

function initObserver() {
    var obs = new IntersectionObserver(function(entries) { entries.forEach(function(e) { if(e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }); }, { threshold: 0.1 });
    document.querySelectorAll('.observe').forEach(function(el) { obs.observe(el); });
}

function initNavScroll() {
    var nav = document.getElementById('navbar');
    var btt = document.getElementById('btt');
    window.addEventListener('scroll', function() {
        nav.classList.toggle('shadow-md', window.scrollY > 50);
        if (window.scrollY > 400) { btt.classList.remove('opacity-0','translate-y-4','pointer-events-none'); btt.classList.add('opacity-100','translate-y-0'); }
        else { btt.classList.add('opacity-0','translate-y-4','pointer-events-none'); btt.classList.remove('opacity-100','translate-y-0'); }
        var sections=['beranda','layanan','ajukan','cek-status','faq','kontak']; var cur='';
        sections.forEach(function(id) { var s=document.getElementById(id); if(s&&window.scrollY>=s.offsetTop-120) cur=id; });
        document.querySelectorAll('.nav-lk').forEach(function(lk) {
            lk.classList.remove('active','text-slate-900'); lk.classList.add('text-slate-500');
            if(lk.getAttribute('href')==='#'+cur) { lk.classList.add('active','text-slate-900'); lk.classList.remove('text-slate-500'); }
        });
    });
}