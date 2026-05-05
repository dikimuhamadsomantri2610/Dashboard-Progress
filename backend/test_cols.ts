import oracledb from "oracledb";
import dotenv from "dotenv";
dotenv.config();

if (process.env.ORACLE_CLIENT_DIR) {
  oracledb.initOracleClient({ libDir: process.env.ORACLE_CLIENT_DIR });
}

async function run() {
  const connection = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: `(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=${process.env.ORACLE_HOST})(PORT=${process.env.ORACLE_PORT}))(CONNECT_DATA=(SERVER=dedicated)(SERVICE_NAME=${process.env.ORACLE_SERVICE})))`,
  });
  
  const result = await connection.execute(
    `SELECT PICK_ZONE, PICK_LOCATION, ALLOC_QTY, CONFIRM_QTY FROM PTL_PICK_DETAIL WHERE ROWNUM <= 5`
  );
  console.log(result.rows);
  await connection.close();
}

run().catch(console.error);
