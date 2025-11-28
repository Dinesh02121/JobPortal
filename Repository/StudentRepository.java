package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.StudentEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface StudentRepository extends MongoRepository<StudentEntity,String > {
    Optional<StudentEntity> findByEmail(String email);
    Optional<StudentEntity> findByUsername(String username);
    void deleteByUsername(String username);
}
