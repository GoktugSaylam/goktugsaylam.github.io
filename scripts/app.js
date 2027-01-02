const SOCIALS_URL = "https://links.goktugsaylam.com/";
const EMAIL_ADDRESS = "contact@goktugsaylam.com";

const COPY_ICON_SVG = `<svg class="copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:none;"><path d="M5 13l4 4L19 7"/></svg>`;

const GALLERY_ITEMS = [
  {
    src: "/assets/gallery/turkic-jam-budapest.webp",
    w: 1280,
    h: 853,
    title: { tr: "Turkic Game Jam 2026", en: "Turkic Game Jam 2026" },
    date: { tr: "Kas 2026", en: "Nov 2026" },
    caption: { tr: "Halay Yılanı ile Budapeşte finalinde 6 ülke arasında birincilik.", en: "1st place among 6 countries at the Budapest finals with Halay Yılanı." }
  },
  {
    src: "/assets/gallery/tedu-jam-night.webp",
    w: 1200,
    h: 1600,
    title: { tr: "TEDU Jam 2025", en: "TEDU Jam 2025" },
    date: { tr: "Şub 2025", en: "Feb 2025" },
    caption: { tr: "TEDU Jam 2025, SaboteLight geliştirme süreci.", en: "TEDU Jam 2025, working on SaboteLight." }
  },
  {
    src: "/assets/gallery/ayazjam-25.webp",
    w: 800,
    h: 600,
    title: { tr: "AYAZJAM 2025", en: "AYAZJAM 2025" },
    date: { tr: "Ara 2025", en: "Dec 2025" },
    caption: { tr: "ACM Gazi tarafından düzenlenen AYAZJAM 2025'ten OSTİMTECH Yazılım Topluluğu hatıra fotoğrafı.", en: "OSTİMTECH Software Club group photo at AYAZJAM 2025, hosted by ACM Gazi." }
  },
  {
    src: "/assets/gallery/ostimtech-jam-stage.webp",
    w: 800,
    h: 533,
    title: { tr: "OSTİMTECH Jam 2026", en: "OSTİMTECH Jam 2026" },
    date: { tr: "Mar 2026", en: "Mar 2026" },
    caption: { tr: "OSTİMTECH Jam 2026 kapanışında plaket takdimi.", en: "Plaque presentation at the OSTİMTECH Jam 2026 closing ceremony." }
  },
  {
    src: "/assets/gallery/ggj-2026.webp",
    w: 800,
    h: 600,
    title: { tr: "Global Game Jam 2026", en: "Global Game Jam 2026" },
    date: { tr: "Şub 2026", en: "Feb 2026" },
    caption: { tr: "ODTÜ Teknokent ATOM, Global Game Jam 2026.", en: "ODTÜ Teknokent ATOM, Global Game Jam 2026." }
  },
  {
    src: "/assets/gallery/ostimtech-jam-crowd.webp",
    w: 1280,
    h: 640,
    title: { tr: "OSTİMTECH Jam 2025", en: "OSTİMTECH Jam 2025" },
    date: { tr: "May 2025", en: "May 2025" },
    caption: { tr: "OSTİMTECH Jam 2025 katılımcıları ve organizasyon ekibi.", en: "OSTİMTECH Jam 2025 participants and organizing team." }
  },
  {
    src: "/assets/gallery/tedu-jam-award.webp",
    w: 1280,
    h: 853,
    title: { tr: "TEDU Jam 2025", en: "TEDU Jam 2025" },
    date: { tr: "Şub 2025", en: "Feb 2025" },
    caption: { tr: "SaboteLight ile ikincilik ve En Özgün Oyun Mekaniği ödülü.", en: "2nd Place and Most Original Game Mechanic award with SaboteLight." }
  },
  {
    src: "/assets/gallery/club-booth.webp",
    w: 1600,
    h: 1200,
    title: { tr: "Topluluk Tanıtım Günleri", en: "Student Club Fair" },
    date: { tr: "Eki 2026", en: "Oct 2026" },
    caption: { tr: "OSTİMTECH Yazılım Topluluğu ve NAR Kampüs tanıtım standı.", en: "OSTİMTECH Software Club and NAR Campus booth." }
  },
  {
    src: "/assets/gallery/flashcards-talk.webp",
    w: 800,
    h: 1067,
    title: { tr: "HACKGDG 2025", en: "HACKGDG 2025" },
    date: { tr: "May 2025", en: "May 2025" },
    caption: { tr: "HACKGDG 2025 Hackathon proje sunumu.", en: "Project presentation at the HACKGDG 2025 Hackathon." }
  },
  {
    src: "/assets/gallery/event-logistics.webp",
    w: 1600,
    h: 1200,
    title: { tr: "Junior Jam 2026", en: "Junior Jam 2026" },
    date: { tr: "Eki 2026", en: "Oct 2026" },
    caption: { tr: "Junior Jam sırasında sıcak yemek ve ekipman taşırken asansörde.", en: "Hauling hot meals and gear in the elevator during Junior Jam." }
  }
];

