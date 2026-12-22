import { useState } from "react";

function App() {

    let [stateNum, setNum] = useState(0);

    let increase = () => {
        setNum(stateNum + 1);
    };

    let decrease = () => {
        if (stateNum > 0) {
            setNum(stateNum - 1);
        }
    };
    return (
        <>
            <div>
                {stateNum >= 5 ? "큰수" : "작은수"}
            </div>
            <hr />
            <div>
                현재 숫자: {stateNum}
                <button onClick={increase}>
                    증가
                </button>
                <button onClick={decrease}>
                    감소
                </button>
            </div>
        </>
    );
}

export default App;