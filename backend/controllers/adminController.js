import Admin from "../models/Admin.js";

const createAdmin = async (req, res) => {
    try {
        const {name, userName, email, password} = req.body;
        const userExists = await Admin.findOne({
            $or : [{userName : userName}, {email : email}]
        })
        if(userExists) return res.status(400).json({"message" : "admin already exists"})
        const newAdmin = await Admin.create({
            name : name,
            userName : userName,
            email : email,
            password : password
        })
        return res.status(201).json({"message" : "admin created successfully"})
    } catch (error) {
        return res.status(500).json({"message" : error})
    }
}

const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        if(!email) return res.status(400).json({"message" : "missing credentials"});
        const adminExists = await Admin.findOne({
            $or: [{ email: email }, { userName: email }]
        });
        if(!adminExists) return res.status(400).json({"message" : "user doesn't exist"});
        const passwordMatches = await adminExists.matchPassword(password);
        if(!passwordMatches) return res.status(400).json({"message" : "wrong password"});
        return res.status(200).json({
            "message" : "successfully logged in",
            "name" : adminExists.userName
        })
    } catch (error) {
        return res.status(500).json({"message" : error.message});
    }
}

export {createAdmin, login}