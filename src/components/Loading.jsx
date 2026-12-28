export default function Loading({
  message = '데이터를 불러오는 중입니다...'
}) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}