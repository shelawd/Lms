const { Client } = require("pg");

const client = new Client({
  host: "31.97.108.25",
  port: 5432,
  user: "shela_user",
  password: "celacantik",
  database: "db_shela",
});

async function testConnection() {
  try {
    await client.connect();
    console.log("✅ Database connected successfully!");
  } catch (err) {
    console.error("❌ Failed to connect:", err.message);
  } finally {
    await client.end();
  }
}

testConnection();
