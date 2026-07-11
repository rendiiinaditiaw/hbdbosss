// shows hint when hover
$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})



// checks if the password is correct
document.querySelector("button").addEventListener("click", function() {
  var password = document.querySelector('input').value;
if (password === "AKU SAYANG KAMU") {
    sessionStorage.setItem("playMusic", "true");
    window.location.replace("ConnectionPage.html");
}

else {
    var rndNamber = Math.floor(Math.random() * 3) + 1;
    switch (rndNamber) {
      case 1:
        alert("CLUENYA AKU S");
        break;
      case 2:
        alert("YAHAHAHA SALAH");
        break;
      case 3:
        alert("KOK SALAHH");
        break;
    }

  }
});
