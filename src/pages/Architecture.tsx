import { Layers, GitBranch, Zap, Box, ArrowRight } from 'lucide-react';
import Card, { Section } from '../components/Card';
import MathBlock, { MathDisplay } from '../components/MathBlock';
import CodeBlock from '../components/CodeBlock';

export default function Architecture() {
  return (
    <div className="architecture-page">
      <Section
        title="Transformer 整體架構"
        subtitle="Encoder-Decoder 結構詳解"
        icon={<Layers />}
      >
        <div className="architecture-overview">
          <div className="architecture-diagram">
            <div className="diagram-column">
              <h4>Encoder</h4>
              <div className="encoder-stack">
                <div className="stack-layer output-layer">輸出</div>
                <div className="stack-layer">Add & Norm</div>
                <div className="stack-layer">Feed Forward</div>
                <div className="stack-layer">Add & Norm</div>
                <div className="stack-layer attention-layer">Multi-Head Attention</div>
                <div className="stack-layer">Position Encoding</div>
                <div className="stack-layer input-layer">輸入嵌入</div>
              </div>
            </div>
            
            <div className="diagram-arrow">
              <ArrowRight size={32} />
            </div>
            
            <div className="diagram-column">
              <h4>Decoder</h4>
              <div className="decoder-stack">
                <div className="stack-layer output-layer">輸出概率</div>
                <div className="stack-layer">Linear + Softmax</div>
                <div className="stack-layer">Add & Norm</div>
                <div className="stack-layer">Cross-Attention</div>
                <div className="stack-layer">Add & Norm</div>
                <div className="stack-layer attention-layer">Masked Multi-Head Attention</div>
                <div className="stack-layer">Add & Norm</div>
                <div className="stack-layer">Feed Forward</div>
                <div className="stack-layer">Position Encoding</div>
                <div className="stack-layer input-layer">輸出嵌入</div>
              </div>
            </div>
          </div>
        </div>

        <Card>
          <h4>架構特點</h4>
          <div className="architecture-features">
            <div className="feature-item">
              <Zap size={18} />
              <div>
                <strong>並行計算</strong>
                <span>所有位置可以同時處理，大幅提升訓練速度</span>
              </div>
            </div>
            <div className="feature-item">
              <GitBranch size={18} />
              <div>
                <strong>殘差連接</strong>
                <span>每個子層都有跳躍連接，緩解梯度消失</span>
              </div>
            </div>
            <div className="feature-item">
              <Box size={18} />
              <div>
                <strong>層歸一化</strong>
                <span>穩定訓練過程，加速收斂</span>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      <Section
        title="Encoder 詳解"
        subtitle="編碼器的內部結構"
        icon={<Box />}
      >
        <p>
          Encoder 由 N 個相同的層堆疊而成（原始論文使用 N=6），
          每個層包含兩個子層：Multi-Head Self-Attention 和 Position-wise Feed-Forward Network。
        </p>

        <CodeBlock
          language="typescript"
          title="Encoder 層實現"
          code={`interface EncoderConfig {
  dModel: number;        // 模型維度 (512)
  dFF: number;           // 前饋網絡隱藏層維度 (2048)
  numHeads: number;      // 注意力頭數 (8)
  dropout: number;       // Dropout 比率
}

class EncoderLayer {
  private attention: MultiHeadAttention;
  private feedForward: FeedForward;
  private norm1: LayerNorm;
  private norm2: LayerNorm;
  private dropout: Dropout;

  constructor(config: EncoderConfig) {
    this.attention = new MultiHeadAttention(
      config.dModel, 
      config.numHeads
    );
    this.feedForward = new FeedForward(
      config.dModel, 
      config.dFF
    );
    this.norm1 = new LayerNorm(config.dModel);
    this.norm2 = new LayerNorm(config.dModel);
    this.dropout = new Dropout(config.dropout);
  }

  forward(x: Tensor, mask?: Tensor): Tensor {
    // Self-Attention with Pre-LN
    const normed = this.norm1(x);
    const attnOutput = this.attention(normed, normed, normed, mask);
    const dropped = this.dropout(attnOutput);
    x = x + dropped;  // 殘差連接
    
    // Feed-Forward with Pre-LN
    const normed2 = this.norm2(x);
    const ffOutput = this.feedForward(normed2);
    const dropped2 = this.dropout(ffOutput);
    x = x + dropped2;  // 殘差連接
    
    return x;
  }
}`}
        />

        <MathDisplay
          formula="\text{EncoderLayer}(X) = \text{LayerNorm}(X + \text{FFN}(\text{LayerNorm}(X + \text{MHA}(X))))"
          title="Encoder 層數學表達"
        />
      </Section>

      <Section
        title="Decoder 詳解"
        subtitle="解碼器的三層結構"
        icon={<GitBranch />}
      >
        <p>
          Decoder 同樣由 N 個相同的層堆疊而成，但每個層包含三個子層：
          Masked Multi-Head Self-Attention、Cross-Attention 和 Feed-Forward Network。
        </p>

        <div className="decoder-layers">
          <Card className="decoder-layer-card">
            <div className="layer-header">
              <span className="layer-badge">Layer 1</span>
              <h4>Masked Self-Attention</h4>
            </div>
            <p>
              使用掩碼防止模型看到未來的 token，確保訓練時的因果關係。
              掩碼矩陣將未來位置設為 -∞，使 softmax 後這些位置的權重為 0。
            </p>
            <MathBlock formula="\text{Masked Attention} = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}} + M\right)V" />
            <p className="math-note">其中 M 是掩碼矩陣，未來位置為 -∞，過去位置為 0</p>
          </Card>

          <Card className="decoder-layer-card">
            <div className="layer-header">
              <span className="layer-badge">Layer 2</span>
              <h4>Cross-Attention</h4>
            </div>
            <p>
              將 Encoder 的輸出作為 Key 和 Value，Decoder 的當前表示作為 Query。
              這使得 Decoder 可以關注輸入序列的所有位置。
            </p>
            <MathBlock formula="\text{Cross Attention} = \text{Attention}(Q_{\text{dec}}, K_{\text{enc}}, V_{\text{enc}})" />
          </Card>

          <Card className="decoder-layer-card">
            <div className="layer-header">
              <span className="layer-badge">Layer 3</span>
              <h4>Feed-Forward</h4>
            </div>
            <p>
              與 Encoder 相同的位置級別前饋網絡，提供非線性變換能力。
            </p>
          </Card>
        </div>

        <CodeBlock
          language="typescript"
          title="Decoder 層實現"
          code={`class DecoderLayer {
  private maskedAttention: MultiHeadAttention;
  private crossAttention: MultiHeadAttention;
  private feedForward: FeedForward;
  private norm1: LayerNorm;
  private norm2: LayerNorm;
  private norm3: LayerNorm;

  forward(
    x: Tensor,           // Decoder 輸入
    encoderOutput: Tensor, // Encoder 輸出
    causalMask?: Tensor  // 因果掩碼
  ): Tensor {
    // Layer 1: Masked Self-Attention
    const normed1 = this.norm1(x);
    const maskedAttn = this.maskedAttention(
      normed1, normed1, normed1, 
      causalMask
    );
    x = x + maskedAttn;
    
    // Layer 2: Cross-Attention
    const normed2 = this.norm2(x);
    const crossAttn = this.crossAttention(
      normed2,           // Q from decoder
      encoderOutput,     // K from encoder
      encoderOutput,     // V from encoder
      null               // 無掩碼
    );
    x = x + crossAttn;
    
    // Layer 3: Feed-Forward
    const normed3 = this.norm3(x);
    const ffOutput = this.feedForward(normed3);
    x = x + ffOutput;
    
    return x;
  }
}`}
        />
      </Section>

      <Section
        title="Multi-Head Attention 實現"
        subtitle="多頭注意力的詳細實現"
        icon={<Zap />}
      >
        <p>
          Multi-Head Attention 是 Transformer 的核心組件，
          它通過並行運行多個注意力頭來增強模型的表達能力。
        </p>

        <CodeBlock
          language="typescript"
          title="Multi-Head Attention 完整實現"
          code={`class MultiHeadAttention {
  private dModel: number;
  private numHeads: number;
  private dK: number;
  private dV: number;
  
  // 線性投影矩陣
  private Wq: Linear;
  private Wk: Linear;
  private Wv: Linear;
  private Wo: Linear;

  constructor(dModel: number, numHeads: number) {
    this.dModel = dModel;
    this.numHeads = numHeads;
    this.dK = dModel / numHeads;
    this.dV = dModel / numHeads;
    
    this.Wq = new Linear(dModel, dModel);
    this.Wk = new Linear(dModel, dModel);
    this.Wv = new Linear(dModel, dModel);
    this.Wo = new Linear(dModel, dModel);
  }

  forward(
    Q: Tensor, 
    K: Tensor, 
    V: Tensor, 
    mask?: Tensor
  ): Tensor {
    const batchSize = Q.shape[0];
    const seqLen = Q.shape[1];
    
    // 線性投影並分割成多頭
    let q = this.Wq(Q).reshape([batchSize, seqLen, this.numHeads, this.dK]);
    let k = this.Wk(K).reshape([batchSize, seqLen, this.numHeads, this.dK]);
    let v = this.Wv(V).reshape([batchSize, seqLen, this.numHeads, this.dV]);
    
    // 轉置以便於頭間計算 [batch, heads, seq, dim]
    q = q.transpose(0, 2, 1, 3);
    k = k.transpose(0, 2, 1, 3);
    v = v.transpose(0, 2, 1, 3);
    
    // Scaled Dot-Product Attention
    let scores = matmul(q, k.transpose(0, 1, 3, 2)) / Math.sqrt(this.dK);
    
    // 應用掩碼
    if (mask) {
      scores = scores.add(mask);  // 掩碼值為 -∞ 的位置會被 softmax 忽略
    }
    
    const attnWeights = softmax(scores, -1);
    const attnOutput = matmul(attnWeights, v);
    
    // 合併多頭 [batch, seq, dModel]
    let output = attnOutput.transpose(0, 2, 1, 3)
      .reshape([batchSize, seqLen, this.dModel]);
    
    // 最終線性投影
    return this.Wo(output);
  }
}`}
        />

        <div className="attention-dimensions">
          <h4>維度變化說明</h4>
          <Card>
            <table>
              <thead>
                <tr>
                  <th>步驟</th>
                  <th>形狀</th>
                  <th>說明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>輸入 Q, K, V</td>
                  <td><code>(batch, seq_len, d_model)</code></td>
                  <td>原始輸入</td>
                </tr>
                <tr>
                  <td>線性投影後</td>
                  <td><code>(batch, seq_len, d_model)</code></td>
                  <td>維度不變</td>
                </tr>
                <tr>
                  <td>分割多頭</td>
                  <td><code>(batch, seq_len, heads, d_k)</code></td>
                  <td>d_k = d_model / heads</td>
                </tr>
                <tr>
                  <td>轉置後</td>
                  <td><code>(batch, heads, seq_len, d_k)</code></td>
                  <td>便於並行計算</td>
                </tr>
                <tr>
                  <td>Attention 輸出</td>
                  <td><code>(batch, heads, seq_len, d_v)</code></td>
                  <td>加權求和結果</td>
                </tr>
                <tr>
                  <td>合併後</td>
                  <td><code>(batch, seq_len, d_model)</code></td>
                  <td>恢復原始維度</td>
                </tr>
              </tbody>
            </table>
          </Card>
        </div>
      </Section>

      <style>{`
        .architecture-page {
          max-width: 1100px;
          margin: 0 auto;
        }

        .architecture-page > section > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .architecture-overview {
          margin-bottom: 2rem;
          overflow-x: auto;
        }

        .architecture-diagram {
          display: flex;
          gap: 2rem;
          padding: 2rem;
          justify-content: center;
          align-items: stretch;
        }

        .diagram-column {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .diagram-column h4 {
          text-align: center;
          font-size: 1.125rem;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .encoder-stack, .decoder-stack {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 200px;
        }

        .stack-layer {
          padding: 0.75rem 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
          text-align: center;
          font-size: 0.875rem;
          font-weight: 500;
          border: 1px solid var(--border);
          transition: all 0.2s;
        }

        .stack-layer:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }

        .stack-layer.attention-layer {
          background: var(--gradient-1);
          border: none;
          color: white;
        }

        .stack-layer.input-layer {
          background: var(--gradient-3);
          border: none;
          color: white;
        }

        .stack-layer.output-layer {
          background: var(--gradient-2);
          border: none;
          color: white;
        }

        .diagram-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .architecture-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        .feature-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .feature-item > div {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .feature-item strong {
          color: var(--text);
          font-size: 0.875rem;
        }

        .feature-item span {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .feature-item svg {
          color: var(--primary);
          flex-shrink: 0;
        }

        .decoder-layers {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin: 1.5rem 0;
        }

        .decoder-layer-card {
          border-left: 3px solid var(--primary);
        }

        .layer-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .layer-badge {
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .decoder-layer-card h4 {
          font-size: 1rem;
          color: var(--text);
        }

        .decoder-layer-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin-bottom: 0.75rem;
        }

        .math-note {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .attention-dimensions {
          margin-top: 2rem;
        }

        .attention-dimensions h4 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .attention-dimensions table {
          width: 100%;
          border-collapse: collapse;
        }

        .attention-dimensions th,
        .attention-dimensions td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .attention-dimensions th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .attention-dimensions td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .attention-dimensions code {
          background: var(--background-tertiary);
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.8rem;
          color: var(--secondary);
        }

        @media (max-width: 768px) {
          .architecture-diagram {
            flex-direction: column;
            align-items: center;
          }

          .diagram-arrow {
            transform: rotate(90deg);
          }
        }
      `}</style>
    </div>
  );
}
