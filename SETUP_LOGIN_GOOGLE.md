# Login Google (Firebase) — setup singkat

Kode login Google sudah dipasang. Tinggal aktifkan Firebase:

## 1) Buat project Firebase
- Buka https://console.firebase.google.com/
- Add project -> beri nama (mis. nihongo-anime) -> selesai.

## 2) Aktifkan Google Sign-In
- Build -> Authentication -> Get started
- Tab Sign-in method -> pilih Google -> Enable
- Pilih support email -> Save

## 3) Buat Web App + ambil config
- Project settings (ikon gear) -> General -> Your apps -> Web (</>)
- Register app (nama bebas) -> akan muncul `firebaseConfig`
- Salin nilai-nilainya ke file `firebase-config.js` di repo ini

## 4) Aktifkan Firestore (untuk simpan progres)
- Build -> Firestore Database -> Create database
- Pilih Production mode (atau Test untuk coba cepat)

## 5) Atur Firestore Rules (penting)
Firestore -> Rules, pakai ini:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // Laporan user baru ke admin (Gilang)
    match /logs/new_users/{uid} {
      allow write: if request.auth != null && request.auth.uid == uid;
      allow read: if false; // hanya admin yang bisa baca di Firebase Console
    }
  }
}

## 6) Authorize domain GitHub Pages
- Authentication -> Settings -> Authorized domains
- Pastikan ada: `gilangdwipermana4532-hub.github.io` (tambahkan kalau belum)

## 7) Nyalakan di kode
Di `firebase-config.js`:
- isi semua nilai config
- ubah `window.FIREBASE_ENABLED = false;` menjadi `true`

Lalu commit + push. Setelah deploy, tombol Login di web akan berfungsi.

Catatan: `firebase-config.js` itu config frontend (bukan password). Keamanan data dijaga oleh Firestore Rules di atas.
