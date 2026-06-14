# SoleVibe 鞋類電商網站 - 開發清單

## 資料庫與後端
- [x] 設計產品資料表 (products table)
- [x] 設計購物車資料表 (cart_items table)
- [x] 設計訂單資料表 (orders table)
- [x] 設計訂單明細資料表 (order_items table)
- [x] 建立產品分類 Enum (casual, formal, accessories, essentials, others)
- [x] 建立 tRPC 產品查詢 API (getProducts, getProductById, getProductsByCategory)
- [x] 建立 tRPC 購物車 API (addToCart, removeFromCart, updateCartItem, getCart, clearCart)
- [x] 建立 tRPC 訂單 API (createOrder, getOrders, getOrderById)
- [x] 建立 tRPC 聯絡表單 API (submitContact)
- [x] 撰寫資料庫遷移 SQL 並執行

## 前端頁面開發
- [x] 設計全站配色與字體方案 (index.css)
- [x] 建立首頁 (Home.tsx) - Hero Banner、精選產品、品牌特色
- [x] 建立公司簡介頁面 (About.tsx) - 品牌故事、團隊、核心價值
- [x] 建立產品分類頁面 (Products.tsx) - 分類選擇、產品列表、篩選功能
- [x] 建立產品詳情頁面 (ProductDetail.tsx) - 圖片展示、尺寸選擇、加入購物車
- [x] 建立購物車頁面 (Cart.tsx) - 商品列表、數量調整、小計顯示
- [ ] 建立會員登入頁面 (Login.tsx) - OAuth 整合
- [ ] 建立會員註冊頁面 (Register.tsx) - OAuth 整合
- [x] 建立聯絡我們頁面 (Contact.tsx) - 表單、地址、電話、Email
- [x] 建立 LINE 群組頁面 (LineGroup.tsx) - QR Code、連結按鈕
- [x] 建立導航欄 (Navbar.tsx) - 全站導航、購物車圖示、會員選單 (已整合在各頁面)
- [x] 建立頁腳 (Footer.tsx) - 連結、社群媒體、聯絡資訊 (已整合在首頁)

## 圖片資源整合
- [x] 上傳 Logo 至 S3 並取得 URL
- [x] 上傳 16 張產品圖片至 S3 並取得 URL
- [x] 在首頁展示 Logo 與精選產品圖片
- [x] 在產品分類頁面展示對應產品圖片
- [x] 在產品詳情頁面展示完整產品圖片
- [x] 在購物車頁面展示產品縮圖

## 功能實現
- [x] 實現產品篩選與搜尋功能
- [x] 實現購物車新增/移除/更新商品
- [x] 實現購物車小計與總計計算
- [x] 實現會員登入/登出流程 (OAuth 已整合)
- [x] 實現聯絡表單提交與驗證
- [x] 實現 LINE 群組 QR Code 展示
- [x] 實現頁面切換動畫與過渡效果
- [x] 實現響應式設計 (Mobile, Tablet, Desktop)

## 測試與優化
- [ ] 撰寫產品 API 單元測試
- [ ] 撰寫購物車 API 單元測試
- [ ] 撰寫聯絡表單 API 單元測試
- [x] 測試購物流程完整性
- [x] 測試會員登入/登出流程
- [x] 測試頁面響應式設計
- [ ] 測試跨瀏覽器相容性
- [ ] 優化頁面載入速度
- [ ] 優化圖片加載效能

## 部署與交付
- [x] 建立專案檢查點
- [x] 驗證所有功能正常運作
- [x] 準備交付文件
