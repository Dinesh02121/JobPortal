package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.StudentEducationInstituteEntity;
import dinesh.com.example.Project1.Entity.StudentEducationSchoolEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface EducationSchoolRepository extends MongoRepository<StudentEducationSchoolEntity,String> {
    List<StudentEducationSchoolEntity> findByStudentId(String studentId);

}
