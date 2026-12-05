(function () {
  'use strict';

  // =========================================================================
  // [PENANDA: DATA BARANG LOST & FOUND (6 barang Ditemukan & Hilang sesuai Figma)]
  // Catatan: tiap barang sekarang punya data tambahan buat popup detail
  //   fullLocation      -> lokasi lengkap, kalau kosong pakai shortLocation
  //   fullDate          -> tanggal versi lengkap (tulis "November", bukan "Nov")
  //   detailDescription -> deskripsi yang lebih panjang untuk di popup
  //   whatsapp          -> nomor WA, awali 62 tanpa tanda + (contoh: 628123456789)
  // TODO: nomor WA di bawah masih nomor contoh, jangan lupa diganti!
  // =========================================================================
  var LOST_FOUND_ITEMS = [
    {
      id: 'charger-usbc-65w',
      title: 'Charger Laptop USB-C 65W',
      status: 'Ditemukan',
      category: 'Elektronik',
      shortLocation: 'Lab Komputer 1101',
      fullLocation: 'Lab Komputer 1101, Gedung Baru Fasilkom',
      shortDate: '29 Nov 2026',
      fullDate: '29 November 2026',
      description: 'Charger laptop USB-C 65W ditemukan di Lab Komputer 1101.',
      detailDescription:
        'Adaptor charger laptop warna hitam merek Lenovo 65W beserta kabel USB-C tertinggal di meja baris kedua setelah kelas siang.',
      whatsapp: '08194269999',
      asset: 'assets/charger.svg',
      bgClass: 'bg-[#EBF3FB]',
    },
    {
      id: 'kunci-motor-beat',
      title: 'Kunci Motor Honda Beat',
      status: 'Hilang',
      category: 'Kunci',
      shortLocation: 'Parkiran Fasilkom UI',
      shortDate: '30 Nov 2026',
      fullDate: '30 November 2026',
      description: 'Kunci motor Honda Beat hilang di sekitar parkiran Fasilkom UI.',
      detailDescription:
        'Kunci motor Honda Beat dengan gantungan kunci kecil hilang di sekitar parkiran Fasilkom UI. Terakhir terlihat saat parkir sebelum kelas pagi.',
      whatsapp: '08194269999',
      asset: 'assets/key.svg',
      bgClass: 'bg-[#FCEEEF]',
    },
    {
      id: 'botol-minum-hitam',
      title: 'Botol Minum Hitam 500ml',
      status: 'Ditemukan',
      category: 'Aksesoris',
      shortLocation: 'Gedung A Fasilkom',
      shortDate: '28 Nov 2026',
      fullDate: '28 November 2026',
      description: 'Botol minum hitam berkapasitas 500ml ditemukan di Gedung A Fasilkom.',
      detailDescription:
        'Botol minum warna hitam berkapasitas 500ml ditemukan tertinggal di Gedung A Fasilkom setelah jam kuliah selesai.',
      whatsapp: '6281234567890',
      asset: 'assets/bottle.svg',
      bgClass: 'bg-[#ECF7F0]',
    },
    {
      id: 'dompet-kulit-cokelat',
      title: 'Dompet Kulit Cokelat',
      status: 'Hilang',
      category: 'Tas & Dompet',
      shortLocation: 'Perpustakaan Pusat UI',
      shortDate: '29 Nov 2026',
      fullDate: '29 November 2026',
      description: 'Dompet kulit cokelat hilang di Perpustakaan Pusat UI.',
      detailDescription:
        'Dompet kulit warna cokelat berisi kartu identitas dan kartu mahasiswa hilang di Perpustakaan Pusat UI.',
      whatsapp: '6281234567890',
      asset: 'assets/wallet.svg',
      bgClass: 'bg-[#FDF4E3]',
    },
    {
      id: 'payung-lipat-navy',
      title: 'Payung Lipat Biru Navy',
      status: 'Ditemukan',
      category: 'Lainnya',
      shortLocation: 'Halte Bikun Fakultas Ilmu Keperawatan',
      shortDate: '27 Nov 2026',
      fullDate: '27 November 2026',
      description: 'Payung lipat biru navy ditemukan di Halte Bikun Fakultas Ilmu Keperawatan.',
      detailDescription:
        'Payung lipat warna biru navy ditemukan tertinggal di bangku Halte Bikun Fakultas Ilmu Keperawatan.',
      whatsapp: '6281234567890',
      asset: 'assets/umbrella.svg',
      bgClass: 'bg-[#EEF4FC]',
    },
    {
      id: 'jaket-hoodie-abu',
      title: 'Jaket Hoodie Abu-Abu',
      status: 'Hilang',
      category: 'Pakaian',
      shortLocation: 'Kantin Fasilkom UI',
      shortDate: '30 Nov 2026',
      fullDate: '30 November 2026',
      description: 'Jaket hoodie abu-abu hilang di Kantin Fasilkom UI.',
      detailDescription:
        'Jaket hoodie warna abu-abu ukuran L hilang di Kantin Fasilkom UI saat jam makan siang.',
      whatsapp: '6281234567890',
      asset: 'assets/hoodie.svg',
      bgClass: 'bg-[#F1F5F9]',
    },
  ];

  // =========================================================================
  // [PENANDA: FUNGSI PEMBANTU DOM — membuat elemen HTML & aset gambar SVG]
  // =========================================================================
  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function createImg(src, className, altText) {
    var img = document.createElement('img');
    img.src = src;
    img.alt = altText || '';
    if (!altText) img.setAttribute('aria-hidden', 'true');
    if (className) img.className = className;
    return img;
  }

  // [PENANDA: Membuat badge status menggunakan aset FrameFound.svg / FrameHilang.svg dari Figma]
  function createStatusBadge(status) {
    var isFound = status === 'Ditemukan';
    return createImg(
      isFound ? 'assets/FrameFound.svg' : 'assets/FrameHilang.svg',
      'h-[25px] w-auto shrink-0',
      status
    );
  }

  // [PENANDA: Membuat badge kategori barang menggunakan aset tag.svg]
  function createCategoryBadge(category) {
    var badge = createEl(
      'span',
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F1F5F9] border border-slate-200/80 text-[#475569] text-xs font-medium leading-none'
    );
    badge.appendChild(createImg('assets/tag.svg', 'w-3.5 h-3.5 shrink-0 grayscale opacity-80'));
    badge.appendChild(createEl('span', '', category));
    return badge;
  }

  // [PENANDA: Membuat satu kartu barang (thumbnail, status, kategori, judul, lokasi, tanggal)]
  function createItemCard(item) {
    var card = createEl(
      'article',
      'bg-white border border-slate-200 rounded-xl p-4 text-left transition-all duration-150 hover:border-[#93C5FD] hover:shadow-sm'
    );

    // Thumbnail ilustrasi barang
    var thumb = createEl(
      'div',
      'w-full h-36 rounded-lg ' + item.bgClass + ' flex items-center justify-center overflow-hidden'
    );
    thumb.appendChild(createImg(item.asset, 'w-28 h-24 object-contain'));
    card.appendChild(thumb);

    // Baris badge status (Ditemukan/Hilang) & kategori
    var badges = createEl('div', 'mt-3.5 flex flex-wrap items-center justify-between gap-1.5');
    badges.appendChild(createStatusBadge(item.status));
    badges.appendChild(createCategoryBadge(item.category));
    card.appendChild(badges);

    // Nama barang
    card.appendChild(
      createEl('h3', 'mt-3 text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug', item.title)
    );

    // Baris bawah kartu (lokasi & tanggal)
    var footer = createEl('div', 'mt-2.5 flex items-center justify-between gap-3 text-xs text-[#64748B]');
    var locWrap = createEl('span', 'inline-flex items-center gap-1.5 min-w-0');
    locWrap.appendChild(createImg('assets/location.svg', 'w-3.5 h-3.5 shrink-0 grayscale opacity-75'));
    locWrap.appendChild(createEl('span', 'truncate', item.shortLocation));
    footer.appendChild(locWrap);
    footer.appendChild(createEl('span', 'shrink-0', item.shortDate));
    card.appendChild(footer);

    return card;
  }

  // =========================================================================
  // [PENANDA: INISIALISASI HALAMAN HOME / HERO (index.html)]
  // =========================================================================
  var homePreviewGrid = document.getElementById('home-preview-grid');
  if (homePreviewGrid) {
    // Tampilkan 2 kartu pertama di kotak pratinjau Hero (kartu ke-2 tersembunyi di mobile)
    LOST_FOUND_ITEMS.slice(0, 2).forEach(function (item, idx) {
      var wrapper = createEl('div', idx === 1 ? 'hidden sm:block' : '');
      wrapper.appendChild(createItemCard(item));
      homePreviewGrid.appendChild(wrapper);
    });
  }

  // =========================================================================
  // [PENANDA: INISIALISASI HALAMAN LOST & FOUND (lost-found.html)]
  // =========================================================================
  var listingGrid = document.getElementById('listing-grid');
  if (listingGrid) {
    var categorySelect = document.getElementById('category-select');
    var countBadge = document.getElementById('items-count-badge');
    var statusButtons = document.querySelectorAll('[data-status-tab]');
    var searchInput = document.querySelector('[aria-label="Cari nama barang"]');   

    // Baca parameter status dari URL jika datang dari tautan Semua / Hilang / Ditemukan di Hero
    var urlParams = new URLSearchParams(window.location.search);
    var state = {
      status:
        urlParams.get('status') === 'Hilang' || urlParams.get('status') === 'Ditemukan'
          ? urlParams.get('status')
          : 'Semua',
      category: 'Semua Kategori',

      search: '',   // Menyimpan kata kunci pencarian
    };

    // =========================================================================
    // [PENANDA: IKON SVG — ditulis langsung di sini biar nggak perlu nambah file aset baru]
    // =========================================================================
    var ICONS = {
      phone:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
      info:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
      back:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="10"/><polyline points="12 8 8 12 12 16"/><line x1="16" y1="12" x2="8" y2="12"/></svg>',
    };

    function createInlineIcon(name, className) {
      var wrap = createEl('span', className || 'w-4 h-4');
      wrap.setAttribute('aria-hidden', 'true');
      wrap.innerHTML = ICONS[name]; // aman, isinya cuma string SVG dari atas, bukan input user
      return wrap;
    }

    // [PENANDA: Bikin link WhatsApp (wa.me) + pesan yang sudah terisi otomatis, beda untuk Hilang & Ditemukan]
    function buildWhatsAppUrl(item) {
      // buang semua karakter non-angka, jaga-jaga kalau nomornya ditulis pakai + atau spasi
      var number = String(item.whatsapp || '').replace(/\D/g, '');
      var place = item.fullLocation || item.shortLocation;
      var date = item.fullDate || item.shortDate;
      var message =
        item.status === 'Ditemukan'
          ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua' + item.title +
            '  ' + place + ' pada ' + date + '.\n\n' +
            'Sepertinya itu barang saya yang hilang. Boleh saya tanya, apa barangnya masih ada dan bagaimana cara verifikasinya? Terima kasih banyak, kak.'
          : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua' + item.title +
            '  Ut enim ad minim' + place + '  Ut enim ad minim ' + date + '.\n\n' +
            ' Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';
      // encodeURIComponent supaya spasi dan baris baru tidak merusak link
      return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
    }

    // =========================================================================
    // [PENANDA: ITEM DETAILS — menampilkan detail barang yang dipilih]
    // =========================================================================
    function openItemDetails(item) {
      // Simpan fokus sebelum modal dibuka
      var previousFocus = document.activeElement;
      var modal = createEl(
        'dialog',
        'm-auto w-[calc(100%-2rem)] max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-5 sm:p-8 shadow-2xl backdrop:bg-slate-900/40'
      );
      modal.setAttribute('aria-labelledby', 'item-detail-title');

      // =========================================================================
      // [PENANDA: HEADER MODAL & TOMBOL TUTUP (X)]
      // =========================================================================
      var header = createEl('div', 'flex items-center justify-between mb-5');

      var heading = createEl('h2', 'text-xl sm:text-[22px] font-extrabold text-[#0F172A]', 'Detail Barang');
      heading.id = 'item-detail-title';
      header.appendChild(heading);

      var closeButton = createEl(
        'button',
        'inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EAF1F8] hover:bg-[#DCE8F4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5B94]'
      );
      closeButton.type = 'button';
      closeButton.setAttribute('aria-label', 'Tutup detail barang');
      closeButton.appendChild(createImg('assets/close.svg', 'w-5 h-5'));
      closeButton.addEventListener('click', function () {
        modal.close();
      });

      header.appendChild(closeButton);
      modal.appendChild(header);

      // =========================================================================
      // [PENANDA: BAGIAN ATAS — gambar, badge, nama barang, lokasi & tanggal]
      // =========================================================================
      var thumb = createEl(
        'div',
        'w-full h-44 sm:h-52 rounded-xl ' + item.bgClass + ' flex items-center justify-center'
      );
      thumb.appendChild(createImg(item.asset, 'w-36 h-32 object-contain', item.title));
      modal.appendChild(thumb);

      var badges = createEl('div', 'mt-4 flex flex-wrap items-center gap-2');
      badges.appendChild(createStatusBadge(item.status));
      badges.appendChild(createCategoryBadge(item.category));
      modal.appendChild(badges);

      modal.appendChild(
        createEl('h3', 'mt-4 text-2xl sm:text-[26px] font-extrabold text-[#0F172A] leading-tight', item.title)
      );

      var meta = createEl(
        'div',
        'mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-semibold text-[#475569]'
      );

      var locWrap = createEl('span', 'inline-flex items-center gap-2');
      locWrap.appendChild(createImg('assets/location.svg', 'w-4 h-4 shrink-0'));
      locWrap.appendChild(createEl('span', '', item.fullLocation || item.shortLocation));
      meta.appendChild(locWrap);

      var dateWrap = createEl('span', 'inline-flex items-center gap-2');
      dateWrap.appendChild(createImg('assets/calender.svg', 'w-4 h-4 shrink-0'));
      dateWrap.appendChild(createEl('span', '', item.fullDate || item.shortDate));
      meta.appendChild(dateWrap);

      modal.appendChild(meta);

      // =========================================================================
      // [PENANDA: DESKRIPSI — kalau detailDescription kosong, pakai deskripsi singkat]
      // =========================================================================
      var descWrap = createEl('div', 'mt-5');
      descWrap.appendChild(createEl('h4', 'text-[13px] font-bold text-[#0F172A]', 'Deskripsi'));
      descWrap.appendChild(
        createEl(
          'p',
          'mt-1 text-sm text-[#475569] leading-relaxed',
          item.detailDescription || item.description || 'Deskripsi barang belum tersedia.'
        )
      );
      modal.appendChild(descWrap);

      // =========================================================================
      // [PENANDA: KOTAK INFORMASI TINDAK LANJUT — isinya dibedakan: barang Ditemukan vs Hilang]
      // =========================================================================
      var followUp = createEl('div', 'mt-5 p-4 rounded-xl bg-[#EAF3FB] border border-[#C9DDF0]');

      var followTitle = createEl('div', 'flex items-center gap-2');
      followTitle.appendChild(createInlineIcon('info', 'w-4 h-4 shrink-0 text-[#1E5B94]'));
      followTitle.appendChild(createEl('h4', 'text-sm font-bold text-[#0F172A]', 'Informasi Tindak Lanjut'));
      followUp.appendChild(followTitle);

      followUp.appendChild(
        createEl(
          'p',
          'mt-1.5 text-[13px] text-[#475569] leading-relaxed',
          item.status === 'Ditemukan'
            ? 'Barang sementara diamankan di pos keamanan gedung terkait. Silakan datang langsung pada jam operasional untuk verifikasi kepemilikan.'
            : 'Jika Anda melihat atau menemukan barang ini, silakan hubungi pemilik melalui WhatsApp dan sebutkan lokasi serta waktu penemuannya.'
        )
      );
      modal.appendChild(followUp);

      // =========================================================================
      // [PENANDA: DUA TOMBOL DI BAWAH — Hubungi via WhatsApp (kiri) & Kembali ke Daftar (kanan)]
      // =========================================================================
      // dua tombol pakai style yang sama biar konsisten, jadi disimpan di satu variabel
      var buttonClass =
        'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E5B94] hover:bg-[#164775] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E5B94]';

      var actions = createEl(
        'div',
        'mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'
      );

      // pakai <a>, bukan <button>, karena tombol ini sebenarnya pindah ke link WhatsApp
      var waButton = createEl('a', buttonClass);
      waButton.href = buildWhatsAppUrl(item);
      waButton.target = '_blank'; // buka di tab baru supaya halaman FINDIT tetap terbuka
      waButton.rel = 'noopener noreferrer';
      waButton.setAttribute('aria-label', 'Hubungi via WhatsApp (membuka tab baru)');
      waButton.appendChild(createInlineIcon('phone', 'w-4 h-4 shrink-0'));
      waButton.appendChild(createEl('span', '', 'Hubungi via WhatsApp'));

      var backButton = createEl('button', buttonClass);
      backButton.type = 'button';
      backButton.appendChild(createInlineIcon('back', 'w-4 h-4 shrink-0'));
      backButton.appendChild(createEl('span', '', 'Kembali ke Daftar'));
      backButton.addEventListener('click', function () {
        modal.close();
      });

      // di HP tombolnya tersusun atas-bawah (flex-col), di layar lebar kiri-kanan
      actions.appendChild(waButton);
      actions.appendChild(backButton);
      modal.appendChild(actions);

      document.body.appendChild(modal);

      // =========================================================================
      // [PENANDA: INTERAKSI MODAL — klik area luar & pengembalian fokus]
      // =========================================================================
      modal.addEventListener('click', function (e) {
        var rect = modal.getBoundingClientRect();

        // Klik di dalam batas modal tidak menutup detail barang
        if (e.target === modal && (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )) {
          modal.close();
        }
      });

      // Hapus modal setelah ditutup dan kembalikan fokus ke kartu
      modal.addEventListener('close', function () {
        modal.remove();
        if (previousFocus) previousFocus.focus();
      });

      modal.showModal();
    }

    // Ubah warna tab aktif (Semua = biru, Hilang = merah, Ditemukan = hijau)
    function updateStatusTabsVisual() {
      statusButtons.forEach(function (btn) {
        var tab = btn.getAttribute('data-status-tab');
        var isActive = tab === state.status;
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.className = 'px-3.5 py-1.5 rounded-md text-xs sm:text-sm transition-colors cursor-pointer text-center ';

        if (!isActive) {
          btn.className += 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-200/50 font-medium';
        } else if (tab === 'Hilang') {
          btn.className += 'bg-[#C82838] text-white font-semibold shadow-xs';
        } else if (tab === 'Ditemukan') {
          btn.className += 'bg-[#157347] text-white font-semibold shadow-xs';
        } else {
          btn.className += 'bg-[#1E5B94] text-white font-semibold shadow-xs';
        }
      });
    }

    // =========================================================================
    // [PENANDA: RENDER LISTING — pencarian, filter & jumlah barang]
    // =========================================================================
    // Filter data barang berdasarkan status (Semua / Hilang / Ditemukan) dan kategori
    function renderListing() {
      var filtered = LOST_FOUND_ITEMS.filter(function (item) {
        if (state.status !== 'Semua' && item.status !== state.status) return false;
        if (state.category !== 'Semua Kategori' && item.category !== state.category) return false;
        if (!item.title.toLowerCase().includes(state.search.trim().toLowerCase())) return false;
        return true;
      });

      if (countBadge) {
        countBadge.textContent = filtered.length + ' barang';
      }

      listingGrid.innerHTML = '';

      // =========================================================================
      // [PENANDA: EMPTY STATE & RESET FILTER — hanya ketika tidak ada hasil]
      // =========================================================================
      if (filtered.length === 0) {
        var emptystate = createEl(
          'div',
          'col-span-full text-center py-12'
        );
        emptystate.appendChild(
          createEl(
            'p',
            'text-sm text-[#475569]', 
            'Barang tidak ditemukan. Coba kata kunci atau filter lain.'
          )
        );

        // Tombol untuk mengembalikan semua filter ke kondisi awal
        var resetbutton = createEl(
          'button',
          'mt-3 px-4 py-2 bg-[#1E5B94] text-white rounded-md text-sm font-medium hover:bg-[#155A8A] transition-colors',
          'Reset Filter'
        );
        resetbutton.addEventListener('click', function () {
          // Reset kata kunci, status dan kategori
          state.search = '';
          state.status = 'Semua';
          state.category = 'Semua Kategori';

          // Sinkronkan tampilan input dengan state
          if (searchInput) searchInput.value = '';
          if (categorySelect) categorySelect.value = 'Semua Kategori';

          renderListing();

          if (searchInput) searchInput.focus();
        });

        emptystate.appendChild(resetbutton);
        listingGrid.appendChild(emptystate);
      }

      // =========================================================================
      // [PENANDA: INTERAKSI KARTU BARANG — klik & navigasi keyboard]
      // =========================================================================
      filtered.forEach(function (item) {
        var card = createItemCard(item);
        card.classList.add('cursor-pointer');
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Lihat detail barang: ' + item.title);
        card.addEventListener('click', function () {
          card.focus();
          openItemDetails(item);
        });

        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openItemDetails(item);
          }
        });

        listingGrid.appendChild(card);
      });
      
      updateStatusTabsVisual();
    }

    // Event listener untuk tab status (Semua / Hilang / Ditemukan) & dropdown kategori
    statusButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.status = btn.getAttribute('data-status-tab') || 'Semua';
        renderListing();
      });
    });

    if (categorySelect) {
      categorySelect.addEventListener('change', function (e) {
        state.category = e.target.value;
        renderListing();
      });
    }

    // =========================================================================
    // [PENANDA: EVENT LISTENER PENCARIAN — memperbarui daftar saat mengetik]
    // =========================================================================
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        // Simpan kata kunci dan perbarui daftar setiap kali pengguna mengetik
        state.search = e.target.value;
        renderListing();
      });
    }

    renderListing();
  }

})();