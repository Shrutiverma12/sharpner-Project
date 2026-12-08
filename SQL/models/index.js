import Students from './students.js';
import IdentityCard from './identityCard.js';
import Department from './department.js';
import Courses from './courses.js';
import StudentCourses from './studentCourses.js';

//one to one
Students.hasOne(IdentityCard);
IdentityCard.hasOne(Students);

//one to many
Department.hasMany(Students);
Students.belongsTo(Department);

//many to many
Students.belongsToMany(Courses, { through: StudentCourses });
Courses.belongsToMany(Students, { through: StudentCourses });

export { Students, IdentityCard, Department, Courses, StudentCourses };
