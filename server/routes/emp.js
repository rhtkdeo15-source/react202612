const express = require('express');
const router = express.Router();


let connection;
router.setConnection = (conn) => {
    connection = conn;
};


router.get(`/`, async (req, res) => {
    // const { } = req.query;

    try {
        const query = `SELECT * FROM EMP`;
        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name)
        const rows = result.rows.map(row => {
            const obj = {};
            columnNames.forEach((columnName, idx) => {
                obj[columnName] = row[idx]
            });
            return obj;
        })

        res.json({
            success: true,
            list: rows
        });


    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});


router.get(`/:empNo`, async (req, res) => {
    const { empNo } = req.params;

    console.log("single");
    try {
        const query = `SELECT * FROM EMP WHERE EMPNO = ${empNo}`;
        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name)
        const rows = result.rows.map(row => {
            const obj = {};
            columnNames.forEach((columnName, idx) => {
                obj[columnName] = row[idx]
            });
            return obj;
        })

        res.json({
            success: true,
            info: rows[0]
        });


    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});


router.delete("/:empNo", async function (req, res) {
    const { empNo } = req.params;
    console.log("테스트:" + empNo);

    try {
        const query = `DELETE FROM EMP WHERE EMPNO = ${empNo}`;
        const result = await connection.execute(query);
        //console.log(result);
        if(result.rowsAffected == 1){
            res.json({
                success: true
            });
        }else{
            res.json({
                success: false
            });
        }
        
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

module.exports = router;