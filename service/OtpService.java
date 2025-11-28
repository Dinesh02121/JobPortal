package dinesh.com.example.Project1.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Random;


@Service
public class OtpService {

    @Autowired
    private EmailService emailService;
    int otpGenerated;

    public String sendOtp(){
        Random random=new Random();
        int otpCode=random.nextInt(111111,999999);
        String subject = "Your OTP Code for Verification – " + "Job Portal Application";
        String body = "Dear " + "User"+",\n\n"
                + "Your One-Time Password (OTP) for verification is: " + otpCode + "\n\n"
                + "Please use this OTP within the next 5 minutes to complete your verification process.\n\n"
                + "If you did not request this, please ignore this email.\n"
                + "Do not share your OTP with anyone for security reasons.\n\n"
                + "Best regards,\n"
                + "Job Portal Application "+ " Team";
        String toEmail="dineshjangra099@gmail.com";

        emailService.sendEmail(toEmail,subject,body);

        otpGenerated=otpCode;

        return "Otp Send Successfully";

    }

    public int getOtp(){
        return otpGenerated;
    }
}
