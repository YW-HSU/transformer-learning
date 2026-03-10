import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Zap, Brain, Globe, Shield, Lightbulb } from 'lucide-react';
import Card, { Section } from '../components/Card';
import { MathDisplay } from '../components/MathBlock';

const futureTrends = [
  {
    icon: Zap,
    title: '高效注意力機制',
    description: '線性注意力、稀疏注意力等技術降低計算複雜度，使處理更長序列成為可能',
    color: '#f59e0b',
    examples: ['Linear Attention', 'Sparse Attention', 'FlashAttention', 'Ring Attention'],
  },
  {
    icon: Brain,
    title: '混合專家模型 (MoE)',
    description: '稀疏激活的 MoE 架構允許模型規模擴展到萬億參數，同時保持計算效率',
    color: '#8b5cf6',
    examples: ['Switch Transformer', 'Mixtral', 'GShard', 'GLaM'],
  },
  {
    icon: Globe,
    title: '多模態融合',
    description: '統一架構處理文本、圖像、音頻、視頻等多種模態，實現更全面的理解',
    color: '#06b6d4',
    examples: ['GPT-4V', 'CLIP', 'Flamingo', 'PaLI'],
  },
  {
    icon: Shield,
    title: '安全與對齊',
    description: '確保 AI 系統的輸出符合人類價值觀，減少有害內容和偏見',
    color: '#10b981',
    examples: ['RLHF', 'Constitutional AI', 'RLAIF', 'Direct Preference Optimization'],
  },
];

const challenges = [
  {
    title: '計算資源需求',
    description: '訓練大型模型需要巨大的計算資源，限制了研究和應用的普及',
    solutions: ['模型壓縮', '知識蒸餾', '量化技術', '高效架構設計'],
  },
  {
    title: '長序列建模',
    description: '標準 Transformer 的 O(n²) 複雜度限制了處理長文本的能力',
    solutions: ['線性注意力', '分層處理', '記憶機制', '狀態空間模型'],
  },
  {
    title: '推理效率',
    description: '大模型的推理延遲和成本是實際應用的主要障礙',
    solutions: ['模型剪枝', 'KV Cache 優化', '推測解碼', '連續批處理'],
  },
  {
    title: '可解釋性',
    description: '理解模型內部運作機制對於調試和信任至關重要',
    solutions: ['注意力可視化', '探針分類器', '機械可解釋性', '歸因分析'],
  },
];

