package dinesh.com.example.Project1.service;


import org.springframework.stereotype.Service;

@Service
public class PasswordService {

    public String checkPassword(String password) {
        if (password.length() < 8) {
            return "Password must be at least 8 characters long";
        }

        // Regex: at least one digit, one lower, one upper, one special char
        String regex = "^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+]).{8,}$";

        if (!password.matches(regex)) {
            return "Password must contain uppercase, lowercase, digit, and special character";
        }

        return "Strong Password";
    }

}
