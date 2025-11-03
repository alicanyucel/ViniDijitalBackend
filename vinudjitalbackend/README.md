## vinudjitalbackend — NestJS Bildirim Servisi (TR)

Angular frontend’den gelen FCM token’larını konuya abone eden ve Firebase Cloud Messaging (FCM) üzerinden bildirim gönderen NestJS tabanlı servis.

### Özellikler

- POST /notifications/subscribe: Cihazı bir FCM konusuna abone eder.
- POST /notifications/test: Varsayılan konuya test bildirimi yollar.
- POST /notifications/send-to-token: Tek bir cihaza (token) bildirim yollar.
- POST /notifications/list: Son gönderilen 50 bildirimi döndürür (in‑memory).
- GET /health: Basit sağlık kontrolü.

### Gereksinimler

- Node.js 18+ (önerilen 20)
- NPM 9+
- Geçerli Firebase Admin Service Account JSON dosyası (serviceAccountKey.json)

### Kurulum

```cmd
npm ci
```

`.env` dosyası örneği:

```
PORT=3001
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
USDT_TOPIC=usdt-large-transfers
USDT_THRESHOLD=100000
```

serviceAccountKey.json dosyasını proje köküne ekleyin veya doğru yolu verin.

### Çalıştırma

Geliştirme (watch):

```cmd
npm run start:dev
```

Prod:

```cmd
npm run build
npm run start:prod
```

Servis: http://localhost:3001

### API Örnekleri (Windows cmd)

Abone olma:

```cmd
curl -X POST http://localhost:3001/notifications/subscribe -H "Content-Type: application/json" -d "{\"token\":\"<FCM_TOKEN>\",\"topic\":\"usdt-large-transfers\"}"
```

Test bildirimi:

```cmd
curl -X POST http://localhost:3001/notifications/test -H "Content-Type: application/json" -d "{}"
```

Tek cihaza gönderim:

```cmd
curl -X POST http://localhost:3001/notifications/send-to-token -H "Content-Type: application/json" -d "{\"token\":\"<FCM_TOKEN>\"}"
```

### Docker

```cmd
docker build -t vinudjitalbackend ./vinudjitalbackend
docker run -p 3001:3001 --name vinudjitalbackend vinudjitalbackend
```

Docker Compose (proje kökü):

```cmd
docker compose up -d --build
```

### Sorun Giderme

- Cannot GET /notifications/subscribe: Uç nokta POST bekler; tarayıcıdan GET atmayın.
- Bildirim gelmiyor: Servis hesabı ve yetkileri, tarayıcı bildirim izni, token üretimi ve backend loglarını kontrol edin.
