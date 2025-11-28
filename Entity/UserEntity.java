package dinesh.com.example.Project1.Entity;


import lombok.Data;
import org.springframework.data.mongodb.core.mapping.Document;
@Data

@Document("User_data")
public class UserEntity {
    private Long id;
    private String name;
    private String Roll_No;



}
