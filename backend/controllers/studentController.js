import Student from "../models/Student.js";

const createStudent = async (req, res) => {
    try {
        const {name, rollNo, stdClass, section, contactDetails} = req.body;
        const studentExists = await Student.findOne({rollNo : rollNo});
        if(studentExists) return res.status(400).json({"message" : "Roll number already exists"});
        const newStudent = await Student.create({
            name : name,
            rollNo : rollNo,
            stdClass : stdClass,
            section : section,
            contactDetails : contactDetails
        })
        return res.status(201).json({"message" : "student created successfully"})
    } catch (error) {
        return res.status(500).json({"message" : error})
    }
}

const updateStudent = async (req, res) => {
    try {
        const { originalRollNo, rollNo, name, stdClass, section, contactDetails } = req.body;
        const student = await Student.findOne({ rollNo: originalRollNo });
        if (!student) {
            return res.status(404).json({ "message": "Student doesn't exist" });
        }
        if (rollNo !== originalRollNo) {
            const duplicateCheck = await Student.findOne({ rollNo: rollNo });
            if (duplicateCheck) {
                return res.status(400).json({ "message": `Roll No ${rollNo} is already taken` });
            }
        }
        await Student.updateOne(
            { rollNo: originalRollNo }, 
            { name, rollNo, stdClass, section, contactDetails }
        );
        return res.status(200).json({ "message": "Student successfully updated" });
    } catch (error) {
        return res.status(500).json({ "message": error.message });
    }
}

const deleteStudent = async(req, res) => {
    try {
        const {name, rollNo, stdClass, section, contactDetails} = req.body;
        const studentExists = await Student.findOne({rollNo : rollNo});
        if(!studentExists) return res.status(400).json({"message" : "student doesn't exist"});
        await Student.deleteOne({
            rollNo : rollNo
        })
        return res.status(200).json({"message" : "student deleted successfully"})
    } catch (error) {
        return res.status(500).json({"message" : error})
    }
}

const searchStudent = async (req, res) => {
    try {
        const {term, sortBy} = req.query;
        // console.log("search data : ", {name, rollNo});
        let QueryObj = {};
        if(term){
            const orConditions = [
                {name : new RegExp(term, "i")}
            ];
            if(!isNaN(term)){
                orConditions.push({stdClass : Number(term)})
                orConditions.push({rollNo : Number(term)})
            }
            QueryObj = {$or : orConditions}
        }
        let sortOptions = {rollNo : 1};
        if(sortBy === "class"){
            sortOptions = {stdClass : 1, section : 1};
        }else if(sortBy === "date"){
            sortOptions = {createdAt : -1};
        }
        const data = await Student.find(QueryObj).sort(sortOptions);
        if(!data.length) return res.status(404).json({"message" : "no student found"});
        return res.status(200).json({"data" : data});
    } catch (error) {
        return res.status(500).json({"message" : error})
    }
}

export {createStudent, updateStudent, deleteStudent, searchStudent}