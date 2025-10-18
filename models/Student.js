module.exports = (sequelize, DataType) => {
    const Student = sequelize.define("Student", {
        fullname: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,

        },
    }};

    Student.associate = (models) => {
        Student.hasmany(models.Enrollment);
    };
    return Students;

