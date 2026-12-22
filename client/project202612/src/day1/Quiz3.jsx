import { useState } from "react";

function Product(props) {
    let [count, setCount] = useState(1);

    let increase = () => {
        setCount(count + 1);
    };

    let decrease = () => {
        if (count > 1) {
            setCount(count - 1);
        }
    };
    return (
        <div>
            <h3>{props.name}</h3>
            <p>상품가격: {props.price.toLocaleString()}원</p>
            <button onClick={decrease}>-</button>
            {count}개
            <button onClick={increase}>+</button>
            <p>총 가격: {(props.price * count).toLocaleString()}원</p>
            <hr></hr>
        </div>
    );
}

function App() {
    return (
        <>
            <h2>상품주문</h2>
            <Product name="무선 키보드" price={30000}></Product>
            <Product name="리액트 책" price={50000}></Product>
        </>
    );
}

export default App;
