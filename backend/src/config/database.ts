import oracledb from "oracledb";
import dotenv from "dotenv";

dotenv.config();

// Gunakan Thick mode jika ORACLE_CLIENT_DIR tersedia di .env (misal untuk Oracle 11g)
if (process.env.ORACLE_CLIENT_DIR) {
  try {
    oracledb.initOracleClient({ libDir: process.env.ORACLE_CLIENT_DIR });
    console.log(`✅ Oracle Thick mode diaktifkan (Client: ${process.env.ORACLE_CLIENT_DIR})`);
  } catch (err) {
    console.error("❌ Gagal inisialisasi Oracle Thick mode:", err);
  }
} else {
  console.log("ℹ️ Menggunakan Oracle Thin mode (Membutuhkan Oracle 12c+)");
}

const dbConfig: oracledb.ConnectionAttributes = {
  user: process.env.ORACLE_USER,
  password: process.env.ORACLE_PASSWORD,
  connectString: `(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=${process.env.ORACLE_HOST})(PORT=${process.env.ORACLE_PORT}))(CONNECT_DATA=(SERVER=dedicated)(SERVICE_NAME=${process.env.ORACLE_SERVICE})))`,
};

/**
 * Ambil koneksi Oracle dari pool atau buat koneksi langsung.
 */
export async function getConnection(): Promise<oracledb.Connection> {
  const connection = await oracledb.getConnection(dbConfig);
  return connection;
}

/**
 * Inisialisasi connection pool Oracle (opsional, untuk performa lebih baik).
 */
export async function initPool(): Promise<void> {
  await oracledb.createPool({
    ...dbConfig,
    poolMin: 2,
    poolMax: 10,
    poolIncrement: 1,
    poolAlias: "default",
  });
  console.log("✅ Oracle connection pool initialized");
}

export default dbConfig;
