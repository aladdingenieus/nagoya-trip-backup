# 工作慣例

## Notion：家族故事資料庫

故事都存在 Notion 的「這是我們的家、我們的故事」，**不是**存在這個 repo 裡。使用者說「新增故事」時，目的地是 Notion。

- 故事 database：`https://app.notion.com/p/3bcb29e97f2080838cb6fba685200fb1`
- 故事 data source：`collection://3bcb29e9-7f20-8021-bd1d-000b3779725c`
- 人物 data source：`collection://16f7b3b6-a789-497b-9af1-a7b307abc54b`

### 省 token 的查詢原則

1. **不要對 database 用 `notion-fetch`**。它會把整份 schema（所有 select 選項 + 每個選項的 URL）吐出來，一次約 7k tokens，而且之後每一輪對話都要重付。ID 和欄位已經記在這裡，直接用。
2. **用 `notion-query-data-sources` 的 SQL，明確列出需要的欄位**，不要 `SELECT *`。`出場故事`、`相關故事`、`相關人物` 這些 relation 欄位是長 URL 陣列，不需要就別選。
3. **加 `LIMIT`**。要找特定故事就用 `WHERE "文件名稱" LIKE ?`，不要整表撈回來再看。
4. 只有在需要**新增 select 選項**時才動 schema（`notion-update-data-source` 的 `ALTER COLUMN ... SET SELECT(...)`，要把既有選項和顏色全部列回去，否則會被刪掉）。它的回傳同樣是整份 schema，能免則免。

### 故事 database 欄位

| 欄位 | 型別 | 說明 |
|---|---|---|
| `文件名稱` | title | 短而具體的畫面感標題 |
| `敘事者` | select | 阿君／阿秋／第三人稱／鼻哥／珍仔／格林姆／珍仔口述／緣仔 |
| `類別` | select | 桃園／台南／台北／全部 |
| `人物` | multi_select | 只仔、老包、阿英、阿秋、大福、阿君、阿瑋、珍仔、格林姆、摳摳拿、ALL、鼻哥、緣仔、發仔、舅媽、嬌仔、進森仔、旺仔、阿尾、大姑丈、小姨丈 |
| `年份` | number | 不確定就留空，不要猜 |
| `相關人物` | relation | 連到人物 data source |
| `相關故事` | relation | 連到同一個 data source |

### 撰寫風格

第一人稱或貼著敘事者視角的第三人稱，純段落、不加標題和小標，句子平實。只寫使用者講過的事實，不要補細節、不要加感想式的結尾金句。
