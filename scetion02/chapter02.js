// function returnFalse() {
//     console.log("Flase 함수")
//     return undefined;
// }

// function returnTrue() {
//     console.log("True 함수");
//     return 10;
// }

// console.log(returnFalse() && returnTrue());

// 단락 평가 활용 사레

function printName(person) {
    const name = person && person.name;
    console.log(name || "person의 값이 없음");
}

printName();
printName({name : "이정환"});