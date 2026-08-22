"use strict";

//dont add .value now..it will set value to default(0)
// we will add value in event
const firstName = document.querySelector(".fn");
const lastName = document.querySelector(".ln");

const airline = document.getElementById("airlines");

const depCity = document.getElementById("cities1");
const arvCity = document.getElementById("cities2");

const date = document.querySelector(".date");

const generate = document.querySelector(".generate");
const save = document.querySelector(".save");

const ticket = document.querySelector(".ticket");
const overlay = document.querySelector(".overlay");

const boarding = document.querySelector(".boardings");
const passBtn = document.querySelector(".pass");

const an = ticket.querySelector(".an");
const pn = ticket.querySelector(".pn");
const dp = ticket.querySelector(".dep");
const ds = ticket.querySelector(".des");
const d = ticket.querySelector(".d");
const time = ticket.querySelector(".time");
const gate = ticket.querySelector(".gate");
const cod = ticket.querySelector(".code");

const g = ["A", "B", "C", "D", "E", "F", "G"];
let randg = g[Math.trunc(Math.random() * g.length)];

const ticketGenerator = function () {
  bgTicket(airline);
  ticket.classList.remove("hidden");
  overlay.classList.remove("hidden");
  save.classList.remove("hidden");
  console.log("clicked");
  // an.textContent = airline.value;
  pn.textContent = ` Passenger Name \n ${firstName.value}${lastName.value}`;
  dp.textContent = `From \n ${depCity.value}`;
  ds.textContent = `To \n ${arvCity.value}`;
  d.textContent = date.value;
  time.textContent = ` Time ${Math.trunc(Math.random() * 24)} : 00`;
  gate.textContent = `${Math.trunc(Math.random() * 17)} ${randg}`;
  cod.textContent = `PK${Math.trunc(Math.random() * 500)}`;
};

function bgTicket(airline) {
  let bgImage;
  if (airline.selectedIndex === 1) {
    bgImage = "url('pia.png')";
  } else {
    bgImage = "url('qtr.png')";
  }
  ticket.style.backgroundImage = bgImage;
  return bgImage;
}
bgTicket(airline);

generate.addEventListener("click", ticketGenerator);

save.addEventListener("click", function () {
  ticket.classList.add("hidden");
  overlay.classList.add("hidden");
  save.classList.add("hidden");

  const tiki = `
<div class="ticket" style="background-image: ${bgTicket(airline)};">
  <div class="cl">
    <div class="bd">

      <div class="bodyy">

        <h5 class="pn">
          Passenger Name <br>
          ${firstName.value} ${lastName.value}
        </h5>

        <h5 class="dep">
          From <br>
          ${depCity.value}
        </h5>

        <h5 class="air">🛬</h5>

        <h5 class="des">
          To <br>
          ${arvCity.value}
        </h5>

        <h5 class="class">
          Economy Class<br>
          MUX-DOH
        </h5>

      </div>

      <div class="foott">

        <h5 class="d">
          ${date.value}
        </h5>

        <h5 class="gate">
          ${Math.trunc(Math.random() * 17)} ${randg}
        </h5>

        <h5 class="time">
          Time ${Math.trunc(Math.random() * 24)} : 00
        </h5>

        <h5 class="code">
          PK${Math.trunc(Math.random() * 500)}
        </h5>

      </div>

    </div>

    <div class="side">
      <h5 class="qr"></h5>
    </div>

  </div>
</div>`;
  boarding.insertAdjacentHTML("afterbegin", tiki);
});

passBtn.addEventListener("click", function () {
  overlay.classList.remove("hidden");
  boarding.classList.remove("hidden");
  bgTicket(airline);
});

overlay.addEventListener("click", function () {
  overlay.classList.add("hidden");
  boarding.classList.add("hidden");
  ticket.classList.add("hidden");
});
