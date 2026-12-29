export function showGuide(overlay, onClose) {
  overlay.hidden = false;
  overlay.innerHTML = `<section class="modal guide" role="dialog" aria-modal="true" aria-labelledby="guide-title"><p class="eyebrow">Field manual</p><h2 id="guide-title">Tune the current</h2><p>Every conductor divides a constant 100 V supply between Motor A and Motor B. Land on the two exact target voltages to win.</p><div class="demo"><strong id="demo-a">30 V</strong><div><label for="demo-slider">Practice rail · target A 60 V</label><input id="demo-slider" type="range" min="0" max="10" value="3" aria-label="Practice potentiometer"><span id="demo-message">Slide to 60 V.</span></div><strong id="demo-b">70 V</strong></div><div class="guide-details"><p><strong>Move</strong> · ← → or A/D, click adjacent notches, drag a knob.</p><p><strong>Select</strong> · ↑ ↓ or W/S, click a rail. Space waits one turn.</p><p><strong>Refunds</strong> · Reach a marked exact voltage once to regain a move. A collision spends one move.</p><p><strong>Mechanisms</strong> · Check red blocked notches before stepping. Linked rails move together; limits consume no moves.</p><p><strong>Restart</strong> · R resets the circuit. Esc opens the chamber map.</p></div><div class="modal-actions"><button id="close-guide" class="primary">Ready to tune</button></div></section>`;
  const slider = overlay.querySelector("#demo-slider");
  slider.addEventListener("input", () => {
    const value = Number(slider.value) * 10;
    overlay.querySelector("#demo-a").textContent = value + " V";
    overlay.querySelector("#demo-b").textContent = 100 - value + " V";
    overlay.querySelector("#demo-message").textContent =
      value === 60 ? "Exact match! +1 move restored." : "Slide to 60 V.";
    slider.classList.toggle("matched", value === 60);
  });
  overlay.querySelector("#close-guide").addEventListener("click", onClose);
  overlay.querySelector("#close-guide").focus();
}
