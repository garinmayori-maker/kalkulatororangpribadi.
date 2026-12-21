const labaInput = document.getElementById("laba");
const tarifInput = document.getElementById("tarif");
const hitungBtn = document.getElementById("hitung");
const outputEl = document.getElementById("output");

const formatRupiah = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);

hitungBtn.addEventListener("click", () => {
  const laba = Math.max(0, Number(labaInput.value) || 0);
  const tarif = Math.max(0, Number(tarifInput.value) || 0);
  const pph = laba * (tarif / 100);
  outputEl.textContent = formatRupiah(pph);
});
