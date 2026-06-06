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
          Số tiền mua
          <Input defaultValue="5.000.000đ" />
        </label>
        <Button>Phân tích khả năng trả</Button>
      </article>
    </div>
  )
}
