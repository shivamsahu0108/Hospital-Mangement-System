package com.hms.user.service;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.user.clients.ProfileClient;
import com.hms.user.dto.MonthlyRoleCountDTO;
import com.hms.user.dto.RegistrationCountsDTO;
import com.hms.user.dto.Roles;
import com.hms.user.dto.UserDto;
import com.hms.user.entity.User;
import com.hms.user.exception.HmsException;
import com.hms.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private final ProfileClient profileClient;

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

    @Override
    public Long getProfile(Long userId) throws HmsException {
        User user = userRepository.findById(userId).orElseThrow(() -> new HmsException("USER_NOT_FOUND"));
        if (user.getRole().equals(Roles.DOCTOR)) {
            return profileClient.getDoctor(user.getProfileId());
        } else if (user.getRole().equals(Roles.PATIENT)) {
            return profileClient.getPatient(user.getProfileId());
        }
        throw new HmsException("INVALID_USER_ROLE");
    }

    @Override
    public RegistrationCountsDTO getMonthlyRegistrationCounts() throws HmsException {
        List<MonthlyRoleCountDTO> doctorCounts = userRepository.countRegistrationsByRoleGroupedByMonth(Roles.DOCTOR);
        List<MonthlyRoleCountDTO> patientCounts = userRepository.countRegistrationsByRoleGroupedByMonth(Roles.PATIENT);
        return new RegistrationCountsDTO(doctorCounts, patientCounts);
    }
}
