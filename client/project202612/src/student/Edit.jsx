import { useNavigate, useParams } from "react-router-dom";
import useInput from "../day3/hooks/useInput";
import { useEffect } from "react";

function Edit(){
    const serverUrl = import.meta.env.VITE_SERVER_URL;
    const { stuNo } = useParams();
    const navigate = useNavigate();
    // let [stuNo, setStuNo] = useState();
    let stuName = useInput();
    let stuId = useInput();
    let grade = useInput();

    function getStudent(){
        fetch(`${serverUrl}/stu/${stuNo}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if(data.success){
                    // setInfo(data.info);
                    stuName.setValue(data.info.NAME);
                    stuId.setValue(data.info.ID);
                    grade.setValue(data.info.GRADE);
                } else {
                    alert("학번이 존재하지 않습니다.");
                    navigate("/stu/list");
                }
            })
    }

    useEffect(()=>{
        getStudent();
    }, [])
    

    return <>
        <div>
            학번 : <input value={stuNo}></input>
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
                // console.log(stuNo, stuName.value, stuId.value, grade.value);
                let param = {
                    name : stuName.value,
                    id : stuId.value,
                    grade : grade.value
                }
                fetch(`${serverUrl}}/stu/${stuNo}`, {
                    method : "PUT",
                    headers : {"Content-type" : "application/json"},
                    body : JSON.stringify(param)
                })
                    .then(res => res.json())
                    .then(data => {
                        alert(data.message);
                        if(data.success){
                            navigate("/stu/list");
                        }
                    })
            }}>수정</button>
        </div>
    </>

}

export default Edit;