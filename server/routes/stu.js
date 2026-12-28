const express = require('express');
const router = express.Router();
const jwtAuthentication = require("../middleware/jwt");
const limiter = require("../middleware/rate-limit");


let connection;
router.setConnection = (conn) => {
    connection = conn;
}

// 전체 목록
router.get("/", async (req, res) => {
    const { } = req.query;
    try {
        let query = `SELECT * FROM STU`;
        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name);
        // 쿼리 결과를 JSON 형태로 변환
        const rows = result.rows.map(row => {
            // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
            const obj = {};
            columnNames.forEach((columnName, index) => {
                obj[columnName] = row[index];
            });
            return obj;
        });

        res.json({
            list : rows,
            success : true
        })
    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})
// 특정 데이터 조회( stuNo 학번 학생 조회 )
router.get("/:stuNo", async (req, res) => {
    const { stuNo } = req.params;
    try {
        let query = `SELECT * FROM STU WHERE STUNO = ${stuNo}`;
        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name);
        // 쿼리 결과를 JSON 형태로 변환
        const rows = result.rows.map(row => {
            // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
            const obj = {};
            columnNames.forEach((columnName, index) => {
                obj[columnName] = row[index];
            });
            return obj;
        });
        let success = true;
        if(rows.length < 1){
            success = false;
        }

        res.json({
            info : rows[0],
            success
        })
    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})

// 학생 삽입
router.post("/", limiter(3, 60000), async (req, res) => {
    const {stuNo, name, id, grade} = req.body;
    try {
        await connection.execute(
            `INSERT INTO STU(STUNO, NAME, ID, GRADE) VALUES(:stuNo, :name, :id, :grade)`, 
            [ stuNo, name, id, grade ], 
            { autoCommit : true }
        )

        res.json({
            message : "추가되었습니다.",
            success : true
        });
    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ message : "에러가 발생했습니다.", success: false });
    }
})
// 학생 정보 수정
router.put("/:stuNo", async (req, res) => {
    const { stuNo } = req.params;
    const { name, id, grade } = req.body;
    try {
        await connection.execute(
            `UPDATE STU SET NAME = :name, ID = :id, GRADE = :grade WHERE STUNO = :stuNo`,
            [ name, id, grade, stuNo ],
            { autoCommit : true }
        );
        res.json({
            message : "수정되었습니다.",
            success : true
        });
    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ message : "에러가 발생했습니다.", success: false });
    }
})
// 학생 삭제
router.delete("/:stuNo", jwtAuthentication, async (req, res) => {
    const { stuNo } = req.params;
    try {
        await connection.execute(
            `DELETE FROM STU WHERE STUNO = :stuNo`, 
            [stuNo], 
            { autoCommit : true }
        );

        res.json({
            success : true
        });
    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})

module.exports = router;