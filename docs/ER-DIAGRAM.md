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
