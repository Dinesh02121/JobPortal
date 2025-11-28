package dinesh.com.example.Project1.service;

import dinesh.com.example.Project1.Entity.AdminEntity;
import dinesh.com.example.Project1.Entity.RecruiterEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.Repository.RecuriterRepository;
import dinesh.com.example.Project1.Repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class AdminService {

    @Autowired
    private StudentRepository studentRepository;
    @Autowired
            private RecuriterRepository recuriterRepository;

    String adminEmail="infojobportal18@gmail.com";
    String adminPassword="adminUser@2025";

    public String adminLogin(AdminEntity adminEntity){
        String loginEmail= adminEntity.getEmail();
        String loginPassword=adminEntity.getPassword();

        if(!loginEmail.equals(adminEmail)){
            throw new RuntimeException("Enter Correct Email");
        }

        if(!adminPassword.equals(loginPassword)){
            throw  new RuntimeException("Enter Correct Password");
        }

        return "Login Successful";

    }

    public List<StudentEntity> getAllStudent(){

        return studentRepository.findAll();

    }

    public String deleteStudent(String id){
        if(studentRepository.findById(id).isEmpty()){
            throw new RuntimeException("Already Deleted ");
        }
        else {
            studentRepository.deleteById(id);
            return "Delete Successfully";
        }

    }
    public List<RecruiterEntity> getAllRecruiter(){
        return recuriterRepository.findAll();
    }

    public String deleteRecruiter(String id){
        if(recuriterRepository.findById(id).isEmpty()){
            throw new RuntimeException("Recruiter Not Found");
        }
        else{
            recuriterRepository.deleteById(id);
            return "Delete Successfully";
        }
    }

}
