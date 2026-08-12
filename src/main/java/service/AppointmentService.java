package com.vikram.hospital.service;


import com.vikram.hospital.entity.Appointment;
import com.vikram.hospital.repository.AppointmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;

    public AppointmentService(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    // CREATE
    public Appointment addAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    // GET ALL
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // GET BY ID
    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id).orElse(null);
    }

    // UPDATE
    public Appointment updateAppointment(Long id, Appointment appointment) {

        Appointment existingAppointment =
                appointmentRepository.findById(id).orElse(null);

        if (existingAppointment != null) {

            existingAppointment.setPatientId(appointment.getPatientId());
            existingAppointment.setDoctorId(appointment.getDoctorId());
            existingAppointment.setDate(appointment.getDate());
            existingAppointment.setReason(appointment.getReason());

            return appointmentRepository.save(existingAppointment);
        }

        return null;
    }

    // DELETE
    public void deleteAppointment(Long id) {
        appointmentRepository.deleteById(id);
    }
}