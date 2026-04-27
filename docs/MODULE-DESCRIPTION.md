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
