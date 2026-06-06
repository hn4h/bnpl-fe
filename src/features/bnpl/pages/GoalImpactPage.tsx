export function GoalImpactPage() {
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
          Phương án 4 kỳ giữ mức đóng góp quỹ dự phòng 2,8 triệu/tháng. Phương án 2 kỳ làm
          giảm đóng góp xuống 1,4 triệu trong tháng tới.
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
