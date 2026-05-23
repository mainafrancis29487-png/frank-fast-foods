function order() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const food = document.getElementById("food").value;
    const location = document.getElementById("location").value;
  
    if (!name || !phone || !food || !location) {
      alert("Please fill all fields");
      return;
    }
  
    const message =
  `NEW ORDER
  ----------------
  Name: ${name}
  Phone: ${phone}
  Food: ${food}
  Location: ${location}
  ----------------`;
  
    window.open(
      "https://wa.me/254796480582?text=" + encodeURIComponent(message),
      "_blank"
    );
  }