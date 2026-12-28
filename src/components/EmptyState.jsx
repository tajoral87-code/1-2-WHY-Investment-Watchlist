import Button from './Button'

export default function EmptyState({
  message = '등록된 데이터가 없습니다.',
  actionLabel,
  onAction
}) {
  return (
    <div className="state-box empty-state">
      <h3>데이터가 없습니다.</h3>
      <p>{message}</p>

      {onAction && (
        <Button onClick={onAction}>
          {actionLabel || '등록하기'}
        </Button>
      )}
    </div>
  )
}