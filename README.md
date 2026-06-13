# YouTube Premium Popup Blocker / YouTube Premium Popup Engelleyici

This Chrome Extension automatically dismisses YouTube Premium upsell popups and restores the page scroll lock.

Bu Chrome Eklentisi, YouTube Premium satın alma/tanıtım pencerelerini otomatik olarak kapatır ve kilitlenen sayfa kaydırmasını (scroll) eski haline getirir.

---

## English

### What does it do?
When you watch videos on YouTube without a Premium subscription, YouTube frequently shows modal popups encouraging you to sign up for Premium. 
This extension:
1. **Detects** the Premium upsell dialogs (even those nested within the Shadow DOM).
2. **Auto-clicks** the dismiss button (like "Not now", "No thanks", or "Close") instantly.
3. **Cleans up** stuck gray backdrops/overlays and unlocks the page scroll (`overflow: hidden` block) if the popup manages to lock the page.
4. **Monitors dynamically** using a fast `MutationObserver` to catch popups before they even flicker on the screen.

### Files
* `manifest.json`: Configuration file defining the extension metadata and injecting the scripts.
* `content.js`: The JavaScript logic that monitors the webpage, finds the popup elements/buttons, and performs click/cleanup actions.
* `styles.css`: Backup style rules to hide container-based upsell popups.

---

## Türkçe

### Ne işe yarar?
YouTube'da gezinirken veya video izlerken karşınıza sık sık çıkan YouTube Premium reklam/tanıtım pencerelerini engeller.
Bu eklenti:
1. Premium popup pencerelerini (Shadow DOM içinde gizlenmiş olsalar bile) **tespit eder**.
2. **"Şimdi değil"**, **"Hayır teşekkürler"** veya **"Kapat"** gibi reddetme butonlarına anında **otomatik tıklar**.
3. Popup sayfa kaydırmayı kilitlediyse (`overflow: hidden` yaptıysa) ve sayfayı grileştirdiyse, bu kilitleri **otomatik temizler** ve sayfayı eski haline getirir.
4. `MutationObserver` kullanarak sayfa yapısındaki değişiklikleri anlık izler ve pencereleri ekranınızda hiç titremeden (flicker olmadan) yok eder.

### Dosyalar
* `manifest.json`: Eklentinin YouTube üzerinde çalışmasını sağlayan ayar dosyası.
* `content.js`: Sayfayı tarayıp butonları bulan ve tıklama/temizleme işlemlerini yapan JavaScript kodları.
* `styles.css`: Kapsayıcı tabanlı Premium pencerelerini gizleyen yedek stil kuralları.
