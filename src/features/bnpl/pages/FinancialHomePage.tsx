import { Button } from '../../../components/ui/Button'
import { obligations, recommendedPlan } from '../data/bnplData'
import { MetricCard } from '../components/MetricCard'

export function FinancialHomePage() {
  return (
    <div className="stack">
      <article className="hero-card">
        <p className="eyebrow light">Financial health score</p>
        <div className="score-ring">
          <span>78</span>
          <small>Ổn định</small>
        </div>
        <h2>Bạn còn dư địa BNPL, nhưng cần giữ nhịp trả dưới 1,35 triệu/kỳ.</h2>
      </article>

      <div className="metric-grid">
        <MetricCard label="Nợ BNPL" value="7.430.000đ" />
        <MetricCard label="Tỷ lệ áp lực" value="31%" />
      </div>

      <article className="card plan-card safe">
        <div className="plan-top">
          <div>
            <p className="eyebrow">Khuyến nghị</p>
            <h2>{recommendedPlan.name}</h2>
          </div>
          <span className="chip safe">{recommendedPlan.score}/100</span>
        </div>
        <p>{recommendedPlan.note}</p>
      </article>

      <section className="card">
        <div className="section-title">
          <h2>Lịch trả sắp tới</h2>
          <Button variant="ghost">Tất cả</Button>
        </div>
        <div className="obligation-list">
          {obligations.map((item) => (
            <div className={`obligation ${item.risk}`} key={item.label}>
              <div>
                <strong>{item.label}</strong>
                <small>Đến hạn {item.due}</small>
              </div>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
