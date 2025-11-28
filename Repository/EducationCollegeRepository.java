package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.StudentEducationInstituteEntity;
import java.util.*;
import dinesh.com.example.Project1.Entity.StudentEducationSchoolEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EducationCollegeRepository extends MongoRepository<StudentEducationInstituteEntity,String> {
    List<StudentEducationInstituteEntity> findByStudentId(String studentId);

}
