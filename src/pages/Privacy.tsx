import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { FooterSection } from '../components/FooterSection';
import { ArrowLeft } from 'lucide-react';

export function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32 sm:pt-36 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#6C6FD9] hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Ana sayfaya dön
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Gizlilik Politikası</h1>
          <p className="text-gray-500 text-sm mb-10">Son güncelleme: Ocak 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">1. Giriş</h2>
              <p>
                PlanIn olarak gizliliğinize saygı duyuyoruz. Bu politika, https://planln.com/ ve
                PlanIn mobil uygulaması üzerinden topladığımız bilgileri, bunları nasıl kullandığımızı
                ve haklarınızı açıklar.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">2. Topladığımız Veriler</h2>
              <p>
                Hesap oluştururken ve hizmeti kullanırken ad, e-posta, profil bilgileri, konum
                (yalnızca izin verdiğinizde ve tercih ettiğinizde haritada göstermek için),
                cihaz bilgisi ve kullanım verileri toplayabiliriz. Fotoğraf erişimi yalnızca
                profil veya etkinlik görseli yüklemek istediğinizde, açıkça belirttiğimiz amaçla
                kullanılır.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">3. Verilerin Kullanımı</h2>
              <p>
                Verilerinizi hizmeti sunmak, kişiselleştirmek, güvenliği sağlamak ve yasal
                yükümlülüklerimizi yerine getirmek için kullanıyoruz. Konumunuz yalnızca
                &quot;Konumumu göster&quot; gibi açık bir tercihle haritada gösterilir; diğer
                kullanıcıların konumlarını da yalnızca kendi tercihleri doğrultusunda gösteriyoruz.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">4. Veri Paylaşımı</h2>
              <p>
                Kişisel verilerinizi reklam amacıyla üçüncü taraflara satmıyoruz. Hizmet sağlayıcılar
                (sunucu, analitik) ile yalnızca hizmeti çalıştırmak için gerekli ölçüde paylaşım
                yapılır; yasal zorunluluk durumunda yetkili makamlara bilgi verilebilir.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">5. Veri Saklama ve Güvenlik</h2>
              <p>
                Verilerinizi yalnızca hizmetin gerektirdiği süre boyunca saklıyoruz. Hesap
                silindiğinde kişisel verileriniz silinir veya anonimleştirilir. Verilerinizi
                korumak için teknik ve idari önlemler alıyoruz.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">6. Haklarınız</h2>
              <p>
                Verilerinize erişim, düzeltme, silme ve işleme itiraz etme haklarına sahipsiniz.
                Uygulama içi ayarlardan veya destek@planln.com üzerinden talepte bulunabilirsiniz.
                KVKK ve GDPR kapsamında başvurularınızı değerlendiriyoruz.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">7. Çerezler ve İzleme</h2>
              <p>
                Web sitemizde oturum ve işlevsellik için çerezler kullanılabilir. Tercihlerinizi
                tarayıcı ayarlarından yönetebilirsiniz.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">8. Politika Güncellemeleri</h2>
              <p>
                Bu politikayı güncellediğimizde sayfada son güncelleme tarihini değiştiririz.
                Önemli değişikliklerde uygulama veya e-posta ile bilgilendirme yapılabilir.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">9. İletişim</h2>
              <p>
                Gizlilik ile ilgili sorularınız için: destek@planln.com veya https://planln.com/
                üzerinden bizimle iletişime geçebilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
