package dinesh.com.example.Project1.Entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Data
@Document("Student_data")
public class StudentEntity {

   @Id
   private String id;
   private String name;
   private String email;
   private String username;
   private List<String> appliedJob=new ArrayList<>();

   private Long mobileNumber;
   private String password;


}
