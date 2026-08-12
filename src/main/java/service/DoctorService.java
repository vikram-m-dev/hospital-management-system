package com.vikram.hospital.service;

import com.vikram.hospital.entity.Doctor;
import com.vikram.hospital.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    // CREATE
    public Doctor addDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    // GET ALL
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // GET BY ID
    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id).orElse(null);
    }

    // UPDATE
    public Doctor updateDoctor(Long id, Doctor doctor) {

        Doctor existingDoctor =
                doctorRepository.findById(id).orElse(null);

        if (existingDoctor != null) {

            existingDoctor.setName(doctor.getName());
            existingDoctor.setSpecialization(doctor.getSpecialization());
            existingDoctor.setGender(doctor.getGender());
            existingDoctor.setExperience(doctor.getExperience());

            return doctorRepository.save(existingDoctor);
        }

        return null;
    }

    // DELETE
    public void deleteDoctor(Long id) {
        doctorRepository.deleteById(id);
    }
}