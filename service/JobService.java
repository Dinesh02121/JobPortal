package dinesh.com.example.Project1.service;

import dinesh.com.example.Project1.Entity.JobEntity;
import dinesh.com.example.Project1.Entity.RecruiterEntity;
import dinesh.com.example.Project1.Entity.StudentEntity;
import dinesh.com.example.Project1.Repository.JobRepository;
import dinesh.com.example.Project1.Repository.RecuriterRepository;
import dinesh.com.example.Project1.Repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
public class JobService {
    @Autowired
    private JobRepository jobRepository;
    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private EmailService emailService;
    @Autowired
    private RecuriterRepository recuriterRepository;



    public String applyForJob(String jobId,String username){
        JobEntity job=jobRepository.findById(jobId).
                orElseThrow(()->new RuntimeException("No Job Found With " + jobId +" Check Again "));

        StudentEntity student=studentRepository.findByUsername(username).orElseThrow(
                ()->new RuntimeException("Student with " + username +" not fount ,Please Check username Again !")
        );







        if(!job.getAppliedStudent().contains(student.getId())){
            job.getAppliedStudent().add(student.getId());
            jobRepository.save(job);
            student.getAppliedJob().add(job.getJobId());
            studentRepository.save(student);

            String body=createBody(job,student);
            String subject=createSubject(job);

            emailService.sendEmail(student.getEmail(),subject,body);




            return "Your Application is Now Successfully Applied for Job --" + job.getJobTitle();
        }

        return "You Already Applied for "+job.getJobTitle();
    }

    public JobEntity findJob(String jobId){
        return jobRepository.findById(jobId).orElseThrow(()->new RuntimeException("Not Found"));
    }

    public String deleteJob(String jobId){
        if(jobRepository.findById(jobId).isEmpty()){
            throw  new RuntimeException("No Job Exist With id");
        }

        jobRepository.deleteById(jobId);
        return "Delete Successfully";
    }

    public List<JobEntity> allJob(){
        return jobRepository.findAll();
    }

    public String createBody(JobEntity job,StudentEntity student){
        String jobTitle=job.getJobTitle();
        String studentName=student.getName();

        RecruiterEntity recruiter=recuriterRepository.findById(job.getRecruiterId()).orElseThrow(
                ()->new RuntimeException("Student with  not fount ,Please Check username Again !")
        );

        String companyName=recruiter.getCompanyName();




        String body = "Dear " + studentName + ",\n\n"
                + "Thank you for applying for the " + jobTitle + " position at " + companyName + ".\n"
                + "We have successfully received your application and our recruitment team will review your profile shortly.\n\n"
                + "If your qualifications match our requirements, we will contact you to discuss the next steps in the selection process.\n\n"
                + "Best regards,\n"
                + companyName + " Recruitment Team";
        return body;

    }

    public String createSubject(JobEntity job){
        RecruiterEntity recruiter=recuriterRepository.findById(job.getRecruiterId()).orElseThrow(
                ()->new RuntimeException("Student with  not fount ,Please Check username Again !")
        );
        String jobTitle=job.getJobTitle();
        String companyName=recruiter.getCompanyName();

        return  "Thank You for Applying – " + jobTitle + " at " + companyName;

    }















}
