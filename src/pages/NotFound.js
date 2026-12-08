export function notfoundpage() {
  document.querySelector('#app').innerHTML = `
    <div class="page">
      <h1>ไม่พบหน้า</h1>
      <p>หน้าที่คุณหาไม่มีอยู่</p>
      <a href="/" class="btn">กลับหน้าแรก</a>
    </div>
  `
}