package dinesh.com.example.Project1.controller;

import dinesh.com.example.Project1.Entity.StudentEducationInstituteEntity;
import dinesh.com.example.Project1.Entity.StudentEducationSchoolEntity;
import dinesh.com.example.Project1.Entity.StudentProfileEntity;
import dinesh.com.example.Project1.service.StudentProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("studentProfile")
public class StudentProfileController {
    @Autowired
    StudentProfileService studentProfileService;

    @PostMapping("/save/{username}")
    public StudentProfileEntity saveStudent
            (@PathVariable String username, @RequestBody StudentProfileEntity studentProfileEntity){
        return studentProfileService.saveProfile(username, studentProfileEntity);
    }

    // SAVE SCHOOL EDUCATION (10th/12th)
    @PostMapping("/educationSchool/save/{username}")
    public StudentEducationSchoolEntity saveSchoolEducation(
            @PathVariable String username,
            @RequestBody StudentEducationSchoolEntity studentEducationSchoolEntity){
        return studentProfileService.saveEducationSchool(username, studentEducationSchoolEntity);
    }

    // GET SCHOOL EDUCATION (10th/12th)
    @GetMapping("/educationSchool/get/{username}")
    public List<StudentEducationSchoolEntity> getSchoolEducation(@PathVariable String username){
        return studentProfileService.getEducationSchool(username);
    }

    // SAVE COLLEGE/INSTITUTE EDUCATION
    @PostMapping("/educationCollege/save/{username}")
    public StudentEducationInstituteEntity saveCollegeEducation(
            @PathVariable String username,
            @RequestBody StudentEducationInstituteEntity studentEducationInstituteEntity){
        return studentProfileService.saveEducationInstitute(username, studentEducationInstituteEntity);
    }

    // GET COLLEGE/INSTITUTE EDUCATION
    @GetMapping("/educationCollege/get/{username}")
    public List<StudentEducationInstituteEntity> getCollegeEducation(@PathVariable String username){
        return studentProfileService.getEducationInstitute(username);
    }
}