# URL Shortener Backend

## Requirements
- Node.js 14+
- npm

## Install
```
npm install
```

## Run
```
npm start
```

## Endpoints
- POST /api/shorten
  - Body: { "url": "https://example.com", "customCode": "optional" }
  - Response: { shortUrl, code }
- GET /:code -> redirects to original URL
- GET /api/list -> list stored URLs (for testing)
