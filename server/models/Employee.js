    const employeeSchema = new mongoose.Schema({
        
        //מידע נוסף על עובד

        },{timestamps:true});

        module.exports = mongoose.model('Employee', employeeSchema);
