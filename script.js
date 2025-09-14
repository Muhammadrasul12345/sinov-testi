const fikirlar =  document.querySelector(".fikirlar")

const doctors = {
    terapevt: ["Abduvohid Aliyev", "Dilnoza Karimova"],
    stomatolog: ["Sanjar Xudoyberdiyev", "Malika Qodirova"],
    pediatr: ["Gulnoza Ismoilova", "Javlonbek Tursunov"],
    ginekolog: ["Zulfiya Rahimova", "Madina Xolmatova"],
    kardiolog: ["Shavkat Ergashev", "Nargiza Toirova"]
};

const specialSelect = document.getElementById("special");
const doctorSelect = document.getElementById("doctor");
const form = document.getElementById("bookingForm");
const apptsList = document.getElementById("apptsList");
const viewApptsBtn = document.getElementById("viewAppts");

specialSelect.addEventListener("change", function () {
    const val = this.value;
    doctorSelect.innerHTML = "";
    if (!val) {
        doctorSelect.innerHTML = `<option value="">— Avvalo mutaxassislik tanlang —</option>`;
        return;
    }
    doctorSelect.innerHTML = `<option value="">— Doktor tanlang —</option>`;
    doctors[val].forEach(name => {
        const opt = document.createElement("option");
        opt.value = name;
        opt.textContent = name;
        doctorSelect.appendChild(opt);
    });
});


form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = {
        fullname: form.fullname.value,
        phone: form.phone.value,
        email: form.email.value,
        special: specialSelect.value,
        doctor: doctorSelect.value,
        date: form.date.value,
        time: form.time.value,
        reason: form.reason.value
    };

    const appts = JSON.parse(localStorage.getItem("appts") || "[]");
    appts.push(data);
    localStorage.setItem("appts", JSON.stringify(appts));
    alert("Yozilish saqlandi!");
    form.reset();
    doctorSelect.innerHTML = `<option value="">— Avvalo mutaxassislik tanlang —</option>`;
});


viewApptsBtn.addEventListener("click", function () {
    const appts = JSON.parse(localStorage.getItem("appts") || "[]");
    if (!appts.length) {
        apptsList.innerHTML = "<div class='small'>Yozilishlar topilmadi.</div>";
    } else {
        apptsList.innerHTML = appts.map((a, i) => `
      <div class="appt">
        <div><b>${a.fullname}</b> (${a.phone})</div>
        <div>${a.special} — ${a.doctor}</div>
        <div>${a.date} ${a.time}</div>
        <div>${a.reason}</div>
        <button onclick="removeAppt(${i})" style="margin-top:6px;">O'chirish</button>
      </div>
    `).join("");
    }
    apptsList.style.display = "block";
});


window.removeAppt = function (idx) {
    const appts = JSON.parse(localStorage.getItem("appts") || "[]");
    appts.splice(idx, 1);
    localStorage.setItem("appts", JSON.stringify(appts));
    viewApptsBtn.click();
};

