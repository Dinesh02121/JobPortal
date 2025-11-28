package dinesh.com.example.Project1.controller;


import dinesh.com.example.Project1.Entity.AdminEntity;
import dinesh.com.example.Project1.Entity.RecruiterEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("admin")
public class AdminController {
    @Autowired
    private AdminService adminService;

    @PostMapping("/login")
    public String adminLogin(@RequestBody AdminEntity adminEntity){
        return adminService.adminLogin(adminEntity);

    }
    @GetMapping("/allStudent")
    public List<StudentEntity> getAllStudent(){
        return adminService.getAllStudent();
    }
    @DeleteMapping("/deleteStudent/{id}")
    public String deleteStudent(@PathVariable String id){
        return adminService.deleteStudent(id);
    }




}
