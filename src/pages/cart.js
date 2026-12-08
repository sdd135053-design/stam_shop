export function cartpage() {
  document.querySelector('#app').innerHTML = `
    <div class="page">
      <h1>ตะกร้าสินค้า</h1>
      <p>ยังไม่มีสินค้าในตะกร้า</p>
      <a href="/products" class="btn">ไปเลือกสินค้า</a>
    </div>
  `
}