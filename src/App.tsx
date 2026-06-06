import { useMemo, useState } from 'react'
import './App.css'

type TabId = 'shop' | 'compare' | 'home' | 'goals' | 'copilot'

type PaymentPlan = {
  id: string
  name: string
  duration: string
  monthly: string
  total: string
  fee: string
  risk: 'safe' | 'watch' | 'risk'
  score: number
  note: string
}

const plans: PaymentPlan[] = [
  {
    id: 'balanced',
    name: 'Kế hoạch cân bằng',
    duration: '4 kỳ',
    monthly: '1.250.000đ',
    total: '5.000.000đ',
    fee: '0đ phí',
    risk: 'safe',
    score: 82,
    note: 'Không làm vượt ngưỡng chi tiêu tháng này.',
  },
  {
    id: 'stretch',
    name: 'Giãn dòng tiền',
    duration: '6 kỳ',
    monthly: '875.000đ',
    total: '5.250.000đ',
    fee: '250.000đ phí',
    risk: 'watch',
    score: 68,
    note: 'Nhẹ tháng đầu nhưng kéo dài nợ đến kỳ thưởng.',
  },
  {
    id: 'fast',
    name: 'Trả nhanh',
    duration: '2 kỳ',
    monthly: '2.500.000đ',
    total: '5.000.000đ',
    fee: '0đ phí',
    risk: 'risk',
    score: 49,
    note: 'Áp lực cao vì trùng lịch thuê nhà.',
  },
]

