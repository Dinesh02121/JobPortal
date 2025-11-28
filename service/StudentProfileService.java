package dinesh.com.example.Project1.service;


import dinesh.com.example.Project1.Entity.StudentEducationInstituteEntity;
import dinesh.com.example.Project1.Entity.StudentEducationSchoolEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.Entity.StudentProfileEntity;
import dinesh.com.example.Project1.Repository.EducationCollegeRepository;
import dinesh.com.example.Project1.Repository.EducationSchoolRepository;
import dinesh.com.example.Project1.Repository.StudentProfileRepository;
import dinesh.com.example.Project1.Repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class StudentProfileService {
    @Autowired
    StudentRepository studentRepository;
    @Autowired
    StudentProfileRepository studentProfileRepository;
    @Autowired
    private EducationCollegeRepository educationInstituteRepository;

    @Autowired
    private EducationSchoolRepository educationSchoolRepository;



    public StudentProfileEntity saveProfile(String username, StudentProfileEntity studentProfileEntity){
        StudentEntity student=studentRepository.findByUsername(username)
                .orElseThrow(()-> new RuntimeException("Not Found Any Student with "+ username));

        String id=student.getId();

        studentProfileEntity.setStudentId(id);

        return studentProfileRepository.save(studentProfileEntity);
    }

        public StudentEducationSchoolEntity saveEducationSchool(String username, StudentEducationSchoolEntity entity) {
            entity.setStudentId(username);
            entity.setId(null);

            System.out.println("Saving school education for: " + username);
            StudentEducationSchoolEntity saved = educationSchoolRepository.save(entity);
            System.out.println("Saved with ID: " + saved.getId());

            return saved;
        }

        public List<StudentEducationSchoolEntity> getEducationSchool(String username) {
            System.out.println("Getting school education for: " + username);
            List<StudentEducationSchoolEntity> results = educationSchoolRepository.findByStudentId(username);
            System.out.println("Found " + results.size() + " records");
            return results;
        }


        public StudentEducationInstituteEntity saveEducationInstitute(String username, StudentEducationInstituteEntity entity) {
            entity.setStudentId(username);
            entity.setId(null);

            System.out.println("Saving college education for: " + username);
            StudentEducationInstituteEntity saved = educationInstituteRepository.save(entity);
            System.out.println("Saved with ID: " + saved.getId());

            return saved;
        }


        public List<StudentEducationInstituteEntity> getEducationInstitute(String username) {
            System.out.println("Getting college education for: " + username);
            List<StudentEducationInstituteEntity> results = educationInstituteRepository.findByStudentId(username);
            System.out.println("Found " + results.size() + " records");
            return results;
        }
    }
