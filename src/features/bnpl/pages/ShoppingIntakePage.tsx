import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { InsightCard } from '../components/InsightCard'

export function ShoppingIntakePage() {
  return (
    <div className="stack">
      <article className="card navy-card">
        <p className="eyebrow light">Engine calculates</p>
        <h2>Trước khi mua, kiểm tra áp lực trả nợ.</h2>
        <p>
          Copilot đọc lịch thanh toán hiện tại và gợi ý phương án BNPL ít ảnh hưởng nhất đến
          dòng tiền.
        </p>
      </article>

      <article className="card form-card">
        <label>
          Tên món hàng
          <Input defaultValue="Tai nghe Sony WH-1000XM5" />
        </label>
        <label>
          Giá trị giao dịch
          <Input defaultValue="5.000.000đ" />
        </label>
        <div className="field-grid">
          <label>
            Thu nhập tháng
            <Input defaultValue="18.000.000đ" />
          </label>
          <label>
            Tiền còn lại
            <Input defaultValue="6.400.000đ" />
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
        <Button>Phân tích khả năng trả</Button>
      </article>

      <InsightCard
        title="Dấu hiệu cần chú ý"
        body="Giao dịch này chiếm 27,7% phần tiền còn lại trong tháng. Nên chọn kỳ trả không trùng ngày thuê nhà."
      />
    </div>
  )
}
