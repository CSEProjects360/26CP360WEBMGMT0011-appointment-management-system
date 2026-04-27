# Appointment Management System Project Report

Generated on 2026-04-27.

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


---

# Abstract

Appointment Management System is developed to simplify and digitize the daily operations of a appointment management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses React + Tailwind to provide a clean student-friendly dashboard, while the backend uses FastAPI to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases and configured domain workflows.

The project includes seed data based on appointment slots with provider, date, duration, and booking status, clients and service providers with contact preferences, and Register Patient, Schedule Consultation, Close Billing Case. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the appointment domain often manage Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Appointment Patients takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Register Patient and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Appointment Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases in a structured and reliable way.


---

# Objectives

The main objective of Appointment Management System is to build a complete and easy-to-understand management system for the appointment domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases using CRUD operations.
- Store all project data in PostgreSQL.
- Provide dashboard statistics such as Total Patients, Today Visits, Available Practitioners, and Pending Bills.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using FastAPI.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Appointment Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Appointment Management System.
- The system shall allow users to create, view, update, and delete Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases.
- The system shall support searching and filtering Appointment Patients.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- PostgreSQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: React + Tailwind
- Backend framework: FastAPI
- Database: PostgreSQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Appointment Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases statistics, insight panels, and domain workflow status.
- Appointment Patients: Manages appointment patients with appointment patient code, appointment patient name, appointment category, healthcare management owner, appointment patient status, appointment patient id, appointment age, appointment blood group.
- Appointment Practitioners: Manages appointment practitioners with appointment practitioner code, appointment practitioner name, appointment category, healthcare management owner, appointment practitioner status, appointment doctor id, appointment specialization, appointment availability.
- Appointments: Manages appointments with appointment code, appointment name, appointment category, healthcare management owner, appointment status, appointment appointment number, appointment appointment date, appointment visit type.
- Appointment Clinical Notes: Manages appointment clinical notes with appointment clinicalnote code, appointment clinicalnote name, appointment category, healthcare management owner, appointment clinicalnote status, appointment clinical note number, appointment diagnosis, appointment medicine details.
- Appointment Billing Cases: Manages appointment billing cases with appointment billingcase code, appointment billingcase name, appointment category, healthcare management owner, appointment billingcase status, appointment bill number, appointment amount, appointment payment status.
- Register Patient: Supports workflow steps such as Capture Patient Details, Assign Visit Type, Verify Contact, Create Patient File.
- Schedule Consultation: Supports workflow steps such as Select Patient, Choose Practitioner, Pick Slot, Confirm Appointment.
- Close Billing Case: Supports workflow steps such as Add Services, Apply Charges, Confirm Payment, Print Receipt.
- Reports: Provides summary views for Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, and Appointment Billing Cases and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Patients
- Today Visits
- Available Practitioners
- Pending Bills

## Unique Domain Features

- Register Patient: Register Patient for appointment management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for appointment management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for appointment management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: appointment slots with provider, date, duration, and booking status
- People / Owners: clients and service providers with contact preferences
- Workflows: Register Patient, Schedule Consultation, Close Billing Case


---

# ER Diagram

This ER diagram describes the main database relationships for Appointment Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Appointment Patients, Appointment Practitioners, Appointments, Appointment Clinical Notes, Appointment Billing Cases. Key fields include Appointment Patients with Appointment Patient Code, Appointment Patient Name, Appointment Category, Healthcare Management Owner, Appointment Patient Status, Appointment Patient ID, Appointment Age, Appointment Blood Group; Appointment Practitioners with Appointment Practitioner Code, Appointment Practitioner Name, Appointment Category, Healthcare Management Owner, Appointment Practitioner Status, Appointment Doctor ID, Appointment Specialization, Appointment Availability; Appointments with Appointment Code, Appointment Name, Appointment Category, Healthcare Management Owner, Appointment Status, Appointment Appointment Number, Appointment Appointment Date, Appointment Visit Type; Appointment Clinical Notes with Appointment ClinicalNote Code, Appointment ClinicalNote Name, Appointment Category, Healthcare Management Owner, Appointment ClinicalNote Status, Appointment Clinical Note Number, Appointment Diagnosis, Appointment Medicine Details; Appointment Billing Cases with Appointment BillingCase Code, Appointment BillingCase Name, Appointment Category, Healthcare Management Owner, Appointment BillingCase Status, Appointment Bill Number, Appointment Amount, Appointment Payment Status.

## Entity Field Summary

- Appointment Patients: Appointment Patient Code, Appointment Patient Name, Appointment Category, Healthcare Management Owner, Appointment Patient Status, Appointment Patient ID, Appointment Age, Appointment Blood Group
- Appointment Practitioners: Appointment Practitioner Code, Appointment Practitioner Name, Appointment Category, Healthcare Management Owner, Appointment Practitioner Status, Appointment Doctor ID, Appointment Specialization, Appointment Availability
- Appointments: Appointment Code, Appointment Name, Appointment Category, Healthcare Management Owner, Appointment Status, Appointment Appointment Number, Appointment Appointment Date, Appointment Visit Type
- Appointment Clinical Notes: Appointment ClinicalNote Code, Appointment ClinicalNote Name, Appointment Category, Healthcare Management Owner, Appointment ClinicalNote Status, Appointment Clinical Note Number, Appointment Diagnosis, Appointment Medicine Details
- Appointment Billing Cases: Appointment BillingCase Code, Appointment BillingCase Name, Appointment Category, Healthcare Management Owner, Appointment BillingCase Status, Appointment Bill Number, Appointment Amount, Appointment Payment Status


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Appointment Patients]
  ManageWorkflow[Run Register Patient]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as PostgreSQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Appointment Patients
  UI->>API: POST /api/domain/AppointmentPatient
  API->>DB: Save AppointmentPatient
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Appointment Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AppointmentPatient` | List Appointment Patients |
| POST | `/api/domain/AppointmentPatient` | Create Appointment Patients entry |
| GET | `/api/domain/AppointmentPractitioner` | List Appointment Practitioners |
| POST | `/api/domain/AppointmentPractitioner` | Create Appointment Practitioners entry |
| GET | `/api/domain/Appointment` | List Appointments |
| POST | `/api/domain/Appointment` | Create Appointments entry |
| GET | `/api/domain/AppointmentClinicalNote` | List Appointment Clinical Notes |
| POST | `/api/domain/AppointmentClinicalNote` | Create Appointment Clinical Notes entry |
| GET | `/api/domain/AppointmentBillingCase` | List Appointment Billing Cases |
| POST | `/api/domain/AppointmentBillingCase` | Create Appointment Billing Cases entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Patients, Today Visits, Available Practitioners, and Pending Bills are shown |
| TC-004 | Create AppointmentPatient | Open Appointment Patients page and submit valid form | New AppointmentPatient entry is created |
| TC-005 | Edit record | Update an existing Appointment Patients item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Appointment Patients | Search by domain fields | Matching Appointment Patients are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents appointment slots with provider, date, duration, and booking status, clients and service providers with contact preferences, and Register Patient, Schedule Consultation, Close Billing Case.


---

# Future Scope

Appointment Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for PostgreSQL.
- Add approval workflows for important Register Patient actions.

## Domain-Specific Enhancements

- Register Patient: Register Patient for appointment management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for appointment management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for appointment management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Appointment Management System provides a complete full-stack management project for the appointment domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Appointment Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

