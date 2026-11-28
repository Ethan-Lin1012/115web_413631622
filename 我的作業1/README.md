# A. 傳統做法：伺服器組好整頁 HTML

```bash
npm install
node server.js
```

開 `http://localhost:3000/`。

| 請求 | 伺服器做什麼 | 回應 |
| --- | --- | --- |
| `GET /` | 把 `tasks` 陣列組進 `<ul>`，整頁 HTML 一起回傳 | `200`，`text/html` |
| `POST /tasks`（表單，`title=...`） | `tasks.push(...)` | `302`，`Location: /` → 瀏覽器再 `GET /`，整頁重新載入 |

- 表單是瀏覽器原生的 `<form method="POST">`，送的是表單格式（`application/x-www-form-urlencoded`），不是 JSON，所以用 `express.urlencoded()`。
- 畫面和資料綁在一起：要拿資料只能拿到整頁 HTML，Postman 打 `GET /` 也只會拿到 HTML。
- `escapeHtml`：把使用者輸入放進 HTML 前先轉義，避免輸入 `<script>` 之類的字被當成程式。
- 這版沒有檢查輸入，也不打算給 Postman 用；只用瀏覽器操作。
