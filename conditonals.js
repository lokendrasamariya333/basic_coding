// checkTemp function banao
// 40 se zyada   → "Bahut garmi hai!"
// 25 se zyada   → "Mausam accha hai"
// 10 se zyada   → "Thanda hai"
// warna         → "Bahut thanda hai!"
const checkTemp = (temp) =>
    temp >= 40 ? "Bahut garmi hai! 🥵" :
    temp >= 25 ? "Mausam accha hai 😊" :
    temp >= 10 ? "Thanda hai 🥶" :
    "Bahut thanda hai! ❄️";

console.log(checkTemp(45)); 
console.log(checkTemp(28)); 
console.log(checkTemp(15)); 
console.log(checkTemp(5));  