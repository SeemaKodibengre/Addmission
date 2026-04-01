const Program = require('../models/program');


const addProgram = async (req, res) => {
    try {
        const { programName,
            academicYear,
            courseType,
            entryType,
            totalSeats,
            quotas,
            filledSeats
        } = req.body;

if(!programName || !academicYear ){
    return res.status(400).json({ message: 'All required fields must be filled'});
}

const newProgram=await new Program({
            programName,
            academicYear,
            courseType,
            entryType,
            totalSeats,
            quotas,
            filledSeats
});
const savedProgram=await newProgram.save();


res.status(201).json({
    message:"Program saved successfully",
    data:savedProgram
});
    } catch (error) {
res.status(500).json({
    message:"Error saving program",
    error:error.message
});
    }
}

module.exports={addProgram};
