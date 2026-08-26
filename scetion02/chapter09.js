// 5가지의 배열 변형 매서드
// 1. fiter
// 기존 배열에서 조건을 만족하는 요소들만 필터링하여 새로운 배열로 반환

let arr1 = [
    {name : "이정환", hobby : "태니스"},
    {name : "김효민", hobby : "태니스"},
    {name : "홍길동", hobby : "독서"},
];

const tennisPeople = arr1.filter(
    (item) => item.hobby === "태니스"
);

console.log(tennisPeople);

// 2. map
// 배열의 모든 요소를 순회하면서, 각각 콜백함수를 실행하고 그 결과값들을 모아서 새로운 배열로 전환
let arr2 = [1, 2, 3];
const mapResult =  arr2.map((item, idx, arr) => {
    return item * 2;
});

console.log(mapResult);

let names = arr1.map((item) => item.name);


// 3. sort
// 배열을 사전순으로 정렬하는 메서드
let arr3 = [10, 3 , 5];
arr3.sort();

console.log(arr3);