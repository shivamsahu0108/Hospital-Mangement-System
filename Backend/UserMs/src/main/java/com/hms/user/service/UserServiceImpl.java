package com.hms.user.service;

import com.hms.user.clients.ProfileClient;
import com.hms.user.dto.Roles;
import com.hms.user.dto.UserDto;
import com.hms.user.entity.User;
import com.hms.user.exception.HmsException;
import com.hms.user.repository.UserRepository;
import com.netflix.discovery.converters.Auto;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@Transactional
public class UserServiceImpl implements UserService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private ApiService apiService;
    @Autowired
    private ProfileClient profileClient;

    @Override
    public void registerUser(UserDto userDto) throws HmsException {
        Optional<User> opt = userRepository.findByEmail(userDto.getEmail());
        if (opt.isPresent())
            throw new HmsException("USER_ALREADY_EXISTS");
        userDto.setPassword(passwordEncoder.encode(userDto.getPassword()));
        Long profileId = null;
        if (userDto.getRole().equals(Roles.DOCTOR)) {
            profileId = profileClient.addDoctor(userDto);
        } else if (userDto.getRole().equals(Roles.PATIENT)) {
            profileId = profileClient.addPatient(userDto);
        }
        userDto.setProfileId(profileId.longValue());
        userRepository.save(userDto.toEntity());
    }

    @Override
    public UserDto loginUser(UserDto userDto) throws HmsException {
        User user = userRepository.findByEmail(userDto.getEmail())
                .orElseThrow(() -> new HmsException("USER_NOT_FOUND"));
        if (!passwordEncoder.matches(userDto.getPassword(), user.getPassword()))
            throw new HmsException("INVALID_CREDENTIALS");
        user.setPassword(null);
        return user.toDTO();
    }

    @Override
    public UserDto getUserById(Long id) throws HmsException {
        return userRepository.findById(id).orElseThrow(() -> new HmsException("USER_NOT_FOUND")).toDTO();
    }

    @Override
    public void updateUser(UserDto userDto) {

    }

    @Override
    public UserDto getUser(String email) throws HmsException {
        return userRepository.findByEmail(email).orElseThrow(() -> new HmsException("USER_NOT_FOUND")).toDTO();

    }
}
