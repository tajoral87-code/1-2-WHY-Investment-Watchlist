import { useEffect, useRef } from 'react'
import Button from './Button'

export default function ConfirmDialog({
  open,
  message,
  onConfirm,
  onCancel,
  busy = false
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="dialog-box"
      aria-labelledby="confirm-title"
      onCancel={event => {
        event.preventDefault()
        if (!busy) onCancel()
      }}
    >
      <h3 id="confirm-title">삭제 확인</h3>
      <p>{message}</p>

      <div className="button-group">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={busy}
        >
          취소
        </Button>

        <Button
          variant="danger"
          onClick={onConfirm}
          disabled={busy}
        >
          {busy ? '삭제 중...' : '삭제'}
        </Button>
      </div>
    </dialog>
  )
}