export default function Future() {
  return (
    <div className="future-page">
      <Section
        title="Transformer 的未來發展"
        subtitle="探索前沿研究方向和技術趨勢"
        icon={<Rocket />}
      >
        <div className="future-intro">
          <p>
            Transformer 架構自 2017 年提出以來，已經徹底改變了自然語言處理領域。
            隨著技術的不斷發展，我們看到了許多令人興奮的新方向和潛在突破。
          </p>
          
          <Card className="vision-card">
            <Lightbulb size={32} />
            <div>
              <h4>未來願景</h4>
              <p>
                下一代 Transformer 變體將更加高效、強大且易於使用，
                能夠處理更長的上下文、更多的模態，同時保持較低的計算成本。
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section
        title="前沿技術趨勢"
        subtitle="正在塑造未來的關鍵技術方向"
        icon={<TrendingUp />}
      >
        <div className="trends-grid">
          {futureTrends.map((trend, index) => {
            const Icon = trend.icon;
            return (
              <motion.div
                key={trend.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="trend-card">
                  <div 
                    className="trend-icon"
                    style={{ 
                      background: `linear-gradient(135deg, ${trend.color}22, ${trend.color}11)`,
                      borderColor: trend.color 
                    }}
                  >
                    <Icon size={28} style={{ color: trend.color }} />
                  </div>
                  <h4 className="trend-title">{trend.title}</h4>
                  <p className="trend-description">{trend.description}</p>
                  <div className="trend-examples">
                    {trend.examples.map((example) => (
                      <span key={example} className="example-tag">{example}</span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section
        title="新型注意力機制"
        subtitle="突破 O(n²) 複雜度的創新方法"
        icon={<Zap />}
      >
        <div className="attention-innovations">
          <p>
            標準 Self-Attention 的二次方複雜度是限制其應用於長序列的主要瓶頸。
            研究者們提出了多種創新方法來解決這個問題。
          </p>

          <div className="attention-methods">
            <Card className="method-card">
              <h4>Linear Attention</h4>
              <p>通過核函數近似 softmax，將複雜度從 O(n²) 降低到 O(n)</p>
              <MathDisplay
                formula="\text{LinearAttn}(Q, K, V) = \frac{\phi(Q)(\phi(K)^T V)}{\phi(Q)(\phi(K)^T \mathbf{1})}"
                description="φ 是核函數，如 elu(x) + 1"
              />
            </Card>

            <Card className="method-card">
              <h4>Sparse Attention</h4>
              <p>只計算部分位置之間的注意力，大幅減少計算量</p>
              <div className="sparse-patterns">
                <div className="pattern">
                  <strong>Sliding Window</strong>
                  <span>每個位置只關注局部窗口</span>
                </div>
                <div className="pattern">
                  <strong>Strided</strong>
                  <span>固定間隔的稀疏模式</span>
                </div>
                <div className="pattern">
                  <strong>Global + Local</strong>
                  <span>全局 token + 局部注意力</span>
                </div>
              </div>
            </Card>

            <Card className="method-card">
              <h4>FlashAttention</h4>
              <p>通過 IO 感知算法和分塊計算，在 GPU 上實現高效的注意力計算</p>
              <ul className="benefits-list">
                <li>精確計算（無近似）</li>
                <li>顯著減少 HBM 訪問</li>
                <li>支持超長序列</li>
              </ul>
            </Card>

            <Card className="method-card">
              <h4>State Space Models (SSM)</h4>
              <p>Mamba 等新型架構使用狀態空間模型替代注意力，實現線性複雜度</p>
              <MathDisplay
                formula="h_t = \bar{A}h_{t-1} + \bar{B}x_t, \quad y_t = Ch_t"
                description="遞歸形式允許 O(1) 推理複雜度"
              />
            </Card>
          </div>
        </div>
      </Section>

      <Section
        title="面臨的挑戰"
        subtitle="當前技術限制和解決方案"
        icon={<Shield />}
      >
        <div className="challenges-grid">
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="challenge-card">
                <h4 className="challenge-title">{challenge.title}</h4>
                <p className="challenge-description">{challenge.description}</p>
                <div className="challenge-solutions">
                  <h5>解決方案</h5>
                  <div className="solutions-list">
                    {challenge.solutions.map((solution) => (
                      <span key={solution} className="solution-tag">{solution}</span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="新興架構探索"
        subtitle="超越傳統 Transformer 的創新嘗試"
        icon={<Brain />}
      >
        <div className="new-architectures">
          <div className="arch-comparison">
            <Card>
              <h4>Transformer vs 新型架構</h4>
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>架構</th>
                    <th>訓練複雜度</th>
                    <th>推理複雜度</th>
                    <th>長程依賴</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Transformer</strong></td>
                    <td>O(n²)</td>
                    <td>O(n)</td>
                    <td>優秀</td>
                  </tr>
                  <tr>
                    <td><strong>Linear Transformer</strong></td>
                    <td>O(n)</td>
                    <td>O(1)</td>
                    <td>良好</td>
                  </tr>
                  <tr>
                    <td><strong>Mamba (SSM)</strong></td>
                    <td>O(n)</td>
                    <td>O(1)</td>
                    <td>良好</td>
                  </tr>
                  <tr>
                    <td><strong>RWKV</strong></td>
                    <td>O(n)</td>
                    <td>O(1)</td>
                    <td>良好</td>
                  </tr>
                  <tr>
                    <td><strong>Hybrid</strong></td>
                    <td>O(n)</td>
                    <td>O(1)</td>
                    <td>優秀</td>
                  </tr>
                </tbody>
              </table>
            </Card>
          </div>

          <div className="hybrid-approach">
            <h4>混合架構：未來的方向？</h4>
            <p>
              結合 Transformer 的強大表達能力和新型架構的高效性，
              混合架構可能是未來的發展方向。例如：
            </p>
            <div className="hybrid-examples">
              <Card className="hybrid-example">
                <strong>Transformer + SSM</strong>
                <span>在關鍵層使用注意力，其他層使用 SSM</span>
              </Card>
              <Card className="hybrid-example">
                <strong>Local Attention + RNN</strong>
                <span>局部注意力捕捉細節，RNN 處理長程依賴</span>
              </Card>
              <Card className="hybrid-example">
                <strong>Sparse + Dense</strong>
                <span>稀疏注意力處理長序列，稠密注意力處理局部</span>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="應用前景"
        subtitle="Transformer 技術的廣泛應用領域"
        icon={<Globe />}
      >
        <div className="applications-grid">
          <Card className="app-card">
            <h4>📝 自然語言處理</h4>
            <ul>
              <li>機器翻譯</li>
              <li>文本生成</li>
              <li>問答系統</li>
              <li>情感分析</li>
            </ul>
          </Card>
          
          <Card className="app-card">
            <h4>🖼️ 計算機視覺</h4>
            <ul>
              <li>圖像分類</li>
              <li>目標檢測</li>
              <li>圖像生成</li>
              <li>視頻理解</li>
            </ul>
          </Card>
          
          <Card className="app-card">
            <h4>🔬 科學研究</h4>
            <ul>
              <li>蛋白質折疊預測</li>
              <li>藥物發現</li>
              <li>氣候建模</li>
              <li>材料科學</li>
            </ul>
          </Card>
          
          <Card className="app-card">
            <h4>💻 軟件工程</h4>
            <ul>
              <li>代碼生成</li>
              <li>代碼補全</li>
              <li>Bug 檢測</li>
              <li>文檔生成</li>
            </ul>
          </Card>
          
          <Card className="app-card">
            <h4>🎵 多媒體創作</h4>
            <ul>
              <li>音樂生成</li>
              <li>語音合成</li>
              <li>藝術創作</li>
              <li>遊戲設計</li>
            </ul>
          </Card>
          
          <Card className="app-card">
            <h4>🤖 機器人學</h4>
            <ul>
              <li>任務規劃</li>
              <li>視覺導航</li>
              <li>人机交互</li>
              <li>技能學習</li>
            </ul>
          </Card>
        </div>
      </Section>

      <style>{`
        .future-page {
          max-width: 1100px;
          margin: 0 auto;
        }

        .future-page > section > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .future-intro {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .future-intro > p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .vision-card {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), var(--background-secondary));
          border-color: var(--primary);
        }

        .vision-card > svg {
          color: var(--primary);
          flex-shrink: 0;
        }

        .vision-card h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .vision-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin: 0;
        }

        .trends-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .trend-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .trend-icon {
          width: 56px;
          height: 56px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid;
          flex-shrink: 0;
        }

        .trend-title {
          font-size: 1.125rem;
          color: var(--text);
        }

        .trend-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .trend-examples {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: auto;
        }

        .example-tag {
          padding: 0.25rem 0.75rem;
          background: var(--background-tertiary);
          border-radius: 1rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
          border: 1px solid var(--border);
        }

        .attention-innovations {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .attention-innovations > p {
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .attention-methods {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }

        .method-card {
          border-left: 3px solid var(--primary);
        }

        .method-card h4 {
          font-size: 1rem;
          color: var(--primary-light);
          margin-bottom: 0.75rem;
        }

        .method-card > p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .sparse-patterns {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .pattern {
          padding: 0.75rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .pattern strong {
          display: block;
          color: var(--secondary);
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .pattern span {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        .benefits-list {
          list-style: none;
          padding: 0;
          margin-top: 1rem;
        }

        .benefits-list li {
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          position: relative;
        }

        .benefits-list li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--success);
        }

        .challenges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
        }

        .challenge-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .challenge-title {
          font-size: 1.125rem;
          color: var(--text);
        }

        .challenge-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .challenge-solutions h5 {
          font-size: 0.75rem;
          color: var(--primary-light);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .solutions-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .solution-tag {
          padding: 0.375rem 0.75rem;
          background: var(--background-tertiary);
          border-radius: 0.375rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
          border: 1px solid var(--border);
          transition: all 0.2s;
        }

        .solution-tag:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .new-architectures {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .arch-comparison h4,
        .hybrid-approach h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .arch-table {
          width: 100%;
          border-collapse: collapse;
        }

        .arch-table th,
        .arch-table td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .arch-table th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .arch-table td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .hybrid-approach > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .hybrid-examples {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .hybrid-example {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .hybrid-example strong {
          color: var(--text);
          font-size: 0.875rem;
        }

        .hybrid-example span {
          color: var(--text-secondary);
          font-size: 0.75rem;
        }

        .applications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1rem;
        }

        .app-card h4 {
          font-size: 1rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .app-card ul {
          list-style: none;
          padding: 0;
        }

        .app-card li {
          padding: 0.375rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .app-card li:last-child {
          border-bottom: none;
        }

        .app-card li::before {
          content: "• ";
          color: var(--primary);
        }
      `}</style>
    </div>
  );
}
