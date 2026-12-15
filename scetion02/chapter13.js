function add10(num) {
    const promise = new Promise((resoive, reject) => {
    // 비동기 작업
    // executor

    setTimeout(() => {

        if (typeof num === "number") {
            resoive(num + 10);
        } else
        reject("num이 숫자가 아닙니다")
    }, 2000);
    });

    return promise;

}

add10(0)
    .then((result) => {
    console.log(result);
    return add10(result);
    })
    .then((result) => {
        console.log(result);
        return add10(result);
    })
    .then((result) => {
        console.log(result);
        return add10(result);
    }).catch((error) => {
        console.log(error);
    })

// then 메서드
// -> 그 후에

// 성공
// promise
//     .then((value) => {
//         console.log(value);
//     })
//     .catch((error) => {
//         console.log(error);
//     });