package dinesh.com.example.Project1.Entity;


import lombok.Data;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;



@Document("student_profile")
@Data
public class StudentProfileEntity {


    private String studentId;
    private String fullName;
    private Long mobileNumber;
    private Date dateOfBirth;
    private String gender;
    private String keySkills;
    private String education;

}
