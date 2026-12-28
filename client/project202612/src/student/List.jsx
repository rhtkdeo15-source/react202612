import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from 'jwt-decode';

function List(){
    const token = localStorage.getItem("token"); // 로컬 스토리지에서 토큰 꺼내기
    const dToken = jwtDecode(token); // 디코딩
    console.log(dToken); // 데이터 확인

    const navigate = useNavigate();
    const [list, setList] = useState([]);

    function getStudentList(){
        fetch(`http://localhost:3000/stu`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setList(data.list);
            });
    }
    
    useEffect(()=>{
        getStudentList();
    }, [])
    return <>
        <ul>
            {list.map(item => {
                return <li> 학번 : {item.STUNO} / 
                            <a href="/" onClick={(e)=>{
                                e.preventDefault();
                                navigate(`/stu/view/${item.STUNO}`);
                            }}>이름 : {item.NAME} </a>
                        </li>
            })}
        </ul>
        <div>
            { dToken.status == "A" && <button onClick={()=>{
                navigate("/stu/add");
            }}>추가</button>}
        </div>
    </>
}

export default List;