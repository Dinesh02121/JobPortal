package dinesh.com.example.Project1.service;

import dinesh.com.example.Project1.Entity.UserEntity;
import dinesh.com.example.Project1.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public void saveUser(UserEntity userEntity){


        userRepository.save(userEntity);
    }

    public List<UserEntity> getAll(){
        return userRepository.findAll();
    }

    public Optional<UserEntity> getBYid(Long id){
        return userRepository.findById(id);
    }

    public void deletebyId(Long id){
        userRepository.deleteById(id);
    }




}
