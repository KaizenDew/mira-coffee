import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toast, setOpen, isOpen } = useCart()
  if (!toast || isOpen) return null
  return (
    <div className="toast" key={toast.id} role="status">
      <span>✓ {toast.msg}</span>
      <button onClick={() => setOpen(true)}>Sepeti Gör</button>
    </div>
  )
}
