package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.StudentProfileEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StudentProfileRepository extends MongoRepository<StudentProfileEntity,String> {

}
