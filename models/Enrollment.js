module.exports = (sequelize, DataTypes) => {
  const Enrollment = sequelize.define("Enrollment", {
    enrollment_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });
  Enrollment.associate = (models) => {
    Enrollment.belongsTo(models.Student);
    Enrollment.belongsTo(models.Course);
  };

  return Enrollment;
};
