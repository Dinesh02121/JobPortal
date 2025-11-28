package dinesh.com.example.Project1.Entity;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document("Job_Data")
@Data
public class JobEntity {

    @Id
    private String jobId;
    private String jobTitle;
    private String description;
    private String recruiterId;
    private List<String> appliedStudent=new ArrayList<>();
    private String jobLocation;
    private Long Salary;





}
