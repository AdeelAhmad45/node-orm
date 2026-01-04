 require("dotenv/config")
const db = require("./db")
const { userTable } = require("./drizzle/schema")

async function getAllUsers() {
    const users = await db.select().from(userTable);
    console.log(`User in DB`, users);
    return users;
    
}

async function createUser({ id, name, email }){
    await db.insert(userTable).values({
        id,
        name,
        email 
    });
}

getAllUsers();
// createUser({ id: 1, name: "Adeel", email: "ahmadadeel1408@gmail.com"});
// createUser({ id: 2, name: "Addy", email: "addy@gmail.com"});
