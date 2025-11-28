package dinesh.com.example.Project1.controller;


import dinesh.com.example.Project1.Entity.UserEntity;
import dinesh.com.example.Project1.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;



@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserService userService;

    List<UserEntity> userData=new ArrayList<>();
    HashMap<Long,UserEntity> map=new HashMap<>();

    @PostMapping
    public ResponseEntity<String> userData(@RequestBody UserEntity userEntity){

       
       userService.saveUser(userEntity);

       return new ResponseEntity<>(HttpStatus.CREATED);
    }


    @GetMapping
    public List<UserEntity> getAll(){
        return userService.getAll();
    }

    @GetMapping("/{id}")
    public Optional<UserEntity> getById(@PathVariable Long id){
        return userService.getBYid(id);
    }

    @DeleteMapping("/{id}")
    public String deletebyid(@PathVariable Long id){
        userService.deletebyId(id);
        return "Delete Sucessful";

    }





}