const obligations = [
  { label: 'Ví trả sau', value: '3.200.000đ', due: '08/06', risk: 'watch' },
  { label: 'Laptop', value: '1.250.000đ', due: '12/06', risk: 'safe' },
  { label: 'Khóa học', value: '980.000đ', due: '18/06', risk: 'safe' },
]

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: 'shop', label: 'Mua', icon: '◇' },
  { id: 'compare', label: 'So sánh', icon: '≋' },
  { id: 'home', label: 'Sức khỏe', icon: '◉' },
  { id: 'goals', label: 'Mục tiêu', icon: '△' },
  { id: 'copilot', label: 'AI', icon: '✦' },
]

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const selectedPlan = useMemo(() => plans[0], [])

  return (
    <main className="shell">
      <div className="phone-frame">
        <Header activeTab={activeTab} />
        <section className="screen">
          {activeTab === 'shop' && <ShoppingIntake />}
          {activeTab === 'compare' && <ComparePlans />}
          {activeTab === 'home' && <FinancialHome plan={selectedPlan} />}
          {activeTab === 'goals' && <GoalImpact />}
          {activeTab === 'copilot' && <Copilot />}
        </section>
        <nav className="tabbar" aria-label="Điều hướng chính">
          {tabs.map((tab) => (
            <button
              className={activeTab === tab.id ? 'tab is-active' : 'tab'}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              <span aria-hidden="true">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </main>
  )
}

function Header({ activeTab }: { activeTab: TabId }) {
  const titles: Record<TabId, string> = {
    shop: 'Nhập thông tin mua sắm',
    compare: 'So sánh phương án',
    home: 'Sức khỏe tài chính',
    goals: 'Tác động mục tiêu',
    copilot: 'Financial Copilot',
  }

  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">BNPL Financial Copilot</p>
        <h1>{titles[activeTab]}</h1>
      </div>
      <button className="icon-button" aria-label="Thông báo" type="button">
        !
      </button>
    </header>
  )
}

function ShoppingIntake() {
  return (
    <div className="stack">
      <article className="card navy-card">
        <p className="eyebrow light">Engine calculates</p>
        <h2>Trước khi mua, kiểm tra áp lực trả nợ.</h2>
        <p>
          Copilot đọc lịch thanh toán hiện tại và gợi ý phương án BNPL ít ảnh
          hưởng nhất đến dòng tiền.
        </p>
      </article>

      <article className="card form-card">
        <label>
          Tên món hàng
          <input defaultValue="Tai nghe Sony WH-1000XM5" />
        </label>
        <label>
          Giá trị giao dịch
          <input defaultValue="5.000.000đ" />
        </label>
        <div className="field-grid">
          <label>
            Thu nhập tháng
            <input defaultValue="18.000.000đ" />
          </label>
          <label>
            Tiền còn lại
            <input defaultValue="6.400.000đ" />
          </label>
        </div>
        <label>
          Mục tiêu cần giữ
          <select defaultValue="emergency">
            <option value="emergency">Quỹ dự phòng 30 triệu</option>
            <option value="travel">Du lịch Đà Nẵng</option>
            <option value="study">Khóa học chuyên môn</option>
          </select>
        </label>
        <button className="primary-button" type="button">
          Phân tích khả năng trả
        </button>
      </article>

      <InsightCard
        title="Dấu hiệu cần chú ý"
        body="Giao dịch này chiếm 27,7% phần tiền còn lại trong tháng. Nên chọn kỳ trả không trùng ngày thuê nhà."
      />
    </div>
  )
}

function ComparePlans() {
  return (
    <div className="stack">
      <div className="summary-strip">
        <div>
          <p className="eyebrow">Purchase</p>
          <strong>5.000.000đ</strong>
        </div>
        <div>
          <p className="eyebrow">Safe cap</p>
          <strong>1.350.000đ/kỳ</strong>
        </div>
      </div>

      {plans.map((plan) => (
        <article className={`card plan-card ${plan.risk}`} key={plan.id}>
          <div className="plan-top">
            <div>
              <p className="eyebrow">{plan.duration}</p>
              <h2>{plan.name}</h2>
            </div>
            <span className={`chip ${plan.risk}`}>{plan.score}/100</span>
          </div>
          <div className="amount-row">
            <span>{plan.monthly}</span>
            <small>{plan.fee}</small>
          </div>
          <div className="meter" aria-label={`Điểm an toàn ${plan.score}`}>
            <span style={{ width: `${plan.score}%` }} />
          </div>
          <p>{plan.note}</p>
          <button className={plan.id === 'balanced' ? 'primary-button' : 'secondary-button'} type="button">
            {plan.id === 'balanced' ? 'Chọn phương án này' : 'Xem chi tiết'}
          </button>
        </article>
      ))}
    </div>
  )
}

function FinancialHome({ plan }: { plan: PaymentPlan }) {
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
            <h2>{plan.name}</h2>
          </div>
          <span className="chip safe">{plan.score}/100</span>
        </div>
        <p>{plan.note}</p>
      </article>

      <section className="card">
        <div className="section-title">
          <h2>Lịch trả sắp tới</h2>
          <button className="ghost-button" type="button">
            Tất cả
          </button>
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

function GoalImpact() {
  return (
    <div className="stack">
      <article className="card goal-card">
        <p className="eyebrow">Goal protected</p>
        <h2>Quỹ dự phòng 30.000.000đ</h2>
        <div className="goal-bar">
          <span />
        </div>
        <div className="goal-meta">
          <strong>21.600.000đ</strong>
          <small>72% hoàn thành</small>
        </div>
      </article>

      <article className="impact-panel">
        <span className="chip watch">Nếu mua hôm nay</span>
        <h2>Mục tiêu chậm 11 ngày, nhưng vẫn nằm trong vùng an toàn.</h2>
        <p>
          Phương án 4 kỳ giữ mức đóng góp quỹ dự phòng 2,8 triệu/tháng. Phương
          án 2 kỳ làm giảm đóng góp xuống 1,4 triệu trong tháng tới.
        </p>
      </article>

      <div className="timeline">
        <div>
          <span />
          <strong>Hôm nay</strong>
          <small>Chốt kế hoạch trả góp</small>
        </div>
        <div>
          <span />
          <strong>12/06</strong>
          <small>Kỳ trả đầu tiên</small>
        </div>
        <div>
          <span />
          <strong>30/09</strong>
          <small>Mục tiêu vẫn đạt trước Q4</small>
        </div>
      </div>
    </div>
  )
}

function Copilot() {
  return (
    <div className="stack">
      <article className="ai-card">
        <p className="eyebrow light">AI explained</p>
        <h2>Vì sao không nên chọn trả nhanh?</h2>
        <p>
          Hai kỳ trả tạo áp lực 2,5 triệu/kỳ, trùng tuần thanh toán thuê nhà và
          ví trả sau. Rủi ro thiếu hụt tiền mặt tăng từ 12% lên 38%.
        </p>
      </article>

      <div className="chat">
        <div className="bubble user">Tôi vẫn muốn mua, cách nào an toàn nhất?</div>
        <div className="bubble ai">
          Chọn 4 kỳ và đặt tự động trích tiền ngay sau lương. Tôi cũng đề xuất
          giảm ngân sách giải trí 450.000đ trong 2 tuần đầu.
        </div>
      </div>

      <article className="card action-card">
        <h2>Hành động đề xuất</h2>
        <button className="primary-button" type="button">
          Tạo lịch trả tự động
        </button>
        <button className="secondary-button" type="button">
          Xuất phân tích cho ngân hàng
        </button>
      </article>
    </div>
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="card metric-card">
      <p className="eyebrow">{label}</p>
      <strong>{value}</strong>
    </article>
  )
}

function InsightCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="insight-card">
      <span>i</span>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
    </article>
  )
}

export default App
