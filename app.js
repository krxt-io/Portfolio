const features = {
  transfer: ['Files go device to device', 'The server helps the browsers find each other using encrypted pairing details. WebRTC carries the file directly, so the file never needs an upload destination.'],
  pads: ['A shared pad you can reopen', 'Open the same link with its password, edit the text, and save. Revision checks keep a stale save from overwriting someone else’s work.'],
  qr: ['QR codes made in the browser', 'Turn a link, some text, or Wi-Fi details into a QR code. Preview it and save it as a PNG.']
};
const buttons = document.querySelectorAll('[data-case]');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const [title, text] = features[button.dataset.case];
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    document.querySelector('#case-title').textContent = title;
    document.querySelector('#case-text').textContent = text;
  });
}
const runTransfer = document.querySelector('#run-transfer');
const lab = document.querySelector('#lab-console');
const status = document.querySelector('#lab-status');
const stages = [...document.querySelectorAll('.trace li')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pause = ms => new Promise(resolve => setTimeout(resolve, reduced.matches ? 130 : ms));

runTransfer.addEventListener('click', async () => {
  runTransfer.disabled = true;
  for (const [index, phase, message, delay] of [
    [0, 'checking', 'Both browsers derive a connection ID from the same password.', 700],
    [1, 'pairing', 'The browsers exchange encrypted pairing details and open a direct channel.', 850],
    [2, 'sending', 'The sample travels over the direct channel.', 1100],
    [2, 'done', 'Sample delivered. The server did not receive the file.', 0]
  ]) {
    for (const [i, item] of stages.entries()) {
      item.classList.toggle('is-active', i === index);
      if (i === index) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    }
    lab.dataset.phase = phase;
    status.textContent = message;
    if (delay) await pause(delay);
  }
  runTransfer.textContent = 'Replay transfer';
  runTransfer.disabled = false;
});
