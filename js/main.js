// ===== Floor plan: show a thumbnail when a room is hovered or focused =====

// One entry per room. "data-t" on each room in the HTML points here.
// Replace "image" with a real file later, e.g. "images/ottaway-cover.png".
const projects = {
  ot: { code: "OT-26", name: "Ottaway", image: "" },
  eo: { code: "EO-26", name: "Energetic Ottawa", image: "" },
  ts: { code: "TS-26", name: "Three Star Media", image: "" },
  ab: { code: "A-002", name: "About me", image: "" }
};

const plan = document.getElementById("plan");
const thumb = document.getElementById("thumb");
const rooms = plan.querySelectorAll(".room");

function showThumb(room) {
  const project = projects[room.dataset.t];

  // Picture if there is one, otherwise a quiet placeholder
  const picture = project.image
    ? `<img src="${project.image}" alt="">`
    : `<span class="mono">in drafting</span>`;

  thumb.innerHTML = `
    <div class="thumb-img">${picture}</div>
    <p><b>${project.name}</b><span class="mono">${project.code}</span></p>
  `;

  // Place the card over the middle of the room, kept inside the plan
  const planBox = plan.getBoundingClientRect();
  const roomBox = room.getBoundingClientRect();

  let left = roomBox.left - planBox.left + roomBox.width / 2 - 95;
  left = Math.max(-20, Math.min(left, planBox.width - 170));

  thumb.style.left = left + "px";
  thumb.style.top = roomBox.top - planBox.top + roomBox.height * 0.6 + "px";
  thumb.classList.add("is-on");
}

function hideThumb() {
  thumb.classList.remove("is-on");
}

// Mouse and keyboard both show the same card
rooms.forEach(function (room) {
  room.addEventListener("pointerenter", function () { showThumb(room); });
  room.addEventListener("pointerleave", hideThumb);
  room.addEventListener("focus", function () { showThumb(room); });
  room.addEventListener("blur", hideThumb);
});


// ===== CAD crosshair inside the plan frame =====

const frame = document.getElementById("planFrame");
const crossX = document.getElementById("crossX");
const crossY = document.getElementById("crossY");
const pickbox = document.getElementById("pickbox");
const coord = document.getElementById("coord");

frame.addEventListener("pointermove", function (event) {
  // Mouse only: touch screens keep their normal behaviour
  if (event.pointerType !== "mouse") return;

  // Position of the mouse inside the frame
  const box = frame.getBoundingClientRect();
  const x = Math.round(event.clientX - box.left);
  const y = Math.round(event.clientY - box.top);

  frame.classList.add("is-cad");

  crossX.style.top = y + "px";
  crossY.style.left = x + "px";

  pickbox.style.left = x + "px";
  pickbox.style.top = y + "px";

  coord.textContent = "x " + x + " · y " + y;
  coord.style.left = x + 14 + "px";
  coord.style.top = y + 14 + "px";
});

frame.addEventListener("pointerleave", function () {
  frame.classList.remove("is-cad");
});