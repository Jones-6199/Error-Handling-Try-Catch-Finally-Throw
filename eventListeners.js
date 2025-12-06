document.getElementById("calc-btn").addEventListener("click", function () {
  let firstI = document.getElementById("first-input").value;
  let secondI = document.getElementById("second-input").value;

  try {
    let result = divide(Number(firstI), Number(secondI));
    document.getElementById("res").innerHTML = result;
  } catch (err) {
    alert("error" + err);
  }
});
