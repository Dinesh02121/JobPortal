package dinesh.com.example.Project1.Repository;

import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface JobRepository extends MongoRepository<JobEntity,String> {

}
