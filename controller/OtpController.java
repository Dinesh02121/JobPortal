package dinesh.com.example.Project1.controller;

import dinesh.com.example.Project1.Entity.OtpEntity;
import dinesh.com.example.Project1.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("otp")
public class OtpController {
    @Autowired
    private OtpService otpService;


   @GetMapping("/sendOtp")
    public String  otpSending(){
       return otpService.sendOtp();
   }

   @PostMapping("/verifyOtp")
    public String otpValidation(@RequestBody OtpEntity otpEntity){
       return otpService.getOtp()== otpEntity.getOtp() ? "Otp Verification Complete" : "Enter Correct Otp";
   }


}
