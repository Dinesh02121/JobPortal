package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.UserEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository extends MongoRepository<UserEntity,Long> {
}
