# Derse Başlamadan Önce — Kurulum Rehberi

Lütfen bu adımları **1. derse gelmeden önce** tamamlayın.
Takılırsanız gruba mesaj atın. Kurulum yaklaşık **20 dakika** sürer.

---

## Adım 1 — Node.js Kurulumu

Node.js, JavaScript uygulamalarını bilgisayarınızda çalıştırmak için gereken altyapıdır.

1. [nodejs.org](https://nodejs.org) adresine gidin
2. **LTS** sürümünü indirin (Long Term Support — kararlı sürüm)
3. Kurulum sihirbazını çalıştırın, tüm adımlarda "Next" deyin

**Kontrol:** Kurulum bittikten sonra Terminal / Komut İstemcisi'ni açın ve şunu yazın:
```
node -v
```
`v20.x.x` gibi bir sürüm numarası görmelisiniz.

---

## Adım 2 — VS Code Kurulumu

VS Code, kodlarımızı yazacağımız editördür. Claude Code bu editörün içinde çalışır.

1. [code.visualstudio.com](https://code.visualstudio.com) adresine gidin
2. İndirin ve kurun

**3 eklenti kurun** (VS Code'u açın → sol taraftaki "Extensions" simgesine tıklayın → aşağıdakileri arayın):

| Eklenti | Ne işe yarar? |
|---------|---------------|
| **ESLint** | Kod hatalarını anında gösterir |
| **Prettier - Code formatter** | Kodu otomatik düzenler |
| **GitLens** | Git geçmişini görselleştirir |

---

## Adım 3 — Claude Pro Aboneliği

Claude Code'u kullanmak için Claude Pro planı gereklidir ($20/ay).
Claude Code, Pro plana dahildir — ekstra ücret yoktur.

1. [claude.ai](https://claude.ai) adresine gidin
2. Hesap oluşturun veya giriş yapın
3. Pro plana geçin

> **Not:** Deneme süresi varsa önce deneyin. Derste ilk şeyi birlikte yapacağız.

---

## Adım 4 — Kurulumunuzu Doğrulayın

Terminal / Komut İstemcisi'nde şu iki komutu çalıştırın:

```
node -v
npm -v
```

Her ikisi de bir sürüm numarası gösteriyorsa hazırsınız.

**Ekran görüntüsü alın ve gruba gönderin** — böylece herkesin hazır olduğunu biliriz.

---

## Terminal Nerede?

**Windows:**
- `Windows tuşu + R` → `cmd` yazın → Enter
- veya Başlat menüsünde "Komut İstemi" arayın

**Mac:**
- `Cmd + Boşluk` → "Terminal" yazın → Enter

---

## Sorun mu Yaşıyorsunuz?

Gruba mesaj atın veya aşağıdaki yaygın sorunlara bakın:

| Sorun | Çözüm |
|-------|-------|
| `node -v` komut bulunamadı | Terminal'i yeniden başlatın, hâlâ olmuyorsa Node.js'i yeniden kurun |
| VS Code açılmıyor | Antivirüs yazılımı engelliyor olabilir, izin verin |
| Claude Pro ödeme sorunu | Farklı bir kart veya PayPal deneyin |

---

1. derste görüşmek üzere!
