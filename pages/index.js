
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useCheckout } from '../context/CheckoutContext'

export default function Cart({data}){
const router = useRouter()
const {cart,setCart} = useCheckout()

useEffect(()=>{setCart(data.cartItems)},[])

const subtotal = data.cartItems.reduce((a,i)=>a+i.product_price*i.quantity,0)
const total = subtotal + data.shipping_fee - data.discount_applied

return(
<div className="container">
<h1>Cart / Order Summary</h1>

{data.cartItems.map(p=>(
<div key={p.product_id} className="card row">
<img src={p.image} width="80"/>
<div>
<h3>{p.product_name}</h3>
<p>₹{p.product_price} x {p.quantity}</p>
</div>
</div>
))}

<div className="card">
<p>Subtotal: ₹{subtotal}</p>
<p>Shipping: ₹{data.shipping_fee}</p>
<p className="total">Total: ₹{total}</p>
<button onClick={()=>router.push('/checkout')}>Proceed to Checkout</button>
</div>

</div>
)
}

export async function getServerSideProps(){
const data = {
cartItems:[
{product_id:101,product_name:"Bamboo Toothbrush (Pack of 4)",product_price:299,quantity:2,image:"https://m.media-amazon.com/images/I/71gFoxyM8OL._AC_UF1000,1000_QL80_.jpg"},
{product_id:102,product_name:"Reusable Cotton Produce Bags",product_price:450,quantity:1,image:"https://static.yourprint.in/new-admin-ajax.php?action=resize_outer_image&cfcache=all&url=med-s3/yP-mplace/Bags/Hand_Bags/YPB09HKG3NQZ_1.jpg&resizeTo=600"}
],
shipping_fee:50,
discount_applied:0
}
return {props:{data}}
}
