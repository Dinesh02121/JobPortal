package dinesh.com.example.Project1.controller;

import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.LoginRequestEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/student")
public class StudentController {
    @Autowired
    private StudentService studentService;


    @PostMapping("/newUser")
    public ResponseEntity<String> studentRegistration(@RequestBody StudentEntity studentEntity){
        String message=studentService.studentRegistration(studentEntity);
        return ResponseEntity.status(HttpStatus.CREATED).body(message);
    }

    @GetMapping("/{username}")
    public ResponseEntity<Optional<StudentEntity>> getStudent(@PathVariable String username){
        Optional<StudentEntity> studentData=studentService.getStudent(username);
        return new ResponseEntity<>(studentData,HttpStatus.FOUND);
    }

    @DeleteMapping("/{username}")
    public String deleteStudent(@PathVariable String username){
        studentService.deleteStudent(username);
        return "Delete Successfully";
    }


    @GetMapping("/total")
    public Long totalStudent(){
        return studentService.totalUser();
    }



    @PostMapping("/login")
    public StudentEntity studentLogin(@RequestBody LoginRequestEntity loginRequest){
        return studentService.studentLogin(loginRequest);
    }

    @GetMapping("/jobApplied/{username}")
    public List<String> getAppliedJob(@PathVariable String username){
        return studentService.jobAppliedByStudent(username);
    }

    @GetMapping("/jobName/{username}")
    public List<JobEntity> jobApplied(@PathVariable String username){
        return studentService.jobAppliedName(username);
    }



}
