import { motion } from 'framer-motion';
import { History as HistoryIcon, Calendar, TrendingUp, Award, BookOpen } from 'lucide-react';
import Card, { Section } from '../components/Card';
import CodeBlock from '../components/CodeBlock';

const timeline = [
  {
    year: '2014',
    title: 'Seq2Seq 模型',
    description: 'Sutskever 等人提出 Sequence to Sequence 學習框架，使用 Encoder-Decoder 架構進行序列轉換任務',
    icon: BookOpen,
    color: '#6366f1',
  },
  {
    year: '2015',
    title: 'Attention 機制誕生',
    description: 'Bahdanau 等人將注意力機制引入神經機器翻譯，允許模型動態關注輸入序列的不同部分',
    icon: Calendar,
    color: '#06b6d4',
  },
  {
    year: '2016',
    title: 'Pointer Networks',
    description: 'Vinyals 等人提出 Pointer Network，擴展了注意力機制的應用範圍',
    icon: TrendingUp,
    color: '#f472b6',
  },
  {
    year: '2017',
    title: 'Transformer 誕生',
    description: 'Google Brain 發表 "Attention Is All You Need"，提出純基於注意力的架構，開啟新時代',
    icon: Award,
    color: '#10b981',
    highlight: true,
  },
  {
    year: '2018',
    title: 'BERT 發布',
    description: 'Google 發布 BERT，使用雙向 Transformer Encoder，在多個 NLP 任務上取得 SOTA',
    icon: Award,
    color: '#f59e0b',
  },
  {
    year: '2019',
    title: 'GPT-2 與大规模預訓練',
    description: 'OpenAI 發布 GPT-2（1.5B 參數），展示大規模預訓練模型的強大能力',
    icon: TrendingUp,
    color: '#8b5cf6',
  },
  {
    year: '2020',
    title: 'GPT-3 與 Few-Shot Learning',
    description: 'GPT-3 以 175B 參數震撼業界，展示驚人的 few-shot 和 zero-shot 能力',
    icon: Award,
    color: '#ec4899',
  },
  {
    year: '2021',
    title: 'Vision Transformer 興起',
    description: 'ViT 將 Transformer 應用於圖像識別，證明其在視覺任務上的有效性',
    icon: BookOpen,
    color: '#14b8a6',
  },
  {
    year: '2022',
    title: 'ChatGPT 與對話式 AI',
    description: 'ChatGPT 發布，成為史上最快達到 1 億用戶的應用，開啟生成式 AI 新紀元',
    icon: Award,
    color: '#06b6d4',
    highlight: true,
  },
  {
    year: '2023',
    title: '多模態與 GPT-4',
    description: 'GPT-4 支持圖像和文本輸入，多模態大模型成為主流研究方向',
    icon: TrendingUp,
    color: '#6366f1',
  },
  {
    year: '2024',
    title: '效率優化與專用模型',
    description: '模型效率優化、MoE 架構、長上下文處理成為研究熱點',
    icon: Calendar,
    color: '#10b981',
  },
];

