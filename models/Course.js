module.exports = (sequelize, DataType) => {
  const Course = sequelize.define("Course", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    units: {
      type: DataType.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
      },
    },
  });

  Course.associate = (models) => {
    Course.hasmany(models.Enrollment);
  };

  return Course;
};
