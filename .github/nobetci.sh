#!/usr/bin/env bash
# Kahyon site nöbetçisi (07.12.2026): saatte bir yayındaki siteyi kontrol eder.
# Sorun bulursa çıkış kodu 1 verir; iş akışı depoda "nobetci" etiketli bir konu açar (GitHub e-posta gönderir).
set -u
ALAN="${ALAN:?ALAN tanımlı değil}"
R=rapor.txt; : > "$R"; hata=0
bad(){ echo "- $1" | tee -a "$R"; hata=1; }
# 22.12.2026: site Türk Ticaret'in sunucusunda. Sunucu adresi iş akışı dosyasındaki SUNUCU satırındadır.
SUNUCU="${SUNUCU:?SUNUCU tanımlı değil}"

# 1) Alan adı kayıtları (biri alan adını ele geçirip başka yere yönlendirirse yakalanır)
for dns in 1.1.1.1 8.8.8.8; do
  a=$(dig +short A "$ALAN" @"$dns" | sort | tr '\n' ' ' | sed 's/ $//')
  [ "$a" = "$SUNUCU" ] || bad "DNS A kaydı beklenenden farklı ($dns): '$a'"
done
w=$(dig +short A "www.$ALAN" @1.1.1.1 | grep -E '^[0-9.]+$' | sort | tr '\n' ' ' | sed 's/ $//')
# www, sertifikası yenilenene kadar eski yerinden (GitHub) ana adrese yönlenir; ikisi de doğrudur
case "$w" in "$SUNUCU"|"185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153") ;; *) bad "www kaydı beklenenden farklı: '$w'";; esac
wy=$(curl -s -o /dev/null -m 25 -w '%{http_code} %{redirect_url}' "https://www.$ALAN/")
[ "$wy" = "301 https://$ALAN/" ] || bad "www adresi ana adrese gitmiyor: '$wy'"
m=$(dig +short MX "$ALAN" @1.1.1.1)
[ "$m" = "10 mx.turkticaret.net." ] || bad "E-posta (MX) kaydı beklenenden farklı: '$m'"
ns=$(dig +short NS "$ALAN" @1.1.1.1 | sort | tr '\n' ' ')
[ "$(echo "$ns" | grep -o 'turkticaret.net' | wc -l)" -ge 2 ] || bad "Ad sunucuları değişmiş: '$ns'"

# 2) Erişim ve HTTPS
k=$(curl -s -o /dev/null -w '%{http_code}' -m 25 "https://$ALAN/")
[ "$k" = 200 ] || bad "Ana sayfa açılmıyor (HTTP $k)"
y=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' -m 25 "http://$ALAN/")
case "$y" in 301\ https://$ALAN/*) ;; *) bad "http → https yönlendirmesi bozuk: '$y'";; esac
son=$(echo | openssl s_client -servername "$ALAN" -connect "$ALAN:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
if [ -n "$son" ]; then
  kalan=$(( ( $(date -d "$son" +%s) - $(date +%s) ) / 86400 ))
  [ "$kalan" -ge 14 ] || bad "HTTPS sertifikası $kalan gün içinde bitiyor"
else
  bad "HTTPS sertifikası okunamadı"
fi

# 3) İçerik bütünlüğü: yayındaki her dosya depodakiyle birebir aynı mı?
yas=$(( $(date +%s) - $(git log -1 --format=%ct) ))
if [ "$yas" -lt 1800 ]; then
  echo "Son değişiklik $((yas/60)) dk önce; yayın oturması için içerik karşılaştırması bu tur atlandı."
else
  : > fark.txt; n=0
  for f in $(git ls-files | grep -E '\.(html|js|css|json|webmanifest|txt|svg)$' | grep -v '^\.'); do
    n=$((n+1))
    # Kahyon Ofis'e gönderilen eski sayfa: sunucu 301 ile yeni adrese yollar, içerik karşılaştırılmaz
    h=$(grep -o 'http-equiv="refresh" content="0;url=https://kahyonofis.com.tr[^"]*' "$f" 2>/dev/null | head -1 | sed 's/.*url=//')
    if [ -n "$h" ] && [ "${f#vitrin/}" = "$f" ]; then
      g=$(curl -s -o /dev/null -m 25 -w '%{http_code} %{redirect_url}' "https://$ALAN/$f")
      [ "$g" = "301 $h" ] || echo "$f (yönlendirme: $g)" >> fark.txt
      continue
    fi
    canli=$(curl -s -m 25 "https://$ALAN/$f" | sha256sum | cut -d' ' -f1)
    yerel=$(sha256sum "$f" | cut -d' ' -f1)
    [ "$canli" = "$yerel" ] || echo "$f" >> fark.txt
  done
  if [ -s fark.txt ]; then
    bad "Yayındaki $(wc -l < fark.txt) dosya depodakinden farklı: $(head -10 fark.txt | tr '\n' ' ')"
  else
    echo "İçerik: $n dosya depoyla birebir aynı."
  fi
fi

# 4) Kahyon Ofis (dosyaları bu depoda değil; açılıyor mu, adresi ve sertifikası yerinde mi)
OFIS=kahyonofis.com.tr
o=$(dig +short A "$OFIS" @1.1.1.1 | sort | tr '\n' ' ' | sed 's/ $//')
[ "$o" = "$SUNUCU" ] || bad "Ofis DNS A kaydı beklenenden farklı: '$o'"
curl -s -m 25 "https://$OFIS/" | grep -q '<title>[^<]*Kahyon Ofis</title>' || bad "Kahyon Ofis ana sayfası beklenen başlıkla açılmıyor"
os=$(echo | openssl s_client -servername "$OFIS" -connect "$OFIS:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
if [ -n "$os" ]; then
  ok=$(( ( $(date -d "$os" +%s) - $(date +%s) ) / 86400 ))
  [ "$ok" -ge 14 ] || bad "Kahyon Ofis sertifikası $ok gün içinde bitiyor"
else
  bad "Kahyon Ofis sertifikası okunamadı"
fi

[ "$hata" = 0 ] && echo "Sorun yok: $ALAN" || echo "SORUN VAR: $ALAN"
exit "$hata"
