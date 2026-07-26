import QRCode from 'qrcode'

QRCode.toFile('qrcode.png', 'https://sambilawang.com', {
  width: 400
}, (err) => {
  if (err) throw err;
});
