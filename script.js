    /* =====================================================================
       1. DATA 9 LEMBAR KAJIAN MONOGRAF & GENERATOR ILUSTRASI CANVAS RESOLUSI TINGGI
       ===================================================================== */
    const SPREADS = [
      {
        num: '01',
        title: 'Bab 1: Latar Belakang & Konteks Sosial',
        place: 'Pendahuluan · Walter (2018)',
        kicker: 'LEMBAR 01 / 09 · PENDAHULUAN',
        heading: 'Ekspektasi Peran Gender dalam Masyarakat',
        quote: '“Sikap terhadap peran gender berkaitan dengan keyakinan mengenai pembagian tanggung jawab laki-laki dan perempuan dalam pekerjaan, rumah tangga, serta pengasuhan anak.” — Walter (2018)',
        bullets: [
          'Laki-laki kerap diharapkan sebagai pencari nafkah utama, sementara perempuan dilekatkan pada tanggung jawab domestik.',
          'Spektrum pandangan membentang dari pembagian peran tradisional hingga orientasi egaliter yang menekankan kesetaraan kesempatan.',
          'Mahasiswa etnis Tionghoa dipilih sebagai subjek kajian dengan menghormati keberagaman latar belakang budaya serta pengalaman keluarga.'
        ],
        motif: 'lanterns'
      },
      {
        num: '02',
        title: 'Konsep Budaya & Self-Construal (Li et al., 2024)',
        place: 'Landasan Teori · Bab 2.1',
        kicker: 'LEMBAR 02 / 09 · KONSEP BUDAYA',
        heading: 'Budaya, Nilai Sosial & Self-Construal',
        quote: '“Latar belakang budaya memengaruhi cara individu memahami dirinya melalui dimensi kemandirian (independence) dan keterhubungan sosial (interdependence).” — Li et al. (2024)',
        bullets: [
          'Budaya mencakup nilai, norma, kepercayaan, dan kebiasaan yang diwariskan melalui interaksi sosial lintas generasi.',
          'Self-construal menjelaskan bagaimana individu menafsirkan dirinya di tengah tuntutan otonomi pribadi dan harmoni relasional.',
          'Pemaknaan peran gender tidak bersifat pasif, melainkan hasil negosiasi aktif antara nilai budaya dan refleksi psikologis individu.'
        ],
        motif: 'selfconstrual'
      },
      {
        num: '03',
        title: 'Dinamika Peran Gender Keluarga Etnis Tionghoa',
        place: 'Kurniawan & Ajie (2026) · OECD (2024)',
        kicker: 'LEMBAR 03 / 09 · KONTEKS ETNIS TIONGHOA',
        heading: 'Tradisi Kekeluargaan & Pergeseran Kesetaraan',
        quote: '“Penelitian pada 14 keluarga Tionghoa di Surakarta menunjukkan anak laki-laki dan perempuan dipandang setara, dengan pergeseran kuat menuju pola egaliter pada keluarga dual-earner.” — Kurniawan & Ajie (2026)',
        bullets: [
          'OECD (2024) mencatat norma sosial di Indonesia masih cenderung menempatkan laki-laki di ranah nafkah dan perempuan di ranah domestik.',
          'Dalam keluarga Tionghoa modern, pendidikan tinggi dan partisipasi kerja kedua orang tua mendorong pembagian tugas yang lebih fleksibel.',
          'Laki-laki dan perempuan sama-sama berperan menjaga keharmonisan relasi, stabilitas ekonomi, dan pewarisan nilai keluarga.'
        ],
        motif: 'family'
      },
      {
        num: '04',
        title: 'Teori Peran Sosial (Eagly & Sczesny, 2019)',
        place: 'Landasan Teoretis · Bab 2.1.2',
        kicker: 'LEMBAR 04 / 09 · SOCIAL ROLE THEORY',
        heading: 'Distribusi Peran Sosial & Ekspektasi Perilaku',
        quote: '“Harapan sosial dan pembagian kerja dalam masyarakat membentuk keyakinan normatif mengenai perilaku yang dianggap sesuai bagi laki-laki maupun perempuan.” — Eagly & Sczesny (2019)',
        bullets: [
          'Pembagian peran antara ranah publik (ekonomi/kepemimpinan) dan domestik (pengasuhan) melahirkan stereotip sifat komunal dan agentik.',
          'Ekspektasi sosial yang berulang terinternalisasi menjadi standar moral maupun keyakinan pribadi individu.',
          'Ketika struktur pendidikan dan pekerjaan berubah, ekspektasi peran gender ikut mengalami redefinisi.'
        ],
        motif: 'scales'
      },
      {
        num: '05',
        title: 'Sosialisasi & Internalisasi Nilai Budaya',
        place: 'Proses Psikologis · Bab 2.3',
        kicker: 'LEMBAR 05 / 09 · PROSES PSIKOLOGIS',
        heading: 'Dari Sosialisasi Keluarga ke Internalisasi Pribadi',
        quote: '“Pandangan seseorang mengenai perannya sebagai gender dapat berkembang seiring bertambahnya ilmu pengetahuan dan lingkungan sosial baru, bahkan berbeda dari norma asalnya.” — Li et al. (2024)',
        bullets: [
          'Sosialisasi gender berlangsung sejak dini melalui keluarga, sekolah, teman sebaya, dan media massa (Nugraha & Susilastuti, 2022).',
          'Internalisasi terjadi ketika norma eksternal diadopsi menjadi keyakinan internal mengenai tanggung jawab laki-laki dan perempuan.',
          'Lingkungan kampus perkotaan memberi ruang refleksi kritis terhadap pembagian kerja tradisional.'
        ],
        motif: 'socialization'
      },
      {
        num: '06',
        title: 'Instrumen Skala GRBS: 1996 vs 2012',
        place: 'Kerr & Holden (1996) · Brown & Gladstone (2012)',
        kicker: 'LEMBAR 06 / 09 · INSTRUMEN PSIKOMETRIK',
        heading: 'Gender Role Beliefs Scale (20 Item vs 10 Item)',
        quote: '“GRBS mengukur keyakinan preskriptif mengenai perilaku yang pantas bagi laki-laki dan perempuan pada kontinum tradisional hingga egaliter.” — Kerr & Holden (1996)',
        bullets: [
          'Skala asli Kerr & Holden (1996) terdiri atas 20 pernyataan yang mencakup ranah pekerjaan, domestik, relasi, dan kesopanan.',
          'Brown & Gladstone (2012) mengembangkan versi singkat 10 item dengan properti psikometrik yang ringkas dan reliabel.',
          'Penelitian Kelompok 12 menggunakan skala lengkap 20 item guna menangkap nuansa keyakinan peran gender secara komprehensif.'
        ],
        motif: 'grbs'
      },
      {
        num: '07',
        title: 'Sintesis Penelitian Terdahulu',
        place: 'Tinjauan Empiris · Bab 2.4',
        kicker: 'LEMBAR 07 / 09 · SINTESIS EMPIRIS',
        heading: 'Integrasi Temuan Lintas Budaya & Mahasiswa',
        quote: '“Meskipun mahasiswa memahami konsep umum kesetaraan gender, penerapan praktis pada pembagian tugas domestik dan ekonomi masih terus bernegosiasi.” — Zahra, Arsaad, & Supriyono (2026)',
        bullets: [
          'Gunawan & Tobing (2023) meninjau 9 studi lintas negara (Indonesia, India, Turki, Spanyol, Swedia, Afrika Selatan) dan menegaskan variasi makna gender berbasis budaya.',
          'Nugraha & Susilastuti (2022) menyoroti tarik-menarik antara pembagian kerja tradisional dan kesadaran generasi muda Indonesia.',
          'Integrasi teori peran sosial, self-construal, dan skala GRBS memberikan kerangka utuh untuk memotret persepsi mahasiswa.'
        ],
        motif: 'synthesis'
      },
      {
        num: '08',
        title: 'Kerangka Berpikir Penelitian',
        place: 'Alur Konseptual · Bab 2.5',
        kicker: 'LEMBAR 08 / 09 · KERANGKA BERPIKIR',
        heading: 'Alur Budaya → Internalisasi → Keyakinan GRBS',
        quote: '“Konteks budaya etnis Tionghoa membentuk nilai dan norma sosial yang diproses melalui sosialisasi serta internalisasi hingga tercermin dalam skor GRBS.” — Kelompok 12 (2026)',
        bullets: [
          'Tahap 1: Latar Belakang Budaya Etnis Tionghoa & Orientasi Self-Construal (Independence vs Interdependence).',
          'Tahap 2: Proses Sosialisasi & Internalisasi Nilai Peran Gender dalam keluarga, pendidikan, dan masyarakat.',
          'Tahap 3: Pengukuran Keyakinan Peran Gender via GRBS (20 Item) untuk memetakan taraf Tradisional vs Egaliter.'
        ],
        motif: 'flowchart'
      },
      {
        num: '09',
        title: 'Panduan Skoring & Struktur Lampiran',
        place: 'Likert 1–7 & Reverse-Scoring (R)',
        kicker: 'LEMBAR 09 / 09 · METODE SKORING',
        heading: 'Prosedur Likert 1–7 & Konversi Butir Reverse (R)',
        quote: '“Pada skala GRBS, seluruh butir diselaraskan ke satu arah kontinum sehingga skor rerata tinggi merepresentasikan orientasi peran gender yang egaliter.”',
        bullets: [
          'Responden menilai setiap pernyataan dari 1 (Sangat Tidak Setuju) hingga 7 (Sangat Setuju).',
          'Butir bermuatan tradisional dikonversi (8 − skor mentah), sedangkan butir bermuatan egaliter (seperti butir #7 bertanda R pada versi singkat) diskor langsung.',
          'Rentang interpretasi rerata: 1.00–3.20 (Tradisional), 3.21–4.79 (Moderat/Transisional), dan 4.80–7.00 (Egaliter).'
        ],
        motif: 'scoring'
      }
    ];

    /* Fungsi pembantu membungkus teks pada Canvas 2D */
    function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
      const words = text.split(' ');
      let line = '';
      let linesDrawn = 0;
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          ctx.fillText(line.trim(), x, y);
          line = words[n] + ' ';
          y += lineHeight;
          linesDrawn++;
          if (linesDrawn >= maxLines) return y;
        } else {
          line = testLine;
        }
      }
      if (line.trim()) {
        ctx.fillText(line.trim(), x, y);
        y += lineHeight;
      }
      return y;
    }

    /* Menggambar ilustrasi khusus halaman kiri buku sketsa sesuai topik */
    function drawSpreadIllustration(ctx, motif, cx, cy) {
      ctx.save();
      ctx.translate(cx, cy);

      // Bingkai sketsa halus cat air di halaman kiri
      const grad = ctx.createRadialGradient(0, 0, 20, 0, 0, 250);
      grad.addColorStop(0, 'rgba(143, 45, 42, 0.09)');
      grad.addColorStop(0.55, 'rgba(53, 94, 88, 0.08)');
      grad.addColorStop(1, 'rgba(243, 239, 230, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 245, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#1e2421';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (motif === 'lanterns') {
        // Arsitektur lengkung Peranakan & lentera keseimbangan
        ctx.strokeStyle = 'rgba(30, 36, 33, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 20, 175, Math.PI, 0);
        ctx.lineTo(175, 165);
        ctx.lineTo(-175, 165);
        ctx.closePath();
        ctx.stroke();

        // Dua lentera (Marun & Giok) melambangkan harmoni dua peran
        [[-72, -15, '#8f2d2a'], [72, 12, '#355e58']].forEach(([lx, ly, col]) => {
          ctx.beginPath();
          ctx.moveTo(lx, -145);
          ctx.lineTo(lx, ly - 44);
          ctx.strokeStyle = '#1e2421';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.fillStyle = col;
          ctx.globalAlpha = 0.18;
          ctx.beginPath();
          ctx.ellipse(lx, ly, 42, 46, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;

          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(lx, ly, 42, 46, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(lx, ly, 20, 46, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
      } else if (motif === 'selfconstrual') {
        // Diagram Venn Self-Construal: Independence vs Interdependence (Li et al., 2024)
        ctx.fillStyle = 'rgba(143, 45, 42, 0.13)';
        ctx.strokeStyle = '#8f2d2a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(-55, -10, 115, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(53, 94, 88, 0.14)';
        ctx.strokeStyle = '#355e58';
        ctx.beginPath();
        ctx.arc(55, -10, 115, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#1e2421';
        ctx.font = 'italic 22px "Instrument Serif", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Independence', -95, -15);
        ctx.fillText('Interdependence', 95, -15);
        ctx.font = '600 18px "Newsreader", Georgia, serif';
        ctx.fillText('Self-Construal', 0, 145);
      } else if (motif === 'family') {
        // Meja bundar kekeluargaan Tionghoa & jembatan generasi
        ctx.strokeStyle = '#355e58';
        ctx.fillStyle = 'rgba(53, 94, 88, 0.12)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 10, 155, 68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const angles = [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4];
        angles.forEach((a, idx) => {
          const px = Math.cos(a) * 175;
          const py = Math.sin(a) * 95 + 10;
          ctx.fillStyle = idx % 2 === 0 ? 'rgba(143,45,42,0.22)' : 'rgba(53,94,88,0.22)';
          ctx.strokeStyle = idx % 2 === 0 ? '#8f2d2a' : '#355e58';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.fillStyle = '#1e2421';
        ctx.font = 'italic 22px "Instrument Serif", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Keluarga Dual-Earner & Kesetaraan', 0, 155);
      } else if (motif === 'scales') {
        // Neraca keseimbangan peran sosial (Eagly & Sczesny, 2019)
        ctx.strokeStyle = '#1e2421';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, -135);
        ctx.lineTo(0, 125);
        ctx.moveTo(-70, 125);
        ctx.lineTo(70, 125);
        ctx.moveTo(-135, -85);
        ctx.lineTo(135, -85);
        ctx.stroke();

        // Piringan kiri (Ranah Publik) & kanan (Ranah Domestik)
        [[-135, 'Ranah Publik', '#8f2d2a'], [135, 'Ranah Domestik', '#355e58']].forEach(([sx, label, col]) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx, -85);
          ctx.lineTo(sx - 38, -5);
          ctx.moveTo(sx, -85);
          ctx.lineTo(sx + 38, -5);
          ctx.stroke();

          ctx.fillStyle = col;
          ctx.globalAlpha = 0.16;
          ctx.beginPath();
          ctx.arc(sx, -5, 44, 0, Math.PI);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(sx, -5, 44, 0, Math.PI);
          ctx.stroke();

          ctx.fillStyle = '#1e2421';
          ctx.font = '18px "Newsreader", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, sx, 68);
        });
      } else if (motif === 'socialization') {
        // Jejaring agen sosialisasi: Keluarga, Kampus, Sebaya, Media
        const nodes = [
          [0, 0, 'Individu', '#8f2d2a', 42],
          [-125, -85, 'Keluarga', '#355e58', 32],
          [125, -85, 'Pendidikan', '#355e58', 32],
          [-125, 90, 'Teman Sebaya', '#9c743c', 32],
          [125, 90, 'Media & Norma', '#9c743c', 32]
        ];
        ctx.strokeStyle = 'rgba(30, 36, 33, 0.35)';
        ctx.lineWidth = 1.8;
        for (let i = 1; i < nodes.length; i++) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(nodes[i][0], nodes[i][1]);
          ctx.stroke();
        }
        nodes.forEach(([nx, ny, label, col, r]) => {
          ctx.fillStyle = '#faf7f0';
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(nx, ny, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#1e2421';
          ctx.font = '600 16px "Newsreader", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, nx, ny + r + 22);
        });
      } else if (motif === 'grbs') {
        // Perbandingan Kartu Psikometrik 1996 (20 Item) vs 2012 (10 Item)
        ctx.fillStyle = 'rgba(143, 45, 42, 0.1)';
        ctx.strokeStyle = '#8f2d2a';
        ctx.lineWidth = 2.4;
        ctx.strokeRect(-165, -105, 145, 200);
        ctx.fillRect(-165, -105, 145, 200);

        ctx.fillStyle = 'rgba(53, 94, 88, 0.1)';
        ctx.strokeStyle = '#355e58';
        ctx.strokeRect(20, -105, 145, 200);
        ctx.fillRect(20, -105, 145, 200);

        ctx.fillStyle = '#8f2d2a';
        ctx.font = '44px "Instrument Serif", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('20 Item', -92, -15);
        ctx.font = '16px "Newsreader", Georgia, serif';
        ctx.fillText('Kerr & Holden', -92, 22);
        ctx.fillText('(1996 · Utama)', -92, 46);

        ctx.fillStyle = '#355e58';
        ctx.font = '44px "Instrument Serif", Georgia, serif';
        ctx.fillText('10 Item', 92, -15);
        ctx.font = '16px "Newsreader", Georgia, serif';
        ctx.fillText('Brown & Gladstone', 92, 22);
        ctx.fillText('(2012 · Singkat)', 92, 46);
      } else if (motif === 'synthesis') {
        // Peta lintas budaya 6 studi terdahulu
        ctx.strokeStyle = '#355e58';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -10, 125, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, -10, 62, 125, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-125, -10);
        ctx.lineTo(125, -10);
        ctx.stroke();

        ctx.fillStyle = '#8f2d2a';
        [[-55, -55], [48, -42], [-25, 38], [64, 30], [0, -88], [-76, 12]].forEach(([px, py]) => {
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#1e2421';
        ctx.font = 'italic 21px "Instrument Serif", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('6 Studi Landasan Lintas Budaya (1996–2026)', 0, 152);
      } else if (motif === 'flowchart') {
        // Diagram alur kerangka berpikir Bab 2.5
        const boxes = [
          [-110, 'Budaya Etnis Tionghoa & Self-Construal', '#8f2d2a'],
          [-20, 'Sosialisasi & Internalisasi Nilai Gender', '#9c743c'],
          [70, 'Pengukuran GRBS (20 Item · Likert 1–7)', '#355e58']
        ];
        boxes.forEach(([by, label, col], i) => {
          ctx.fillStyle = '#faf7f0';
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(-165, by - 26, 330, 52, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#1e2421';
          ctx.font = '600 16.5px "Newsreader", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, 0, by + 6);

          if (i < boxes.length - 1) {
            ctx.strokeStyle = '#1e2421';
            ctx.beginPath();
            ctx.moveTo(0, by + 26);
            ctx.lineTo(0, by + 64);
            ctx.stroke();
          }
        });
      } else {
        // Mistar Skoring Likert 1–7 & Reverse Key
        ctx.strokeStyle = '#1e2421';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-165, 0);
        ctx.lineTo(165, 0);
        ctx.stroke();

        for (let i = 1; i <= 7; i++) {
          const tx = -165 + ((i - 1) / 6) * 330;
          ctx.fillStyle = i <= 3 ? '#8f2d2a' : i === 4 ? '#9c743c' : '#355e58';
          ctx.beginPath();
          ctx.arc(tx, 0, 14, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fff';
          ctx.font = 'bold 15px "Newsreader", serif';
          ctx.textAlign = 'center';
          ctx.fillText(String(i), tx, 5);
        }
        ctx.fillStyle = '#8f2d2a';
        ctx.font = '600 17px "Newsreader", serif';
        ctx.textAlign = 'left';
        ctx.fillText('← Tradisional', -165, 42);
        ctx.fillStyle = '#355e58';
        ctx.textAlign = 'right';
        ctx.fillText('Egaliter →', 165, 42);
      }

      ctx.restore();
    }

    /* Merender satu spread buku sketsa (1760 x 1240) menjadi Blob URL beresolusi tinggi */
    function renderSpreadCanvas(spread, index) {
      return new Promise((resolve) => {
        const W = 1760, H = 1240;
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        // Area sampul buku terbuka di tengah kanvas transparan
        const bx = 92, by = 148, bw = W - 184, bh = H - 296;
        const midX = W / 2;

        // 1. Sampul keras luar (Hardcover editorial marun-arang)
        ctx.fillStyle = '#28302c';
        ctx.beginPath();
        ctx.roundRect(bx - 14, by - 12, bw + 28, bh + 24, 22);
        ctx.fill();

        ctx.strokeStyle = 'rgba(181, 139, 76, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx - 8, by - 6, bw + 16, bh + 12, 18);
        ctx.stroke();

        // 2. Tumpukan tepi kertas di kiri & kanan
        for (let layer = 3; layer >= 1; layer--) {
          ctx.fillStyle = layer % 2 === 0 ? '#e3dac8' : '#ebe3d3';
          ctx.beginPath();
          ctx.roundRect(bx - layer * 3, by + layer * 1.5, bw + layer * 6, bh - layer * 3, 12);
          ctx.fill();
        }

        // 3. Halaman Kiri & Halaman Kanan (Kertas krem hangat)
        const pageGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
        pageGrad.addColorStop(0, '#f5f1e7');
        pageGrad.addColorStop(0.46, '#faf7f0');
        pageGrad.addColorStop(0.50, '#e3dccd');
        pageGrad.addColorStop(0.54, '#faf7f0');
        pageGrad.addColorStop(1, '#f4efe4');

        ctx.fillStyle = pageGrad;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 12);
        ctx.fill();

        // Garis buku catatan tipis (ruled lines) di kedua halaman
        ctx.strokeStyle = 'rgba(30, 36, 33, 0.055)';
        ctx.lineWidth = 1;
        for (let ly = by + 130; ly < by + bh - 70; ly += 36) {
          ctx.beginPath();
          ctx.moveTo(bx + 54, ly);
          ctx.lineTo(midX - 42, ly);
          ctx.moveTo(midX + 42, ly);
          ctx.lineTo(bx + bw - 54, ly);
          ctx.stroke();
        }

        // Lipatan jilid tengah (Gutter crease)
        const gutterGrad = ctx.createLinearGradient(midX - 44, by, midX + 44, by);
        gutterGrad.addColorStop(0, 'rgba(30, 36, 33, 0)');
        gutterGrad.addColorStop(0.45, 'rgba(30, 36, 33, 0.11)');
        gutterGrad.addColorStop(0.50, 'rgba(20, 24, 22, 0.24)');
        gutterGrad.addColorStop(0.55, 'rgba(30, 36, 33, 0.10)');
        gutterGrad.addColorStop(1, 'rgba(30, 36, 33, 0)');
        ctx.fillStyle = gutterGrad;
        ctx.fillRect(midX - 44, by, 88, bh);

        // Pita pembatas buku marun UNTAR di bagian bawah tengah
        ctx.fillStyle = '#8f2d2a';
        ctx.beginPath();
        ctx.moveTo(midX - 10, by + bh);
        ctx.lineTo(midX + 10, by + bh);
        ctx.lineTo(midX + 10, by + bh + 46);
        ctx.lineTo(midX, by + bh + 34);
        ctx.lineTo(midX - 10, by + bh + 46);
        ctx.closePath();
        ctx.fill();

        // 4. Konten Halaman Kiri (Ilustrasi Konseptual + Kutipan Landasan)
        const leftX = bx + 64;
        const leftW = (bw / 2) - 118;

        ctx.fillStyle = '#8f2d2a';
        ctx.font = '600 17px "Newsreader", Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText(spread.kicker, leftX, by + 68);

        ctx.strokeStyle = 'rgba(143, 45, 42, 0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(leftX, by + 84);
        ctx.lineTo(leftX + leftW, by + 84);
        ctx.stroke();

        // Gambar ilustrasi sketsa di tengah halaman kiri
        drawSpreadIllustration(ctx, spread.motif, bx + bw * 0.25, by + 350);

        // Kotak kutipan ilmiah di bagian bawah halaman kiri
        const qBoxY = by + bh - 235;
        ctx.fillStyle = 'rgba(53, 94, 88, 0.08)';
        ctx.beginPath();
        ctx.roundRect(leftX, qBoxY, leftW, 170, 12);
        ctx.fill();

        ctx.fillStyle = '#355e58';
        ctx.fillRect(leftX, qBoxY + 14, 5, 142);

        ctx.fillStyle = '#1e2421';
        ctx.font = 'italic 21px "Newsreader", Georgia, serif';
        wrapCanvasText(ctx, spread.quote, leftX + 24, qBoxY + 42, leftW - 44, 30, 4);

        // 5. Konten Halaman Kanan (Narasi Kajian & Poin Analisis)
        const rightX = midX + 54;
        const rightW = (bw / 2) - 118;

        ctx.fillStyle = '#355e58';
        ctx.font = '600 17px "Newsreader", Georgia, serif';
        ctx.textAlign = 'right';
        ctx.fillText('PSIKOLOGI BUDAYA · UNTAR 2026', bx + bw - 64, by + 68);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#1e2421';
        ctx.font = '400 44px "Instrument Serif", Georgia, serif';
        let cursorY = wrapCanvasText(ctx, spread.heading, rightX, by + 138, rightW, 50, 2);

        cursorY += 16;
        ctx.strokeStyle = 'rgba(30, 36, 33, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(rightX, cursorY);
        ctx.lineTo(rightX + rightW, cursorY);
        ctx.stroke();

        cursorY += 42;
        spread.bullets.forEach((bullet, bIdx) => {
          // Penanda nomor butir marun/giok
          ctx.fillStyle = bIdx % 2 === 0 ? '#8f2d2a' : '#355e58';
          ctx.beginPath();
          ctx.arc(rightX + 10, cursorY - 7, 5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#1e2421';
          ctx.font = '400 22.5px "Newsreader", Georgia, serif';
          cursorY = wrapCanvasText(ctx, bullet, rightX + 30, cursorY, rightW - 34, 33, 4);
          cursorY += 22;
        });

        // Catatan kaki halaman kanan
        ctx.fillStyle = 'rgba(30, 36, 33, 0.45)';
        ctx.font = '500 16px "Newsreader", Georgia, serif';
        ctx.fillText(`Kelompok 12 Kelas YV · ${spread.place}`, rightX, by + bh - 46);
        ctx.textAlign = 'right';
        ctx.fillText(`Hal. ${index + 1} dari ${SPREADS.length}`, bx + bw - 64, by + bh - 46);

        canvas.toBlob((blob) => {
          spread.url = URL.createObjectURL(blob);
          resolve(spread.url);
        }, 'image/png');
      });
    }

    /* =====================================================================
       2. ENGINE BUKU INTERAKTIF 3D CURVED PAGE-TURN & DRAGGABLE LOUPE
       ===================================================================== */
    const M = SPREADS.length;
    const wrap = document.getElementById('sbWrap');
    const stage = document.getElementById('sbStage');
    const sb3d = document.getElementById('sb3d');
    const book = document.getElementById('sbBook');
    const capBox = document.getElementById('sbCaptions');
    const hint = document.getElementById('sbHint');
    const pageCounter = document.getElementById('pageCounter');
    const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const N = 18;
    const SPAN = 0.449;
    const BETA = 0.60;
    let idx = 0, turn = null;
    let strips = [];

    function el(t, c) {
      const e = document.createElement(t);
      if (c) e.className = c;
      return e;
    }

    function imgEl(i, side) {
      const im = new Image();
      im.className = 'sb-half-img ' + side;
      im.draggable = false;
      im.alt = SPREADS[i].title;
      im.src = SPREADS[i].url || '';
      return im;
    }

    function halfEl(pos, i) {
      const d = el('div', 'sb-half ' + pos);
      d.appendChild(imgEl(i, pos));
      d.appendChild(el('div', 'gutter-shade ' + pos));
      return d;
    }

    function buildCurl(dir, from, to) {
      strips = [];
      const c = el('div', 'curl ' + dir);
      c.style.setProperty('--n', N);
      c.style.setProperty('--span', SPAN);
      let host = c;
      for (let i = 0; i < N; i++) {
        const s = el('div', 'strip');
        s.style.setProperty('--i', i);
        const gut = 'calc(var(--bw) * 0.5)';
        const sw = 'calc(var(--bw) * ' + SPAN + ' / ' + N + ')';
        const A = 'calc(-1 * (' + gut + ' + ' + i + ' * ' + sw + '))';
        const B = 'calc(' + (i + 1) + ' * ' + sw + ' - ' + gut + ')';
        const f = el('div', 'face front'), b = el('div', 'face back');
        const dress = (e, url, px) => {
          e.style.backgroundImage = 'url(' + url + ')';
          e.style.backgroundPositionX = px;
        };
        dress(f, SPREADS[from].url, dir === 'next' ? A : B);
        dress(b, SPREADS[to].url, dir === 'next' ? B : A);
        f.appendChild(el('div', 'sh'));
        f.appendChild(el('div', 'gl'));
        b.appendChild(el('div', 'sh'));
        b.appendChild(el('div', 'gl'));
        s.appendChild(f);
        s.appendChild(b);
        if (i === N - 1) s.classList.add('edge');
        host.appendChild(s);
        host = s;
        strips.push(s);
      }
      return c;
    }

    function applyTurn(t) {
      const th = Math.PI * t;
      const beta = BETA * Math.sin(Math.PI * t);
      const D = 180 / Math.PI;
      const tt = th + beta, td = (2 * beta) / N;
      sb3d.style.setProperty('--tt', (tt * D).toFixed(2) + 'deg');
      sb3d.style.setProperty('--td', (td * D).toFixed(3) + 'deg');
      sb3d.style.setProperty('--shade', Math.sin(Math.PI * t).toFixed(3));
      fadeCaption(t);
      for (let i = 0; i < strips.length; i++) {
        const l1 = Math.abs(Math.cos(tt - i * td));
        const l2 = Math.abs(Math.cos(tt - (i + 1) * td));
        const st = strips[i].style;
        st.setProperty('--lit', l1.toFixed(3));
        st.setProperty('--a1', ((1 - l1) * 0.62).toFixed(3));
        st.setProperty('--a2', ((1 - l2) * 0.62).toFixed(3));
      }
    }

    function paint() {
      book.textContent = '';
      if (!turn) {
        const f = el('div', 'sb-full');
        const im = new Image();
        im.src = SPREADS[idx].url || '';
        im.alt = SPREADS[idx].title;
        im.draggable = false;
        f.appendChild(im);
        book.appendChild(f);
        sb3d.style.setProperty('--shade', '0');
      } else {
        const next = turn.dir === 'next';
        book.appendChild(halfEl('left', next ? turn.from : turn.to));
        book.appendChild(halfEl('right', next ? turn.to : turn.from));
        book.appendChild(buildCurl(turn.dir, turn.from, turn.to));
        applyTurn(turn.t);
      }
      const a = el('button', 'sb-zone sb-prev'), b = el('button', 'sb-zone sb-next');
      a.setAttribute('aria-label', 'Halaman sebelumnya');
      b.setAttribute('aria-label', 'Halaman berikutnya');
      book.appendChild(a);
      book.appendChild(b);

      const curIdx = turn ? turn.to : idx;
      pageCounter.textContent = `${String(curIdx + 1).padStart(2, '0')} / ${String(M).padStart(2, '0')}`;

      layout();
      caption();
      marks();
      if (typeof syncZoomLayer === 'function') syncZoomLayer();
      if (typeof placeLoupe === 'function') placeLoupe();
    }

    let capOut = null, capIn = null;
    function caption() {
      capBox.textContent = '';
      capOut = capIn = null;
      if (turn) {
        capOut = el('p', 'sb-caption live');
        capOut.textContent = `Lembar ${SPREADS[turn.from].num} — ${SPREADS[turn.from].title}`;
        capBox.appendChild(capOut);
        capIn = el('p', 'sb-caption live');
        capIn.textContent = `Lembar ${SPREADS[turn.to].num} — ${SPREADS[turn.to].title}`;
        capBox.appendChild(capIn);
        fadeCaption(turn.t);
      } else {
        const p = el('p', 'sb-caption');
        p.textContent = `Lembar ${SPREADS[idx].num} — ${SPREADS[idx].title}`;
        capBox.appendChild(p);
      }
    }

    function fadeCaption(t) {
      if (!capOut || !capIn) return;
      const out = 1 - Math.max(0, Math.min(1, (t - 0.10) / 0.28));
      const inn = Math.max(0, Math.min(1, (t - 0.56) / 0.30));
      capOut.style.opacity = out.toFixed(3);
      capIn.style.opacity = inn.toFixed(3);
    }

    function layout() {
      sb3d.style.setProperty('--bw', book.clientWidth + 'px');
    }
    addEventListener('resize', layout);

    /* Spring animation loop */
    let spring = null;
    function animateTo(target, onDone, stiff, damp) {
      spring = { kind: 'spring', v: 0, target, done: onDone, k: stiff || 165, c: damp || 24 };
      kick();
    }
    let raf = null, last = 0;
    function tick(now) {
      raf = null;
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      if (spring && turn) {
        const s = spring;
        const x = turn.t - s.target;
        s.v += (-s.k * x - s.c * s.v) * dt;
        turn.t += s.v * dt;
        if (Math.abs(turn.t - s.target) < 0.002 && Math.abs(s.v) < 0.02) {
          turn.t = s.target;
          spring = null;
          applyTurn(turn.t);
          const d = s.done;
          d && d();
        } else {
          applyTurn(turn.t);
        }
      }
      viewSpring();
      const lmoved = loupeEase();
      if ((spring || viewActive || lmoved) && raf === null) raf = requestAnimationFrame(tick);
    }
    function kick() {
      if (raf === null) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    /* 3D Perspective Tilt & Zoom */
    const TILT_X = 3.8, TILT_Y = 5.8;
    const ZOOM_MIN = 0.9, ZOOM_MAX = 1.45;
    const view = { rx: 0, ry: 0, z: 1, trx: 0, try_: 0, tz: 1 };
    let viewActive = false, lastZ = 1;

    function applyView() {
      sb3d.style.setProperty('--rx', view.rx.toFixed(2) + 'deg');
      sb3d.style.setProperty('--ry', view.ry.toFixed(2) + 'deg');
      sb3d.style.setProperty('--zoom', view.z.toFixed(3));
      if (view.z !== lastZ) {
        lastZ = view.z;
        if (typeof placeLoupe === 'function') placeLoupe();
      }
    }

    function viewSpring() {
      const e = 0.14;
      let moved = false;
      for (const [k, t] of [['rx', 'trx'], ['ry', 'try_'], ['z', 'tz']]) {
        const d = view[t] - view[k];
        if (Math.abs(d) > 0.0006) {
          view[k] += d * e;
          moved = true;
        } else {
          view[k] = view[t];
        }
      }
      if (moved) applyView();
      viewActive = moved;
      return moved;
    }

    function setView(rx, ry, z) {
      view.trx = Math.max(-TILT_X, Math.min(TILT_X, rx));
      view.try_ = Math.max(-TILT_Y, Math.min(TILT_Y, ry));
      view.tz = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
      viewActive = true;
      kick();
      if (typeof syncZoom === 'function') syncZoom();
    }

    function tiltTo(cx, cy) {
      if (drag) return;
      const r = book.getBoundingClientRect();
      if (!r.width) return;
      const nx = Math.max(-1, Math.min(1, (cx - (r.left + r.width / 2)) / (r.width * 0.65)));
      const ny = Math.max(-1, Math.min(1, (cy - (r.top + r.height / 2)) / (r.height * 0.9)));
      setView(-ny * TILT_X, nx * TILT_Y, view.tz);
    }

    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      tiltTo(e.clientX, e.clientY);
    }, { passive: true });
    addEventListener('pointerout', (e) => { if (!e.relatedTarget) setView(0, 0, view.tz); });
    addEventListener('blur', () => setView(0, 0, view.tz));
    stage.addEventListener('dblclick', () => setView(view.trx, view.try_, 1));

    /* Pointer Dragging to Turn Pages */
    let drag = null;
    function bookRect() { return book.getBoundingClientRect(); }
    function hideHint() { hint.classList.add('gone'); }

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const onBook = e.target.closest('.sb-zone');
      if (!onBook) return;
      e.preventDefault();
      stage.setPointerCapture(e.pointerId);
      hideHint();
      const r = bookRect();
      const dir = (e.clientX - r.left) / r.width > 0.5 ? 'next' : 'prev';
      startTurn(dir, 0);
      drag = { dir, x0: e.clientX, w: r.width, moved: 0, vel: 0, tPrev: performance.now() };
    });

    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x0;
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      const raw = (drag.dir === 'next' ? -dx : dx) / (drag.w * 0.62);
      const t = Math.max(0, Math.min(1, raw));
      const now = performance.now();
      drag.vel = (t - (turn ? turn.t : 0)) / Math.max(0.001, (now - drag.tPrev) / 1000);
      drag.tPrev = now;
      if (turn) {
        turn.t = t;
        applyTurn(t);
      }
    });

    function endDrag() {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (!turn) return;
      if (d.moved < 6) {
        commit();
        return;
      }
      const go = turn.t > 0.40 || d.vel > 1.05;
      if (go) commit(); else cancel();
    }
    stage.addEventListener('dragstart', (e) => e.preventDefault());
    stage.addEventListener('selectstart', (e) => e.preventDefault());
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    function startTurn(dir, t) {
      spring = null;
      if (turn) { idx = turn.to; turn = null; }
      if (typeof shoveLoupe === 'function') shoveLoupe(dir);
      const from = idx;
      turn = { dir, from, to: dir === 'next' ? (from + 1) % M : (from - 1 + M) % M, t: t || 0 };
      paint();
    }

    function commit() {
      if (!turn) return;
      if (REDUCED) { idx = turn.to; turn = null; paint(); return; }
      animateTo(1, () => { idx = turn.to; turn = null; paint(); }, 175, 26);
      kick();
    }

    function cancel() {
      if (!turn) return;
      animateTo(0, () => { turn = null; paint(); }, 155, 24);
      kick();
    }

    function step(dir) {
      if (turn) { idx = turn.to; turn = null; }
      startTurn(dir, 0);
      commit();
    }

    function goTo(i) {
      if (i === idx && !turn) return;
      if (turn) { idx = turn.to; turn = null; }
      const fwd = (i - idx + M) % M, back = (idx - i + M) % M;
      if (Math.min(fwd, back) === 1) {
        step(fwd === 1 ? 'next' : 'prev');
        return;
      }
      idx = i;
      paint();
    }

    document.getElementById('sbLeft').onclick = () => step('prev');
    document.getElementById('sbRight').onclick = () => step('next');
    addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      e.preventDefault();
      hideHint();
      step(e.key === 'ArrowRight' ? 'next' : 'prev');
    });

    document.getElementById('heroDown').onclick = () => {
      document.getElementById('ringkasan').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    /* Draggable Magnifying Loupe */
    const loupe = document.getElementById('loupe');
    const zRead = document.getElementById('zRead');
    const loupeBtn = document.getElementById('loupeBtn');
    const zInBtn = document.getElementById('zIn'), zOutBtn = document.getElementById('zOut');
    const zoomWrap = document.getElementById('zoomWrap');
    const zoomInner = document.getElementById('zoomInner');
    const MAG = 2.15;
    let loupeOn = true, lx = null, ly = null, lgrab = null, lTarget = null;

    function loupeSize() {
      return Math.round(Math.max(155, Math.min(242, book.clientWidth * 0.22)));
    }
    function bookBox() {
      return { x: 0, y: 0, w: book.clientWidth, h: book.clientHeight };
    }
    function restLoupe() {
      const b = bookBox();
      lx = b.x + b.w * 0.87;
      ly = b.y + b.h * 0.84;
      placeLoupe();
    }
    function syncZoomLayer() {
      zoomInner.textContent = '';
      for (const c of book.children) {
        if (c.classList.contains('sb-zone')) continue;
        zoomInner.appendChild(c.cloneNode(true));
      }
    }
    function placeLoupe() {
      if (lx === null) return;
      const B = bookBox(), bw = B.w, bh = B.h;
      if (!bw) return;
      const R = loupeSize() / 2, bez = R * 2 * 0.058;
      loupe.style.setProperty('--lr', R * 2 + 'px');
      loupe.style.transform = 'translate3d(' + (lx - R).toFixed(1) + 'px,' + (ly - R).toFixed(1) + 'px,0)';
      if (loupeOn) loupe.classList.add('on');

      const z = view.z, cx = bw / 2, cy = bh / 2;
      const x0 = cx + (bw * 0.05 - cx) * z, x1 = cx + (bw * 0.95 - cx) * z;
      const y0 = cy + (bh * 0.12 - cy) * z, y1 = cy + (bh * 0.88 - cy) * z;
      const nx = Math.max(x0, Math.min(lx, x1));
      const ny = Math.max(y0, Math.min(ly, y1));
      const inside = (lx > x0 && lx < x1 && ly > y0 && ly < y1)
        ? Math.min(lx - x0, x1 - lx, ly - y0, y1 - ly)
        : -Math.hypot(lx - nx, ly - ny);
      const k = Math.max(0, Math.min(1, (inside + R * 0.30) / (R * 0.55)));

      zoomWrap.style.opacity = (loupeOn ? k : 0).toFixed(3);
      if (k <= 0.002) return;
      const r = (R - bez).toFixed(1);
      const mask = 'radial-gradient(circle ' + r + 'px at ' + lx.toFixed(1) + 'px ' + ly.toFixed(1) + 'px,#000 calc(100% - 1px),transparent 100%)';
      zoomWrap.style.webkitMaskImage = mask;
      zoomWrap.style.maskImage = mask;
      const px = cx + (lx - cx) / z, py = cy + (ly - cy) / z, s = MAG * z;
      zoomInner.style.transform = 'translate(' + (lx - px * s).toFixed(1) + 'px,' + (ly - py * s).toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
    }

    function shoveLoupe(dir) {
      if (!loupeOn || lx === null || lgrab) return;
      const b = bookBox();
      const nx = (b.w / 2 + (lx - b.x - b.w / 2) / view.z) / b.w;
      const ny = (b.h / 2 + (ly - b.y - b.h / 2) / view.z) / b.h;
      if (nx < 0.04 || nx > 0.96 || ny < 0.12 || ny > 0.88) return;
      lTarget = { x: b.x + b.w * (dir === 'next' ? 0.13 : 0.87), y: b.y + b.h * 0.84 };
      kick();
    }

    function loupeEase() {
      if (!lTarget) return false;
      if (lgrab) { lTarget = null; return false; }
      const dx = lTarget.x - lx, dy = lTarget.y - ly;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        lx = lTarget.x; ly = lTarget.y; lTarget = null; placeLoupe(); return false;
      }
      lx += dx * 0.17; ly += dy * 0.17; placeLoupe();
      return true;
    }

    loupe.addEventListener('pointerdown', (e) => {
      if (!loupeOn || e.button !== 0) return;
      e.preventDefault(); e.stopPropagation();
      lTarget = null;
      lgrab = { cx: e.clientX, cy: e.clientY, lx0: lx, ly0: ly };
      loupe.classList.add('held');
      loupe.setPointerCapture(e.pointerId);
      hideHint();
    });
    loupe.addEventListener('pointermove', (e) => {
      if (!lgrab) return;
      const b = bookBox(), R = loupeSize() / 2;
      lx = Math.max(b.x - R * 0.6, Math.min(b.x + b.w + R * 0.6, lgrab.lx0 + (e.clientX - lgrab.cx)));
      ly = Math.max(b.y - R * 0.6, Math.min(b.y + b.h + R * 0.8, lgrab.ly0 + (e.clientY - lgrab.cy)));
      placeLoupe();
    });
    function dropLoupe() { lgrab = null; loupe.classList.remove('held'); }
    loupe.addEventListener('pointerup', dropLoupe);
    loupe.addEventListener('pointercancel', dropLoupe);

    loupeBtn.onclick = () => {
      loupeOn = !loupeOn;
      loupeBtn.setAttribute('aria-pressed', String(loupeOn));
      loupe.classList.toggle('on', loupeOn);
      if (loupeOn && lx === null) restLoupe();
    };
    addEventListener('resize', () => { lx = null; restLoupe(); });

    function syncZoom() {
      zRead.textContent = Math.round(view.tz * 100) + '%';
      zOutBtn.disabled = view.tz <= ZOOM_MIN + 0.001;
      zInBtn.disabled = view.tz >= ZOOM_MAX - 0.001;
    }
    zInBtn.onclick = () => { setView(view.trx, view.try_, view.tz * 1.15); hideHint(); };
    zOutBtn.onclick = () => { setView(view.trx, view.try_, view.tz / 1.15); hideHint(); };

    /* =====================================================================
       3. INDEKS 9 LEMBAR KAJIAN (SYNC DENGAN BUKU SKETSA)
       ===================================================================== */
    const plateList = document.getElementById('plateList');
    SPREADS.forEach((p, i) => {
      const li = el('li');
      const b = el('button', 'plate');
      b.type = 'button';
      b.innerHTML = `<span class="n">${p.num}</span><span class="t"></span><span class="p"></span>`;
      b.querySelector('.t').textContent = p.title;
      b.querySelector('.p').textContent = p.place;
      b.onclick = () => {
        goTo(i);
        document.getElementById('sketchbook').scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      li.appendChild(b);
      plateList.appendChild(li);
    });

    function marks() {
      const cur = turn ? turn.to : idx;
      plateList.querySelectorAll('.plate').forEach((b, i) => {
        b.setAttribute('aria-current', i === cur ? 'true' : 'false');
      });
    }

    /* =====================================================================
       4. DAFTAR PUSTAKA LENGKAP 8 REFERENSI ILMIAH
       ===================================================================== */
    const REFERENCES = [
      {
        citation: 'Brown, M. J., & Gladstone, N. (2012). Development of a short version of the Gender Role Beliefs Scale. International Journal of Psychology and Behavioral Sciences, 2(5), 154–158.',
        url: 'https://doi.org/10.5923/j.ijpbs.20120205.05'
      },
      {
        citation: 'Eagly, A. H., & Sczesny, S. (2019). Editorial: Gender roles in the future? Theoretical foundations and future research directions. Frontiers in Psychology, 10, 1965.',
        url: 'https://doi.org/10.3389/fpsyg.2019.01965'
      },
      {
        citation: 'Gunawan, I., & Tobing, D. H. (2023). Gender-role: Bagaimana sudut pandang dan pemaknaannya dalam berbagai budaya? Sebuah literature review. Lentera: Journal of Gender and Children Studies, 3(2), 103–120.',
        url: 'https://doi.org/10.26740/lentera.v3i2.26946'
      },
      {
        citation: 'Kerr, P. S., & Holden, R. R. (1996). Development of the Gender Role Beliefs Scale (GRBS). Journal of Social Behavior and Personality, 11(5).',
        url: ''
      },
      {
        citation: 'Li, K., Wang, F., & Pi, Z. (2024). Culture and self-construal in the age of globalization: An empirical inquiry based on multiple approaches. Frontiers in Psychology, 15, 1353898.',
        url: 'https://doi.org/10.3389/fpsyg.2024.1353898'
      },
      {
        citation: 'Mohammed looti (2025). Gender Role Beliefs Scale (GRBS). Psychological Scales & Instruments Database.',
        url: 'https://db.arabpsychology.com/scales/gender-role-beliefs-scale-grbs/'
      },
      {
        citation: 'Nugraha, S. P., & Susilastuti, D. H. (2022). Peran gender kontemporer di Indonesia—Perubahan dan keberlanjutan: Studi pustaka. Psikologika: Jurnal Pemikiran dan Penelitian Psikologi, 27(2), 331–350.',
        url: 'https://doi.org/10.20885/psikologika.vol27.iss2.art9'
      },
      {
        citation: 'Zahra, L. S., Arsaad, S. W., & Supriyono. (2026). Persepsi mahasiswa terkait kesetaraan gender terhadap peranan dalam keluarga. ENGGANG: Jurnal Pendidikan, Bahasa, Sastra, Seni, dan Budaya, 6(2), 209–220.',
        url: 'https://doi.org/10.37304/enggang.v6i2.26948'
      }
    ];

    const bibList = document.getElementById('bibList');
    REFERENCES.forEach((ref) => {
      const li = document.createElement('li');
      li.className = 'bib-item';
      const fullText = ref.url ? `${ref.citation} ${ref.url}` : ref.citation;
      li.innerHTML = `
        <div>${ref.citation} ${ref.url ? `<a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.url}</a>` : ''}</div>
        <div class="bib-actions">
          <button type="button" class="copy-cite-btn">Salin Sitasi</button>
        </div>
      `;
      li.querySelector('.copy-cite-btn').onclick = () => copyTextFallback(fullText);
      bibList.appendChild(li);
    });

    /* Utilitas Toast & Salin Teks tanpa alert() */
    let toastTimer = null;
    function showToast(msg) {
      const elToast = document.getElementById('toastMsg');
      elToast.textContent = msg;
      elToast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => elToast.classList.remove('show'), 2800);
    }

    function copyTextFallback(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Sitasi berhasil disalin ke papan klip.');
      } catch {
        showToast('Gagal menyalin sitasi.');
      }
      document.body.removeChild(ta);
    }

    /* =====================================================================
       INISIALISASI APLIKASI SAAT HALAMAN DIMUAT
       ===================================================================== */
    window.addEventListener('DOMContentLoaded', async () => {
      await Promise.all(SPREADS.map((sp, i) => renderSpreadCanvas(sp, i)));
      paint();
      applyView();
      syncZoom();
      restLoupe();
    });
