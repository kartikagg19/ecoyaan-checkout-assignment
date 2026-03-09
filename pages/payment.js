
import { useRouter } from 'next/router'
import { useCheckout } from '../context/CheckoutContext'

export default function Payment(){

const router = useRouter()
const {cart,address} = useCheckout()

const subtotal = cart.reduce((a,i)=>a+i.product_price*i.quantity,0)
const shipping = 50
const total = subtotal + shipping

return(
<div className="container">
<h1>Payment & Confirmation</h1>

<div className="card">
<h3>Shipping Address</h3>
<p>{address?.name}</p>
<p>{address?.email}</p>
<p>{address?.phone}</p>
<p>{address?.city}, {address?.state} - {address?.pin}</p>
</div>

<div className="card">
<h3>Order Summary</h3>
{cart.map(i=>(
<p key={i.product_id}>
{i.product_name} x {i.quantity} - ₹{i.product_price*i.quantity}
</p>
))}
<p>Shipping: ₹{shipping}</p>
<p><b>Total: ₹{total}</b></p>
</div>

<button onClick={()=>router.push('/success')}>Pay Securely</button>
</div>
)
}
