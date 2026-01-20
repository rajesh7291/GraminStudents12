const express=require('express');
const router=express.Router();

const studentControllers=require('../controllers/studentControllers');

router.post('/create',studentControllers.createStudent);
router.get('/',studentControllers.getStudents);
router.get('/:id',studentControllers.getStudentById);
router.put('/:id',studentControllers.updateStudent);
router.delete('/:id',studentControllers.deleteStudent);


module.exports=router;