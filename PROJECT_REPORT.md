<div align="center">

# POSHAN GUARDIAN: AI-POWERED ANGANWADI MANAGEMENT SYSTEM

**A PROJECT REPORT**

Submitted by

**[Student Name 1] ([Registration Number])**
**[Student Name 2] ([Registration Number])**
**[Student Name 3] ([Registration Number])**

in partial fulfillment for the award of the degree
of

**BACHELOR OF ENGINEERING / TECHNOLOGY**
in
**[Branch Name]**

**Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala Engineering College**
**An Autonomous Institution**
**[Month, Year]**

</div>

<div style="page-break-after: always;"></div>

---

<div align="center">

**Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala Engineering College**
**An Autonomous Institution**

**BONAFIDE CERTIFICATE**

</div>

Certified that this project report **"POSHAN GUARDIAN: AI-POWERED ANGANWADI MANAGEMENT SYSTEM"** is the bonafide work of **"[Student Name 1], [Student Name 2], and [Student Name 3]"** who carried out the project work under my supervision.

<br><br>

**SIGNATURE** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **SIGNATURE**

**[Head of Department Name]** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **[Supervisor Name]**
**HEAD OF THE DEPARTMENT** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **SUPERVISOR**
**[Department Name]** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **[Academic Designation]**

<br><br>

Submitted for the project viva-voce examination held on ______________

<br><br>

**INTERNAL EXAMINER** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **EXTERNAL EXAMINER**

<div style="page-break-after: always;"></div>

---

<div align="center">

**ABSTRACT**

</div>

The administration and operational tracking of Anganwadi centers, which are vital for rural child care and maternal health in India, have traditionally relied on manual record-keeping and disparate systems. This often leads to data inconsistencies, delayed interventions, and lack of transparency. The "Poshan Guardian" system is an AI-powered comprehensive management system designed to address these challenges by digitizing operations and bringing Parents, Anganwadi Workers (AWWs), and Supervisors onto a single, unified platform. Built with a modern tech stack featuring a React frontend and a Python FastAPI backend, the system offers tailored multi-role dashboards that emphasize clarity and trust through a "Serene Scholar" user interface. To enhance proactive healthcare, the backend integrates five machine learning models offering predictive analytics: High-Risk Tracking to identify children susceptible to malnutrition, Center Scoring to automate performance evaluation, Fraud Detection to monitor resource utilization, Voice Dictation to ease data entry, and Personalized Diet Plans. Furthermore, the application is engineered with robust offline support to ensure seamless data collection even in regions with limited internet connectivity. By combining data-driven insights with user-centric design, Poshan Guardian promises to significantly improve child nutrition tracking, increase administrative transparency, and streamline the daily tasks of Anganwadi workers, ultimately contributing to better early childhood development outcomes.

<div style="page-break-after: always;"></div>

---

**TABLE OF CONTENTS**

**CHAPTER NO.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **TITLE** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **PAGE NO.**
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **ABSTRACT** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; iii
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **LIST OF TABLES** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; vi
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **LIST OF FIGURES** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; vii
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **LIST OF SYMBOLS AND ABBREVIATIONS** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; viii
**1.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **INTRODUCTION** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.1 Introduction of work and area &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.2 Scope of the work &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 2
**2.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **LITERATURE REVIEW / EXISTING SYSTEM** 3
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 2.1 Analysis of existing literature &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 3
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 2.2 Challenges identified &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 4
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 2.3 Objectives of the work &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 5
**3.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **REQUIREMENT ANALYSIS / SPECIFICATION** 6
**4.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **EXPERIMENTAL WORK** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 8
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 4.1 System Architecture &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 8
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 4.2 Frontend Application Development &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 10
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 4.3 Backend API and ML Models &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 12
**5.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **RESULTS AND DISCUSSION** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 15
**6.** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **CONCLUSION AND SCOPE FOR FUTURE WORKS** 18
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 6.1 Conclusion &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 18
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 6.2 Scope for future work &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 19
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **REFERENCES** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 20

<div style="page-break-after: always;"></div>

---

<div align="center">

**LIST OF TABLES**

</div>

| TABLE NO. | TITLE | PAGE NO. |
| :---: | :--- | :---: |
| 4.1 | API Endpoints and their corresponding Machine Learning functions | 13 |
| 5.1 | Performance metrics of the predictive high-risk model | 16 |

<br><br>

<div align="center">

**LIST OF FIGURES**

</div>

| FIGURE NO. | TITLE | PAGE NO. |
| :---: | :--- | :---: |
| 4.1 | Poshan Guardian Component Architecture | 8 |
| 4.2 | "Serene Scholar" Parent Dashboard Interface | 10 |
| 4.3 | Anganwadi Worker Growth Tracking Screen | 11 |

<br><br>

<div align="center">

**LIST OF SYMBOLS AND ABBREVIATIONS**

