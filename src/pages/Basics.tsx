import { Brain, Lightbulb, Target, Zap } from 'lucide-react';
import Card, { Section } from '../components/Card';
import { MathDisplay } from '../components/MathBlock';
import CodeBlock from '../components/CodeBlock';

export default function Basics() {
  return (
    <div className="basics-page">
      <Section
        title="什麼是 Transformer？"
        subtitle="理解這個改變自然語言處理領域的革新性架構"
        icon={<Brain />}
      >
        <div className="content-block">
          <p>
            Transformer 是由 Google Brain 團隊在 2017 年提出的神經網絡架構，
            其論文 <strong>"Attention Is All You Need"</strong> 成為了深度學習領域被引用最多的論文之一。
          </p>
          
          <Card className="highlight-card">
            <div className="highlight-icon">
              <Lightbulb size={24} />
            </div>
            <div>
              <h4>核心思想</h4>
              <p>
                Transformer 完全基於<strong>注意力機制（Attention Mechanism）</strong>，
                摒棄了傳統的循環神經網絡（RNN）和卷積神經網絡（CNN）的架構，
                能夠並行處理序列數據，大幅提升了訓練效率。
              </p>
            </div>
          </Card>

          <div className="comparison-grid">
            <Card>
              <h4>RNN/LSTM</h4>
              <ul>
                <li>序列處理（無法並行）</li>
                <li>長期依賴問題</li>
                <li>計算複雜度 O(n)</li>
              </ul>
            </Card>
            <Card className="transformer-card">
              <h4>Transformer</h4>
              <ul>
                <li>並行處理</li>
                <li>完美的長期依賴</li>
                <li>計算複雜度 O(1) 序列操作</li>
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        title="Self-Attention 機制"
        subtitle="理解 Transformer 的核心組件"
        icon={<Target />}
      >
        <p>
          Self-Attention（自注意力）機制允許模型在處理序列時，
          讓每個位置都能關注到序列中的所有其他位置，捕捉長距離依賴關係。
        </p>

        <MathDisplay
          formula="\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V"
          title="Attention 公式"
          description="其中 Q 是 Query 矩陣，K 是 Key 矩陣，V 是 Value 矩陣，d_k 是 Key 的維度"
        />

        <div className="explanation-grid">
          <Card>
            <div className="concept-header">
              <Zap size={20} />
              <h4>Query (Q)</h4>
            </div>
            <p>查詢向量，表示當前需要關注的位置想要尋找什麼信息</p>
          </Card>
          <Card>
            <div className="concept-header">
              <Zap size={20} />
              <h4>Key (K)</h4>
            </div>
            <p>鍵向量，表示每個位置可以提供什麼信息</p>
          </Card>
          <Card>
            <div className="concept-header">
              <Zap size={20} />
              <h4>Value (V)</h4>
            </div>
            <p>值向量，表示每個位置的實際內容信息</p>
          </Card>
        </div>
      </Section>

      <Section
        title="Positional Encoding"
        subtitle="為序列注入位置信息"
        icon={<Brain />}
      >
        <p>
          由於 Transformer 沒有像 RNN 那樣的序列順序概念，
          需要通過位置編碼來為模型提供詞語在序列中的位置信息。
        </p>

        <MathDisplay
          formula="PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right)"
          title="位置編碼公式（偶數維度）"
        />

        <MathDisplay
          formula="PE_{(pos, 2i+1)} = \cos\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right)"
          title="位置編碼公式（奇數維度）"
        />

        <Card>
          <h4>為什麼使用正弦和餘弦？</h4>
          <p>
            使用正弦和餘弦函數可以讓模型學習到相對位置關係，
            因為對於任何固定的偏移量 k，PE<sub>pos+k</sub> 可以表示為 PE<sub>pos</sub> 的線性函數。
          </p>
        </Card>
      </Section>

      <Section
        title="完整流程"
        subtitle="從輸入到輸出的數據流"
        icon={<Zap />}
      >
        <CodeBlock
          language="typescript"
          title="Transformer 前向傳播流程"
          code={`// Transformer 前向傳播簡化版本
class Transformer {
  forward(input: Tensor): Tensor {
    // 1. 輸入嵌入
    let embedded = this.embedding(input);
    
    // 2. 添加位置編碼
    embedded = embedded + this.positionalEncoding;
    
    // 3. 通過多個 Encoder 層
    let output = embedded;
    for (const layer of this.encoderLayers) {
      output = layer(output);
    }
    
    // 4. 輸出投影
    return this.outputProjection(output);
  }
}

// Encoder 層結構
class EncoderLayer {
  forward(x: Tensor): Tensor {
    // Self-Attention + 殘差連接 + LayerNorm
    let attnOutput = selfAttention(x);
    x = layerNorm(x + attnOutput);
    
    // Feed-Forward + 殘差連接 + LayerNorm
    let ffOutput = feedForward(x);
    x = layerNorm(x + ffOutput);
    
    return x;
  }
}`}
        />
      </Section>

      <style>{`
        .basics-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .content-block {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .content-block p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .highlight-card {
          display: flex;
          gap: 1rem;
          background: linear-gradient(135deg, var(--background-secondary), var(--background-tertiary));
          border-color: var(--primary);
        }

        .highlight-icon {
          width: 48px;
          height: 48px;
          background: var(--gradient-1);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .highlight-card h4 {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
          color: var(--text);
        }

        .highlight-card p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .transformer-card {
          border-color: var(--primary);
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), var(--background-secondary));
        }

        .comparison-grid h4 {
          font-size: 1rem;
          margin-bottom: 0.75rem;
          color: var(--text);
        }

        .comparison-grid ul {
          list-style: none;
          padding: 0;
        }

        .comparison-grid li {
          padding: 0.5rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .comparison-grid li:last-child {
          border-bottom: none;
        }

        .comparison-grid li::before {
          content: "→ ";
          color: var(--primary);
        }

        .explanation-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .concept-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          color: var(--primary-light);
        }

        .concept-header h4 {
          font-size: 1rem;
          font-weight: 600;
        }

        .concept-header p {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
