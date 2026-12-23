const express = require('express');
const cors = require('cors');
const path = require('path');
// const oracledb = require('oracledb');
const db = require("./db");
// var QRCode = require('qrcode')
// var cron = require("node-cron");

const empRouter = require("./routes/emp");


const app = express();
app.use(cors());

app.use(express.json())

// ejs 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '.')); // .은 경로


// 엔드포인트
// app.get('/qrcode', async (req, res) => {
//     let qrCode = await QRCode.toDataURL('http://www.naver.com');
//     res.send(`<img src="${qrCode}" />`);

// });

// cron.schedule("0 9 * * 1-5", () => {
//     console.log("반복~~~~~~~~");
//     console.log(new Date().toLocaleTimeString());
// });



let connection;


async function startServer() {
    // 서버 시작

    await db.init();
    connection = await db.getConnection();

    empRouter.setConnection(connection);

    // studentRouter.setConnection(connection);
    // professorRouter.setConnection(connection);
    // userRouter.setConnection(connection);
    // excelRouter.setConnection(connection);

    app.use("/emp", empRouter);

    // app.use("/student", studentRouter);
    // app.use("/professor", professorRouter);
    // app.use("/user", userRouter);
    // app.use("/excel", excelRouter);

    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}


startServer();