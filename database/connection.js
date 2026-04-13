import myslq from "mysql2/promise"
import env from "../config/env.js"

const pool = myslq.createPool(env.db);

console.log("Pool Mysql criado.");

export default pool;