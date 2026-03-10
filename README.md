# Transformer 深度教學網站

一個互動式的 Transformer 架構教學平台，涵蓋從基礎概念到先進應用的完整內容。

## 🌟 特色功能

- 📚 **系統化學習內容** - 從基礎概念到數學原理、架構詳解
- 📐 **數學公式渲染** - 使用 KaTeX 完美顯示複雜數學公式
- 🖱️ **互動可視化** - Self-Attention、位置編碼、多頭注意力互動演示
- 📜 **歷史時間軸** - Transformer 技術發展歷程
- 🔮 **未來展望** - 前沿技術趨勢和挑戰
- 🎨 **現代 UI 設計** - 深色主題、流暢動畫、響應式設計

## 🚀 快速開始

```bash
# 安裝依賴
npm install

# 啟動開發服務器
npm run dev

# 構建生產版本
npm run build

# 預覽生產構建
npm run preview
```

## 📁 項目結構

```
transformer-learning/
├── src/
│   ├── components/          # 可複用組件
│   │   ├── Layout.tsx       # 主佈局和導航
│   │   ├── Card.tsx         # 卡片組件
│   │   ├── CodeBlock.tsx    # 代碼塊組件
│   │   └── MathBlock.tsx    # 數學公式組件
│   ├── pages/               # 頁面組件
│   │   ├── Home.tsx         # 首頁
│   │   ├── Basics.tsx       # 基礎概念
│   │   ├── Mathematics.tsx  # 數學原理
│   │   ├── Architecture.tsx # 架構詳解
│   │   ├── History.tsx      # 歷史發展
│   │   ├── Future.tsx       # 未來展望
│   │   └── InteractiveDemo.tsx # 互動演示
│   ├── App.tsx              # 主應用組件
│   └── main.tsx             # 入口文件
└── package.json
```

## 🛠 技術棧

- **React 18** - UI 框架
- **TypeScript** - 類型安全
- **Vite** - 構建工具
- **React Router** - 路由管理
- **Framer Motion** - 動畫庫
- **KaTeX** - 數學公式渲染
- **Lucide React** - 圖標庫

## 📖 學習內容

### 1. 基礎概念
- Transformer 介紹
- Self-Attention 機制
- Positional Encoding
- 完整流程

### 2. 數學原理
- Scaled Dot-Product Attention
- Multi-Head Attention
- 前饋神經網絡
- Layer Normalization

### 3. 架構詳解
- Encoder 結構
- Decoder 結構
- Multi-Head Attention 實現

### 4. 歷史發展
- 從 2017 年到現在的時間軸
- 經典論文詳解
- 模型規模演進

### 5. 未來展望
- 高效注意力機制
- 混合專家模型 (MoE)
- 多模態融合
- 新興架構探索

## 📄 許可證

MIT
