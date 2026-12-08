export function homepage() {
  document.querySelector('#app').innerHTML = `
    <div class="page home">
      <h1>Green Bean Coffee</h1>
      <p>กาแฟหอม ๆ ทุกเช้า สไตล์คาเฟ่สีเขียว</p>
      <a href="/products" class="btn">ดูสินค้า</a>
    </div>
  `
}