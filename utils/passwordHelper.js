export function generateNewPassword() {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const specials = '@#$%&*';
  
  const upper = uppercase[Math.floor(Math.random() * uppercase.length)];
  const special = specials[Math.floor(Math.random() * specials.length)];
  const lower = lowercase[Math.floor(Math.random() * lowercase.length)];
  const number = numbers[Math.floor(Math.random() * numbers.length)];
  
  const allChars = lowercase + uppercase + numbers + specials;
  let remaining = '';
  for (let i = 0; i < 4; i++) {
    remaining += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  const password = (upper + special + lower + number + remaining).split('');
  for (let i = password.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [password[i], password[j]] = [password[j], password[i]];
  }
  
  return password.join('');
}
