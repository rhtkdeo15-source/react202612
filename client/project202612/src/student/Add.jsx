import { useState } from "react";
import useInput from "../day3/hooks/useInput";
import { useNavigate } from "react-router-dom";

function App(){
    const navigate = useNavigate();
    let [stuNo, setStuNo] = useState();
    let stuName = useInput();
    let stuId = useInput();
    let grade = useInput();
    return(
        
        <>
            <div>
                학번 : <input value={stuNo} onChange={e=>{
                    setStuNo(e.target.value);
                }}></input>
            </div>
            <div>
                이름 : <input value={stuName.value} onChange={stuName.handleChange}></input>
            </div>
            <div>
                ID : <input value={stuId.value} onChange={stuId.handleChange}></input>
            </div>
            <div>
                학년 : <input value={grade.value} onChange={grade.handleChange}></input>
            </div>
            <div>
                <button onClick={()=>{
                    // console.log(stuNo. stuName.value, stuId.value, grade.value);
                    let param = {
                        stuNo,
                        name : stuName.value,
                        id : stuId.value,
                        grade : grade.value
                    }
                    fetch(`http://localhost:3000/stu`,{
                        method : "POST",
                        headers : {"Content-type" : "application/json"},
                        body : JSON.stringify(param)
                    })
                        .then(res => res.json())
                        .then(data=>{
                            alert(data.message);
                            if(data.success){
                                navigate("/stu/list");
                            }
                        })
                }}>저장</button>
            </div>
        </>
    )
}

export default App;