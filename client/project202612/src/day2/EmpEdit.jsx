import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EmpEdit(){
    const navigate = useNavigate();
    let { empNo } = useParams();
    let [jobList, setJobList] = useState([]);

    let [eName, setEName] = useState("");
    let [job, setJob] = useState("");
    let [sal, setSal] = useState("");
    let [deptNo, setDeptNo] = useState("");

    useEffect(()=>{
        fetch(`http://localhost:3000/emp/job-list`)
            .then(res => res.json())
            .then(data => {
                setJobList(data.list);
            });

        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(data => {
                let info = data.info;
                setEName(info.ENAME);
                setJob(info.JOB);
                setSal(info.SAL);
                setDeptNo(info.DEPTNO);
            });
    }, [empNo]);

    const setters = {
        eName : setEName,
        job : setJob,
        sal : setSal,
        deptNo : setDeptNo
    };
    function handleChange(e){
        const {value, name} = e.target;
        setters[name](value);
    }

    return <>
        <div>
            사원번호 : {empNo}
        </div>
        <div>
            이름 :
            <input value={eName} name="eName" onChange={handleChange}></input>
        </div>
        <div>
            직급 :
            <select value={job} name="job" onChange={handleChange}>
                <option value="">:: 선택 ::</option>
                {jobList.map((item)=>{
                    return <option key={item} value={item}>{item}</option>
                })}
            </select>
        </div>
        <div>
            급여 :
            <input value={sal} name="sal" onChange={handleChange}></input>
        </div>
        <div>
            부서 :
            <input type="radio" value="10" name="deptNo" checked={deptNo == 10} onChange={handleChange} /> ACCOUNTING
            <input type="radio" value="20" name="deptNo" checked={deptNo == 20} onChange={handleChange} /> RESEARCH
            <input type="radio" value="30" name="deptNo" checked={deptNo == 30} onChange={handleChange} /> SALES
        </div>
        <button onClick={()=>{
            let param = {eName, job, sal, deptNo};
            console.log(param);
            fetch(`http://localhost:3000/emp/${empNo}`, {
                method : "PUT",
                headers : {"Content-type" : "application/json"},
                body : JSON.stringify(param)
            })
                .then(res => res.json())
                .then(data => {
                    alert("수정되었습니다.");
                    navigate(`/emp/view/${empNo}`);
                });
        }}>수정</button>
    </>
}

export default EmpEdit;
