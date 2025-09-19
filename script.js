function calculateTip() {
  const bill = parseFloat(document.getElementById("bill").value);
  const tipPercent = parseFloat(document.getElementById("tip").value);
  if (isNaN(bill) || isNaN(tipPercent)) {
    alert("Please enter valid numbers.");
    return;
  }
  const tipAmount = (bill * tipPercent / 100).toFixed(2);
  document.getElementById("tipAmount").textContent = `$${tipAmount}`;
}