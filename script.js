console.log("JavaScript Pertemuan 6 aktif");

const eventName = "TechStarter Day";
const maxSeats = 40;
let registered = 27;

console.log(eventName);
console.log(maxSeats);
console.log(registered); 

const remaining = maxSeats - registered;
console.log(`Sisa kursi: ${remaining}`);

const requested = -2;

if (requested <= remaining) {
    console.log("Permintaan dapat dilayani");
} else {
    console.log("Kursi tidak cukup");
}

function checkSeats(requested) {
    const remaining = maxSeats - registered;

    if (!Number.isInteger(requested) || requested <= 0) {
        return "Masukkan jumlah kursi berupa bilangan bulat lebih dari 0";
    }

    if (requested <= remaining) {
        return `Tersedia. Sisa saat ini ${remaining} kursi.`;
    }

    return `Tidak cukup. Hanya tersisa ${remaining} kursi.`;
}

const checkSeatBtn = document.querySelector("#checkSeatBtn");


checkSeatBtn.addEventListener("click", function () {
    const requested = Number(prompt("Berapa kursi yang ingin di cek?"));
    const result = checkSeats(requested);
    console.log(result);
    alert(result);
});

function registerSeats(requested) {
    const remaining = maxSeats - registered;
    
    if (!Number.isInteger(requested) || requested <= 0) {
        return "input tidak valid.";
    }

    if (requested > remaining) {
        return `Gagal. hanya tersisa ${remaining}  kursi.`;
    }

    registered = registered + requested;
    return `Berhasil. Total terdaftar sekarang ${registered}.`;
}   

const seatForm = document.querySelector("#seatForm"); 
const seatRequestInput = document.querySelector("#seatRequest"); 
const seatMessage = document.querySelector("#seatMessage"); 


function setStatus(message, type) { 
  seatMessage.textContent = message; 
  seatMessage.classList.remove("neutral", "success", "error"); 
  seatMessage.classList.add(type); 
} 
 
console.log(seatForm); 
console.log(seatRequestInput); 
console.log(seatMessage);

seatForm.addEventListener("submit", function (event) { 
  event.preventDefault(); 
 
  const requested = Number(seatRequestInput.value); 
  const remaining = maxSeats - registered; 
 
  if (!Number.isInteger(requested) || requested <= 0) { 
    setStatus("Masukkan jumlah kursi bulat lebih dari 0.", "error"); 
    return; 
  } 
 
  if (requested <= remaining) { 
    setStatus(`Tersedia. Masih ada ${remaining} kursi.`, "success"); 
  } else { 
    setStatus(`Tidak cukup. Sisa kursi hanya ${remaining}.`, "error"); 
  } 
}); 


seatRequestInput.addEventListener("input", function () { 
  setStatus("Nilai berubah. Tekan Cek Kursi untuk memeriksa.", "neutral"); 
});