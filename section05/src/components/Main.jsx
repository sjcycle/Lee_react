import "./Main.css";

// JSX 주의 사항
// 1. 중괄호 내부에는 자바스크립트 표현식만 넣을 수 있다
// 2. 숫자, 문자열, 배ㅔ열 값만 랜더링 된다
// 3. 모든 테그는 닫혀있어야 한다
// 4. 최상위 태그는 반드시 하나여야만 한다


// const Main = () => {
//     const number = 9;
//     const obj = { a :1 };

//     return (
//         <main>
//             <img></img>
//             <h1>main</h1>
//             <h2>{number % 2 === 0 ? "짝수" : "홀수"}</h2>
//             {10}
//             {[1, 2, 3]}
//             {true}
//             {undefined}
//             {obj.a}
//         </main>
//     )
// }

const Main = () => {
    const user = {
        name : "이정환",
        isLogin : false
    }

    if (user.isLogin) {
        return <div
        className="logout"
        >
            로그아웃</div>
    } else {
        return <div>로그인</div>
    }

    // return <>
    // {user.isLogin ? (
    //     <div>로그아웃</div> 
    // ): (
    //     <div>로그인</div>
    //     )}
    // </>;
};

export default Main;