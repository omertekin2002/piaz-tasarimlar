# PIAZ · Web sitesi tasarımları

Aynı içerik, beş tasarım dili. Köfte, tavuk ve çorba üzerine kurulu bir esnaf lokantası için statik web sitesi önizlemeleri.

| | Tasarım | Dil |
|---|---|---|
| 1 | Karo | Krem zemin, bordo, slab başlıklar, kırmızı karo bandı |
| 2 | Taze | Turşu kavanozu duvarı, koyu yeşil, sayılarda hardal kapak |
| 3 | Endeks | Menüyü dizin gibi okuyan ızgara, ürün numaraları |
| 4 | Geometri | Köfte daire, çorba yarım daire, tavuk çeyrek daire |
| 5 | Gece | Koyu zemin, lamba ışığında renderlar |

Her tasarımda 9 sayfa var: ana sayfa, menü, kahvaltı, hikâyemiz, mekân, blog, blog yazısı, blog kategorisi, iletişim. Sayfalar duyarlı (masaüstü ve mobil tek dosya). Alttaki bar ile aynı sayfada kalarak tasarımlar arasında ve mobil önizlemeye geçilir.

Köşeli parantezli alanlar (`[Adres]`, `[Telefon]` gibi) ve `000 ₺` fiyatlar işletmeden gelecek bilgilerle doldurulacak. Rezervasyon formu bir yere gönderim yapmaz.

## Yerelde açmak

```bash
python3 -m http.server 4173
```

Sonra `http://localhost:4173` adresini aç.

## Yayın

Derleme adımı yok. GitHub Pages için: Settings → Pages → Deploy from a branch → `main` / `(root)`.

Tasarımlar [unslop](https://github.com/heydamir/unslop) (Damir Sokolovsky, CC BY 4.0) yöntemiyle elden geçirildi.
