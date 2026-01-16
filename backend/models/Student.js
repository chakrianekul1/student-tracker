import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    rollNo : {
        type : Number,
        required : true,
        unique : true
    },
    stdClass : {
        type : Number,
        required : true
    },
    section : {
        type : String,
        required : true
    },
    contactDetails : {
        type : String,
        required : true
    }
}, {
    timestamps : true
});

const Student = mongoose.model("Student", studentSchema);
export default Student;