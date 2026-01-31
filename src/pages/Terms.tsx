import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { FooterSection } from '../components/FooterSection';
import { ArrowLeft } from 'lucide-react';

export function Terms() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Kullanım Koşulları</h1>
          <p className="text-gray-500 text-sm mb-10">Son güncelleme: Ocak 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">1. Kabul ve Uygulama</h2>
              <p>
                PlanIn (&quot;Uygulama&quot;) ve https://planln.com/ (&quot;Site&quot;) hizmetlerini kullanarak
                bu Kullanım Koşullarını kabul etmiş sayılırsınız. Koşulları kabul etmiyorsanız
                lütfen uygulama veya siteyi kullanmayınız.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">2. Hizmet Tanımı</h2>
              <p>
                PlanIn, kullanıcıların etkinlik oluşturmasına, keşfetmesine ve ortak ilgi alanları
                etrafında sosyalleşmesine olanak tanıyan bir platformdur. Hizmetlerimiz mobil uygulama
                ve web sitesi üzerinden sunulmaktadır.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">3. Hesap ve Sorumluluk</h2>
              <p>
                Kayıt olurken verdiğiniz bilgilerin doğru ve güncel olması sizin sorumluluğunuzdadır.
                Hesap güvenliğinizi korumak ve şifrenizi paylaşmamak sizin yükümlülüğünüzdür.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">4. Kullanıcı İçeriği ve Davranış Kuralları</h2>
              <p>
                Sakıncalı içerik veya kötüye kullanıma tolerans göstermiyoruz. Etkinlikler, yorumlar
                ve paylaşımlar yasalara ve topluluk kurallarına uygun olmalıdır. Hakaret, taciz,
                nefret söylemi veya yasadışı içerik yayınlamak yasaktır. İhlal tespit edildiğinde
                içerik kaldırılabilir ve hesap kısıtlanabilir veya sonlandırılabilir.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">5. Fikri Mülkiyet</h2>
              <p>
                PlanIn adı, logosu ve tüm ilgili markalar bizim mülkiyetimizdedir. Platformdaki
                içerikler (metin, görsel, yazılım) ilgili lisanslar çerçevesinde korunmaktadır.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">6. Hizmet Değişiklikleri</h2>
              <p>
                Hizmetleri önceden bildirimde bulunmaksızın güncelleyebilir, geçici veya kalıcı
                olarak durdurabiliriz. Önemli değişikliklerde mümkün olduğunda kullanıcıları
                bilgilendireceğiz.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">7. Sorumluluk Sınırı</h2>
              <p>
                Hizmetler &quot;olduğu gibi&quot; sunulmaktadır. Yasal izin verilen ölçüde dolaylı veya
                arızi zararlardan sorumluluk kabul etmeyiz.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">8. İletişim</h2>
              <p>
                Kullanım Koşulları hakkında sorularınız için: destek@planln.com veya web sitemizdeki
                iletişim formunu kullanabilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
