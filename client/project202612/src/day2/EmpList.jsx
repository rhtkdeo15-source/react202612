import { useEffect, useState } from "react";
import "../app.css"
import { useNavigate } from "react-router-dom";

export default function EmpList(){

    let [list, setList] = useState([]);
    const navigate = useNavigate();

    function getUserList(){
        fetch(`http://localhost:3000/emp`)
            .then(res => res.json())
            .then(json => {
                console.log(json)
                setList(json.list);
            });
    }

    useEffect(() => {
        getUserList();
    },[]);

    const handleRemove = (empNo) => {
        fetch(`http://localhost:3000/emp/${empNo}`,{
            method:"delete"
        }).then(res => res.json())
            .then(json => {
                console.log(json)
                getUserList();

            });
    };

    return (
        <>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th>사번</th>
                            <th>이름</th>
                            <th>직급</th>
                            <th>급여</th>
                            <th>삭제</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((item) => (
                            <tr key={item.EMPNO}>
                                <td>{item.EMPNO}</td>
                                <td>
                                    <a href="/" 
                                        onClick={(e) => {
                                            e.preventDefault();
                                            navigate(`/emp/view/${item.EMPNO}`);
                                        }}>
                                        {item.ENAME}
                                    </a>
                                </td>
                                <td>{item.JOB}</td>
                                <td>{item.SAL}</td>
                                <td>
                                    <button onClick={() => handleRemove(item.EMPNO)}>삭제</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
        </>
    );
}