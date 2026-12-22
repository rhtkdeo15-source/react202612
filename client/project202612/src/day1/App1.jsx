
function Header(){
    return (
        <>
            <h2>
                <a href="/" onClick={(e)=>{
                    e.preventDefault(); // 이거넣으면 페이지 이동 안됨 리엑트에서 굉장히 많이 쓰는거다!
                    alert("헤더!");
                }}>헤더~~~</a>
            </h2>
        </>
    )
}

function Content(props){
    console.log(props);
    return(
        <>
            <div>
                <a href="/" onClick={(e)=>{
                    e.preventDefault();
                    props.onAlert();
                }}>{props.txt}</a>
            </div>
        </>
    )
}

function SubContent(props){
    return(
        <>
            <div>
                {props.contents}
                <button onClick={(e)=>{
                    props.onText(props.contents);
                }}>클릭!</button>
            </div>
        </>
    )
}

function Footer(props){
    return(
        <>
            <h3>
                <a href="/" onClick={(e)=>{
                    e.preventDefault();
                    props.onTest(props.str);
                }}>{props.footerTxt}</a>
            </h3>
        </>
    )
}

function App(){  
    let str = "Hello React";
    function test(){
        alert("컨텐츠2");
    }
    return (
        <>
            <Header></Header>
           
            <Content txt="컨텐츠1 ~~!!" onAlert={()=>{
                alert("컨텐츠1");
            }}></Content>
            <Content txt="ㅋㅋㅋㅋㅋㅋ" onAlert={test}></Content>

            <hr></hr>
            
            <SubContent contents="리액트 재밌다~~" onText={(txt)=>{
                alert(txt + "\nㅋㅋㅋㅋㅋㅋㅋㅋ");
            }}></SubContent>
            <SubContent contents="진짜 재밋다~~" onText={(txt)=>{
                alert(txt + "\nㅎㅎㅎㅎㅎㅎㅎㅎ");
            }}></SubContent>
            
            <div>{ str }</div>
            <Footer footerTxt="푸터!" str="리액트 뭐임?" onTest={(str)=>{
                alert(str);
            }}></Footer>
            <Footer footerTxt="푸터!!" str="목 아프다.....?" onTest={(str)=>{
                alert(str);
            }}></Footer>
        </>
    )
}

export default App;