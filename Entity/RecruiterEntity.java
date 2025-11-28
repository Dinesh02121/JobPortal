package dinesh.com.example.Project1.Entity;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document("Recuriter_Detail")
@Data
public class RecruiterEntity {

    @Id
    private String id;
    private String companyName;
    private String email;
    private String jobType;
    private List<String> jobs=new ArrayList<>();
    private String password;


}
