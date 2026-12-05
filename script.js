(function () {
  'use strict';

  // =========================================================================
  // [PENANDA: DATA BARANG LOST & FOUND (6 barang Ditemukan & Hilang sesuai Figma)]
  // =========================================================================
  var LOST_FOUND_ITEMS = [
    {
      id: 'charger-usbc-65w',
      title: 'Charger Laptop USB-C 65W',
      status: 'Ditemukan',
      category: 'Elektronik',
      shortLocation: 'Lab Komputer 1101',
      shortDate: '29 Nov 2026',
      description: 'Charger laptop USB-C 65W ditemukan di Lab Komputer 1101.',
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
      description: 'Kunci motor Honda Beat hilang di sekitar parkiran Fasilkom UI.',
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
      description: 'Botol minum hitam berkapasitas 500ml ditemukan di Gedung A Fasilkom.',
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
      description: 'Dompet kulit cokelat hilang di Perpustakaan Pusat UI.',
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
      description: 'Payung lipat biru navy ditemukan di Halte Bikun Fakultas Ilmu Keperawatan.',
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
      description: 'Jaket hoodie abu-abu hilang di Kantin Fasilkom UI.',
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
    // [PENANDA: ITEM DETAILS — menampilkan detail barang yang dipilih]
    // =========================================================================
    function openItemDetails(item) {
      // Simpan fokus sebelum modal dibuka
      var previousFocus = document.activeElement;
      var modal = createEl(
        'dialog',
        'm-auto w-11/12 max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl backdrop:bg-black/50'  
      );

      modal.setAttribute('aria-label', 'Detail Barang');

      // =========================================================================
      // [PENANDA: HEADER MODAL & TOMBOL TUTUP (X)]
      // =========================================================================
      var header = createEl(
        'div',
        'flex items-center justify-between mb-4'
      );

      header.appendChild(
        createEl('h2', 'text-xl font-bold', 'Detail Barang')
      );

      // Tombol X untuk menutup modal
      var closeButton = createEl(
        'button',
        'p-3 rounded-lg hover:bg-slate-100 cursor-pointer'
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
      // [PENANDA: KONSTRUKSI INFORMASI BARANG — ilustrasi, status, kategori, nama, lokasi & tanggal]
      // =========================================================================
      var thumb = createEl(
        'div',
        'w-full h-44 rounded-lg ' + item.bgClass + ' flex items-center justify-center'
      );

      thumb.appendChild(
        createImg(item.asset, 'w-32 h-28 object-contain', item.title)
      );
      modal.appendChild(thumb);

      // Status dan kategori barang
      var badges = createEl(
        'div',
        'mt-3.5 flex flex-wrap items-center gap-2'
      );
      badges.appendChild(createStatusBadge(item.status));
      badges.appendChild(createCategoryBadge(item.category));
      
      modal.appendChild(badges);

      // Nama dan deskripsi barang
      modal.appendChild(
        createEl('h3', 'mt-3 text-xl font-bold', item.title)
      );

      modal.appendChild(
        createEl(
          'p',
          'mt-2 text-sm text-[#475569] leading-relaxed',
          item.description || 'Deskripsi barang belum tersedia.'
        )
      );

      // Lokasi
      var location = createEl(
        'div',
        'mt-4 flex items-center gap-2 text-sm text-[#64748B]'
      );

      location.appendChild(
        createImg('assets/location.svg', 'w-4 h-4')
      );

      location.appendChild(
        createEl('span', '', item.shortLocation)
      );

      modal.appendChild(location);

      // Tanggal
      var date = createEl(
        'div',
        'mt-1 flex items-center gap-2 text-sm text-[#64748B]'
      );
      
      date.appendChild(
        createImg('assets/calender.svg', 'w-4 h-4')
      );

      date.appendChild(
        createEl('span', '', item.shortDate)
      );
      
      modal.appendChild(date);

      // INFORMASI TINDAK LANJUT (keterangan data simulasi)
      var followUp = createEl(
        'div',
        'mt-5 p-4 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE]'
      );

      followUp.appendChild(
        createEl(
          'h4',
          'font-semibold text-sm text-[#1E5B94]',
          'Informasi Tindak Lanjut'
        )
      );

      followUp.appendChild(
        createEl(
          'p',
          'mt-2 text-sm text-[#475569]',
          'Informasi tindak lanjut belum tersedia pada versi demo.'
        )
      );
      

      followUp.appendChild(
        createEl(
          'p',
          'mt-2 text-xs text-[#64748B]',
          'Informasi barang berikut merupakan data simulasi.'
        )
      );

      // =========================================================================
      // [PENANDA: TOMBOL KEMBALI KE DAFTAR]
      // =========================================================================
      var backButton = createEl(
        'button',
        'mt-5 w-full px-6 py-3 rounded-lg bg-[#1E5B94] text-white text-base font-semibold hover:bg-[#164775] cursor-pointer',
        'Kembali ke Daftar'
      );

      backButton.addEventListener('click', function () {
        modal.close();
      });

      modal.appendChild(followUp);
      modal.appendChild(backButton);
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
