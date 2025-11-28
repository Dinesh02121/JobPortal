package dinesh.com.example.Project1.controller;

import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.service.JobService;
import dinesh.com.example.Project1.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/job")
public class JobController {
    @Autowired
    private JobService jobService;



    @PostMapping("/{jobId}/{username}/apply")
    public ResponseEntity<String> applyforJob(@PathVariable String jobId,@PathVariable String username){

        String message=jobService.applyForJob(jobId,username);
        return ResponseEntity.ok(message);
    }

    @GetMapping("/{jobId}")
    public JobEntity getJob(@PathVariable String jobId){
        return jobService.findJob(jobId);

    }

    @DeleteMapping("/{jobId}")
    public String deleteJob(@PathVariable String jobId){
        return jobService.deleteJob(jobId);
    }

    @GetMapping("/all")
    public List<JobEntity> getAllJob(){
        return jobService.allJob();

    }












}
