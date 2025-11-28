package dinesh.com.example.Project1.service;


import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.LoginRequestEntity;
import dinesh.com.example.Project1.Entity.RecruiterEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.Repository.JobRepository;
import dinesh.com.example.Project1.Repository.RecuriterRepository;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class RecruiterService {
    @Autowired
    private RecuriterRepository recuriterRepository;
    @Autowired
    private JobRepository jobRepository;


    public String newRecuriter(RecruiterEntity recuriterEntity){
        Optional<RecruiterEntity> email=recuriterRepository.findByEmail(recuriterEntity.getEmail());
        if(email.isPresent()){
            throw new RuntimeException("Email Already Exist try with Different Email Id");
        }
        recuriterRepository.save(recuriterEntity);
        return "Created Successfully";

    }

    public Optional<RecruiterEntity> findById(String id){
        if(recuriterRepository.findById(id).isEmpty()){
            throw new RuntimeException("Recruiter with"+ id + "Not Exist");
        }
        return recuriterRepository.findById(id);
    }

    public void DeleteById(String id){
        if(recuriterRepository.findById(id).isEmpty()){
            throw new RuntimeException("Recruiter with"+ id + "Not Exist");
        }
        recuriterRepository.deleteById(id);
    }

    public void postJob(JobEntity jobEntity) {
        String recruiterId = jobEntity.getRecruiterId();

        RecruiterEntity recruiterEntity = recuriterRepository.findById(recruiterId)
                .orElseThrow(() -> new RuntimeException("Recruiter not found, Please register first."));


        if (jobEntity.getJobId() == null || jobEntity.getJobId().isEmpty()) {
            jobEntity.setJobId(UUID.randomUUID().toString());
        }

        jobRepository.save(jobEntity);

        recruiterEntity.getJobs().add(jobEntity.getJobId());

        recuriterRepository.save(recruiterEntity);
    }

    public List<String> totalJobPosted(String recruiterId){
        RecruiterEntity recruiterEntity=recuriterRepository.findById(recruiterId).orElseThrow(
                ()->new RuntimeException("Recruiter Not found , Register Yourself First")
        );
        return recruiterEntity.getJobs();
    }


    public List<RecruiterEntity> getAllRecruiter(){
        if(recuriterRepository.findAll().isEmpty()){
            throw new RuntimeException("No Recruiter Register Yet");
        }
        return recuriterRepository.findAll();
    }

    public RecruiterEntity recruiterLogin(LoginRequestEntity loginRequest){

        RecruiterEntity recruiter = recuriterRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid Email or Password"));


        if (!recruiter.getPassword().equals(loginRequest.getPassword())) {
            throw new RuntimeException("Invalid Email or Password");
        }
        return recruiter;
    }

}