export default function History() {
  return (
    <div className="history-page">
      <Section
        title="Transformer 發展歷程"
        subtitle="從 2017 年到現在的技術演進"
        icon={<HistoryIcon />}
      >
        <div className="timeline-container">
          <div className="timeline-line" />
          {timeline.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.year}
                className={`timeline-item ${item.highlight ? 'highlight' : ''}`}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="timeline-marker">
                  <div 
                    className="marker-icon"
                    style={{ background: item.color }}
                  >
                    <Icon size={18} />
                  </div>
                </div>
                <Card className={`timeline-content ${item.highlight ? 'highlight' : ''}`}>
                  <div className="timeline-year">{item.year}</div>
                  <h4 className="timeline-title">{item.title}</h4>
                  <p className="timeline-description">{item.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section
        title="經典論文："
        subtitle="Attention Is All You Need 詳解"
        icon={<BookOpen />}
      >
        <div className="paper-section">
          <Card className="paper-card">
            <div className="paper-header">
              <div className="paper-info">
                <h4>Attention Is All You Need</h4>
                <p className="paper-authors">
                  Ashish Vaswani*, Noam Shazeer*, Niki Parmar*, Jakob Uszkoreit*, 
                  Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin
                </p>
                <p className="paper-meta">
                  NeurIPS 2017 · Google Brain, University of Toronto
                </p>
              </div>
              <Award size={48} className="paper-award" />
            </div>
            
            <div className="paper-abstract">
              <h5>摘要</h5>
              <p>
                本文提出了 Transformer，一個完全基於注意力機制的新型神經網絡架構。
                與傳統的循環和卷積架構不同，Transformer 允許並行處理序列，
                顯著提高了訓練效率。在 WMT 2014 英德翻譯任務上，
                Transformer 達到了 28.4 BLEU 的新 SOTA，訓練成本僅為之前最佳模型的 1/4。
              </p>
            </div>

            <div className="paper-contributions">
              <h5>主要貢獻</h5>
              <ul>
                <li>提出純基於注意力的序列轉換架構</li>
                <li>引入 Multi-Head Self-Attention 機制</li>
                <li>實現 O(1) 序列複雜度的長距離依賴建模</li>
                <li>在機器翻譯任務上刷新 SOTA</li>
                <li>證明架構的通用性（成功應用於句法分析）</li>
              </ul>
            </div>
          </Card>

          <CodeBlock
            language="typescript"
            title="原始 Transformer 超參數配置"
            code={`// 來自 "Attention Is All You Need" 的超參數
const TRANSFORMER_CONFIG = {
  // 基礎模型 (Base)
  base: {
    d_model: 512,          // 模型維度
    d_ff: 2048,            // 前饋網絡隱藏層維度
    num_heads: 8,          // 注意力頭數
    num_layers: 6,         // Encoder/Decoder 層數
    dropout: 0.1,          // Dropout 比率
    label_smoothing: 0.1,
  },
  
  // 大型模型 (Big)
  big: {
    d_model: 1024,
    d_ff: 4096,
    num_heads: 16,
    num_layers: 6,
    dropout: 0.3,
    label_smoothing: 0.1,
  },
  
  // 訓練配置
  training: {
    optimizer: 'Adam',
    beta1: 0.9,
    beta2: 0.98,
    eps: 1e-9,
    warmup_steps: 4000,
    label_smoothing: 0.1,
  },
};

// 學習率調度器 (來自論文)
function transformerLr(step: number, warmupSteps: number = 4000): number {
  return Math.pow(d_model, -0.5) * Math.min(
    Math.pow(step, -0.5),
    step * Math.pow(warmupSteps, -1.5)
  );
}`}
          />
        </div>
      </Section>

      <Section
        title="模型規模演進"
        subtitle="從百萬億到萬億參數的發展"
        icon={<TrendingUp />}
      >
        <div className="model-evolution">
          <Card>
            <table className="evolution-table">
              <thead>
                <tr>
                  <th>模型</th>
                  <th>年份</th>
                  <th>參數量</th>
                  <th>機構</th>
                  <th>意義</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Transformer (Base)</td>
                  <td>2017</td>
                  <td>65M</td>
                  <td>Google</td>
                  <td>開創性架構</td>
                </tr>
                <tr>
                  <td>Transformer (Big)</td>
                  <td>2017</td>
                  <td>213M</td>
                  <td>Google</td>
                  <td>更大規模嘗試</td>
                </tr>
                <tr>
                  <td>BERT-Base</td>
                  <td>2018</td>
                  <td>110M</td>
                  <td>Google</td>
                  <td>預訓練範式</td>
                </tr>
                <tr>
                  <td>BERT-Large</td>
                  <td>2018</td>
                  <td>340M</td>
                  <td>Google</td>
                  <td>更大預訓練模型</td>
                </tr>
                <tr>
                  <td>GPT-2</td>
                  <td>2019</td>
                  <td>1.5B</td>
                  <td>OpenAI</td>
                  <td>生成能力突破</td>
                </tr>
                <tr>
                  <td>Turing-NLG</td>
                  <td>2019</td>
                  <td>17B</td>
                  <td>Microsoft</td>
                  <td>當時最大語言模型</td>
                </tr>
                <tr>
                  <td>GPT-3</td>
                  <td>2020</td>
                  <td>175B</td>
                  <td>OpenAI</td>
                  <td>Few-shot 學習</td>
                </tr>
                <tr>
                  <td>Switch Transformer</td>
                  <td>2021</td>
                  <td>1.6T</td>
                  <td>Google</td>
                  <td>稀疏 MoE 架構</td>
                </tr>
                <tr>
                  <td>GPT-4</td>
                  <td>2023</td>
                  <td>~1T</td>
                  <td>OpenAI</td>
                  <td>多模態能力</td>
                </tr>
              </tbody>
            </table>
          </Card>

          <div className="scale-insights">
            <h4>規模定律 (Scaling Laws)</h4>
            <p>
              研究發現，模型性能隨著參數量、數據量和計算量的增加而呈現冪律提升。
              這推動了大語言模型（LLM）的發展趨勢。
            </p>
            <Card className="formula-card">
              <p className="formula-title">性能預測公式</p>
              <p className="formula">
                L(N, D) = (C₁/N^α) + (C₂/D^β) + L₀
              </p>
              <p className="formula-note">
                其中 N 是參數量，D 是訓練數據量，α ≈ 0.34，β ≈ 0.28
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        title="重要技術演進"
        subtitle="關鍵技術突破時間線"
        icon={<Award />}
      >
        <div className="tech-evolution">
          <div className="tech-grid">
            <Card className="tech-card">
              <div className="tech-year">2018</div>
              <h4>預訓練 - 微調範式</h4>
              <p>BERT 提出先在大量無標籤數據上預訓練，然後在下游任務上微調的範式</p>
            </Card>
            
            <Card className="tech-card">
              <div className="tech-year">2019</div>
              <h4>大規模生成模型</h4>
              <p>GPT-2 展示大規模無監督預訓練在生成任務上的強大能力</p>
            </Card>
            
            <Card className="tech-card">
              <div className="tech-year">2020</div>
              <h4>In-Context Learning</h4>
              <p>GPT-3 展示通過提示（prompting）進行少樣本學習的能力</p>
            </Card>
            
            <Card className="tech-card">
              <div className="tech-year">2021</div>
              <h4>指令微調</h4>
              <p>通過指令微調提升模型的遵循指令能力和泛化性</p>
            </Card>
            
            <Card className="tech-card">
              <div className="tech-year">2022</div>
              <h4>RLHF</h4>
              <p>基於人類反饋的強化學習，使模型輸出更符合人類偏好</p>
            </Card>
            
            <Card className="tech-card">
              <div className="tech-year">2023</div>
              <h4>長上下文處理</h4>
              <p>支持數十萬 token 的上下文窗口，實現更長文本的理解</p>
            </Card>
          </div>
        </div>
      </Section>

      <style>{`
        .history-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .timeline-container {
          position: relative;
          padding: 2rem 0;
        }

        .timeline-line {
          position: absolute;
          left: 2rem;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--border);
        }

        .timeline-item {
          position: relative;
          padding-left: 5rem;
          margin-bottom: 2rem;
        }

        .timeline-item.highlight .timeline-content {
          border-color: var(--primary);
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), var(--background-secondary));
        }

        .timeline-marker {
          position: absolute;
          left: 0;
          width: 4rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .marker-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 0 0 4px var(--background);
        }

        .timeline-content {
          transition: all 0.3s;
        }

        .timeline-content.highlight {
          border-width: 2px;
        }

        .timeline-year {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .timeline-title {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .timeline-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .paper-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .paper-card {
          overflow: hidden;
        }

        .paper-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border);
          margin-bottom: 1.5rem;
        }

        .paper-info h4 {
          font-size: 1.25rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .paper-authors {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .paper-meta {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        .paper-award {
          color: var(--primary);
          flex-shrink: 0;
        }

        .paper-abstract,
        .paper-contributions {
          margin-bottom: 1.5rem;
        }

        .paper-abstract h5,
        .paper-contributions h5 {
          font-size: 0.875rem;
          color: var(--primary-light);
          margin-bottom: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .paper-abstract p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 0.875rem;
        }

        .paper-contributions ul {
          list-style: none;
          padding: 0;
        }

        .paper-contributions li {
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          position: relative;
        }

        .paper-contributions li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--success);
          font-weight: bold;
        }

        .model-evolution {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .evolution-table {
          width: 100%;
          border-collapse: collapse;
        }

        .evolution-table th,
        .evolution-table td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .evolution-table th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .evolution-table td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .scale-insights {
          margin-top: 1rem;
        }

        .scale-insights h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .scale-insights > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .formula-card {
          text-align: center;
          padding: 2rem;
        }

        .formula-title {
          font-size: 0.875rem;
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .formula {
          font-size: 1.25rem;
          font-family: 'Times New Roman', serif;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .formula-note {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .tech-evolution {
          margin-top: 1rem;
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
        }

        .tech-card {
          position: relative;
          overflow: hidden;
        }

        .tech-year {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--gradient-1);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .tech-card h4 {
          font-size: 1rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .tech-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 1rem;
          }

          .timeline-item {
            padding-left: 3.5rem;
          }

          .timeline-marker {
            width: 2rem;
          }

          .marker-icon {
            width: 32px;
            height: 32px;
          }

          .paper-header {
            flex-direction: column;
          }

          .evolution-table {
            font-size: 0.75rem;
          }

          .evolution-table th,
          .evolution-table td {
            padding: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}
