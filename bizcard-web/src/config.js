// Eğitmen tarafından ders öncesi sağlanan webhook URL'leri.
// Ders 3'te bu değerler .env dosyasına taşınacak.
export const WEBHOOK_SAVE_CARD     = import.meta.env.VITE_WEBHOOK_SAVE_CARD     || 'https://EGITMEN_N8N_URL/webhook/save-card'
export const WEBHOOK_MEETING       = import.meta.env.VITE_WEBHOOK_MEETING       || 'https://EGITMEN_N8N_URL/webhook/request-meeting'
export const QR_TRACKING_URL       = import.meta.env.VITE_QR_TRACKING_URL       || 'https://EGITMEN_N8N_URL/webhook/qr-redirect'
