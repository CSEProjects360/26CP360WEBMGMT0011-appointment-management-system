# Presentation Content

## Project

Appointment Management System

## Slide 1: Title

Appointment Management System

Final Year Major Project using React + Tailwind, FastAPI, PostgreSQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases causes delays, duplicate entries, weak reporting, and poor tracking in the appointment domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Appointment Management System centralizes Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases in one web application with a frontend dashboard, backend REST API, and PostgreSQL storage.

## Slide 6: Technology Stack

Frontend: React + Tailwind
Backend: FastAPI
Database: PostgreSQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the FastAPI API. The API validates requests, applies authentication, stores data in PostgreSQL, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, Appointment Billing Cases. Key fields include Appointment Patients with Appointment Patient Code, Appointment Patient Name, Appointment Category, Healthcare Management Owner, Appointment Patient Status, Appointment Patient ID, Appointment Age, Appointment Blood Group; Appointment Practitioners with Appointment Practitioner Code, Appointment Practitioner Name, Appointment Category, Healthcare Management Owner, Appointment Practitioner Status, Appointment Doctor ID, Appointment Specialization, Appointment Availability; Appointments with Appointment Code, Appointment Name, Appointment Category, Healthcare Management Owner, Appointment Status, Appointment Appointment Number, Appointment Appointment Date, Appointment Visit Type; Appointment Clinical Notes with Appointment ClinicalNote Code, Appointment ClinicalNote Name, Appointment Category, Healthcare Management Owner, Appointment ClinicalNote Status, Appointment Clinical Note Number, Appointment Diagnosis, Appointment Medicine Details; Appointment Billing Cases with Appointment BillingCase Code, Appointment BillingCase Name, Appointment Category, Healthcare Management Owner, Appointment BillingCase Status, Appointment Bill Number, Appointment Amount, Appointment Payment Status.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Register Patient: Register Patient for appointment management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for appointment management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for appointment management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Appointment Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
