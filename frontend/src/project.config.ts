export const projectConfig: any = {
  "projectName": "appointment-management-system",
  "displayName": "Appointment Management",
  "shortDescription": "Appointment Management for healthcare management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready appointment management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Clinic Admin",
    "Doctor",
    "Nurse",
    "Billing Staff"
  ],
  "useCases": [
    "Manage appointment patients for Appointment Management",
    "Track appointment practitioners and operational ownership",
    "Run register patient workflow",
    "Generate appointment reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "process-board",
  "visualIdentity": {
    "icon": "Hospital",
    "heroTitle": "Appointment Management Workspace",
    "heroSubtitle": "Appointment Management workspace for appointment patients, appointment practitioners, appointments, appointment clinical notes, guided workflows, reports, and audit history.",
    "vectorTitle": "Appointment Management vector dashboard",
    "vectorMotifs": [
      "Appointment Patients",
      "Appointment Practitioners",
      "Appointments",
      "Appointment Clinical Notes",
      "Appointment Billing Cases"
    ],
    "badge": "Clinical Major Project",
    "vectorStyle": "healthcare-dashboard"
  },
  "sidebarGroups": [
    {
      "group": "Clinical Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Activity",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Appointment Patients",
          "icon": "UsersRound",
          "route": "/appointment-patients",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Appointment Practitioners",
          "icon": "Stethoscope",
          "route": "/appointment-practitioners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Appointments",
          "icon": "CalendarClock",
          "route": "/appointment-appointments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Appointment Clinical Notes",
          "icon": "ClipboardPlus",
          "route": "/appointment-clinical-notes",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Appointment Billing Cases",
          "icon": "ReceiptText",
          "route": "/appointment-billing-cases",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Register Patient",
          "icon": "ClipboardPlus",
          "route": "/appointment-workflows/register-patient",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Schedule Consultation",
          "icon": "ClipboardPlus",
          "route": "/appointment-workflows/schedule-consultation",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Close Billing Case",
          "icon": "ClipboardPlus",
          "route": "/appointment-workflows/close-billing-case",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileHeart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AppointmentPatient",
      "plural": "Appointment Patients",
      "route": "/appointment-patients",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "patientCode",
          "label": "Appointment Patient Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment Patient Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment Patient Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "patientId",
          "label": "Appointment Patient ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "age",
          "label": "Appointment Age",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bloodGroup",
          "label": "Appointment Blood Group",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Appointment Patients",
        "createAction": "Add Appointment Patient",
        "intro": "Appointment Management uses appointment patients to handle appointment operations with domain-specific tracking.",
        "searchPlaceholder": "Search appointment patients by code, name, category, owner, or status...",
        "emptyState": "No appointment patients have been added yet.",
        "successMessage": "Appointment Patient saved successfully.",
        "validationMessage": "Please enter valid appointment patients details."
      },
      "seed": [
        {
          "patientCode": "AP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Appointment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "patientId": "AP-2026-0001",
          "age": "Northstar Operations Appointment Patient 1",
          "bloodGroup": "B+",
          "title": "Appointment Lab Test Request"
        },
        {
          "patientCode": "AP-2026-0002",
          "name": "Diya Patel",
          "category": "Appointment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "patientId": "AP-2026-0002",
          "age": "Greenfield Services Appointment Patient 2",
          "bloodGroup": "O+",
          "title": "Appointment Doctor Follow-up Slot"
        },
        {
          "patientCode": "AP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Appointment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "patientId": "AP-2026-0003",
          "age": "BluePeak Solutions Appointment Patient 3",
          "bloodGroup": "AB+",
          "title": "Appointment Pharmacy Billing File"
        },
        {
          "patientCode": "AP-2026-0004",
          "name": "Ananya Rao",
          "category": "Appointment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "patientId": "AP-2026-0004",
          "age": "MetroCare Group Appointment Patient 4",
          "bloodGroup": "A+",
          "title": "Appointment OPD Patient Case"
        },
        {
          "patientCode": "AP-2026-0005",
          "name": "Kabir Singh",
          "category": "Appointment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "patientId": "AP-2026-0005",
          "age": "Sunrise Associates Appointment Patient 5",
          "bloodGroup": "B+",
          "title": "Appointment Lab Test Request"
        },
        {
          "patientCode": "AP-2026-0006",
          "name": "Isha Nair",
          "category": "Appointment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "patientId": "AP-2026-0006",
          "age": "Vertex Admin Office Appointment Patient 6",
          "bloodGroup": "O+",
          "title": "Appointment Doctor Follow-up Slot"
        },
        {
          "patientCode": "AP-2026-0007",
          "name": "Arjun Verma",
          "category": "Appointment Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "patientId": "AP-2026-0007",
          "age": "PrimeWorks Hub Appointment Patient 7",
          "bloodGroup": "AB+",
          "title": "Appointment Pharmacy Billing File"
        },
        {
          "patientCode": "AP-2026-0008",
          "name": "Meera Iyer",
          "category": "Appointment Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "patientId": "AP-2026-0008",
          "age": "SilverLine Center Appointment Patient 8",
          "bloodGroup": "A+",
          "title": "Appointment OPD Patient Case"
        },
        {
          "patientCode": "AP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Appointment Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "patientId": "AP-2026-0009",
          "age": "NovaLink Services Appointment Patient 9",
          "bloodGroup": "B+",
          "title": "Appointment Lab Test Request"
        },
        {
          "patientCode": "AP-2026-0010",
          "name": "Sara Khan",
          "category": "Appointment Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "patientId": "AP-2026-0010",
          "age": "CedarPoint Unit Appointment Patient 10",
          "bloodGroup": "O+",
          "title": "Appointment Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "AppointmentPractitioner",
      "plural": "Appointment Practitioners",
      "route": "/appointment-practitioners",
      "icon": "Stethoscope",
      "fields": [
        {
          "name": "practitionerCode",
          "label": "Appointment Practitioner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment Practitioner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment Practitioner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "doctorId",
          "label": "Appointment Doctor ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "specialization",
          "label": "Appointment Specialization",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Appointment Availability",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Appointment Practitioners",
        "createAction": "Manage Appointment Practitioner",
        "intro": "Appointment Management uses appointment practitioners to handle appointment operations with domain-specific tracking.",
        "searchPlaceholder": "Search appointment practitioners by code, name, category, owner, or status...",
        "emptyState": "No appointment practitioners have been added yet.",
        "successMessage": "Appointment Practitioner saved successfully.",
        "validationMessage": "Please enter valid appointment practitioners details."
      },
      "seed": [
        {
          "practitionerCode": "AP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Appointment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "doctorId": "AP-2026-0001",
          "specialization": "Orthopedics",
          "availability": "Active",
          "title": "Appointment Lab Test Request"
        },
        {
          "practitionerCode": "AP-2026-0002",
          "name": "Diya Patel",
          "category": "Appointment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "doctorId": "AP-2026-0002",
          "specialization": "Pediatrics",
          "availability": "Pending Review",
          "title": "Appointment Doctor Follow-up Slot"
        },
        {
          "practitionerCode": "AP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Appointment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "doctorId": "AP-2026-0003",
          "specialization": "General Medicine",
          "availability": "Approved",
          "title": "Appointment Pharmacy Billing File"
        },
        {
          "practitionerCode": "AP-2026-0004",
          "name": "Ananya Rao",
          "category": "Appointment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "doctorId": "AP-2026-0004",
          "specialization": "Cardiology",
          "availability": "In Progress",
          "title": "Appointment OPD Patient Case"
        },
        {
          "practitionerCode": "AP-2026-0005",
          "name": "Kabir Singh",
          "category": "Appointment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "doctorId": "AP-2026-0005",
          "specialization": "Orthopedics",
          "availability": "Closed",
          "title": "Appointment Lab Test Request"
        },
        {
          "practitionerCode": "AP-2026-0006",
          "name": "Isha Nair",
          "category": "Appointment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "doctorId": "AP-2026-0006",
          "specialization": "Pediatrics",
          "availability": "Escalated",
          "title": "Appointment Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "Appointment",
      "plural": "Appointments",
      "route": "/appointment-appointments",
      "icon": "CalendarClock",
      "fields": [
        {
          "name": "appointmentCode",
          "label": "Appointment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "appointmentNo",
          "label": "Appointment Appointment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "appointmentDate",
          "label": "Appointment Appointment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "visitType",
          "label": "Appointment Visit Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Appointments",
        "createAction": "Manage Appointment",
        "intro": "Appointment Management uses appointments to handle appointment operations with domain-specific tracking.",
        "searchPlaceholder": "Search appointments by code, name, category, owner, or status...",
        "emptyState": "No appointments have been added yet.",
        "successMessage": "Appointment saved successfully.",
        "validationMessage": "Please enter valid appointments details."
      },
      "seed": [
        {
          "appointmentCode": "A-2026-0001",
          "name": "Aarav Sharma",
          "category": "Appointments Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "appointmentNo": "A-2026-0001",
          "appointmentDate": "2026-05-01",
          "visitType": "Appointments Operations",
          "title": "Appointment Lab Test Request"
        },
        {
          "appointmentCode": "A-2026-0002",
          "name": "Diya Patel",
          "category": "Appointments Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "appointmentNo": "A-2026-0002",
          "appointmentDate": "2026-05-02",
          "visitType": "Appointments Service",
          "title": "Appointment Doctor Follow-up Slot"
        },
        {
          "appointmentCode": "A-2026-0003",
          "name": "Rohan Mehta",
          "category": "Appointments Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "appointmentNo": "A-2026-0003",
          "appointmentDate": "2026-05-03",
          "visitType": "Appointments Review",
          "title": "Appointment Pharmacy Billing File"
        },
        {
          "appointmentCode": "A-2026-0004",
          "name": "Ananya Rao",
          "category": "Appointments Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "appointmentNo": "A-2026-0004",
          "appointmentDate": "2026-05-04",
          "visitType": "Appointments Support",
          "title": "Appointment OPD Patient Case"
        },
        {
          "appointmentCode": "A-2026-0005",
          "name": "Kabir Singh",
          "category": "Appointments Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "appointmentNo": "A-2026-0005",
          "appointmentDate": "2026-05-05",
          "visitType": "Appointments Operations",
          "title": "Appointment Lab Test Request"
        },
        {
          "appointmentCode": "A-2026-0006",
          "name": "Isha Nair",
          "category": "Appointments Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "appointmentNo": "A-2026-0006",
          "appointmentDate": "2026-05-06",
          "visitType": "Appointments Service",
          "title": "Appointment Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "AppointmentClinicalNote",
      "plural": "Appointment Clinical Notes",
      "route": "/appointment-clinical-notes",
      "icon": "ClipboardPlus",
      "fields": [
        {
          "name": "clinicalNoteCode",
          "label": "Appointment ClinicalNote Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment ClinicalNote Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment ClinicalNote Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "noteNo",
          "label": "Appointment Clinical Note Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "diagnosis",
          "label": "Appointment Diagnosis",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "medicine",
          "label": "Appointment Medicine Details",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Appointment Clinical Notes",
        "createAction": "Manage Appointment ClinicalNote",
        "intro": "Appointment Management uses appointment clinical notes to handle appointment operations with domain-specific tracking.",
        "searchPlaceholder": "Search appointment clinical notes by code, name, category, owner, or status...",
        "emptyState": "No appointment clinical notes have been added yet.",
        "successMessage": "Appointment Clinical Note saved successfully.",
        "validationMessage": "Please enter valid appointment clinical notes details."
      },
      "seed": [
        {
          "clinicalNoteCode": "ACN-2026-0001",
          "name": "Aarav Sharma",
          "category": "Appointment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "noteNo": "ACN-2026-0001",
          "diagnosis": "Northstar Operations Appointment Clinical Note 1",
          "medicine": "Appointment Management entry handled by Aarav Sharma at Northstar Operations, Pune. Current status: Active.",
          "title": "Appointment Lab Test Request"
        },
        {
          "clinicalNoteCode": "ACN-2026-0002",
          "name": "Diya Patel",
          "category": "Appointment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "noteNo": "ACN-2026-0002",
          "diagnosis": "Greenfield Services Appointment Clinical Note 2",
          "medicine": "Appointment Management entry handled by Diya Patel at Greenfield Services, Mumbai. Current status: Pending Review.",
          "title": "Appointment Doctor Follow-up Slot"
        },
        {
          "clinicalNoteCode": "ACN-2026-0003",
          "name": "Rohan Mehta",
          "category": "Appointment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "noteNo": "ACN-2026-0003",
          "diagnosis": "BluePeak Solutions Appointment Clinical Note 3",
          "medicine": "Appointment Management entry handled by Rohan Mehta at BluePeak Solutions, Bengaluru. Current status: Approved.",
          "title": "Appointment Pharmacy Billing File"
        },
        {
          "clinicalNoteCode": "ACN-2026-0004",
          "name": "Ananya Rao",
          "category": "Appointment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "noteNo": "ACN-2026-0004",
          "diagnosis": "MetroCare Group Appointment Clinical Note 4",
          "medicine": "Appointment Management entry handled by Ananya Rao at MetroCare Group, Hyderabad. Current status: In Progress.",
          "title": "Appointment OPD Patient Case"
        },
        {
          "clinicalNoteCode": "ACN-2026-0005",
          "name": "Kabir Singh",
          "category": "Appointment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "noteNo": "ACN-2026-0005",
          "diagnosis": "Sunrise Associates Appointment Clinical Note 5",
          "medicine": "Appointment Management entry handled by Kabir Singh at Sunrise Associates, Ahmedabad. Current status: Closed.",
          "title": "Appointment Lab Test Request"
        },
        {
          "clinicalNoteCode": "ACN-2026-0006",
          "name": "Isha Nair",
          "category": "Appointment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "noteNo": "ACN-2026-0006",
          "diagnosis": "Vertex Admin Office Appointment Clinical Note 6",
          "medicine": "Appointment Management entry handled by Isha Nair at Vertex Admin Office, Jaipur. Current status: Escalated.",
          "title": "Appointment Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "AppointmentBillingCase",
      "plural": "Appointment Billing Cases",
      "route": "/appointment-billing-cases",
      "icon": "ReceiptText",
      "fields": [
        {
          "name": "billingCaseCode",
          "label": "Appointment BillingCase Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment BillingCase Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment BillingCase Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Appointment Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Appointment Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Appointment Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Appointment Billing Cases",
        "createAction": "Manage Appointment BillingCase",
        "intro": "Appointment Management uses appointment billing cases to handle appointment operations with domain-specific tracking.",
        "searchPlaceholder": "Search appointment billing cases by code, name, category, owner, or status...",
        "emptyState": "No appointment billing cases have been added yet.",
        "successMessage": "Appointment Billing Case saved successfully.",
        "validationMessage": "Please enter valid appointment billing cases details."
      },
      "seed": [
        {
          "billingCaseCode": "ABC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Appointment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "billNo": "ABC-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Appointment Lab Test Request"
        },
        {
          "billingCaseCode": "ABC-2026-0002",
          "name": "Diya Patel",
          "category": "Appointment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "billNo": "ABC-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Appointment Doctor Follow-up Slot"
        },
        {
          "billingCaseCode": "ABC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Appointment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "billNo": "ABC-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Appointment Pharmacy Billing File"
        },
        {
          "billingCaseCode": "ABC-2026-0004",
          "name": "Ananya Rao",
          "category": "Appointment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "billNo": "ABC-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Appointment OPD Patient Case"
        },
        {
          "billingCaseCode": "ABC-2026-0005",
          "name": "Kabir Singh",
          "category": "Appointment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "billNo": "ABC-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Appointment Lab Test Request"
        },
        {
          "billingCaseCode": "ABC-2026-0006",
          "name": "Isha Nair",
          "category": "Appointment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "billNo": "ABC-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Appointment Doctor Follow-up Slot"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "RegisterPatient",
      "label": "Register Patient",
      "description": "Register Patient for appointment management with clear steps, ownership, and audit-ready status updates.",
      "route": "/appointment-workflows/register-patient",
      "steps": [
        "Capture Patient Details",
        "Assign Visit Type",
        "Verify Contact",
        "Create Patient File"
      ],
      "actions": [
        "Capture Patient Details",
        "Assign Visit Type",
        "Verify Contact",
        "Create Patient File"
      ],
      "serviceMethod": "registerPatient",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ScheduleConsultation",
      "label": "Schedule Consultation",
      "description": "Schedule Consultation for appointment management with clear steps, ownership, and audit-ready status updates.",
      "route": "/appointment-workflows/schedule-consultation",
      "steps": [
        "Select Patient",
        "Choose Practitioner",
        "Pick Slot",
        "Confirm Appointment"
      ],
      "actions": [
        "Select Patient",
        "Choose Practitioner",
        "Pick Slot",
        "Confirm Appointment"
      ],
      "serviceMethod": "scheduleConsultation",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "CloseBillingCase",
      "label": "Close Billing Case",
      "description": "Close Billing Case for appointment management with clear steps, ownership, and audit-ready status updates.",
      "route": "/appointment-workflows/close-billing-case",
      "steps": [
        "Add Services",
        "Apply Charges",
        "Confirm Payment",
        "Print Receipt"
      ],
      "actions": [
        "Add Services",
        "Apply Charges",
        "Confirm Payment",
        "Print Receipt"
      ],
      "serviceMethod": "closeBillingCase",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "healthcare-appointment",
    "sidebarTitle": "Appointment Management for healthcare management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "appointment-management",
    "displayName": "Appointment Management",
    "domain": "healthcare",
    "designTemplateId": "healthcare-process-board",
    "designTemplateName": "Appointment Management Process Board",
    "style": "healthcare-major-project",
    "styleDescription": "Appointment Management layout with healthcare-dashboard visuals and domain-specific controls.",
    "colors": {
      "primary": "#0f766e",
      "accent": "#dc2626",
      "background": "#f0fdfa",
      "surface": "#ffffff",
      "muted": "#ccfbf1",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "healthcare-dashboard",
    "vectorFamily": "healthcare-appointment",
    "illustration": {
      "title": "Appointment Management visual",
      "motifs": [
        "Appointment Patients",
        "Appointment Practitioners",
        "Appointments",
        "Appointment Clinical Notes"
      ]
    },
    "sidebarVariant": "process-board",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "process-board"
    }
  },
  "dashboardTitle": "Appointment Management Command Center",
  "dashboardIntro": "Appointment Management shows appointment patients, appointment practitioners, appointments, appointment clinical notes, workflows, alerts, and reports.",
  "workflowPanelTitle": "Appointment Management Workflow Board",
  "tableSearchPlaceholder": "Search appointment patients, appointment practitioners, appointments...",
  "emptyState": "No appointment patients found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Activity",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-patients",
      "label": "Appointment Patients",
      "icon": "UsersRound",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-practitioners",
      "label": "Appointment Practitioners",
      "icon": "Stethoscope",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-appointments",
      "label": "Appointments",
      "icon": "CalendarClock",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-clinical-notes",
      "label": "Appointment Clinical Notes",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-billing-cases",
      "label": "Appointment Billing Cases",
      "icon": "ReceiptText",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-workflows/register-patient",
      "label": "Register Patient",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-workflows/schedule-consultation",
      "label": "Schedule Consultation",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/appointment-workflows/close-billing-case",
      "label": "Close Billing Case",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileHeart",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AppointmentPatient",
      "title": "Total Patients",
      "helper": "count metric from AppointmentPatient",
      "sourceEntity": "AppointmentPatient",
      "metric": "count",
      "value": "15"
    },
    {
      "key": "domain:AppointmentPractitioner",
      "title": "Today Visits",
      "helper": "pendingCount metric from AppointmentPractitioner",
      "sourceEntity": "AppointmentPractitioner",
      "metric": "pendingCount",
      "value": "23"
    },
    {
      "key": "domain:Appointment",
      "title": "Available Practitioners",
      "helper": "sumValue metric from Appointment",
      "sourceEntity": "Appointment",
      "metric": "sumValue",
      "value": "15"
    },
    {
      "key": "domain:AppointmentClinicalNote",
      "title": "Pending Bills",
      "helper": "todayCount metric from AppointmentClinicalNote",
      "sourceEntity": "AppointmentClinicalNote",
      "metric": "todayCount",
      "value": "47"
    }
  ],
  "domainModules": [
    {
      "title": "Appointment Patients",
      "description": "Appointment Patients module with Appointment Patient Code, Appointment Patient Name, Appointment Category, Healthcare Management Owner.",
      "metric": "33",
      "tone": "blue"
    },
    {
      "title": "Appointment Practitioners",
      "description": "Appointment Practitioners module with Appointment Practitioner Code, Appointment Practitioner Name, Appointment Category, Healthcare Management Owner.",
      "metric": "24",
      "tone": "emerald"
    },
    {
      "title": "Appointments",
      "description": "Appointments module with Appointment Code, Appointment Name, Appointment Category, Healthcare Management Owner.",
      "metric": "28",
      "tone": "amber"
    },
    {
      "title": "Appointment Clinical Notes",
      "description": "Appointment Clinical Notes module with Appointment ClinicalNote Code, Appointment ClinicalNote Name, Appointment Category, Healthcare Management Owner.",
      "metric": "37",
      "tone": "rose"
    },
    {
      "title": "Appointment Billing Cases",
      "description": "Appointment Billing Cases module with Appointment BillingCase Code, Appointment BillingCase Name, Appointment Category, Healthcare Management Owner.",
      "metric": "39",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Capture Patient Details",
    "Assign Visit Type",
    "Verify Contact",
    "Create Patient File"
  ],
  "quickActions": [
    "Register Patient",
    "Schedule Consultation",
    "Close Billing Case"
  ],
  "insightPanels": [
    {
      "title": "Register Patient",
      "value": "6",
      "description": "Register Patient for appointment management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Schedule Consultation",
      "value": "17",
      "description": "Schedule Consultation for appointment management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Close Billing Case",
      "value": "15",
      "description": "Close Billing Case for appointment management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "patientCode",
      "label": "Appointment Patient Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Appointment Patient Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Appointment Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Healthcare Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Appointment Patient Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "patientId",
      "label": "Appointment Patient ID",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "age",
      "label": "Appointment Age",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "bloodGroup",
      "label": "Appointment Blood Group",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AppointmentPatient",
    "title": "Appointment Patients",
    "route": "/appointment-patients",
    "createAction": "Add Appointment Patient",
    "intro": "Appointment Management uses appointment patients to handle appointment operations with domain-specific tracking.",
    "searchPlaceholder": "Search appointment patients by code, name, category, owner, or status...",
    "emptyState": "No appointment patients have been added yet.",
    "fields": [
      {
        "name": "patientCode",
        "label": "Appointment Patient Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Appointment Patient Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Appointment Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Healthcare Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Appointment Patient Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "patientId",
        "label": "Appointment Patient ID",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "age",
        "label": "Appointment Age",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "bloodGroup",
        "label": "Appointment Blood Group",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "patientCode",
        "label": "Appointment Patient Code"
      },
      {
        "key": "name",
        "label": "Appointment Patient Name"
      },
      {
        "key": "category",
        "label": "Appointment Category"
      },
      {
        "key": "ownerName",
        "label": "Healthcare Management Owner"
      },
      {
        "key": "status",
        "label": "Appointment Patient Status"
      },
      {
        "key": "patientId",
        "label": "Appointment Patient ID"
      },
      {
        "key": "age",
        "label": "Appointment Age"
      },
      {
        "key": "bloodGroup",
        "label": "Appointment Blood Group"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AppointmentPractitioner",
    "title": "Appointment Practitioners",
    "route": "/appointment-practitioners",
    "createAction": "Manage Appointment Practitioner",
    "intro": "Appointment Management uses appointment practitioners to handle appointment operations with domain-specific tracking.",
    "searchPlaceholder": "Search appointment practitioners by code, name, category, owner, or status...",
    "emptyState": "No appointment practitioners have been added yet.",
    "fields": [
      {
        "name": "practitionerCode",
        "label": "Appointment Practitioner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Appointment Practitioner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Appointment Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Healthcare Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Appointment Practitioner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "doctorId",
        "label": "Appointment Doctor ID",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "specialization",
        "label": "Appointment Specialization",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "availability",
        "label": "Appointment Availability",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "practitionerCode",
        "label": "Appointment Practitioner Code"
      },
      {
        "key": "name",
        "label": "Appointment Practitioner Name"
      },
      {
        "key": "category",
        "label": "Appointment Category"
      },
      {
        "key": "ownerName",
        "label": "Healthcare Management Owner"
      },
      {
        "key": "status",
        "label": "Appointment Practitioner Status"
      },
      {
        "key": "doctorId",
        "label": "Appointment Doctor ID"
      },
      {
        "key": "specialization",
        "label": "Appointment Specialization"
      },
      {
        "key": "availability",
        "label": "Appointment Availability"
      }
    ]
  },
  "entityPages": {
    "AppointmentPatient": {
      "entityName": "AppointmentPatient",
      "title": "Appointment Patients",
      "route": "/appointment-patients",
      "createAction": "Add Appointment Patient",
      "intro": "Appointment Management uses appointment patients to handle appointment operations with domain-specific tracking.",
      "searchPlaceholder": "Search appointment patients by code, name, category, owner, or status...",
      "emptyState": "No appointment patients have been added yet.",
      "fields": [
        {
          "name": "patientCode",
          "label": "Appointment Patient Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment Patient Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment Patient Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "patientId",
          "label": "Appointment Patient ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "age",
          "label": "Appointment Age",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bloodGroup",
          "label": "Appointment Blood Group",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "patientCode",
          "label": "Appointment Patient Code"
        },
        {
          "key": "name",
          "label": "Appointment Patient Name"
        },
        {
          "key": "category",
          "label": "Appointment Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Appointment Patient Status"
        },
        {
          "key": "patientId",
          "label": "Appointment Patient ID"
        },
        {
          "key": "age",
          "label": "Appointment Age"
        },
        {
          "key": "bloodGroup",
          "label": "Appointment Blood Group"
        }
      ]
    },
    "AppointmentPractitioner": {
      "entityName": "AppointmentPractitioner",
      "title": "Appointment Practitioners",
      "route": "/appointment-practitioners",
      "createAction": "Manage Appointment Practitioner",
      "intro": "Appointment Management uses appointment practitioners to handle appointment operations with domain-specific tracking.",
      "searchPlaceholder": "Search appointment practitioners by code, name, category, owner, or status...",
      "emptyState": "No appointment practitioners have been added yet.",
      "fields": [
        {
          "name": "practitionerCode",
          "label": "Appointment Practitioner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment Practitioner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment Practitioner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "doctorId",
          "label": "Appointment Doctor ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "specialization",
          "label": "Appointment Specialization",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Appointment Availability",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "practitionerCode",
          "label": "Appointment Practitioner Code"
        },
        {
          "key": "name",
          "label": "Appointment Practitioner Name"
        },
        {
          "key": "category",
          "label": "Appointment Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Appointment Practitioner Status"
        },
        {
          "key": "doctorId",
          "label": "Appointment Doctor ID"
        },
        {
          "key": "specialization",
          "label": "Appointment Specialization"
        },
        {
          "key": "availability",
          "label": "Appointment Availability"
        }
      ]
    },
    "Appointment": {
      "entityName": "Appointment",
      "title": "Appointments",
      "route": "/appointment-appointments",
      "createAction": "Manage Appointment",
      "intro": "Appointment Management uses appointments to handle appointment operations with domain-specific tracking.",
      "searchPlaceholder": "Search appointments by code, name, category, owner, or status...",
      "emptyState": "No appointments have been added yet.",
      "fields": [
        {
          "name": "appointmentCode",
          "label": "Appointment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "appointmentNo",
          "label": "Appointment Appointment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "appointmentDate",
          "label": "Appointment Appointment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "visitType",
          "label": "Appointment Visit Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "appointmentCode",
          "label": "Appointment Code"
        },
        {
          "key": "name",
          "label": "Appointment Name"
        },
        {
          "key": "category",
          "label": "Appointment Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Appointment Status"
        },
        {
          "key": "appointmentNo",
          "label": "Appointment Appointment Number"
        },
        {
          "key": "appointmentDate",
          "label": "Appointment Appointment Date"
        },
        {
          "key": "visitType",
          "label": "Appointment Visit Type"
        }
      ]
    },
    "AppointmentClinicalNote": {
      "entityName": "AppointmentClinicalNote",
      "title": "Appointment Clinical Notes",
      "route": "/appointment-clinical-notes",
      "createAction": "Manage Appointment ClinicalNote",
      "intro": "Appointment Management uses appointment clinical notes to handle appointment operations with domain-specific tracking.",
      "searchPlaceholder": "Search appointment clinical notes by code, name, category, owner, or status...",
      "emptyState": "No appointment clinical notes have been added yet.",
      "fields": [
        {
          "name": "clinicalNoteCode",
          "label": "Appointment ClinicalNote Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment ClinicalNote Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment ClinicalNote Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "noteNo",
          "label": "Appointment Clinical Note Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "diagnosis",
          "label": "Appointment Diagnosis",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "medicine",
          "label": "Appointment Medicine Details",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "clinicalNoteCode",
          "label": "Appointment ClinicalNote Code"
        },
        {
          "key": "name",
          "label": "Appointment ClinicalNote Name"
        },
        {
          "key": "category",
          "label": "Appointment Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Appointment ClinicalNote Status"
        },
        {
          "key": "noteNo",
          "label": "Appointment Clinical Note Number"
        },
        {
          "key": "diagnosis",
          "label": "Appointment Diagnosis"
        },
        {
          "key": "medicine",
          "label": "Appointment Medicine Details"
        }
      ]
    },
    "AppointmentBillingCase": {
      "entityName": "AppointmentBillingCase",
      "title": "Appointment Billing Cases",
      "route": "/appointment-billing-cases",
      "createAction": "Manage Appointment BillingCase",
      "intro": "Appointment Management uses appointment billing cases to handle appointment operations with domain-specific tracking.",
      "searchPlaceholder": "Search appointment billing cases by code, name, category, owner, or status...",
      "emptyState": "No appointment billing cases have been added yet.",
      "fields": [
        {
          "name": "billingCaseCode",
          "label": "Appointment BillingCase Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Appointment BillingCase Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Appointment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Appointment BillingCase Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Appointment Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Appointment Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Appointment Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "billingCaseCode",
          "label": "Appointment BillingCase Code"
        },
        {
          "key": "name",
          "label": "Appointment BillingCase Name"
        },
        {
          "key": "category",
          "label": "Appointment Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Appointment BillingCase Status"
        },
        {
          "key": "billNo",
          "label": "Appointment Bill Number"
        },
        {
          "key": "amount",
          "label": "Appointment Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Appointment Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready appointment management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage appointment patients for Appointment Management, Track appointment practitioners and operational ownership, Run register patient workflow, Generate appointment reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Appointment Management domain modelling, Healthcare Management CRUD and dashboard design, Appointment workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Appointment Management needs a focused system for appointment patients, appointment practitioners, appointments, appointment clinical notes, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Appointment Management domain modelling",
      "Healthcare Management CRUD and dashboard design",
      "Appointment workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
