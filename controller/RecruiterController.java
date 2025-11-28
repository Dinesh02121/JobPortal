package dinesh.com.example.Project1.controller;



import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.LoginRequestEntity;
import dinesh.com.example.Project1.Entity.RecruiterEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.service.RecruiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("recruiter")
public class RecruiterController {

    @Autowired
    private RecruiterService recuriterService;


    @PostMapping("newUser")
    public ResponseEntity<String> createNew(@RequestBody RecruiterEntity recuriterEntity){
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(recuriterService.newRecuriter(recuriterEntity));
    }

    @GetMapping("/{id}")
    public Optional<RecruiterEntity> getById(@PathVariable String id){
        return recuriterService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void Delete(@PathVariable String id){
        recuriterService.DeleteById(id);
    }

    @GetMapping("/find/all")
    public List<RecruiterEntity> getALlRecruiter(){
        return recuriterService.getAllRecruiter();
    }

    @PostMapping("/postJob")
    public String postJob(@RequestBody JobEntity jobEntity){
        recuriterService.postJob(jobEntity);
        return "Job Posted Successfully";
    }

    @GetMapping("/jobPosted/{recruiterId}")
    public List<String> jobPostedByRecruiter(@PathVariable String recruiterId){
        return recuriterService.totalJobPosted(recruiterId);
    }

    @PostMapping("/login")
    public RecruiterEntity recruiterLogin(@RequestBody LoginRequestEntity loginRequest){
        return recuriterService.recruiterLogin(loginRequest);
    }





}
