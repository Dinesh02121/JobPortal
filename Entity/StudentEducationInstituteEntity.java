package dinesh.com.example.Project1.Entity;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Data
@Document("Institute_data")

public class StudentEducationInstituteEntity {


    @Id
    private String id;
    @Field("studentId")
    private String studentId;
    private String instituteName;
    private String instituteState;
    private String course;
    private String specialization;
    private String courseType;
    private int startYear;
    private int endYear;
    private int percentage;



}
