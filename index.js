require('dotenv').config();
const { createClient } = require("@libsql/client");

const db = createClient({
    url: process.env.TURSO_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
});

async function run() {
    console.log("🚀 ربات در حال اجراست...");
    // اینجا کد ربات روبیکا قرار می‌گیرد
    
    // تست اتصال به دیتابیس Turso
    try {
        await db.execute("SELECT 1");
        console.log("✅ اتصال به Turso با موفقیت برقرار شد!");
    } catch (e) {
        console.error("❌ خطا در دیتابیس:", e);
    }
}

run();
