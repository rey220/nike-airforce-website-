# Panduan Commit

Aturan penulisan commit untuk proyek ini. Tujuannya: dari judul commit saja,
siapa pun langsung paham apa yang berubah dan di bagian mana, tanpa harus
membuka kodenya.

## Format

```
tipe(scope): deskripsi singkat
```

`scope` bersifat opsional — nama bagian yang diubah, misalnya `home`, `nav`,
`slide`, `animasi`. Jika perubahan menyentuh seluruh proyek, scope boleh
dikosongkan.

## Tipe

| Tipe | Kapan dipakai | Contoh |
| --- | --- | --- |
| `feature:` | Menambah sesuatu yang baru | `feature(nav): tambahkan hamburger menu dropdown di mobile` |
| `update:` | Meningkatkan atau mengubah sesuatu yang sudah ada | `update(home): ganti foto produk dengan foto angled berlatar hitam` |
| `fix-bug:` | Memperbaiki bug atau cacat | `fix-bug(slide): hitung jumlah slide dari DOM agar tidak ada slide kosong` |
| `style:` | Perubahan visual murni tanpa mengubah fungsi | `style(nav): tambahkan efek pil putih saat hover pada link nav` |
| `refactor:` | Merapikan struktur kode tanpa mengubah perilaku | `refactor(slide): baca caption dari data di HTML` |
| `docs:` | Perubahan dokumentasi | `docs: tambahkan panduan commit di README` |
| `config:` | Perubahan konfigurasi, tooling, atau build | `config: tambahkan workflow deploy otomatis` |
| `test:` | Menambah atau memperbaiki pengujian | `test: tambahkan screenshot verifikasi hamburger di mobile` |

## Aturan penulisan

1. Tipe ditulis dalam bahasa Inggris, deskripsi dalam bahasa Indonesia.
2. Deskripsi memakai kalimat perintah: "tambahkan", "perbaiki", "ubah",
   "hapus", "rapikan". Bukan "menambahkan" atau "ditambahkan".
3. Huruf kecil di awal deskripsi, tanpa titik di akhir, maksimal 72 karakter.
4. Satu commit berisi satu perubahan saja. Jangan campur fitur baru dan
   perbaikan bug dalam satu commit.
5. Jika perubahan butuh penjelasan mengapa (bukan apa), tambahkan satu baris
   kosong lalu 1–3 baris penjelasan di body commit.
6. Jangan pernah memakai pesan generik seperti "update", "perbaikan bug",
   atau "wip". Judul harus menyebut apa yang diubah.
7. Commit yang sudah ter-push ke GitHub tidak ditulis ulang. Aturan ini
   berlaku mulai commit berikutnya.

## Contoh

Sebelum aturan ini:

```
Add-Home-page-black-hero-animations-product-slide
```

Sesudah aturan ini:

```
feature(home): tambahkan halaman home hitam dengan animasi dan slide produk
```

Aturan ini dipakai di proyek ini dan dapat dipakai di proyek lain.
