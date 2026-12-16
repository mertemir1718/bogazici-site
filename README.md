# Boğaziçi Motorlu Araçlar – demo sitesi

Sunum (demo) sürümü. Ödeme ve üyelik örnektir, siparişler yalnızca o tarayıcıda saklanır; ürünler ve uyumluluk eşleşmeleri örnektir.

## Dosyalar
- index.html – sayfa iskeleti (ana sayfa)
- site.css – bütün tasarım
- veri.js – ürün ve araç verisi, ürün deposu
- yonetim.html, yonetim.css, yonetim.js – firma sahibinin ürün eklediği ve siparişleri gördüğü yönetim ekranı (sunum sürümünde yalnızca o tarayıcıda saklar)
- app.js – sayfalar (parça listesi, ürün, sepet, giriş, favoriler)
- cars.js – araç çizimleri (fotoğrafı olmayan modellerde görünür)
- foto.js, img/arac/ – araç fotoğrafları ve kaynakları (Wikimedia Commons)
- img/ – geçici ürün görselleri (firmadan gelecek fotoğraflarla değişecek)

## Claude Code'da devam ederken
1. Bu klasörü GitHub'da yeni bir depoya koy, Vercel'e bağla.
2. Tasarım skill'lerini kur (aşağıdaki komutlar), sonra Claude'a "skill'leri yükle, siteyi bunlarla geliştir" de.
   - npx skills add anthropics/skills -s frontend-design
   - npx impeccable install
   - npx skills add Leonxlnx/taste-skill
   - npx skills add emilkowalski/skills
