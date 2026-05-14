export default function OkyanusTemizlikPremium() {
  return (
    <div className="bg-white text-slate-800 scroll-smooth">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-400 to-blue-700 flex items-center justify-center text-white font-black text-xl shadow-lg">
              O
            </div>
            <div>
              <h1 className="font-black text-2xl text-blue-700 leading-none">Okyanus Temizlik</h1>
              <p className="text-xs text-slate-500">İzmir Apartman Temizliği</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 font-medium text-slate-700">
            <a href="#anasayfa" className="hover:text-blue-600 transition">Ana Sayfa</a>
            <a href="#hizmetler" className="hover:text-blue-600 transition">Hizmetler</a>
            <a href="#nedenbiz" className="hover:text-blue-600 transition">Neden Biz?</a>
            <a href="#yorumlar" className="hover:text-blue-600 transition">Yorumlar</a>
            <a href="#iletisim" className="hover:text-blue-600 transition">İletişim</a>
          </nav>

          <a
            href="tel:05367899273"
            className="hidden md:flex bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-2xl font-semibold shadow-lg"
          >
            Hemen Ara
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="anasayfa"
        className="relative min-h-screen overflow-hidden flex items-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/70 to-blue-700/30" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-8 backdrop-blur">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              İzmir Apartman Temizliğinde Güvenilir Adres
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Temiz Merdivenler,
              <br />
              Temiz Asansörler,
              <br />
              Mutlu Komşular!
            </h1>

            <p className="text-xl text-slate-200 leading-relaxed max-w-2xl mb-10">
              İzmir’de apartman ve site ortak alanları için profesyonel temizlik,
              hijyen ve düzenli bakım hizmetleri sunuyoruz.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <a
                href="tel:05367899273"
                className="bg-white text-slate-900 hover:bg-slate-100 transition px-8 py-4 rounded-2xl font-bold shadow-xl"
              >
                Hemen Ara
              </a>

              <a
                href="https://wa.me/905367899273"
                target="_blank"
                className="bg-green-500 hover:bg-green-600 transition text-white px-8 py-4 rounded-2xl font-bold shadow-xl"
              >
                WhatsApp’tan Ulaşın
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-xl">
              <div>
                <h3 className="text-4xl font-black">500+</h3>
                <p className="text-slate-300 mt-2">Mutlu Müşteri</p>
              </div>

              <div>
                <h3 className="text-4xl font-black">7/24</h3>
                <p className="text-slate-300 mt-2">İletişim</p>
              </div>

              <div>
                <h3 className="text-4xl font-black">100%</h3>
                <p className="text-slate-300 mt-2">Memnuniyet</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIZMETLER */}
      <section id="hizmetler" className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-bold tracking-[0.3em] uppercase text-sm">
              Hizmetlerimiz
            </span>

            <h2 className="text-5xl font-black mt-5 mb-6 text-slate-900">
              İzmir Apartman Temizlik Hizmetleri
            </h2>

            <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Apartman, site ve ortak yaşam alanları için düzenli ve hijyenik
              profesyonel temizlik çözümleri.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'Apartman ve Ortak Alan Temizliği',
              'Merdiven ve Korkuluk Hijyeni',
              'Asansör İç / Dış Temizliği',
              'Zemin Süpürme ve Dezenfeksiyon',
              'Düzenli Çöp Toplama',
              'Hijyen ve Sterilizasyon'
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-[32px] p-10 shadow-sm hover:shadow-2xl transition duration-300 border border-slate-100"
              >
                <div className="w-18 h-18 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center text-3xl mb-8">
                  ✨
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-5 leading-snug">
                  {item}
                </h3>

                <p className="text-slate-600 leading-relaxed text-lg">
                  Profesyonel ekipmanlar ve deneyimli personel ile kaliteli temizlik hizmeti.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEDEN BİZ */}
      <section id="nedenbiz" className="py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-bold tracking-[0.3em] uppercase text-sm">
              Neden Biz?
            </span>

            <h2 className="text-5xl font-black mt-5 mb-6 text-slate-900">
              İzmir’in Tercih Ettiği Temizlik Şirketi
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              ['500+', 'Mutlu Müşteri'],
              ['100%', 'Sigortalı Hizmet'],
              ['7/24', 'İletişim Desteği'],
              ['98%', 'Müşteri Memnuniyeti']
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-[32px] p-10 text-center border border-slate-100"
              >
                <h3 className="text-5xl font-black text-blue-600 mb-4">{item[0]}</h3>
                <p className="text-xl font-semibold text-slate-800">{item[1]}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-[40px] overflow-hidden text-white shadow-2xl">
            <div className="grid lg:grid-cols-2 items-center">
              <div className="p-14">
                <h2 className="text-5xl font-black leading-tight mb-8">
                  Profesyonel
                  <br />
                  Temizlik Ekibimiz
                </h2>

                <p className="text-blue-100 text-lg leading-relaxed mb-10">
                  Eğitimli personelimiz ile apartman ve site temizliğinde düzenli,
                  güvenilir ve kaliteli hizmet sunuyoruz.
                </p>

                <div className="space-y-5 text-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      ✓
                    </div>
                    Profesyonel ekipmanlar
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      ✓
                    </div>
                    Düzenli kalite kontrol
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      ✓
                    </div>
                    Zamanında hizmet garantisi
                  </div>
                </div>
              </div>

              <div className="h-full">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1974&auto=format&fit=crop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YORUMLAR */}
      <section id="yorumlar" className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-bold tracking-[0.3em] uppercase text-sm">
              Müşteri Yorumları
            </span>

            <h2 className="text-5xl font-black mt-5 mb-6 text-slate-900">
              Müşterilerimiz Ne Diyor?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Apartmanımız artık çok daha temiz ve düzenli. Kesinlikle tavsiye ederim.',
              'Merdiven ve asansör temizliği gerçekten profesyonel yapılıyor.',
              'Fiyat performans açısından çok memnun kaldık.',
              'Düzenli gelen ekipleri sayesinde apartmanımız çok temiz.'
            ].map((yorum, i) => (
              <div
                key={i}
                className="bg-white rounded-[32px] p-10 shadow-sm border border-slate-100"
              >
                <div className="text-yellow-400 text-2xl mb-6">★★★★★</div>

                <p className="text-slate-700 text-lg leading-relaxed mb-8">
                  “{yorum}”
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
                    A
                  </div>

                  <div>
                    <h4 className="font-bold text-lg">Apartman Yöneticisi</h4>
                    <p className="text-slate-500">İzmir</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-blue-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-black leading-tight mb-8">
            Profesyonel Temizlik Hizmeti İçin
            <br />
            Hemen İletişime Geçin
          </h2>

          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Apartmanınız için ücretsiz keşif ve fiyat teklifi almak için bizi arayın.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:05367899273"
              className="bg-white text-slate-900 hover:bg-slate-100 transition px-8 py-4 rounded-2xl font-bold shadow-xl"
            >
              Hemen Ara
            </a>

            <a
              href="https://wa.me/905367899273"
              target="_blank"
              className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-2xl font-bold shadow-xl"
            >
              WhatsApp’tan Ulaşın
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="iletisim" className="bg-slate-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-14">
          <div>
            <h3 className="text-4xl font-black text-blue-400 mb-6">
              Okyanus Temizlik
            </h3>

            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Temiz Bir Yaşam, Sağlıklı Bir Gelecek.
            </p>

            <div className="space-y-4 text-slate-300 text-lg">
              <p>0536 789 92 73</p>
              <p>0541 238 94 08</p>
              <p>İzmir / Türkiye</p>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-black mb-8">Hizmetler</h4>

            <div className="space-y-4 text-slate-400 text-lg">
              <p>Merdiven Temizliği</p>
              <p>Asansör Hijyeni</p>
              <p>Ortak Alan Temizliği</p>
              <p>Zemin Dezenfeksiyonu</p>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-black mb-8">Hemen Teklif Alın</h4>

            <div className="flex flex-col gap-4">
              <a
                href="tel:05367899273"
                className="bg-blue-600 hover:bg-blue-700 transition text-center py-4 rounded-2xl font-bold"
              >
                Hemen Ara
              </a>

              <a
                href="https://wa.me/905367899273"
                target="_blank"
                className="bg-green-500 hover:bg-green-600 transition text-center py-4 rounded-2xl font-bold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-slate-500">
          © 2026 Okyanus Temizlik — Tüm Hakları Saklıdır.
        </div>
      </footer>

      {/* STICKY WHATSAPP */}
      <a
        href="https://wa.me/905367899273"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 transition text-white px-6 py-4 rounded-full shadow-2xl z-50 font-bold"
      >
        WhatsApp
      </a>
    </div>
  )
}