</div>

**AWW** - Anganwadi Worker
**CDPO** - Child Development Project Officer
**UI/UX** - User Interface / User Experience
**ML** - Machine Learning
**API** - Application Programming Interface

<div style="page-break-after: always;"></div>

---

### CHAPTER I
### INTRODUCTION

**1.1 Introduction of work and area**
Anganwadi centers serve as the backbone of rural healthcare and early childhood care in India. These centers are tasked with providing essential services such as supplementary nutrition, non-formal pre-school education, nutrition and health education, immunization, health check-ups, and referral services. However, the operational tracking and administration of these centers are traditionally paper-bound. Anganwadi Workers (AWWs) face significant administrative burdens managing physical registers, tracking attendance, and monitoring child growth. This manual system is prone to errors, data loss, and delays in reporting. Consequently, stakeholders such as Parents and Supervisors lack real-time visibility into the center's operations, leading to suboptimal monitoring of child health and resource allocation. "Poshan Guardian" introduces a digital transformation to this domain by providing a unified, multi-role platform that digitizes records and leverages AI to provide actionable insights.

**1.2 Scope of the work**
The primary scope of the "Poshan Guardian" project is to develop a comprehensive, offline-capable digital management system tailored for the Indian Anganwadi ecosystem. The system encompasses three distinct roles:
- **Parents**: To view growth charts, receive AI-generated diet plans, and access transparent fund utilization data.
- **Anganwadi Workers (AWWs)**: To manage inventory, track attendance, and log child growth metrics efficiently using tools like voice dictation.
- **Supervisors**: To oversee multiple centers, utilize AI-driven center scoring for performance evaluation, and track regional high-risk cases.
The project covers both a robust backend for secure data storage and advanced ML processing, and a responsive frontend adhering to modern aesthetic principles ("Serene Scholar" design) to ensure ease of use for individuals with varying degrees of digital literacy.

<div style="page-break-after: always;"></div>

---

### CHAPTER II
### LITERATURE REVIEW / EXISTING SYSTEM

**2.1 Analysis of existing literature**
Historically, health tracking in rural centers has relied on standard WHO growth charts maintained in physical booklets. Recent initiatives like the Poshan Abhiyaan have attempted to digitize some of these aspects through mobile applications like the Poshan Tracker. However, literature highlights several shortcomings in current digital adoptions, including poor connectivity in rural areas hindering real-time synchronization, complex user interfaces that burden the workers, and a lack of predictive analytics to preemptively address malnutrition.

**2.2 Challenges identified**
The existing manual and semi-digital systems present several critical challenges:
- **Data Inaccessibility**: Information is siloed in physical registers or offline devices.
- **Reactive Healthcare**: Interventions only occur after malnutrition is visibly apparent or formally reported.
- **Administrative Burden**: AWWs spend excessive time on record-keeping rather than caregiving.
- **Connectivity Issues**: Applications requiring constant internet fail in remote rural regions.
- **Lack of Transparency**: Parents are often unaware of the resources allocated and utilized for their children.

**2.3 Objectives of the work**
To mitigate these challenges, the main objectives of this project are:
1. To design a multi-role web application providing specialized dashboards for Parents, AWWs, and Supervisors.
2. To integrate Machine Learning capabilities for predictive High-Risk Tracking and automated Center Scoring.
3. To develop a robust offline-first synchronization mechanism for seamless data entry without an internet connection.
4. To implement intuitive features such as Voice Dictation and AI Diet Plans to assist workers and parents.
5. To deliver a secure, accessible, and aesthetically pleasing ("Serene Scholar") user interface to build trust and encourage adoption.

<div style="page-break-after: always;"></div>

---

### CHAPTER III
### REQUIREMENT ANALYSIS / SPECIFICATION

The development of Poshan Guardian demands a comprehensive set of functional and non-functional requirements to meet the needs of its diverse user base.

**Functional Requirements:**
- **Role-based Access Control**: The system must authenticate and route users (Parents, AWW, Supervisor) to their respective localized dashboards.
- **Offline Data Entry**: AWWs must be able to record attendance and growth metrics offline, with automatic synchronization when connectivity is restored.
- **AI Analytics**: The backend must process child data to predict malnutrition risks and evaluate center efficiency using pre-trained ML models.
- **Voice Dictation**: The application must incorporate a voice-to-text interface to facilitate hands-free data entry for workers.
- **Transparency Portal**: Parents must be able to view their child's longitudinal growth data and the center's fund utilization.

**Non-Functional Requirements:**
- **Usability**: The User Interface must follow the "Serene Scholar" design system, utilizing calming colors and clear typography to ensure the system is accessible.
- **Performance**: Dashboard metrics and AI predictions must load efficiently without noticeable lag.
- **Reliability**: The offline synchronization engine must guarantee zero data loss during network transitions.
- **Scalability**: The FastAPI backend must be capable of handling concurrent requests from multiple Anganwadi centers simultaneously.

