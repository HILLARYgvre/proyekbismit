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

    // Baca parameter status dari URL jika datang dari tautan Semua / Hilang / Ditemukan di Hero
    var urlParams = new URLSearchParams(window.location.search);
    var state = {
      status:
        urlParams.get('status') === 'Hilang' || urlParams.get('status') === 'Ditemukan'
          ? urlParams.get('status')
          : 'Semua',
      category: 'Semua Kategori',
    };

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

    // Filter data barang berdasarkan status (Semua / Hilang / Ditemukan) dan kategori
    function renderListing() {
      var filtered = LOST_FOUND_ITEMS.filter(function (item) {
        if (state.status !== 'Semua' && item.status !== state.status) return false;
        if (state.category !== 'Semua Kategori' && item.category !== state.category) return false;
        return true;
      });

      if (countBadge) {
        countBadge.textContent = filtered.length + ' barang';
      }

      listingGrid.innerHTML = '';
      filtered.forEach(function (item) {
        listingGrid.appendChild(createItemCard(item));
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

    renderListing();
  }
})();
