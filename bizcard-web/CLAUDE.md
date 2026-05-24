# BizCard Projesi

## Proje Hakkında
Bu proje, IBA Consultancy Claude Code Bootcamp kapsamında geliştirilen dijital kartvizit uygulamasıdır.

## Teknoloji Yığını
- React 18 + Vite
- Saf CSS (framework kullanılmıyor)
- Expo (Ders 4'te mobil port)

## Hedef Kitle
<!-- Kendi sektörünüzü ve hedef kitlenizi buraya yazın -->
Sektör: ...
Hedef kitle: ...

## Bileşen Standartları
- Her bileşen kendi dosyasında, `src/components/` klasöründe
- Stil için inline style objesi kullanılır (CSS dosyası değil)
- Prop isimleri camelCase olmalı
- Türkçe yorum satırları tercih edilir

## Renk Paleti
- Ana renk: #3b82f6 (mavi)
- Metin: #1e293b (koyu) / #64748b (açık)
- Arkaplan: #f0f2f5
- Kart: white, border-radius: 16px

## Geliştirme Kuralları
- Mevcut bileşenlerin stilini bozmadan yeni özellik ekle
- Büyük değişiklikten önce `/plan` komutuyla Claude'a planlatma yaptır
- Hata mesajlarını terminalde Claude'a ver, çözümü birlikte bul
- Her çalışan versiyonu commit'le

## Webhook Formatı (Ders 2'de eklenecek)
```json
{
  "name": "string",
  "email": "string",
  "company": "string",
  "timestamp": "ISO 8601"
}
```

## Proje Durumu
- [x] Ders 1: HTML → React dönüşümü tamamlandı
- [ ] Ders 2: "Kartı Kaydet" ve "Toplantı Talep Et" formları
- [ ] Ders 3: Vercel deploy, güvenlik, KVKK
- [ ] Ders 4: Expo mobil port
