package dinesh.com.example.Project1.Entity;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Data
@Document("school_data")
public class StudentEducationSchoolEntity {

    @Id
    private String id;
    @Field("studentId")
    private String studentId;
    private String schoolName;
    private String schoolState;
    private String board;
    private int passingYear;
    private int marks;
    private String classType;



}
