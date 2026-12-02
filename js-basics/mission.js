// 1단계: 회원 정보 출력
const user = "user1";
let name = "이수영";
let ageText = "17";
let course = "수영기초";
let day = "토";
let isMember = true;
let hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

// 2단계: 나이 구분과 기본 요금
const age = Number(ageText);
console.log(typeof ageText);
console.log(typeof age);

// 연령별 기본 요금
if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}`);

// 3단계: 주말반과 할인
switch (day) {
  case "토":
  case "일":
    weekendFee = 5000;
    break;
  default:
    weekendFee = 0;
}

// 회원/비회원 삼항 연산자
const label = (isMember = true ? "회원" : "비회원");
const label2 = (day = "토" || "일" ? "주말반" : "평일반");

let fee = 0;
let discount = 0;
while (isMember) {
  fee = baseFee + weekendFee;
  if ((isMember = true)) {
    fee = fee * 0.9;
  }
  if ((hasCoupon = true)) {
    fee = fee - 5000;
  }
  break;
}
console.log(`${course} ${label2} · ${label} → 월 수강료 ${fee} `);

// 1월 ~ 6월 월별 누적 수강료
for (let i = 0; i < 6; i++) {
  console.log(`${i + 1}개월: ${fee * (i + 1)}원`);
}

// 누적금액이 30만원이상 되는 첫달
let total = 0;
let months = 0;
while (total < 300000) {
  total += fee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);
