package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.RecruiterEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface RecuriterRepository extends MongoRepository<RecruiterEntity,String> {
    Optional<RecruiterEntity> findByEmail(String email);

}
