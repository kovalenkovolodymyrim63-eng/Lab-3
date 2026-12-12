const ipToInt = (ip = '127.0.0.1') =>
  ip.split('.').reduce((acc, byte) => (acc << 8) + Number(byte), 0);

module.exports = { ipToInt };
