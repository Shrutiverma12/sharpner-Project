import Students from './students.js';
import IdentityCard from './identityCard.js';
import Department from './department.js';

//one to one

Students.hasOne(IdentityCard);
IdentityCard.hasOne(Students);

Department.hasMany(Students);
Students.belongsTo(Department);

export { Students, IdentityCard, Department };
