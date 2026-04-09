// Daktilo efekti
const yazi = "Web Sayfama Hoş Geldiniz";
let index = 0;
function typewriter() {
  if (index < yazi.length) {
    document.getElementById("typewriter").innerHTML += yazi.charAt(index);
    index++;
    setTimeout(typewriter, 100);
  }
}
typewriter();

// Tema değiştirme
const temaButon = document.getElementById("temaButon");
temaButon.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    temaButon.textContent = "☀️"; 
  } else {
    temaButon.textContent = "🌙"; 
  }
});

// Proje listesi
const projelistesi = [
  { ad: "Grafik Tasarım Portföyü", kategori: "web" },
  { ad: "Hesap Makinesi", kategori: "mobil" }
];

// Projeleri göster
function projeleriGoster(liste) {
  const alan = document.getElementById("projeAlani");
  alan.innerHTML = "";
  liste.forEach(pro