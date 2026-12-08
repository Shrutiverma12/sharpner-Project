import Students from './students.js';
import IdentityCard from './identityCard.js';
import Department from './department.js';
import Courses from './courses.js';
import StudentCourses from './studentCourses.js';
import User from './users.js';
import Booking from './booking.js';
import Buses from './buses.js';

//one to one
Students.hasOne(IdentityCard);
IdentityCard.hasOne(Students);

//one to many
Department.hasMany(Students);
Students.belongsTo(Department);

User.hasMany(Booking);
Booking.belongsTo(User);

Buses.hasMany(Booking);
Booking.belongsTo(Buses);

//many to many
Students.belongsToMany(Courses, { through: StudentCourses });
Courses.belongsToMany(Students, { through: StudentCourses });

export {
  Students,
  IdentityCard,
  Department,
  Courses,
  StudentCourses,
  Booking,
  User,
  Buses,
};
