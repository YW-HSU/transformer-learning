import { Sigma, Calculator, BookOpen, Lightbulb } from 'lucide-react';
import Card, { Section } from '../components/Card';
import MathBlock, { MathDisplay } from '../components/MathBlock';
import CodeBlock from '../components/CodeBlock';

export default function Mathematics() {
  return (
    <div className="mathematics-page">
      <Section
        title="Self-Attention 數學詳解"
        subtitle="深入理解注意力機制的數學原理"
        icon={<Sigma />}
      >
        <div className="math-content">
          <p>
            Self-Attention 的核心是計算查詢（Query）與鍵（Key）之間的相似度，
            然後用這個相似度作為權重對值（Value）進行加權求和。
          </p>

          <MathDisplay
            formula="\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V"
            title="Scaled Dot-Product Attention"
            description="這是 Transformer 的核心公式，讓我們逐步拆解每個部分"
          />

          <div className="step-by-step">
            <h3>計算步驟詳解</h3>
            
            <Card className="step-card">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>計算相似度分數</h4>
                <MathBlock formula="S = QK^T" />
                <p>
                  Query 矩陣與 Key 矩陣的轉置相乘，得到每個位置之間的相似度分數矩陣 S。
                  如果 Q 和 K 的維度是 (n, d_k)，那麼 S 的維度是 (n, n)。
                </p>
              </div>
            </Card>

            <Card className="step-card">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>縮放（Scaling）</h4>
                <MathDisplay
                  formula="S_{\text{scaled}} = \frac{S}{\sqrt{d_k}} = \frac{QK^T}{\sqrt{d_k}}"
                  description="除以 √d_k 是為了防止點積結果過大導致 softmax 梯度消失"
                />
                <p>
                  當 d_k 較大時，點積結果會變得很大，softmax 函數會進入飽和區，
                  導致梯度變得很小。縮放操作可以緩解這個問題。
                </p>
              </div>
            </Card>

            <Card className="step-card">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Softmax 歸一化</h4>
                <MathDisplay
                  formula="\text{softmax}(x_i) = \frac{e^{x_i}}{\sum_{j=1}^{n} e^{x_j}}"
                  description="將分數轉換為概率分佈，所有注意力權重之和為 1"
                />
                <p>
                  Softmax 函數將相似度分數轉換為概率分佈，
                  表示每個位置應該分配多少注意力。
                </p>
              </div>
            </Card>

            <Card className="step-card">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>加權求和</h4>
                <MathDisplay
                  formula="\text{Output} = \text{Attention Weights} \times V"
                  description="使用注意力權重對 Value 進行加權求和"
                />
                <p>
                  最後，使用歸一化後的注意力權重對 Value 矩陣進行加權求和，
                  得到最終的輸出表示。
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        title="Multi-Head Attention"
        subtitle="多頭注意力機制的數學表達"
        icon={<BookOpen />}
      >
        <p>
          Multi-Head Attention 允許模型同時從多個不同的表示子空間中學習注意力，
          增強了模型的表達能力。
        </p>

        <MathDisplay
          formula="\text{MultiHead}(Q, K, V) = \text{Concat}(\text{head}_1, \ldots, \text{head}_h)W^O"
          title="Multi-Head Attention 公式"
        />

        <MathDisplay
          formula="\text{where head}_i = \text{Attention}(QW_i^Q, KW_i^K, VW_i^V)"
          description="每個頭都有獨立的 Q、K、V 投影矩陣"
        />

        <Card>
          <h4>為什麼需要多頭？</h4>
          <div className="multi-head-benefits">
            <div className="benefit-item">
              <strong>多視角學習</strong>
              <span>不同的頭可以學習不同類型的依賴關係（如語法、語義等）</span>
            </div>
            <div className="benefit-item">
              <strong>增強表達力</strong>
              <span>多個子空間的組合比單一注意力機制更強大</span>
            </div>
            <div className="benefit-item">
              <strong>並行計算</strong>
              <span>所有頭可以同時計算，提高效率</span>
            </div>
          </div>
        </Card>
      </Section>

      <Section
        title="前饋神經網絡 (FFN)"
        subtitle="位置級別的非線性變換"
        icon={<Calculator />}
      >
        <p>
          每個 Encoder 和 Decoder 層都包含一個位置級別的前饋神經網絡，
          它獨立地應用到每個位置上。
        </p>

        <MathDisplay
          formula="\text{FFN}(x) = \max(0, xW_1 + b_1)W_2 + b_2"
          title="FFN 公式（使用 ReLU 激活）"
        />

        <MathDisplay
          formula="\text{FFN}(x) = \text{GELU}(xW_1 + b_1)W_2 + b_2"
          title="現代變體（使用 GELU 激活）"
          description="GELU 在大型語言模型中更為常見"
        />

        <Card>
          <h4>FFN 的作用</h4>
          <p>
            前饋網絡為模型提供了非線性變換能力，
            使其能夠學習更複雜的模式。通常 FFN 的隱藏層維度是輸入維度的 4 倍，
            這被稱為「擴展 - 壓縮」結構。
          </p>
        </Card>
      </Section>

      <Section
        title="Layer Normalization"
        subtitle="穩定訓練的關鍵技術"
        icon={<Lightbulb />}
      >
        <p>
          Layer Normalization 是 Transformer 中不可或缺的組件，
          它通過標準化每一層的激活值來穩定訓練過程。
        </p>

        <MathDisplay
          formula="\text{LayerNorm}(x) = \gamma \odot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \beta"
          title="Layer Norm 公式"
        />

        <MathDisplay
          formula="\mu = \frac{1}{d}\sum_{i=1}^{d}x_i, \quad \sigma^2 = \frac{1}{d}\sum_{i=1}^{d}(x_i - \mu)^2"
          description="均值和方差的計算"
        />

        <div className="residual-block">
          <h3>殘差連接 + LayerNorm</h3>
          <p>Transformer 使用 Pre-LN 或 Post-LN 結構：</p>
          
          <CodeBlock
            language="typescript"
            title="殘差連接與 LayerNorm 實現"
            code={`// Post-LN (原始 Transformer)
function postLN(x: Tensor, sublayer: Tensor): Tensor {
  return layerNorm(x + sublayer);
}

// Pre-LN (現代變體，更穩定)
function preLN(x: Tensor, sublayer: Tensor): Tensor {
  return x + sublayer(layerNorm(x));
}

// 完整的 Encoder 層前向傳播
function encoderLayer(x: Tensor): Tensor {
  // Self-Attention with Pre-LN
  let attnOutput = attention(layerNorm(x));
  x = x + attnOutput;
  
  // FFN with Pre-LN
  let ffOutput = ffN(layerNorm(x));
  x = x + ffOutput;
  
  return x;
}`}
          />
        </div>
      </Section>

      <Section
        title="完整數學推導"
        subtitle="從輸入到輸出的完整流程"
        icon={<Sigma />}
      >
        <div className="derivation-content">
          <p>讓我們完整地推導一個 Encoder 層的前向傳播過程：</p>

          <Card className="derivation-card">
            <h4>步驟 1: 輸入嵌入</h4>
            <MathBlock formula="X \in \mathbb{R}^{n \times d_{\text{model}}}" />
            <p>輸入序列 X 包含 n 個 token，每個 token 的維度是 d_model（通常為 512）</p>
          </Card>

          <Card className="derivation-card">
            <h4>步驟 2: 線性投影</h4>
            <MathDisplay
              formula="Q = XW^Q, \quad K = XW^K, \quad V = XW^V"
              description="將輸入投影到 Query、Key、Value 空間"
            />
          </Card>

          <Card className="derivation-card">
            <h4>步驟 3: Self-Attention</h4>
            <MathDisplay
              formula="\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V"
            />
            <p>輸出維度保持為 (n, d_model)</p>
          </Card>

          <Card className="derivation-card">
            <h4>步驟 4: 殘差連接與歸一化</h4>
            <MathBlock formula="X_1 = \text{LayerNorm}(X + \text{Attention}(Q, K, V))" />
          </Card>

          <Card className="derivation-card">
            <h4>步驟 5: 前饋網絡</h4>
            <MathDisplay
              formula="\text{FFN}(X_1) = \text{GELU}(X_1W_1 + b_1)W_2 + b_2"
            />
          </Card>

          <Card className="derivation-card">
            <h4>步驟 6: 最終輸出</h4>
            <MathBlock formula="X_{\text{out}} = \text{LayerNorm}(X_1 + \text{FFN}(X_1))" />
            <p>這就是單個 Encoder 層的完整輸出</p>
          </Card>
        </div>
      </Section>

      <style>{`
        .mathematics-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .math-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .math-content > p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .step-by-step {
          margin-top: 2rem;
        }

        .step-by-step h3 {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          color: var(--text);
        }

        .step-card {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
          align-items: flex-start;
        }

        .step-number {
          width: 40px;
          height: 40px;
          background: var(--gradient-1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .step-content {
          flex: 1;
        }

        .step-content h4 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .step-content p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin-top: 0.75rem;
        }

        .multi-head-benefits {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        .benefit-item {
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .benefit-item strong {
          display: block;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .benefit-item span {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .residual-block {
          margin-top: 1.5rem;
        }

        .residual-block h3 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .residual-block p {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .derivation-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .derivation-content > p {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .derivation-card {
          border-left: 3px solid var(--primary);
        }

        .derivation-card h4 {
          font-size: 1rem;
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .derivation-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }
      `}</style>
    </div>
  );
}
