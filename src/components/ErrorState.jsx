import Button from './Button'

export default function ErrorState({
  message = '오류가 발생했습니다.',
  onRetry
}) {
  return (
    <div className="state-box error-state" role="alert">
      <h3>문제가 발생했습니다.</h3>
      <p>{message}</p>

      {onRetry && (
        <Button onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  )
}