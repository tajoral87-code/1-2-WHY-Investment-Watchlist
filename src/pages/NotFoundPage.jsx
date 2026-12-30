
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="page">
      <div className="state-box">
        <h1>404 - 페이지를 찾을 수 없습니다.</h1>
        <p>
          잘못된 주소를 입력했거나 존재하지 않는 페이지입니다.
        </p>
        <p>
          주소를 다시 확인하거나 아래 링크를 통해 이동해 주세요.
        </p>
        <div className="button-group">
          <Link to="/">홈으로 돌아가기</Link>
          <Link to="/stocks">관심 종목 목록으로 이동</Link>
        </div>
      </div>
    </section>
  )
}
