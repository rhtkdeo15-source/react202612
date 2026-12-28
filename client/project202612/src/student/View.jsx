import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function View(){
    const navigate = useNavigate();
    const { stuNo } = useParams();
    const [info, setInfo] = useState({});

    function getStudent(){
        fetch(`http://localhost:3000/stu/${stuNo}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if(data.success){
                    setInfo(data.info);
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
        <div>학번 : {info.STUNO}</div>
        <div>이름 : {info.NAME}</div>
        <div>
            <button onClick={()=>{
                fetch(`http://localhost:3000/stu/${info.STUNO}`, {
                    method : "DELETE",
                    headers: {
                       "Authorization": "Bearer " + localStorage.getItem("token")
                    }
                })
                    .then(res => res.json())
                    .then(data => {
                        if(data.success){
                            alert("삭제 됨!");
                            navigate("/stu/list");
                        } else {
                            alert("에러 발생!");
                        }
                    });
            }}>삭제</button>
            <button onClick={()=>{
                navigate(`/stu/edit/${stuNo}`);
            }}>수정</button>
        </div>
    </>
}

export default View;