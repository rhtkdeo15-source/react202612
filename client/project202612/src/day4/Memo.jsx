import { useMemo, useState } from "react";

function calculate(num){
    console.log("계산기 실행 중!");
    return num * 2;
}

function Memo(){
    const [num, setNum] = useState(1);
    const [txt, setTxt] = useState("");

    // const result = calculate(num);

    const result = useMemo(()=>{
        return calculate(num);
    }, [num]);

    return(
        <>
            <h3>숫자 : {num}</h3>
            <h3>계산결과 : {result}</h3>
            <button onClick={()=>setNum(num + 1)}>숫자증가</button>

            <hr></hr>

            <input value={txt} onChange={e => setTxt(e.target.value)}></input>
        </>
    )
}

export default Memo;