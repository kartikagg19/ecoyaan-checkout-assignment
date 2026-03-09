
import { useState } from 'react'
import { useRouter } from 'next/router'
import { useCheckout } from '../context/CheckoutContext'

export default function Checkout(){

const router = useRouter()
const {setAddress} = useCheckout()

const [form,setForm] = useState({
name:'',email:'',phone:'',pin:'',city:'',state:''
})

function handleChange(e){
setForm({...form,[e.target.name]:e.target.value})
}

function submit(e){
e.preventDefault()

if(!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) return alert("Invalid email")
if(!/^\d{10}$/.test(form.phone)) return alert("Phone must be 10 digits")

setAddress(form)
router.push('/payment')
}

return(
<div className="container">
<h1>Shipping Address</h1>

<form className="card" onSubmit={submit}>
<label>Full Name</label>
<input name="name" required onChange={handleChange}/>

<label>Email</label>
<input name="email" required onChange={handleChange}/>

<label>Phone</label>
<input name="phone" required onChange={handleChange}/>

<label>PIN Code</label>
<input name="pin" required onChange={handleChange}/>

<label>City</label>
<input name="city" required onChange={handleChange}/>

<label>State</label>
<input name="state" required onChange={handleChange}/>

<button type="submit">Continue to Payment</button>
</form>
</div>
)
}
