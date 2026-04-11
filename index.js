// TODO : REQUIRE ALL REQUIREMTNTS PACKAGES 
const fileSystem = require("fs")
const pathFiles = require("path")
const express = require("express")
// TODO : MAIN SERVER 
const server = express()
server.use(express.json())
// TODO : NEW USER API 
server.post("/user",(req,res)=>{
    try {
        const {id,name,age,email}= req.body
        const pathUserFile= pathFiles.join(__dirname,"users.json")
        const userData= fileSystem.readFileSync(pathUserFile,{encoding:"utf-8"})
        const users = JSON.parse(userData)
        const findEmail= users.find((data)=>{
            return data.email === email
        })
        if(findEmail){
            return res.status(409).json({errorMessage : "âŒemail is invalid !"})
        }
        users.push({id,name,age,email})
        fileSystem.writeFile(pathUserFile,JSON.stringify(users,null),(err)=>{
            if(err){
                return res.status(500).json({errorMessage:`âŒ ${err}`})
            }else{
                  return res.status(200).json({message : "âœ… user has been ctraed sccuessfully ",userData : users})
            }
        })

    } catch (error) {
        return res.status(500).json({errorMessage:`âŒ ${error}`})
    }
})
// TODO : GET ALL USERS API 
server.get("/user",(req,res)=>{
    try {
                const pathUserFile= pathFiles.join(__dirname,"users.json")
        const userData= fileSystem.readFileSync(pathUserFile,{encoding:"utf-8"})
        const users = JSON.parse(userData)
        return res.status(200).json({userData : users})
    } catch (error) {
                return res.status(500).json({errorMessage:`âŒ ${error}`})

    }
})
// TODO : GET USER BY ID API 
server.get("/user/:id",(req,res)=>{
    try {
        const id = Number(req.params.id)
        const pathUserFile= pathFiles.join(__dirname,"users.json")
        const userData= fileSystem.readFileSync(pathUserFile,{encoding:"utf-8"})
        const users = JSON.parse(userData)
        const findUsre = users.filter((data)=>{
            return data.id === id
        })
        return res.status(200).json({userData : findUsre})
    } catch (error) {
                return res.status(500).json({errorMessage:`âŒ ${error}`})

    }
})
// TODO : UPDATE USER DATA 
server.put("/user/:id",(req,res)=>{
try {
    const id = Number(req.params.id)
    const {name,age,email}= req.body
    const pathUserFile= pathFiles.join(__dirname,"users.json")
    const userData= fileSystem.readFileSync(pathUserFile,{encoding:"utf-8"})
    const users = JSON.parse(userData)
    const findINdexOfUser = users.findIndex((data)=>{
        return data.id === id
    })
    if(findINdexOfUser === -1){
        return res.status(404).json({errorMessage:"❌ user not found !"})
    }
    if(name){
        users[findINdexOfUser].name = name 
    }
    if(age){
        users[findINdexOfUser].age = age 
    }
    if(email){
        users[findINdexOfUser].email = email 
    }
    fileSystem.writeFile(pathUserFile,JSON.stringify(users,null),(err)=>{
        if(err){
        return res.status(500).json({errorMessage:"❌ something has wrong !"})
        }
        else{
        return res.status(200).json({message : "✅ user has been updated sccuessfully ",userData : users[0]})

        }
    })   

} catch (error) {
return res.status(500).json({errorMessage:`❌ ${error}`})
}
})
// TODO : DELETE USER DATA API 
server.delete("/user/:id",(req,res)=>{
    try {
    const id = Number(req.params.id)
    const pathUserFile= pathFiles.join(__dirname,"users.json")
    const userData= fileSystem.readFileSync(pathUserFile,{encoding:"utf-8"})
    const users = JSON.parse(userData)
    const findINdexOfUser = users.findIndex((data)=>{
        return data.id === id
    })
    if(findINdexOfUser === -1){
        return res.status(404).json({errorMessage:"❌ user not found !"})
    }
    const delelteUser= users.splice(findINdexOfUser,1)
    fileSystem.writeFile(pathUserFile,JSON.stringify(users,null),(err)=>{
        if(err){
        return res.status(500).json({errorMessage:"❌ something has wrong !"})
        }
        else{
        return res.status(200).json({message : "❌ user has been deleted sccuessfully ",userData : delelteUser[0]})

        }
    }) 
    } catch (error) {
    return res.status(500).json({errorMessage:`❌ ${error}`})

    }
})
// TODO : GET USER BY NAME API 
server.get("/user", (req, res) => {
    try {
        const name = req.query.name;

        if (!name) {
            return res.status(400).json({ message: "name query is required" });
        }

        const pathUserFile = pathFiles.join(__dirname, "users.json");
        const userData = fileSystem.readFileSync(pathUserFile, "utf-8");
        const users = JSON.parse(userData);

        const findUser = users.filter((data) =>
            data.name.trim().toLowerCase() === name.trim().toLowerCase()
        );

        if (!findUser) {
            return res.status(404).json({ errorMessage: "❌ user not found !" });
        }

        return res.status(200).json({ userData: findUser[0] });

    } catch (error) {
        return res.status(500).json({ errorMessage: `❌ ${error}` });
    }
});
// TODO : FILTER USERS BY MIN AGE API
server.get("/user/filter", (req, res) => {
    try {
        const minAge = Number(req.query.minAge);

        if (!minAge && minAge !== 0) {
            return res.status(400).json({
                message: "❌ minAge query is required"
            });
        }

        const pathUserFile = pathFiles.join(__dirname, "users.json");
        const userData = fileSystem.readFileSync(pathUserFile, "utf-8");
        const users = JSON.parse(userData);

        const filteredUsers = users.filter((user) => {
            return user.age >= minAge;
        });

        return res.status(200).json({
            count: filteredUsers.length,
            users: filteredUsers
        });

    } catch (error) {
        return res.status(500).json({
            errorMessage: `❌ ${error}`
        });
    }
});
// TODO : LEISTEN SERVER 
const PORT =  4000
server.listen(PORT,()=>{
    console.log(`✅ SERVER IS RUNNING ON http://localhost:${PORT}/user`)
})
