(() => {
  const picker = document.getElementById('evlDevicePicker');
  const root = document.documentElement;
  picker.addEventListener('cancel', event => event.preventDefault());
  picker.querySelectorAll('[data-device]').forEach(button => {
    button.addEventListener('click', () => {
      root.dataset.evlDevice = button.dataset.device;
      window.dispatchEvent(new Event('everlife-device-layout'));
      picker.close();
    });
  });
  picker.showModal();
})();
