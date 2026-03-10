import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Eye, Calculator } from 'lucide-react';
import Card, { Section } from '../components/Card';
import { MathDisplay } from '../components/MathBlock';

// 簡單的 Softmax 實現
function softmax(arr: number[]): number[] {
  const max = Math.max(...arr);
  const exps = arr.map(x => Math.exp(x - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map(x => x / sum);
}

// 點積計算
function dotProduct(a: number[], b: number[]): number {
  return a.reduce((sum, val, i) => sum + val * b[i], 0);
}

interface Token {
  id: number;
  text: string;
  embedding: number[];
}

export default function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<'attention' | 'positional' | 'multihead'>('attention');
  const [selectedToken, setSelectedToken] = useState<number | null>(null);

  // 示例句子
  const tokens: Token[] = [
    { id: 0, text: '我', embedding: [0.8, 0.2, 0.5, 0.3] },
    { id: 1, text: '愛', embedding: [0.6, 0.7, 0.2, 0.8] },
    { id: 2, text: '機', embedding: [0.3, 0.5, 0.9, 0.4] },
    { id: 3, text: '器', embedding: [0.4, 0.6, 0.8, 0.5] },
    { id: 4, text: '學', embedding: [0.5, 0.4, 0.7, 0.6] },
    { id: 5, text: '習', embedding: [0.2, 0.3, 0.6, 0.9] },
  ];

  // 模擬 Q, K, V 矩陣（簡化）
  const QKV = useMemo(() => {
    return {
      Q: tokens.map(t => t.embedding.map(x => x * 0.9 + 0.1)),
      K: tokens.map(t => t.embedding.map(x => x * 0.8 + 0.2)),
      V: tokens.map(t => t.embedding.map(x => x * 0.7 + 0.3)),
    };
  }, []);

  // 計算注意力分數
  const attentionScores = useMemo(() => {
    const dim = Math.sqrt(QKV.Q[0].length);
    const scores: number[][] = [];
    
    for (let i = 0; i < tokens.length; i++) {
      scores[i] = [];
      for (let j = 0; j < tokens.length; j++) {
        const score = dotProduct(QKV.Q[i], QKV.K[j]) / dim;
        scores[i].push(score);
      }
    }
    return scores;
  }, [QKV, tokens]);

  // 計算注意力權重
  const attentionWeights = useMemo(() => {
    return attentionScores.map(row => softmax(row));
  }, [attentionScores]);

  const resetAnimation = () => {
    setSelectedToken(null);
  };

  return (
    <div className="interactive-page">
      <Section
        title="互動演示"
        subtitle="透過可視化深入理解 Transformer 運作機制"
        icon={<Eye />}
      >
        <div className="demo-tabs">
          <button
            className={`tab-btn ${activeTab === 'attention' ? 'active' : ''}`}
            onClick={() => setActiveTab('attention')}
          >
            <Calculator size={18} />
            Self-Attention 計算
          </button>
          <button
            className={`tab-btn ${activeTab === 'positional' ? 'active' : ''}`}
            onClick={() => setActiveTab('positional')}
          >
            <Play size={18} />
            位置編碼可視化
          </button>
          <button
            className={`tab-btn ${activeTab === 'multihead' ? 'active' : ''}`}
            onClick={() => setActiveTab('multihead')}
          >
            <Eye size={18} />
            多頭注意力
          </button>
        </div>
      </Section>

      {activeTab === 'attention' && (
        <section className="demo-section">
          <div className="demo-intro">
            <h3>Self-Attention 可視化</h3>
            <p>
              選擇一個詞，查看它如何關注句子中的其他詞。
              注意力權重越高，表示兩個詞之間的關係越緊密。
            </p>
          </div>

          <div className="attention-demo">
            {/* 輸入詞語 */}
            <div className="input-tokens">
              <h4>輸入序列</h4>
              <div className="token-row">
                {tokens.map((token) => (
                  <motion.button
                    key={token.id}
                    className={`token ${selectedToken === token.id ? 'selected' : ''}`}
                    onClick={() => setSelectedToken(token.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {token.text}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* 注意力矩陣熱力圖 */}
            <Card className="attention-matrix">
              <h4>注意力權重矩陣</h4>
              <div className="matrix-grid">
                <div className="matrix-labels">
                  <div className="label-placeholder" />
                  {tokens.map(t => (
                    <div key={`row-${t.id}`} className="matrix-label">{t.text}</div>
                  ))}
                </div>
                <div className="matrix-content">
                  {attentionWeights.map((row, i) => (
                    <div 
                      key={`row-${i}`} 
                      className={`matrix-row ${selectedToken === i ? 'highlighted' : ''}`}
                    >
                      {row.map((weight, j) => (
                        <motion.div
                          key={`cell-${i}-${j}`}
                          className="matrix-cell"
                          style={{
                            background: `rgba(99, 102, 241, ${weight})`,
                          }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <span className="cell-value">{(weight * 100).toFixed(1)}%</span>
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* 注意力連接可視化 */}
            {selectedToken !== null && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="attention-visualization"
              >
                <h4>"{tokens[selectedToken].text}" 的注意力分布</h4>
                <div className="attention-bars">
                  {tokens.map((token) => {
                    const weight = attentionWeights[selectedToken][token.id];
                    return (
                      <div key={token.id} className="attention-bar-container">
                        <div className="attention-bar-label">{token.text}</div>
                        <div className="attention-bar-bg">
                          <motion.div
                            className="attention-bar-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${weight * 100}%` }}
                            transition={{ duration: 0.5, delay: token.id * 0.1 }}
                          />
                        </div>
                        <div className="attention-bar-value">{(weight * 100).toFixed(1)}%</div>
                      </div>
                    );
                  })}
                </div>

                <div className="calculation-steps">
                  <h4>計算過程</h4>
                  <div className="steps-container">
                    <Card className="step-item">
                      <div className="step-badge">1</div>
                      <div>
                        <strong>計算 Query</strong>
                        <p>Q = Embedding × W^Q</p>
                      </div>
                    </Card>
                    <Card className="step-item">
                      <div className="step-badge">2</div>
                      <div>
                        <strong>計算 Key</strong>
                        <p>K = Embedding × W^K</p>
                      </div>
                    </Card>
                    <Card className="step-item">
                      <div className="step-badge">3</div>
                      <div>
                        <strong>計算分數</strong>
                        <p>Score = Q · K^T / √d_k</p>
                      </div>
                    </Card>
                    <Card className="step-item">
                      <div className="step-badge">4</div>
                      <div>
                        <strong>Softmax 歸一化</strong>
                        <p>Weight = softmax(Score)</p>
                      </div>
                    </Card>
                    <Card className="step-item">
                      <div className="step-badge">5</div>
                      <div>
                        <strong>加權求和</strong>
                        <p>Output = Σ(Weight × V)</p>
                      </div>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="demo-controls">
              <button className="control-btn" onClick={resetAnimation}>
                <RotateCcw size={18} />
                重置
              </button>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'positional' && (
        <section className="demo-section">
          <div className="demo-intro">
            <h3>位置編碼可視化</h3>
            <p>
              Transformer 使用正弦和餘弦函數為序列注入位置信息。
              移動滑桿查看不同位置的編碼值。
            </p>
          </div>

          <PositionalEncodingDemo />
        </section>
      )}

      {activeTab === 'multihead' && (
        <section className="demo-section">
          <div className="demo-intro">
            <h3>多頭注意力可視化</h3>
            <p>
              多頭注意力允許模型同時從多個不同的表示子空間中學習。
              每個頭可以關注不同類型的關係。
            </p>
          </div>

          <MultiHeadDemo tokens={tokens} />
        </section>
      )}

      <style>{`
        .interactive-page {
          max-width: 1200px;
          margin: 0 auto;
        }

        .demo-tabs {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: var(--background-tertiary);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-btn:hover {
          background: var(--background);
          border-color: var(--primary);
        }

        .tab-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .demo-section {
          margin-top: 2rem;
        }

        .demo-intro {
          margin-bottom: 2rem;
        }

        .demo-intro h3 {
          font-size: 1.5rem;
          color: var(--text);
          margin-bottom: 0.75rem;
        }

        .demo-intro p {
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .attention-demo {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .input-tokens h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .token-row {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .token {
          padding: 0.75rem 1.25rem;
          background: var(--background-tertiary);
          border: 2px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text);
          font-size: 1.125rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .token:hover {
          border-color: var(--primary-light);
        }

        .token.selected {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .attention-matrix h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .matrix-grid {
          display: grid;
          gap: 0.5rem;
        }

        .matrix-labels {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.25rem;
        }

        .matrix-label {
          text-align: center;
          padding: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .label-placeholder {
          padding: 0.5rem;
        }

        .matrix-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .matrix-row {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.25rem;
          padding: 0.25rem;
          border-radius: 0.25rem;
          transition: all 0.2s;
        }

        .matrix-row.highlighted {
          background: rgba(99, 102, 241, 0.1);
        }

        .matrix-cell {
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cell-value {
          font-size: 0.625rem;
          color: white;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .attention-visualization {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .attention-visualization h4 {
          font-size: 1.125rem;
          color: var(--text);
        }

        .attention-bars {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .attention-bar-container {
          display: grid;
          grid-template-columns: 40px 1fr 60px;
          gap: 0.75rem;
          align-items: center;
        }

        .attention-bar-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text);
        }

        .attention-bar-bg {
          height: 24px;
          background: var(--background-tertiary);
          border-radius: 0.25rem;
          overflow: hidden;
        }

        .attention-bar-fill {
          height: 100%;
          background: var(--gradient-1);
          border-radius: 0.25rem;
        }

        .attention-bar-value {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--primary-light);
          text-align: right;
        }

        .calculation-steps {
          margin-top: 1rem;
        }

        .calculation-steps h4 {
          margin-bottom: 1rem;
        }

        .steps-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .step-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .step-badge {
          width: 32px;
          height: 32px;
          background: var(--gradient-1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 0.875rem;
          flex-shrink: 0;
        }

        .step-item strong {
          display: block;
          color: var(--text);
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .step-item p {
          color: var(--text-muted);
          font-size: 0.75rem;
          margin: 0;
          font-family: monospace;
        }

        .demo-controls {
          display: flex;
          gap: 1rem;
          justify-content: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .control-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: var(--background-tertiary);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .control-btn:hover {
          background: var(--primary);
          border-color: var(--primary);
        }

        @media (max-width: 768px) {
          .matrix-labels,
          .matrix-row {
            grid-template-columns: repeat(6, 1fr);
            font-size: 0.625rem;
          }

          .cell-value {
            font-size: 0.5rem;
          }

          .attention-bar-container {
            grid-template-columns: 30px 1fr 50px;
          }

          .attention-bar-label {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
}

// 位置編碼演示組件
function PositionalEncodingDemo() {
  const [position, setPosition] = useState(0);
  const maxPos = 20;
  const dModel = 8;

  const pe = useMemo(() => {
    const result: number[] = [];
    for (let i = 0; i < dModel; i++) {
      if (i % 2 === 0) {
        result.push(Math.sin(position / Math.pow(10000, i / dModel)));
      } else {
        result.push(Math.cos(position / Math.pow(10000, (i - 1) / dModel)));
      }
    }
    return result;
  }, [position]);

  return (
    <div className="positional-demo">
      <div className="slider-container">
        <label>位置：<span className="gradient-text">{position}</span></label>
        <input
          type="range"
          min="0"
          max={maxPos - 1}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="position-slider"
        />
      </div>

      <Card className="pe-visualization">
        <h4>位置編碼值 (PE)</h4>
        <div className="pe-grid">
          {pe.map((value, i) => (
            <motion.div
              key={i}
              className="pe-cell"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="pe-dimension">d={i}</div>
              <div 
                className="pe-bar-container"
              >
                <div 
                  className="pe-bar"
                  style={{
                    height: `${Math.abs(value) * 100}%`,
                    background: value >= 0 
                      ? 'var(--gradient-1)' 
                      : 'var(--gradient-2)',
                  }}
                />
              </div>
              <div className="pe-value">{value.toFixed(3)}</div>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card className="pe-formula">
        <h4>位置編碼公式</h4>
        <div className="formula-display">
          <MathDisplay
            formula="PE_{(pos, 2i)} = \\sin\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)"
            description="偶數維度使用正弦"
          />
          <MathDisplay
            formula="PE_{(pos, 2i+1)} = \\cos\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)"
            description="奇數維度使用餘弦"
          />
        </div>
      </Card>

      <style>{`
        .positional-demo {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .slider-container {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.5rem;
          background: var(--background-secondary);
          border-radius: 0.75rem;
        }

        .slider-container label {
          font-size: 1rem;
          color: var(--text-secondary);
        }

        .slider-container .gradient-text {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .position-slider {
          width: 100%;
          height: 8px;
          -webkit-appearance: none;
          background: var(--background-tertiary);
          border-radius: 4px;
          outline: none;
        }

        .position-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          background: var(--gradient-1);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
        }

        .pe-visualization h4,
        .pe-formula h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .pe-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
          gap: 1rem;
        }

        .pe-cell {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .pe-dimension {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: monospace;
        }

        .pe-bar-container {
          width: 100%;
          height: 80px;
          background: var(--background);
          border-radius: 0.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .pe-bar {
          width: 100%;
          position: absolute;
          bottom: 0;
          border-radius: 0.25rem;
          transition: height 0.3s ease;
        }

        .pe-value {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text);
          font-family: monospace;
        }

        .formula-display {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
      `}</style>
    </div>
  );
}

// 多頭注意力演示組件
function MultiHeadDemo({ tokens }: { tokens: Token[] }) {
  const numHeads = 4;
  const [selectedHead, setSelectedHead] = useState(0);

  // 模擬不同頭的注意力模式
  const headPatterns = [
    { name: '語法頭', description: '關注語法相關的詞（如動詞 - 主語）' },
    { name: '語義頭', description: '關注語義相似的詞' },
    { name: '鄰近頭', description: '關注相鄰的詞' },
    { name: '全局頭', description: '均勻關注所有詞' },
  ];

  // 為每個頭生成不同的注意力模式
  const headWeights = useMemo(() => {
    const weights: number[][][] = [];
    
    for (let h = 0; h < numHeads; h++) {
      const headW: number[][] = [];
      for (let i = 0; i < tokens.length; i++) {
        const row: number[] = [];
        for (let j = 0; j < tokens.length; j++) {
          let weight;
          switch (h) {
            case 0: // 語法頭 - 關注特定位置
              weight = j === (i + 1) % tokens.length ? 0.6 : 0.4 / (tokens.length - 1);
              break;
            case 1: // 語義頭 - 相似 embedding 有更高權重
              weight = 0.3 + 0.7 * Math.exp(-Math.abs(i - j) / 3);
              break;
            case 2: // 鄰近頭
              weight = Math.exp(-Math.abs(i - j)) / 2;
              break;
            default: // 全局頭
              weight = 1 / tokens.length;
          }
          row.push(weight);
        }
        // 歸一化
        const sum = row.reduce((a, b) => a + b, 0);
        headW.push(row.map(w => w / sum));
      }
      weights.push(headW);
    }
    return weights;
  }, [tokens]);

  return (
    <div className="multihead-demo">
      <div className="head-selector">
        {headPatterns.map((pattern, i) => (
          <button
            key={i}
            className={`head-btn ${selectedHead === i ? 'active' : ''}`}
            onClick={() => setSelectedHead(i)}
          >
            <span className="head-name">{pattern.name}</span>
            <span className="head-desc">{pattern.description}</span>
          </button>
        ))}
      </div>

      <Card className="head-visualization">
        <h4>頭 {selectedHead + 1}: {headPatterns[selectedHead].name}</h4>
        <p className="head-description">{headPatterns[selectedHead].description}</p>
        
        <div className="multihead-matrix">
          {headWeights[selectedHead].map((row, i) => (
            <div key={i} className="mh-row">
              {row.map((weight, j) => (
                <motion.div
                  key={j}
                  className="mh-cell"
                  style={{
                    background: `rgba(6, 182, 212, ${weight})`,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="mh-value">{(weight * 100).toFixed(0)}%</span>
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        <div className="token-labels">
          {tokens.map(t => (
            <div key={t.id} className="token-label">{t.text}</div>
          ))}
        </div>
      </Card>

      <style>{`
        .multihead-demo {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .head-selector {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.75rem;
        }

        .head-btn {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1rem;
          background: var(--background-tertiary);
          border: 2px solid var(--border);
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .head-btn:hover {
          border-color: var(--primary-light);
        }

        .head-btn.active {
          border-color: var(--secondary);
          background: rgba(6, 182, 212, 0.1);
        }

        .head-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text);
        }

        .head-desc {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .head-visualization h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .head-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .multihead-matrix {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          margin-bottom: 0.5rem;
        }

        .mh-row {
          display: flex;
          gap: 0.25rem;
        }

        .mh-cell {
          flex: 1;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .mh-value {
          font-size: 0.625rem;
          color: white;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .token-labels {
          display: flex;
          gap: 0.25rem;
          justify-content: flex-start;
          padding-left: 0;
        }

        .token-label {
          flex: 1;
          text-align: center;
          padding: 0.5rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
