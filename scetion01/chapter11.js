let area1 = getArea(10, 20);
console.log(area1);

let area2 = getArea(20, 30);
console.log(area2);

getArea(100, 200);

// 호이스팅
// -> 끌어올리다 라는 뜻
function getArea(width, height){ //매개변수
    function arnther() { //중첩 함수
        console.log("anther");
    }

    another();
    let area = width * height;

    return area; //반환값
}