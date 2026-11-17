// 1. Date 객체를 생성하는 방법
let date1 = new Date(); // 생성자
console.log(date1)

let date2 = new Date("1997/01/07/10:10:10");
console.log(date2);

// 2. 타입 스탬프
// 특정 시간이 "1907.01.01 00시 00분 00초"로 부터 ms가 자났는지를 의미하는 숫자값
let ts1 = date1.getTime();

let date4 = new Date(ts1);

console.log(date1, date4);