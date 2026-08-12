const API_URL = "http://localhost:8081";


// ==============================
// SECTION NAVIGATION
// ==============================

function showSection(sectionName) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionName)
        .classList.remove("hidden");

    if (sectionName === "patients") {
        getPatients();
    }

    if (sectionName === "doctors") {
        getDoctors();
    }

    if (sectionName === "appointments") {
        getAppointments();
    }
}


// ==============================
// PATIENT
// ==============================

async function addPatient() {

    const patient = {

        name: document.getElementById("patientName").value,

        age: Number(
            document.getElementById("patientAge").value
        ),

        gender: document.getElementById("patientGender").value,

        disease: document.getElementById("patientDisease").value
    };

    try {

        const response = await fetch(
            `${API_URL}/patients`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(patient)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add patient");
        }

        alert("Patient added successfully!");

        clearPatientForm();

        getPatients();

    } catch (error) {

        console.error(error);

        alert("Error adding patient");
    }
}


async function getPatients() {

    try {

        const response = await fetch(
            `${API_URL}/patients`
        );

        const patients = await response.json();

        const table =
            document.getElementById("patientTableBody");

        table.innerHTML = "";

        patients.forEach(patient => {

            table.innerHTML += `

                <tr>

                    <td>${patient.id}</td>

                    <td>${patient.name}</td>

                    <td>${patient.age}</td>

                    <td>${patient.gender}</td>

                    <td>${patient.disease}</td>

                    <td>

                        <button
                            class="action-btn delete-btn"
                            onclick="deletePatient(${patient.id})">

                            Delete

                        </button>

                    </td>

                </tr>
            `;
        });

    } catch (error) {

        console.error(error);

        alert("Cannot connect to Spring Boot");
    }
}


async function deletePatient(id) {

    if (!confirm("Delete this patient?")) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/patients/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Patient deleted successfully!");

        getPatients();

    } catch (error) {

        console.error(error);

        alert("Error deleting patient");
    }
}


function clearPatientForm() {

    document.getElementById("patientName").value = "";

    document.getElementById("patientAge").value = "";

    document.getElementById("patientGender").value = "";

    document.getElementById("patientDisease").value = "";
}


// ==============================
// DOCTOR
// ==============================

async function addDoctor() {

    const doctor = {

        name: document.getElementById("doctorName").value,

        specialization:
        document.getElementById("specialization").value,

        gender:
        document.getElementById("doctorGender").value,

        experience:
            Number(document.getElementById("experience").value)
    };

    try {

        const response = await fetch(
            `${API_URL}/doctors`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(doctor)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add doctor");
        }

        alert("Doctor added successfully!");

        getDoctors();

    } catch (error) {

        console.error(error);

        alert("Doctor API is not ready yet");
    }
}


async function getDoctors() {

    try {

        const response = await fetch(
            `${API_URL}/doctors`
        );

        const doctors = await response.json();

        const table =
            document.getElementById("doctorTableBody");

        table.innerHTML = "";

        doctors.forEach(doctor => {

            table.innerHTML += `

                <tr>

                    <td>${doctor.id}</td>

                    <td>${doctor.name}</td>

                    <td>${doctor.specialization}</td>

                    <td>${doctor.gender}</td>

                    <td>${doctor.experience}</td>

                    <td>

                        <button
                            class="action-btn delete-btn"
                            onclick="deleteDoctor(${doctor.id})">

                            Delete

                        </button>

                    </td>

                </tr>
            `;
        });

    } catch (error) {

        console.error(error);

        alert("Doctor API is not ready yet");
    }
}


async function deleteDoctor(id) {

    if (!confirm("Delete this doctor?")) {
        return;
    }

    try {

        await fetch(
            `${API_URL}/doctors/${id}`,
            {
                method: "DELETE"
            }
        );

        alert("Doctor deleted successfully!");

        getDoctors();

    } catch (error) {

        console.error(error);
    }
}


// ==============================
// APPOINTMENT
// ==============================

async function addAppointment() {

    const appointment = {

        patientId:
            Number(document.getElementById(
                "appointmentPatientId"
            ).value),

        doctorId:
            Number(document.getElementById(
                "appointmentDoctorId"
            ).value),

        date:
        document.getElementById(
            "appointmentDate"
        ).value,

        reason:
        document.getElementById(
            "appointmentReason"
        ).value
    };

    try {

        const response = await fetch(
            `${API_URL}/appointments`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(appointment)
            }
        );

        if (!response.ok) {
            throw new Error("Failed");
        }

        alert("Appointment booked successfully!");

        getAppointments();

    } catch (error) {

        console.error(error);

        alert("Appointment API is not ready yet");
    }
}


async function getAppointments() {

    try {

        const response = await fetch(
            `${API_URL}/appointments`
        );

        const appointments = await response.json();

        const table =
            document.getElementById(
                "appointmentTableBody"
            );

        table.innerHTML = "";

        appointments.forEach(appointment => {

            table.innerHTML += `

                <tr>

                    <td>${appointment.id}</td>

                    <td>${appointment.patientId}</td>

                    <td>${appointment.doctorId}</td>

                    <td>${appointment.date}</td>

                    <td>${appointment.reason}</td>

                    <td>

                        <button
                            class="action-btn delete-btn"
                            onclick="deleteAppointment(${appointment.id})">

                            Delete

                        </button>

                    </td>

                </tr>
            `;
        });

    } catch (error) {

        console.error(error);

        alert("Appointment API is not ready yet");
    }
}


async function deleteAppointment(id) {

    if (!confirm("Delete this appointment?")) {
        return;
    }

    try {

        await fetch(
            `${API_URL}/appointments/${id}`,
            {
                method: "DELETE"
            }
        );

        alert("Appointment deleted successfully!");

        getAppointments();

    } catch (error) {

        console.error(error);
    }
}


// ==============================
// LOAD PATIENTS WHEN PAGE OPENS
// ==============================

window.onload = function () {

    showSection("patients");

};