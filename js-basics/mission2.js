// 5. 요금 규칙을 함수로 나누기
// 5-1. 함수 선언문의 호이스팅 확인

console.log("호이스팅 확인:", getBaseFee(17), "원");

function getBaseFee(age) {
  if (age >= 65) return (baseFee = 30000);
  else if (age >= 20) return (baseFee = 60000);
  else baseFee = 40000;
  return baseFee;
}

const weekendFee = function getweekendFee(day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};
let fee = baseFee + weekendFee;

const applyDiscount = (fee, isMember, hasCoupon = false) =>
  function calcFee(age, day, isMember, hasCoupon) {
    const subtotal = getBaseFee(age) + weekendFee(day);
    const membertotal = subtotal + applyDiscount(isMember);
    const coupontotal = membertotal + applyDiscount2(hasCoupon);
    return coupontotal;
  };

const name = "이수영";
const age = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`${name}: ${calcFee(age, day, isMember, hasCoupon)}원`);
