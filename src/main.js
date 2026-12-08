import './style.css'
import { homepage } from './pages/home.js'
import { productspage } from './pages/products.js'
import { cartpage } from './pages/cart.js'
import { adminpage } from './pages/admin.js'
import { notfoundpage } from './pages/NotFound.js'

function render() {
  const path = window.location.pathname
  console.log(path)
  if (path === '/') {
    homepage()
  } else if (path === '/products') {
    productspage()
  } else if (path === '/cart') {
    cartpage()
  } else if (path === '/admin') {
    adminpage()
  } else {
    notfoundpage()
  }
}
render()