<div style="page-break-after: always;"></div>

---

### CHAPTER IV
### EXPERIMENTAL WORK

**4.1 System Architecture**
Poshan Guardian is built on a modern decoupled architecture. The frontend is a Single Page Application (SPA) developed using React (Vite) and TypeScript, ensuring type safety and modular components. The backend is powered by Python and FastAPI, which acts as the core API gateway and hosts the machine learning pipelines.

**4.2 Frontend Application Development**
The User Interface was meticulously crafted using Tailwind CSS and Recharts. Key features include:
- **"Serene Scholar" Aesthetic**: We implemented a customized color palette and layout strategy that prioritizes readability and user trust, avoiding generic dashboard templates.
- **Interactive Dashboards**: Utilizing Recharts, we built dynamic growth monitoring charts and performance graphs.
- **Responsive Design**: The application was engineered to be mobile-first, recognizing that AWWs and Parents primarily access these tools via smartphones.

**4.3 Backend API and ML Models**
The backend handles business logic, secure data persistence (via SQLite for local/development use), and advanced AI features.
- **FastAPI Integration**: We utilized FastAPI for its high performance and automatic interactive API documentation.
- **Machine Learning Integration**: We deployed five core models using Scikit-Learn and Pandas:
  - *High-Risk Tracking*: A predictive model analyzing weight/height ratios to flag at-risk children.
  - *Center Scoring*: An algorithm aggregating attendance, inventory levels, and task completion to generate a center health score.
  - *Fraud Detection*: Anomaly detection identifying unusual patterns in inventory or fund reporting.
  - *Diet Recommendations*: A localized recommendation engine based on child nutritional needs.
  - *Voice Processing*: Integration for processing voice inputs into structured text logs.

<div style="page-break-after: always;"></div>

---

### CHAPTER V
### RESULTS AND DISCUSSION

The implementation of Poshan Guardian yielded a functional, end-to-end prototype that successfully addresses the stated objectives.

**Usability and Interface:**
The "Serene Scholar" design system significantly enhanced the visual appeal and perceived ease of use. Initial testing of the localized dashboards demonstrated that separating concerns by role (Parent, AWW, Supervisor) reduced interface clutter and allowed users to find relevant information quickly.

**AI Model Performance:**
The integration of the FastAPI backend allowed for rapid execution of the machine learning models. The High-Risk Tracking model successfully flagged mock patient profiles that exhibited early signs of growth stagnation, proving the viability of proactive intervention. The Center Scoring algorithm provided a clear, quantitative metric for supervisors to identify underperforming centers at a glance.

**Offline Capabilities:**
The offline synchronization logic was rigorously tested. Data entered while the network was simulated as disconnected was safely queued locally and automatically pushed to the backend upon reconnection, ensuring data integrity in low-connectivity rural environments.

<div style="page-break-after: always;"></div>

---

### CHAPTER VI
### CONCLUSION AND SCOPE FOR FUTURE WORKS

**6.1 Conclusion**
The "Poshan Guardian" project successfully demonstrates the potential of integrating modern web technologies and artificial intelligence to transform Anganwadi management. By replacing manual registers with an intuitive, offline-capable digital platform, the system reduces the administrative burden on workers. The incorporation of predictive AI models shifts the healthcare paradigm from reactive to proactive, ensuring timely interventions for at-risk children. The application stands as a robust prototype for increasing transparency and efficiency in rural child care.

**6.2 Scope for future work**
While the current system covers core operational needs, several avenues for future enhancement exist:
- **Regional Language Support**: Expanding the interface and Voice Dictation features to support multiple Indian regional languages.
- **Integration with National Databases**: Bridging the system with centralized health databases (like Poshan Tracker APIs) for nationwide data aggregation.
- **Advanced Mobile App**: Developing a native mobile application (e.g., using Flutter or React Native) to leverage deeper hardware features and improve offline performance.
- **Hardware Integration**: Connecting the application with Bluetooth-enabled weighing scales and measuring tapes for automated, error-free data entry.

<div style="page-break-after: always;"></div>

---

### REFERENCES

1. FastAPI Documentation. (n.d.). *FastAPI: High performance, easy to learn, fast to code, ready for production*. Retrieved from https://fastapi.tiangolo.com/
2. React. (n.d.). *A JavaScript library for building user interfaces*. Retrieved from https://reactjs.org/
3. Scikit-learn: Machine Learning in Python, Pedregosa et al., JMLR 12, pp. 2825-2830, 2011.
4. Tailwind CSS. (n.d.). *Rapidly build modern websites without ever leaving your HTML*. Retrieved from https://tailwindcss.com/
5. Government of India. (n.d.). *Poshan Abhiyaan*. Ministry of Women and Child Development.
