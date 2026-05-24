// XSS koruması: kullanıcı girdisindeki tehlikeli karakterleri temizler.
// Örnek saldırı: name alanına <script>alert('hack')</script> girilmesi.
export function sanitize(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim()
}

export function sanitizeForm(formObj) {
  return Object.fromEntries(
    Object.entries(formObj).map(([key, value]) => [key, sanitize(value)])
  )
}
