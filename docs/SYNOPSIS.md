# Synopsis

## Project Title

Appointment Management System

## Project Category

Healthcare

## Synopsis

Appointment Management System is a web-based management system designed to help users manage Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the appointment domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Register Patient: Register Patient for appointment management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for appointment management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for appointment management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Appointment Patients
- Appointment Practitioners
- Appointments
- Appointment Clinical Notes
- Appointment Billing Cases
- Register Patient
- Schedule Consultation
- Close Billing Case
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: FastAPI
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Appointment Patients: Appointment Patient Code, Appointment Patient Name, Appointment Category, Healthcare Management Owner, Appointment Patient Status, Appointment Patient ID, Appointment Age, Appointment Blood Group
- Appointment Practitioners: Appointment Practitioner Code, Appointment Practitioner Name, Appointment Category, Healthcare Management Owner, Appointment Practitioner Status, Appointment Doctor ID, Appointment Specialization, Appointment Availability
- Appointments: Appointment Code, Appointment Name, Appointment Category, Healthcare Management Owner, Appointment Status, Appointment Appointment Number, Appointment Appointment Date, Appointment Visit Type
- Appointment Clinical Notes: Appointment ClinicalNote Code, Appointment ClinicalNote Name, Appointment Category, Healthcare Management Owner, Appointment ClinicalNote Status, Appointment Clinical Note Number, Appointment Diagnosis, Appointment Medicine Details
- Appointment Billing Cases: Appointment BillingCase Code, Appointment BillingCase Name, Appointment Category, Healthcare Management Owner, Appointment BillingCase Status, Appointment Bill Number, Appointment Amount, Appointment Payment Status

## Domain Workflows

- Register Patient: Capture Patient Details -> Assign Visit Type -> Verify Contact -> Create Patient File
- Schedule Consultation: Select Patient -> Choose Practitioner -> Pick Slot -> Confirm Appointment
- Close Billing Case: Add Services -> Apply Charges -> Confirm Payment -> Print Receipt

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
