import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EmpView(){
    const navigate = useNavigate();
    let [info, setInfo] = useState();
    let { empNo } = useParams();
    
    function getUser(){
        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(data => {
                setInfo(data.info);
            })
    }

    useEffect(()=>{
        getUser();
    }, []);

    if(!info){
        return <div>사원 정보를 불러오는 중입니다.</div>
    }

    return <>
        <div>사원번호 : {info.EMPNO}</div>
        <div>이름 : {info.ENAME}</div>
        <div>직급 : {info.JOB}</div>
        <div>급여 : {info.SAL}</div>
        <div>부서번호 : {info.DEPTNO}</div>
        <button onClick={()=>{
            navigate(`/emp/edit/${empNo}`);
        }}>수정</button>
    </>
}

export default EmpView;