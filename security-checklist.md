# Deploy Öncesi Güvenlik Kontrol Listesi

Projenizi yayına almadan önce bu 10 maddeyi tamamlayın.

---

## 1. .env Dosyası GitHub'da Değil
- [ ] `.gitignore` dosyasında `.env` satırı var mı?
- [ ] GitHub reponuza gidin → hiçbir dosya içinde `VITE_WEBHOOK_SECRET` veya API key görmemelisiniz

**Kontrol komutu:**
```bash
git log --all --full-history -- .env
```
Sonuç boşsa güvendesiniz.

---

## 2. Ortam Değişkenleri Vercel'e Yüklendi
- [ ] Vercel Dashboard → Settings → Environment Variables bölümünde şu değişkenler tanımlı mı?
  - `VITE_WEBHOOK_SAVE_CARD`
  - `VITE_WEBHOOK_MEETING`
  - `VITE_QR_TRACKING_URL`
  - `VITE_WEBHOOK_SECRET`

---

## 3. HTTPS Aktif
- [ ] Vercel deploy URL'niz `https://` ile başlıyor mu?
- [ ] Tarayıcıda URL yanında kilit simgesi görünüyor mu?

Vercel varsayılan olarak HTTPS sağlar — ekstra yapmanız gereken bir şey yoktur.

---

## 4. Form Girdileri Temizleniyor (XSS Koruması)
- [ ] `src/utils/sanitize.js` kullanılıyor mu?
- [ ] Form submit öncesinde `sanitizeForm()` çağrılıyor mu?

**Test:** "Kartı Kaydet" formuna şunu yazın:
```
<script>alert('test')</script>
```
Sayfa uyarı vermiyorsa sanitizasyon çalışıyor demektir.

---

## 5. KVKK Onay Kutusu Aktif
- [ ] "Kartı Kaydet" formunda onay kutusu var mı?
- [ ] Onay kutusu işaretlenmeden form gönderilebiliyor mu? (Cevap: Hayır olmalı)
- [ ] Gizlilik Politikası sayfası erişilebilir mi?

---

## 6. Rate Limiting Çalışıyor
- [ ] "Gönder" butonuna hızlıca birden fazla kez tıklayın
- [ ] "Lütfen X saniye bekleyin" uyarısı görünüyor mu?

---

## 7. Webhook Secret Başlıkta Gönderiliyor
- [ ] `fetch()` çağrısında `X-Webhook-Secret` header'ı var mı?
- [ ] n8n tarafında bu header doğrulanıyor mu?

---

## 8. Bağımlılıklarda Bilinen Açık Yok
- [ ] Terminalde çalıştırın:
```bash
npm audit
```
`0 vulnerabilities` görmelisiniz. Varsa:
```bash
npm audit fix
```

---

## 9. Gizlilik Politikası Sayfası Hazır
- [ ] Şu bilgiler yer alıyor mu?
  - Hangi veriler toplanıyor?
  - Neden toplanıyor?
  - Ne kadar süre saklanıyor?
  - Kullanıcı verisini nasıl siletebilir?
  - İletişim e-posta adresi

---

## 10. Deploy Sonrası Canlı Test
- [ ] Vercel URL'nizi telefondan açın
- [ ] "Kartı Kaydet" formunu doldurup gönderin
- [ ] n8n execution log'unda veri göründü mü?
- [ ] "Toplantı Talep Et" formunu test edin
- [ ] QR kodu tarayın, yönlendirme çalışıyor mu?

---

## Tamamlandı mı?

Tüm kutular işaretliyse projeniz yayına çıkmaya hazır. 🚀
