package dinesh.com.example.Project1.service;

import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.LoginRequestEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.Repository.JobRepository;
import dinesh.com.example.Project1.Repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private JobRepository jobRepository;
    @Autowired
    private JobService jobService;
    @Autowired
    private PasswordService passWordService;


    public String studentRegistration(StudentEntity studentEntity) {

        String email = studentEntity.getEmail();
        String username = studentEntity.getUsername();
        String password=studentEntity.getPassword();
        String message=passWordService.checkPassword(password);

        if (studentRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email Already Exist Try With Different Id");
        }
        if (studentRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("Try With Different Username ," + username + " Already Exist");
        }
        if(!message.equals("Strong Password")){
            throw new RuntimeException(message);
        }

        studentRepository.save(studentEntity);

        return "Created Successfully";
    }

    public StudentEntity studentLogin(LoginRequestEntity loginRequest) {
        StudentEntity student = studentRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid Email or Password"));


        if (!student.getPassword().equals(loginRequest.getPassword())) {
            throw new RuntimeException("Invalid Email or Password");
        }
        return student;
    }

    public Optional<StudentEntity> getStudent(String userName) {
        if (studentRepository.findByUsername(userName).isEmpty()) {
            throw new RuntimeException("Student Not Exist");
        }
        return studentRepository.findByUsername(userName);
    }

    public void deleteStudent(String userName) {
        if (studentRepository.findByUsername(userName).isEmpty()) {
            throw new RuntimeException("Student not exist");
        }
        studentRepository.deleteByUsername(userName);
    }


    public Long totalUser() {
        List<StudentEntity> allStudent = studentRepository.findAll();
        return (long) allStudent.size();
    }




    public List<String> jobAppliedByStudent(String username) {
        StudentEntity student = studentRepository.findByUsername(username).orElseThrow(
                () -> new RuntimeException("Student Not Exist with, " + username)
        );

        return student.getAppliedJob();

    }

    public List<JobEntity> jobAppliedName(String username) {
        List<JobEntity> jobName = new ArrayList<>();
        StudentEntity student = studentRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Not found"));
        List<String> list = student.getAppliedJob();

        for (String id : list) {
            jobName.add(jobService.findJob(id));

        }
        return jobName;

    }
}