const CONTENT = {
  tr: {
    nav: { home: "Ana Sayfa", orgs: "Topluluk", projects: "Projeler", gallery: "Galeri", socials: "Sosyal", langSwitch: "EN" },
    allLinks: "Tüm bağlantılar",
    luckyLabel: "d20",
    musicLabel: "müzik",
    copyEmailLabel: "E-posta adresini kopyala",
    copiedPrefix: "Kopyalandı:",
    home: {
      greetingWord: "Merhaba",
      greetingPunct: ",",
      introPre: "Ben ",
      introName: "Göktuğ Saylam",
      introPost: " — Ankara'da Endüstri Mühendisliği öğrencisiyim.",
      noteTitle: "Neler yapıyorum?",
      noteP1: "Üniversite topluluklarıyla etkinlikler ve game jam'ler düzenliyor, küçük ekiplerle oyun ve yazılım projeleri geliştiriyorum.",
      noteP2: "Boş zamanlarımda pixel art, 70'ler prog rock ve masaüstü oyunlarla ilgileniyorum. Önümüzdeki dönem için operasyon, süreç iyileştirme veya proje ve ürün yönetimi alanlarında staj arıyorum.",
      cvBtn: "CV'yi İndir (PDF)",
      eduTitle: "Eğitim",
      eduLines: [
        "OSTİM Teknik Üniversitesi",
        "Endüstri Mühendisliği · 3. Sınıf (2023–2028)"
      ],
      expTitle: "Deneyim",
      expLines: [
        "Netaş — Stajyer",
        "Cloud Core & Management Systems (5–23 Ocak 2026)"
      ],
      contactTitle: "İletişim",
      indexEyebrow: "ARŞİV",
      indexTitleWord: "Diğer bölümler",
      indexTitlePunct: ".",
      indexDesc: "Görev aldığım etkinlik ve topluluk rollerine, yarışma ödüllerine, kişisel projelerime ve galerime buradan ulaşabilirsin.",
      indexRows: [
        { page: "orgs", title: "Topluluk & Organizasyon", meta: "5 etkinlik · 4 topluluk rolü · 3 elçilik" },
        { page: "projects", title: "Ödüller & Projeler", meta: "3 yarışma derecesi · 2 kişisel proje" },
        { page: "gallery", title: "Galeri", meta: "Etkinlikler, projeler & aradaki anlar" }
      ]
    },
    gallery: {
      pageTitle: "Galeri",
      introPre: "",
      introEm1: "Etkinlikler, projeler",
      introMid1: " ve aradaki anlardan seçilmiş kareler",
      emptyTitle: "Yakında burada.",
      emptyDesc: "Etkinliklerden, oyun ve yazılım projelerinden ve kişisel karelerden oluşan seçki yakında eklenecek."
    },
    projects: {
      pageTitle: "Ödüller & Projeler",
      introPre: "Yarışmalarda yer alan ",
      introEm1: "ödüllü çalışmalar",
      introMid1: " ve üzerinde çalıştığım ",
      introEm2: "kişisel projeler",
      sections: [
        {
          title: "Ödüller & Yarışmalar",
          items: [
            {
              eyebrow: "TURKIC GAME JAM 2026",
              title: "Halay Yılanı",
              date: "Haziran – Kasım 2026",
              desc: "2 kişilik ekiple Ankara etabında birinci olarak finallere kaldığımız, Budapeşte finalinde ise 6 ülke arasında genel birinciliği kazandığımız pixel art oyunu.",
              meta: [
                { label: "Rol", val: "Oyun Tasarımcısı, Pixel Artist & Süreç Lideri" },
                { label: "Derece", val: "Uluslararası Birincilik (Budapeşte) & Ankara Birinciliği" }
              ],
              link: { label: "Itch.io", url: "https://goktugsaylam.itch.io/halay-yilani" }
            },
            {
              eyebrow: "HACKGDG 2026",
              title: "Budget",
              date: "Nisan 2026",
              desc: "3 kişilik ekiple BIST ve Yahoo Finance API'lerini kullanarak geliştirdiğimiz yapay zekâ destekli bütçe ve portföy takip sistemi.",
              meta: [
                { label: "Rol", val: "Proje Koordinatörü & Görsel Tasarımcı" },
                { label: "Derece", val: "Finans Kategorisi Birinciliği" }
              ],
              link: { label: "GitHub", url: "https://github.com/GoktugSaylam/Budget" }
            },
            {
              eyebrow: "TEDU JAM 2025",
              title: "SaboteLight",
              date: "Şubat 2025",
              desc: "Yazılım, sanat ve ses disiplinlerinden 4 kişilik ekiple 48 saatlik sprintte tamamladığımız oyun.",
              meta: [
                { label: "Rol", val: "Proje Koordinatörü & Pixel Artist" },
                { label: "Derece", val: "İkincilik & En Özgün Oyun Mekaniği" }
              ],
              link: { label: "Itch.io", url: "https://glassofwhiskey.itch.io/sabotelight" }
            }
          ]
        },
        {
          title: "Kişisel Projeler",
          items: [
            {
              title: "Hooks & Books",
              date: "Yakında",
              desc: "Büyülü balıkçılık, zar mekanikleri ve rekabetçi bir piyasa ekonomisi üzerine kurulu masaüstü kutu oyunu.",
              meta: [{ label: "Rol", val: "Oyun Tasarımcısı" }],
              link: { label: "GitHub", url: "https://github.com/GoktugSaylam/hooks-and-books" }
            },
            {
              title: "İksir ve Kahve",
              date: "Yakında",
              desc: "Oyun geliştirme, oyun tasarımı ve oyun kültürü üzerine bağımsız bir podcast.",
              meta: [{ label: "Rol", val: "Yapımcı & Sunucu" }],
              link: { label: "YouTube", url: "https://www.youtube.com/@iksirvekahve" }
            }
          ]
        }
      ]
    },
    orgs: {
      pageTitle: "Topluluk & Organizasyon",
      introPre: "Planlama, ",
      introEm1: "bütçe takibi",
      introMid1: ", ",
      introEm2: "sponsorluk",
      introMid2: " ve ",
      introEm3: "saha koordinasyonu",
      introTail: " süreçlerinde görev aldığım etkinlikler ve roller",
      sections: [
        {
          title: "Etkinlikler",
          items: [
            {
              eyebrow: "OSTİMTECH YAZILIM TOPLULUĞU × GAZİ DOTT",
              title: "Junior Jam",
              date: "23–25 Ekim 2026",
              desc: "Özel sektör sponsorluğuyla iki kulüp ortaklığında düzenlenen etkinlikte organizatörlerden biri olarak görev aldım. Kısıtlı nakit bütçe altında maliyet planlaması, kulüpler arası koordinasyon ve saha akışı süreçlerinde çalıştım.",
              meta: [
                { label: "Rol", val: "Organizatör" },
                { label: "Katılım & Çıktı", val: "60 Katılımcı · 11 Oyun" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/juniorjam" }
            },
            {
              eyebrow: "WOMEN GAME JAM TÜRKİYE",
              title: "Women Game Jam Türkiye 2026",
              date: "16–18 Ekim 2026",
              desc: "Kurumsal sponsorluk iletişimi, İstanbul ekibiyle ortak hazırlık süreci ve Ankara ayağının saha operasyonlarında görev aldım.",
              meta: [
                { label: "Rol", val: "Organizasyon Ekip Üyesi" },
                { label: "Katılım & Çıktı", val: "100 Katılımcı" }
              ]
            },
            {
              eyebrow: "OSTİMTECH YAZILIM TOPLULUĞU",
              title: "OSTİMTECH Jam 2026",
              date: "27 Şubat – 1 Mart 2026",
              desc: "İkinci kez kazanılan Ulusal ÜNİDES hibesi ve 10 kişilik organizasyon ekibiyle düzenlediğimiz etkinlik. Bir önceki yıla göre katılımcı sayısı 80'den 100'e çıktı, başvuru sayısı ise iki katına ulaştı.",
              meta: [
                { label: "Rol", val: "Ekip Lideri" },
                { label: "Katılım & Çıktı", val: "100 Katılımcı · 27 Oyun" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/ostimtech-jam-2026" }
            },
            {
              eyebrow: "ACM GAZİ",
              title: "AYAZJAM 2025",
              date: "5–7 Aralık 2025",
              desc: "Sponsorluk iletişimi ve takip süreçlerinin yanında satın alma, mekân lojistiği ve etkinlik günü katılımcı akışında görev aldım.",
              meta: [
                { label: "Rol", val: "Organizasyon Ekip Üyesi" },
                { label: "Katılım & Çıktı", val: "200 Katılımcı · 32 Oyun" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/ayazjam25" },
              secondaryLink: { label: "LinkedIn", url: "https://www.linkedin.com/posts/goktugsaylam_tr-aylard%C4%B1r-%C3%BCzerinde-%C3%A7al%C4%B1%C5%9Ft%C4%B1%C4%9F%C4%B1m%C4%B1z-ayaz-activity-7405935751911174144-DQ40" }
            },
            {
              eyebrow: "OSTİMTECH YAZILIM TOPLULUĞU",
              title: "OSTİMTECH Jam 2025",
              date: "2–5 Mayıs 2025",
              desc: "Ulusal ÜNİDES hibesiyle 4 kişilik çekirdek organizasyon ekibinde yer aldığım ilk edisyon. Bütçe, gider ve etkinlik akışı planlamasında çalıştım.",
              meta: [
                { label: "Rol", val: "Organizasyon Ekip Üyesi" },
                { label: "Katılım & Çıktı", val: "80 Katılımcı · 12 Oyun" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/ostimtech-jam-2025" },
              secondaryLink: { label: "LinkedIn", url: "https://www.linkedin.com/posts/goktugsaylam_uzun-s%C3%BCredir-%C3%BCzerinde-%C3%A7al%C4%B1%C5%9Ft%C4%B1%C4%9F%C4%B1m%C4%B1z-osti%CC%87mtech-activity-7328120182038487042-T5qf" }
            }
          ]
        },
        {
          title: "Topluluk & Organizasyon Rolleri",
          items: [
            {
              title: "OSTİMTECH Yazılım Topluluğu",
              date: "Kasım 2024 – Günümüz",
              desc: "Başkan (Haziran 2026 – Günümüz) ← Başkan Yardımcısı (Nisan 2025 – Haziran 2026) ← Yönetim Kurulu Üyesi & Game Dev Kaptanı (Kasım 2024 – Nisan 2025). Yönetim kurulu toplantıları ve kulüp buluşmalarının koordinasyonu; Rise In Stellar Hackathon'da (Kasım 2025) saha koordinatörü olarak mekân lojistiği ve gönüllü ekiplerinin yönlendirilmesi.",
              meta: [{ label: "Rol", val: "Başkan (Önceki: Başkan Yardımcısı & Game Dev Kaptanı)" }]
            },
            {
              title: "Oyun Sektörü Etkinlikleri (OSE)",
              date: "Ağustos 2026 – Günümüz",
              desc: "Sektör etkinliklerinde saha, stant ve kulis operasyonlarının yürütülmesi; iş geliştirme, etkinlik planlama ve operasyonel kararlara katkı.",
              meta: [{ label: "Rol", val: "Etkinlik Koordinatörü & İş Geliştirme" }]
            },
            {
              title: "Women Game Jam Türkiye",
              date: "Ağustos 2026 – Günümüz",
              desc: "Ankara ekibinde kurumsal sponsorluk ve etkinlik hazırlık süreçlerinde aktif rol alıyorum; İstanbul ekibiyle eş zamanlı organizasyon yürütüyorum.",
              meta: [{ label: "Rol", val: "Organizasyon Ekip Üyesi" }]
            },
            {
              title: "ACM Gazi — Ayaz Jam Birimi",
              date: "Ağustos 2025 – Eylül 2026",
              desc: "AYAZJAM organizasyon biriminde sponsorluk, tedarik ve etkinlik lojistiği süreçlerinde görev aldım.",
              meta: [{ label: "Rol", val: "Organizasyon Ekip Üyesi" }]
            }
          ]
        },
        {
          title: "Elçilikler",
          items: [
            {
              title: "Gaming Istanbul (GIST) 2026",
              date: "Haziran – Eylül 2026",
              desc: "B2B alanında yerli ve uluslararası misafirler için operasyonel akış, koordinasyon ve yönlendirme; etkinlik öncesi kampüs tanıtımı.",
              meta: [{ label: "Rol", val: "Kampüs Elçisi & B2B Alan Görevlisi" }]
            },
            {
              title: "BTK Akademi",
              date: "Ekim 2026 – Günümüz",
              desc: "Kampüs içinde BTK Akademi programlarının duyurusu ve öğrenci iletişimi.",
              meta: [{ label: "Rol", val: "Kampüs Elçisi" }]
            },
            {
              title: "NAR Kampüs (Teknopark Ankara)",
              date: "Eylül 2026 – Günümüz",
              desc: "Teknopark Ankara NAR Kampüs etkinlik ve fırsatlarının kampüs içi iletişimi.",
              meta: [{ label: "Rol", val: "Kampüs Elçisi" }]
            }
          ]
        }
      ]
    }
  },

  en: {
    nav: { home: "Home", orgs: "Community", projects: "Projects", gallery: "Gallery", socials: "Socials", langSwitch: "TR" },
    allLinks: "All links",
    luckyLabel: "d20",
    musicLabel: "music",
    copyEmailLabel: "Copy email address",
    copiedPrefix: "Copied:",
    home: {
      greetingWord: "Hello",
      greetingPunct: ",",
      introPre: "I’m ",
      introName: "Göktuğ Saylam",
      introPost: " — an Industrial Engineering student based in Ankara.",
      noteTitle: "What I do",
      noteP1: "I organize student and game jam events, coordinate club operations, and build small team projects in game jams and hackathons.",
      noteP2: "Outside of that: pixel art, ’70s prog rock, and tabletop games. Currently looking for an internship in operations, process improvement, or project and product management.",
      cvBtn: "Download CV (PDF)",
      eduTitle: "Education",
      eduLines: [
        "OSTİM Technical University",
        "B.Sc. in Industrial Engineering · 3rd Year (2023–2028)"
      ],
      expTitle: "Experience",
      expLines: [
        "Netaş — Intern",
        "Cloud Core & Management Systems (Jan 5–23, 2026)"
      ],
      contactTitle: "Contact",
      indexEyebrow: "ARCHIVE",
      indexTitleWord: "Explore further",
      indexTitlePunct: ".",
      indexDesc: "Browse my community and event organizing work, competition honors, personal projects, and visual gallery.",
      indexRows: [
        { page: "orgs", title: "Community & Organizations", meta: "5 events · 4 community roles · 3 ambassadorships" },
        { page: "projects", title: "Awards & Projects", meta: "3 competition honors · 2 personal projects" },
        { page: "gallery", title: "Gallery", meta: "Events, projects & moments in between" }
      ]
    },
    gallery: {
      pageTitle: "Gallery",
      introPre: "Selected frames from ",
      introEm1: "events, projects",
      introMid1: ", and moments in between",
      emptyTitle: "Coming soon.",
      emptyDesc: "A mixed selection of event photos, game and software project captures, and personal frames will be added here."
    },
    projects: {
      pageTitle: "Awards & Projects",
      introPre: "Competition ",
      introEm1: "awards & jam honors",
      introMid1: " alongside upcoming ",
      introEm2: "personal projects",
      sections: [
        {
          title: "Awards & Competitions",
          items: [
            {
              eyebrow: "TURKIC GAME JAM 2026",
              title: "Halay Yılanı",
              date: "June – November 2026",
              desc: "A pixel art game built with a 2-person team that won 1st place in the Ankara stage and overall 1st place among 6 countries at the Budapest Finals.",
              meta: [
                { label: "Role", val: "Game Designer, Pixel Artist & Process Lead" },
                { label: "Award", val: "International 1st Place (Budapest) & Ankara 1st Place" }
              ],
              link: { label: "Itch.io", url: "https://goktugsaylam.itch.io/halay-yilani" }
            },
            {
              eyebrow: "HACKGDG 2026",
              title: "Budget",
              date: "April 2026",
              desc: "An AI-integrated budget and portfolio tracker built with a 3-person team using the BIST and Yahoo Finance APIs.",
              meta: [
                { label: "Role", val: "Project Coordinator & Visual Designer" },
                { label: "Award", val: "1st Place in Finance" }
              ],
              link: { label: "GitHub", url: "https://github.com/GoktugSaylam/Budget" }
            },
            {
              eyebrow: "TEDU JAM 2025",
              title: "SaboteLight",
              date: "February 2025",
              desc: "A 48-hour game jam build created with a 4-person team across development, art, and audio.",
              meta: [
                { label: "Role", val: "Project Coordinator & Pixel Artist" },
                { label: "Award", val: "2nd Place & Most Original Game Mechanic" }
              ],
              link: { label: "Itch.io", url: "https://glassofwhiskey.itch.io/sabotelight" }
            }
          ]
        },
        {
          title: "Personal Projects",
          items: [
            {
              title: "Hooks & Books",
              date: "Coming Soon",
              desc: "A competitive board game featuring magical fishing, dice rolling, and a ruthless market economy.",
              meta: [{ label: "Role", val: "Game Designer" }],
              link: { label: "GitHub", url: "https://github.com/GoktugSaylam/hooks-and-books" }
            },
            {
              title: "İksir ve Kahve",
              date: "Coming Soon",
              desc: "An independent podcast exploring game development, game design, and gaming culture.",
              meta: [{ label: "Role", val: "Producer & Host" }],
              link: { label: "YouTube", url: "https://www.youtube.com/@iksirvekahve" }
            }
          ]
        }
      ]
    },
    orgs: {
      pageTitle: "Community & Organizations",
      introPre: "Events and community roles across planning, ",
      introEm1: "budget tracking",
      introMid1: ", ",
      introEm2: "sponsorships",
      introMid2: ", and ",
      introEm3: "on-site coordination",
      introTail: "",
      sections: [
        {
          title: "Events",
          items: [
            {
              eyebrow: "OSTIMTECH SOFTWARE CLUB × GAZI DOTT",
              title: "Junior Jam",
              date: "October 23–25, 2026",
              desc: "Served as one of the organizers for this joint club event under private-sector sponsorship. Worked on cost planning with limited cash resources, inter-club coordination, and on-site operations.",
              meta: [
                { label: "Role", val: "Organizer" },
                { label: "Scale", val: "60 Participants · 11 Games" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/juniorjam" }
            },
            {
              eyebrow: "WOMEN GAME JAM TURKIYE",
              title: "Women Game Jam Türkiye 2026",
              date: "October 16–18, 2026",
              desc: "Supported corporate sponsorship outreach, multi-city preparation with the Istanbul team, and on-site operations for the Ankara hub.",
              meta: [
                { label: "Role", val: "Organization Team Member" },
                { label: "Scale", val: "100 Participants" }
              ]
            },
            {
              eyebrow: "OSTIMTECH SOFTWARE CLUB",
              title: "OSTİMTECH Jam 2026",
              date: "February 27 – March 1, 2026",
              desc: "Second edition organized with a 10-person team backed by a consecutive National ÜNİDES grant. Compared to the previous year, attendance grew from 80 to 100 and applications doubled.",
              meta: [
                { label: "Role", val: "Team Lead" },
                { label: "Scale", val: "100 Participants · 27 Games" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/ostimtech-jam-2026" }
            },
            {
              eyebrow: "ACM GAZI",
              title: "AYAZJAM 2025",
              date: "December 5–7, 2025",
              desc: "Managed sponsorship outreach alongside procurement, venue logistics, and attendee UX flow.",
              meta: [
                { label: "Role", val: "Organization Team Member" },
                { label: "Scale", val: "200 Participants · 32 Games" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/ayazjam25" },
              secondaryLink: { label: "LinkedIn", url: "https://www.linkedin.com/posts/goktugsaylam_tr-aylard%C4%B1r-%C3%BCzerinde-%C3%A7al%C4%B1%C5%9Ft%C4%B1%C4%9F%C4%B1m%C4%B1z-ayaz-activity-7405935751911174144-DQ40" }
            },
            {
              eyebrow: "OSTIMTECH SOFTWARE CLUB",
              title: "OSTİMTECH Jam 2025",
              date: "May 2–5, 2025",
              desc: "First edition organized with a 4-person core team backed by a National ÜNİDES grant. Worked on budgeting, cost tracking, and event workflows.",
              meta: [
                { label: "Role", val: "Team Member" },
                { label: "Scale", val: "80 Participants · 12 Games" }
              ],
              link: { label: "Itch.io", url: "https://itch.io/jam/ostimtech-jam-2025" },
              secondaryLink: { label: "LinkedIn", url: "https://www.linkedin.com/posts/goktugsaylam_uzun-s%C3%BCredir-%C3%BCzerinde-%C3%A7al%C4%B1%C5%9Ft%C4%B1%C4%9F%C4%B1m%C4%B1z-osti%CC%87mtech-activity-7328120182038487042-T5qf" }
            }
          ]
        },
        {
          title: "Community & Organization Roles",
          items: [
            {
              title: "OSTİMTECH Software Club",
              date: "November 2024 – Present",
              desc: "Chairman (June 2026 – Present) ← Vice Chairman (April 2025 – June 2026) ← Board Member & Game Dev Captain (November 2024 – April 2025). Coordinated executive board meetings and club meetups; served as Field Coordinator at Rise In Stellar Hackathon (November 2025), directing venue logistics and on-site volunteer teams.",
              meta: [{ label: "Role", val: "Chairman (Previously: Vice Chairman & Game Dev Team Captain)" }]
            },
            {
              title: "Oyun Sektörü Etkinlikleri (OSE)",
              date: "August 2026 – Present",
              desc: "Executed on-site, booth, and backstage operations for industry events; contributed to business development, event planning, and operational decisions.",
              meta: [{ label: "Role", val: "Event Coordinator & Business Developer" }]
            },
            {
              title: "Women Game Jam Türkiye",
              date: "August 2026 – Present",
              desc: "Active member of the Ankara organizing team, supporting corporate sponsorships and joint event preparation with the Istanbul hub.",
              meta: [{ label: "Role", val: "Organization Team Member" }]
            },
            {
              title: "ACM Gazi — Ayaz Jam Unit",
              date: "August 2025 – September 2026",
              desc: "Served on the AYAZJAM organizing unit covering sponsorship outreach, procurement, and venue logistics.",
              meta: [{ label: "Role", val: "Organization Team Member" }]
            }
          ]
        },
        {
          title: "Ambassadorships",
          items: [
            {
              title: "Gaming Istanbul (GIST) 2026",
              date: "June – September 2026",
              desc: "Operational flow, coordination, and guidance for domestic and international guests in the B2B area; pre-event campus promotion.",
              meta: [{ label: "Role", val: "Campus Ambassador & B2B Area Staff" }]
            },
            {
              title: "BTK Akademi",
              date: "October 2026 – Present",
              desc: "Campus outreach and student communication for BTK Akademi programs.",
              meta: [{ label: "Role", val: "Campus Ambassador" }]
            },
            {
              title: "NAR Kampüs (Teknopark Ankara)",
              date: "September 2026 – Present",
              desc: "Campus communication for Teknopark Ankara NAR Kampüs initiatives.",
              meta: [{ label: "Role", val: "Campus Ambassador" }]
            }
          ]
        }
      ]
    }
  }
};

const PAGE_PATHS = {
  home: "/",
  orgs: "/community",
  projects: "/projects",
  gallery: "/gallery"
};

function getInitialPage() {
  const h = (window.location.hash || "").replace(/^#\/?/, "").toLowerCase();
  if (h === "orgs" || h === "community") {
    history.replaceState(null, "", "/community");
    return "orgs";
  }
  if (h === "projects") {
    history.replaceState(null, "", "/projects");
    return "projects";
  }
  if (h === "gallery") {
    history.replaceState(null, "", "/gallery");
    return "gallery";
  }
  const p = (window.location.pathname || "/").replace(/\/+$/, "").toLowerCase();
  if (p === "/community" || p === "/orgs") return "orgs";
  if (p === "/projects") return "projects";
  if (p === "/gallery") return "gallery";
  return "home";
}

function getInitialLang() {
  try {
    const saved = localStorage.getItem("gs_lang");
    if (saved === "tr" || saved === "en") return saved;
  } catch {}
  return "en";
}

let state = {
  page: getInitialPage(),
  lang: getInitialLang()
};

function renderFooter(c) {
  return `
    <footer class="site-footer">
      <div class="wrap-wide footer-row">
        <div class="footer-id">
          <button type="button" onclick="navigate('home')" class="footer-brand" aria-label="${c.nav.home}">
            <img src="/assets/brand/logo.svg" alt="Göktuğ Saylam" width="15" height="15" class="footer-logo" />
            <span class="footer-name">Göktuğ Saylam</span>
          </button>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span class="email-row">
            <a href="mailto:${EMAIL_ADDRESS}" class="footer-email">${EMAIL_ADDRESS}</a>
            <button type="button" onclick="copyEmail(this)" class="copy-email-btn footer-copy-btn" aria-label="${c.copyEmailLabel}" title="${c.copyEmailLabel}">${COPY_ICON_SVG}</button>
          </span>
        </div>

        <div class="footer-meta">
          <span>Ankara, Türkiye</span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span class="font-mono">© ${new Date().getFullYear()}</span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <button type="button" id="footer-lucky-btn" onclick="openD20Modal()" class="footer-lucky-btn font-mono" aria-label="Roll d20">${c.luckyLabel}</button>
          <span class="footer-sep" aria-hidden="true">·</span>
          <button type="button" id="footer-music-btn" onclick="openMusicTray()" class="footer-lucky-btn footer-music-btn font-mono${window.__musicStatus === "live" ? " is-live" : window.__musicStatus === "idle" ? " is-idle" : ""}" aria-label="Now playing">${c.musicLabel}</button>
          <span class="footer-sep" aria-hidden="true">·</span>
          <a href="${SOCIALS_URL}" target="_blank" rel="noopener noreferrer" class="footer-all-links">${c.allLinks} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </footer>
  `;
}

function renderHome(c) {
  const h = c.home;
  return `
    <div class="page-enter">
      <div class="home-first-fold">
        <section class="home-hero">
          <div class="wrap-reading">
            <h1 class="hero-greeting font-editorial">${h.greetingWord}${h.greetingPunct}</h1>
            <p class="hero-intro">
              ${h.introPre}<span class="name-signature">${h.introName}</span>${h.introPost}
            </p>
          </div>
        </section>

        <section class="home-overview">
          <div class="wrap-reading overview-grid">
            <div class="note-col">
              <h2 class="note-title">${h.noteTitle}</h2>
              <p class="note-text">${h.noteP1}</p>
              <p class="note-text">${h.noteP2}</p>
              <div class="cv-download-wrap">
                <a href="/assets/docs/Goktug_Saylam_CV.pdf?v=2" download="Goktug_Saylam_CV.pdf" class="cv-download-btn">
                  <span>${h.cvBtn}</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div class="meta-col">
              <div class="meta-pair">
                <div class="meta-block">
                  <h3 class="micro-heading">${h.eduTitle}</h3>
                  <ul class="meta-list">
                    ${h.eduLines.map(l => `<li>${l}</li>`).join("")}
                  </ul>
                </div>

                <div class="meta-block">
                  <h3 class="micro-heading">${h.expTitle}</h3>
                  <ul class="meta-list">
                    ${h.expLines.map(l => `<li>${l}</li>`).join("")}
                  </ul>
                </div>
              </div>

              <div class="contact-block">
                <h3 class="micro-heading">${h.contactTitle}</h3>
                <div class="email-row">
                  <a href="mailto:${EMAIL_ADDRESS}" class="contact-email-link font-mono">${EMAIL_ADDRESS}</a>
                  <button type="button" onclick="copyEmail(this)" class="copy-email-btn" aria-label="${c.copyEmailLabel}" title="${c.copyEmailLabel}">${COPY_ICON_SVG}</button>
                </div>
                <a href="${SOCIALS_URL}" target="_blank" rel="noopener noreferrer" class="all-links-cta">
                  <span>${c.allLinks}</span>
                  <span class="all-links-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section class="studio-band">
        <div class="wrap-reading archive-grid">
          <div class="archive-left">
            <div class="eyebrow-dark font-mono">${h.indexEyebrow}</div>
            <h2 class="section-title-dark font-editorial">${h.indexTitleWord}${h.indexTitlePunct}</h2>
            <p class="muted-copy-dark">${h.indexDesc}</p>
          </div>

          <div class="index-list">
            ${h.indexRows.map(row => `
              <button type="button" onclick="navigate('${row.page}')" class="index-row">
                <div>
                  <div class="index-title">${row.title}</div>
                  <div class="index-meta">${row.meta}</div>
                </div>
                <span class="index-arrow" aria-hidden="true">→</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      ${renderFooter(c)}
    </div>
  `;
}

const PLATFORM_ICONS = {
  itch: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4A2.5 2.5 0 0 0 2 6.5v1.2a4.4 4.4 0 0 0 1.4 3.2L4 18.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5l.6-7.6a4.4 4.4 0 0 0 1.4-3.2V6.5A2.5 2.5 0 0 0 19.5 4h-15zm3.5 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm8 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM9 16h6v1.5H9V16z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
};

function getPlatformIcon(label) {
  const l = (label || "").toLowerCase();
  if (l.includes("itch")) return PLATFORM_ICONS.itch;
  if (l.includes("github")) return PLATFORM_ICONS.github;
  if (l.includes("linkedin")) return PLATFORM_ICONS.linkedin;
  if (l.includes("youtube")) return PLATFORM_ICONS.youtube;
  return "";
}

function renderPlatformLink(linkObj) {
  return `<a href="${linkObj.url}" target="_blank" rel="noopener noreferrer" class="platform-link">${getPlatformIcon(linkObj.label)}<span>${linkObj.label}</span></a>`;
}

function renderEntryRow(item) {
  const linksHtml = item.link
    ? `
      <div class="entry-actions">
        ${renderPlatformLink(item.link)}
        ${item.secondaryLink ? renderPlatformLink(item.secondaryLink) : ""}
      </div>
    `
    : "";

  const metaClass = item.meta.length > 1 ? "entry-meta-grid two-cols" : "entry-meta-grid";

  return `
    <article class="entry-row">
      <div class="entry-left">
        ${item.eyebrow ? `<div class="eyebrow-dark font-mono">${item.eyebrow}</div>` : ""}
        <h3 class="entry-title">${item.title}</h3>
        <div class="entry-date">${item.date}</div>
        ${linksHtml}
      </div>

      <div class="entry-right">
        <p class="entry-desc">${item.desc}</p>
        <div class="${metaClass}">
          ${item.meta.map(m => `
            <div>
              <div class="entry-meta-label">${m.label}</div>
              <div class="entry-meta-val">${m.val}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderSubpage(c, pageObj) {
  const introBody = pageObj.introEm3
    ? `${pageObj.introPre}<em>${pageObj.introEm1}</em>${pageObj.introMid1}<em>${pageObj.introEm2}</em>${pageObj.introMid2}<em>${pageObj.introEm3}</em>${pageObj.introTail || ""}`
    : pageObj.introEm2
      ? `${pageObj.introPre}<em>${pageObj.introEm1}</em>${pageObj.introMid1}<em>${pageObj.introEm2}</em>`
      : `${pageObj.introPre}<em>${pageObj.introEm1}</em>${pageObj.introMid1 || ""}`;

  return `
    <div class="page-enter">
      <section class="subpage-hero">
        <div class="wrap-reading">
          <h1 class="subpage-title font-editorial">${pageObj.pageTitle}</h1>
          <p class="subpage-intro">${introBody}.</p>
        </div>
      </section>

      <section class="studio-band">
        <div class="wrap-reading sections-stack">
          ${pageObj.sections.map(sec => `
            <div class="section-block">
              <div class="section-heading-bar">
                <h2 class="section-heading-label">${sec.title}</h2>
              </div>
              <div>
                ${sec.items.map(renderEntryRow).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      ${renderFooter(c)}
    </div>
  `;
}

function localizeField(val, lang) {
  if (!val) return "";
  if (typeof val === "string") return val;
  return val[lang] || val.en || val.tr || "";
}

function renderGallery(c) {
  const g = c.gallery;
  const lang = state.lang;
  const bodyHtml = GALLERY_ITEMS.length > 0
    ? `
      <div class="gallery-grid">
        ${GALLERY_ITEMS.map((item, idx) => {
          const title = localizeField(item.title, lang);
          const date = localizeField(item.date || item.meta, lang);
          const alt = title || date || "Gallery photo";
          const dateOnlyClass = !title && date ? " date-only" : "";
          return `
            <button type="button" onclick="openLightbox(${idx})" class="gallery-card" aria-label="${alt}">
              <div class="gallery-thumb-wrap">
                <img src="${item.src}" alt="${alt}" width="${item.w}" height="${item.h}" loading="${idx < 3 ? "eager" : "lazy"}" decoding="async" class="gallery-thumb" />
              </div>
              <div class="polaroid-chin${dateOnlyClass}">
                ${title ? `<span class="polaroid-title font-editorial">${title}</span>` : ""}
                ${date ? `<span class="polaroid-date font-mono">${date}</span>` : ""}
              </div>
            </button>
          `;
        }).join("")}
      </div>
    `
    : `
      <div class="gallery-empty">
        <h2 class="gallery-empty-title font-editorial">${g.emptyTitle}</h2>
        <p class="gallery-empty-desc">${g.emptyDesc}</p>
      </div>
    `;

  return `
    <div class="page-enter">
      <section class="subpage-hero">
        <div class="wrap-reading">
          <h1 class="subpage-title font-editorial">${g.pageTitle}</h1>
          <p class="subpage-intro">${g.introPre}<em>${g.introEm1}</em>${g.introMid1}.</p>
        </div>
      </section>

      <section class="studio-band">
        <div class="wrap-reading">
          ${bodyHtml}
        </div>
      </section>

      ${renderFooter(c)}
    </div>
  `;
}

let lightboxIndex = -1;
let lastFocusedEl = null;
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

function copyEmail(btn) {
  const done = () => {
    const c = CONTENT[state.lang];
    showToast(`${c.copiedPrefix} ${EMAIL_ADDRESS}`);
    if (!btn) return;
    const copySvg = btn.querySelector(".copy-icon");
    const checkSvg = btn.querySelector(".check-icon");
    if (copySvg && checkSvg) {
      copySvg.style.display = "none";
      checkSvg.style.display = "block";
      btn.classList.add("copied");
      clearTimeout(btn._resetTimer);
      btn._resetTimer = setTimeout(() => {
        copySvg.style.display = "block";
        checkSvg.style.display = "none";
        btn.classList.remove("copied");
      }, 1800);
    }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(EMAIL_ADDRESS).then(done).catch(() => fallbackCopy(EMAIL_ADDRESS, done));
  } else {
    fallbackCopy(EMAIL_ADDRESS, done);
  }
}

function fallbackCopy(text, onDone) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch {}
  document.body.removeChild(ta);
  onDone();
}

function updateLightboxContent() {
  if (lightboxIndex < 0 || lightboxIndex >= GALLERY_ITEMS.length) return;
  const item = GALLERY_ITEMS[lightboxIndex];
  const lang = state.lang;
  const title = localizeField(item.title, lang);
  const meta = localizeField(item.date || item.meta, lang);
  const note = localizeField(item.caption, lang);
  const pad = n => String(n).padStart(2, "0");

  document.getElementById("lightbox-counter").textContent = `${pad(lightboxIndex + 1)} / ${pad(GALLERY_ITEMS.length)}`;
  const img = document.getElementById("lightbox-img");
  img.src = item.src;
  img.alt = title || meta || "Gallery photo";

  const titleEl = document.getElementById("lightbox-title");
  const metaEl = document.getElementById("lightbox-meta");
  const noteEl = document.getElementById("lightbox-note");
  titleEl.textContent = title;
  titleEl.style.display = title ? "block" : "none";
  metaEl.textContent = meta;
  metaEl.style.display = meta ? "block" : "none";
  noteEl.textContent = note;
  noteEl.style.display = note ? "block" : "none";

  const showNav = GALLERY_ITEMS.length > 1;
  document.getElementById("lightbox-prev").style.display = showNav ? "inline-flex" : "none";
  document.getElementById("lightbox-next").style.display = showNav ? "inline-flex" : "none";
}

function openLightbox(idx) {
  if (idx < 0 || idx >= GALLERY_ITEMS.length) return;
  lastFocusedEl = document.activeElement;
  lightboxIndex = idx;
  updateLightboxContent();
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("lightbox-close");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb || lightboxIndex < 0) return;
  lightboxIndex = -1;
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

function stepLightbox(delta) {
  if (GALLERY_ITEMS.length < 2 || lightboxIndex < 0) return;
  lightboxIndex = (lightboxIndex + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightboxContent();
}

// Touch swipe support for mobile gallery lightbox
(function initLightboxSwipe() {
  const stage = document.querySelector(".lightbox-stage");
  if (!stage) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;
  stage.addEventListener("touchstart", (e) => {
    if (lightboxIndex < 0 || e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (!tracking || lightboxIndex < 0 || e.changedTouches.length !== 1) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      stepLightbox(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
})();

// Lazy-load d20.js only when user clicks d20 in the footer (0 KB on initial load)
(function initLazyD20() {
  let loading = false;
  function lazyOpenD20() {
    if (typeof window.closeMusicTray === "function") window.closeMusicTray(true);
    if (loading) return;
    loading = true;
    const s = document.createElement("script");
    s.src = "/scripts/d20.js";
    s.onload = () => {
      loading = false;
      if (typeof window.openD20Modal === "function" && window.openD20Modal !== lazyOpenD20) {
        window.openD20Modal();
      }
    };
    s.onerror = () => { loading = false; };
    document.body.appendChild(s);
  }
  window.openD20Modal = lazyOpenD20;
})();

// Lightweight direct ListenBrainz live status check (no Worker needed — public CORS API)
const LB_USER = "Goktug";
const LB_API = `https://api.listenbrainz.org/1/user/${LB_USER}`;
window.__musicStatus = null; // null | "live" | "idle"
window.__musicData = null;
window.__musicFetchedAt = 0;
const __coverCache = new Map();

try {
  const cachedRaw = sessionStorage.getItem("gs_music_cache");
  if (cachedRaw) {
    const cached = JSON.parse(cachedRaw);
    if (cached && cached.track && Date.now() - (cached.ts || 0) < 120000) {
      window.__musicData = cached;
      window.__musicStatus = cached.playing ? "live" : "idle";
      if (cached.cover) {
        const pre = new Image();
        pre.referrerPolicy = "no-referrer";
        pre.src = cached.cover;
      }
    }
  }
} catch {}

function applyFooterMusicStatus() {
  const btn = document.getElementById("footer-music-btn");
  if (!btn) return;
  btn.classList.toggle("is-live", window.__musicStatus === "live");
  btn.classList.toggle("is-idle", window.__musicStatus === "idle");
}

function lbFetchJson(url) {
  return fetch(url, { method: "GET", headers: { "Accept": "application/json" } })
    .then((res) => (res.ok ? res.json() : null))
    .catch(() => null);
}

function cleanMusicQuery(s) {
  return (s || "")
    .replace(/\s*[\(\[][^\)\]]*(mix|remaster|deluxe|edition|version|live|mono|stereo|bonus|feat\.?)[^\)\]]*[\)\]]/gi, "")
    .trim();
}

function normMusicStr(s) {
  return (s || "").toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\u0400-\u04ff]+/g, " ").trim();
}

function musicArtistMatches(a, b) {
  const na = normMusicStr(a);
  const nb = normMusicStr(b);
  if (!na || !nb) return false;
  return na === nb || na.includes(nb) || nb.includes(na);
}

window.resolveMusicCover = function resolveMusicCover(np) {
  if (!np || !np.track) return Promise.resolve(null);
  if (np.cover) return Promise.resolve(np.cover);
  const key = `${normMusicStr(np.artist)}|${normMusicStr(np.album)}|${normMusicStr(np.track)}`;
  if (__coverCache.has(key)) return Promise.resolve(__coverCache.get(key));

  const cleanArtist = cleanMusicQuery(np.artist) || np.artist;
  const cleanTrack = cleanMusicQuery(np.track) || np.track;
  const cleanAlbum = cleanMusicQuery(np.album);

  const pick = (data) => {
    const results = (data && data.results) || [];
    const m = results.find((r) => r.artworkUrl100 && musicArtistMatches(r.artistName, np.artist))
      || results.find((r) => r.artworkUrl100);
    return m && m.artworkUrl100 ? m.artworkUrl100.replace(/\d+x\d+bb/, "300x300bb") : null;
  };

  const queries = [
    lbFetchJson(`https://itunes.apple.com/search?media=music&entity=song&limit=5&term=${encodeURIComponent(`${cleanArtist} ${cleanTrack}`)}`)
  ];
  if (cleanAlbum) {
    queries.push(
      lbFetchJson(`https://itunes.apple.com/search?media=music&entity=album&limit=5&term=${encodeURIComponent(`${cleanArtist} ${cleanAlbum}`)}`)
    );
  }

  return Promise.all(queries)
    .then(([songRes, albumRes]) => pick(albumRes) || pick(songRes) || null)
    .then((url) => {
      __coverCache.set(key, url);
      if (url) {
        const pre = new Image();
        pre.referrerPolicy = "no-referrer";
        pre.src = url;
        if (window.__musicData && window.__musicData.track === np.track && window.__musicData.artist === np.artist) {
          window.__musicData.cover = url;
          try { sessionStorage.setItem("gs_music_cache", JSON.stringify(window.__musicData)); } catch {}
          if (typeof window.syncMusicUI === "function") window.syncMusicUI();
        }
      }
      return url;
    })
    .catch(() => null);
};

window.refreshMusicData = function refreshMusicData(force) {
  const now = Date.now();
  if (!force && window.__musicData && now - window.__musicFetchedAt < 8000) {
    return Promise.resolve(window.__musicData);
  }
  return lbFetchJson(`${LB_API}/playing-now`)
    .then((nowData) => {
      const playingListen = nowData && nowData.payload && nowData.payload.listens && nowData.payload.listens[0];
      if (playingListen && playingListen.playing_now && playingListen.track_metadata) {
        return { listen: playingListen, playing: true };
      }
      return lbFetchJson(`${LB_API}/listens?count=1`).then((recentData) => {
        const recentListen = recentData && recentData.payload && recentData.payload.listens && recentData.payload.listens[0];
        if (recentListen && recentListen.track_metadata) {
          return { listen: recentListen, playing: false };
        }
        return null;
      });
    })
    .then((res) => {
      if (!res) return window.__musicData;
      const meta = res.listen.track_metadata;
      const track = (meta.track_name || "").trim();
      const artist = (meta.artist_name || "").trim();
      const album = (meta.release_name || "").trim();
      const mbid = meta.mbid_mapping || null;
      const coverKey = `${normMusicStr(artist)}|${normMusicStr(album)}|${normMusicStr(track)}`;
      let cover = null;
      if (mbid && mbid.caa_release_mbid && mbid.caa_id) {
        cover = `https://coverartarchive.org/release/${mbid.caa_release_mbid}/${mbid.caa_id}-250.jpg`;
      } else if (mbid && mbid.caa_release_mbid) {
        cover = `https://coverartarchive.org/release/${mbid.caa_release_mbid}/front-250`;
      } else if (__coverCache.has(coverKey)) {
        cover = __coverCache.get(coverKey);
      } else if (window.__musicData && window.__musicData.track === track && window.__musicData.artist === artist && window.__musicData.cover) {
        cover = window.__musicData.cover;
      }

      const data = {
        playing: res.playing,
        track,
        artist,
        album,
        cover,
        listenedAt: res.listen.listened_at || null,
        ts: Date.now()
      };
      window.__musicData = data;
      window.__musicFetchedAt = data.ts;
      window.__musicStatus = data.playing ? "live" : "idle";
      applyFooterMusicStatus();
      try { sessionStorage.setItem("gs_music_cache", JSON.stringify(data)); } catch {}
      if (cover) {
        const pre = new Image();
        pre.referrerPolicy = "no-referrer";
        pre.src = cover;
      } else {
        window.resolveMusicCover(data);
      }
      return data;
    })
    .catch(() => window.__musicData);
};

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && Date.now() - window.__musicFetchedAt > 10000) {
    window.refreshMusicData(true).then(() => {
      if (typeof window.syncMusicUI === "function") window.syncMusicUI();
    });
  }
});

// Lazy-load music.js only when user clicks music in the footer (0 KB on initial load)
(function initLazyMusic() {
  let loading = false;
  function lazyOpenMusic() {
    if (typeof window.closeD20Modal === "function") window.closeD20Modal(true);
    if (loading) return;
    loading = true;
    const s = document.createElement("script");
    s.src = "/scripts/music.js";
    s.onload = () => {
      loading = false;
      if (typeof window.openMusicTray === "function" && window.openMusicTray !== lazyOpenMusic) {
        window.openMusicTray();
      }
    };
    s.onerror = () => { loading = false; };
    document.body.appendChild(s);
  }
  window.openMusicTray = lazyOpenMusic;
})();

// On mobile/touch screens, tapping outside an open d20 or music tray dismisses it
(function initMobileTrayOutsideDismiss() {
  const mq = window.matchMedia && window.matchMedia("(max-width: 768px), (hover: none) and (pointer: coarse)");
  let tapStart = null;
  document.addEventListener("pointerdown", (e) => {
    if (!mq || !mq.matches) return;
    if (e.target.closest("#d20-modal, #music-tray, #footer-lucky-btn, #footer-music-btn")) {
      tapStart = null;
      return;
    }
    const d20El = document.getElementById("d20-modal");
    const musicEl = document.getElementById("music-tray");
    const anyOpen = (d20El && d20El.classList.contains("open")) || (musicEl && musicEl.classList.contains("open"));
    tapStart = anyOpen ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
  }, { passive: true });

  document.addEventListener("pointerup", (e) => {
    if (!tapStart || e.pointerId !== tapStart.id) return;
    const moved = Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y);
    tapStart = null;
    if (moved > 10) return;
    if (typeof window.closeD20Modal === "function") window.closeD20Modal(true);
    if (typeof window.closeMusicTray === "function") window.closeMusicTray(true);
  }, { passive: true });

  document.addEventListener("pointercancel", () => { tapStart = null; }, { passive: true });
})();

function closeMenu() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const openIcon = document.getElementById("menu-icon-open");
  const closeIcon = document.getElementById("menu-icon-close");
  if (!header) return;
  header.classList.remove("menu-open");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  if (openIcon) openIcon.style.display = "block";
  if (closeIcon) closeIcon.style.display = "none";
}

function toggleMenu() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const openIcon = document.getElementById("menu-icon-open");
  const closeIcon = document.getElementById("menu-icon-close");
  const isOpen = header.classList.toggle("menu-open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  openIcon.style.display = isOpen ? "none" : "block";
  closeIcon.style.display = isOpen ? "block" : "none";
}

function navigate(page, pushUrl = true) {
  closeMenu();
  closeLightbox();
  state.page = page;
  if (pushUrl) {
    const targetPath = PAGE_PATHS[page] || "/";
    const currentPath = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    if (currentPath !== targetPath || window.location.hash) {
      history.pushState(null, "", targetPath);
    }
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleLang() {
  state.lang = state.lang === "tr" ? "en" : "tr";
  try { localStorage.setItem("gs_lang", state.lang); } catch {}
  render();
  if (lightboxIndex >= 0) updateLightboxContent();
}

function render() {
  document.documentElement.lang = state.lang;

  const c = CONTENT[state.lang];
  const navHome = document.getElementById("nav-home");
  const navOrgs = document.getElementById("nav-orgs");
  const navProjects = document.getElementById("nav-projects");
  const navGallery = document.getElementById("nav-gallery");
  const mnavHome = document.getElementById("mnav-home");
  const mnavOrgs = document.getElementById("mnav-orgs");
  const mnavProjects = document.getElementById("mnav-projects");
  const mnavGallery = document.getElementById("mnav-gallery");
  const langBtn = document.getElementById("lang-btn");
  const headerSocialBtn = document.getElementById("header-social-btn");

  navHome.textContent = c.nav.home;
  navOrgs.textContent = c.nav.orgs;
  navProjects.textContent = c.nav.projects;
  navGallery.textContent = c.nav.gallery;
  mnavHome.textContent = c.nav.home;
  mnavOrgs.textContent = c.nav.orgs;
  mnavProjects.textContent = c.nav.projects;
  mnavGallery.textContent = c.nav.gallery;
  langBtn.textContent = c.nav.langSwitch;
  headerSocialBtn.textContent = `${c.allLinks} ↗`;

  const pairs = [
    [navHome, mnavHome, "home"],
    [navOrgs, mnavOrgs, "orgs"],
    [navProjects, mnavProjects, "projects"],
    [navGallery, mnavGallery, "gallery"]
  ];
  for (const [dEl, mEl, key] of pairs) {
    const isActive = state.page === key;
    dEl.classList.toggle("active", isActive);
    mEl.classList.toggle("active", isActive);
    if (isActive) {
      dEl.setAttribute("aria-current", "page");
      mEl.setAttribute("aria-current", "page");
    } else {
      dEl.removeAttribute("aria-current");
      mEl.removeAttribute("aria-current");
    }
  }

  const titleMap = {
    home: "Göktuğ Saylam",
    orgs: `${c.nav.orgs} — Göktuğ Saylam`,
    projects: `${c.nav.projects} — Göktuğ Saylam`,
    gallery: `${c.nav.gallery} — Göktuğ Saylam`
  };
  document.title = titleMap[state.page] || "Göktuğ Saylam";

  const root = document.getElementById("page-root");
  if (state.page === "home") root.innerHTML = renderHome(c);
  else if (state.page === "orgs") root.innerHTML = renderSubpage(c, c.orgs);
  else if (state.page === "gallery") root.innerHTML = renderGallery(c);
  else root.innerHTML = renderSubpage(c, c.projects);

  if (typeof window.syncD20EffectUI === "function") window.syncD20EffectUI();
  if (typeof window.syncMusicUI === "function") window.syncMusicUI();
}

window.addEventListener("keydown", (e) => {
  if (lightboxIndex >= 0) {
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightbox(-1);
    else if (e.key === "ArrowRight") stepLightbox(1);
    return;
  }
  if (e.key === "Escape") closeMenu();
});

window.addEventListener("popstate", () => {
  state.page = getInitialPage();
  render();
});

render();
window.refreshMusicData(true);
