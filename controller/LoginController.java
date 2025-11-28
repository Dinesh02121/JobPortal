package dinesh.com.example.Project1.controller;


import dinesh.com.example.Project1.Entity.LoginRequestEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("login")
public class LoginController {

    @Autowired
    private StudentService studentService;


    @PostMapping
    public StudentEntity studentLogin(@RequestBody LoginRequestEntity loginRequest){
        return studentService.studentLogin(loginRequest);
    }

}
