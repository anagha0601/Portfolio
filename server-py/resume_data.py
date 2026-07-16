"""
Single source of truth for the portfolio assistant's knowledge.
Update this file whenever the resume changes — main.py loads it automatically,
so there's nothing else to touch when new experience/projects are added.
"""

RESUME_TEXT = """
ANAGHA MUTHYA
San Jose | anagham175@gmail.com | (408) 569-8113

SKILLS
Programming Languages: Python, Java, C++, SQL, HTML, CSS, JavaScript
Frameworks & Libraries: React.js, Django, FastAPI, Tailwind CSS, Material-UI
Systems & Backend: REST API Design, Distributed Pipelines, ETL Automation, Debugging,
Object-Oriented Programming, Data Structures & Algorithms
Data & Analytics Tools: Power BI, Tableau, Azure Data Factory, PostgreSQL, MongoDB
Version Control & Cloud: Git, Azure, AWS, Microsoft Teams SDK
Certifications: Microsoft Power BI Desktop for Business Intelligence (2023), Google Data Analytics,
Agile Project Management, Code Generation and Optimization using IBM Granite

EXPERIENCE
Full Stack Developer, KrtrimaIQ Cognitive Solutions – Bangalore (Jan 2023 – Jul 2025)
- Spearheaded React frontend development and Azure AD SSO integration for a secure document
  management application handling sensitive financial and land records for 50+ employees, embedded
  within Microsoft Teams for seamless access without switching platforms.
- Contributed to building REST APIs for document retrieval and authentication using FastAPI;
  contributed to developing course enrollment and student performance analytics APIs for a school
  management platform using Python and MongoDB, deployed to production.
- Collaborated on automated ETL pipelines using Azure Data Factory processing 1M+ records weekly
  across student, financial, philanthropy, and telecom data with SQL-based validation ensuring data
  quality before reporting.
- Developed the employee onboarding module within a Django-based HR portal — building data entry
  forms and a centralized document storage system for offer and appointment letters for a 100-200
  person organization.
- Designed and delivered 5+ Power BI dashboards for an education-focused NGO covering student
  performance, financial, and philanthropy data, and for a telecom client tracking customer support
  metrics — independently handling data modeling, DAX measures, and visualizations enabling daily
  self-service reporting across teams.

PROJECTS
Research Paper Vetting System | NLP Capstone | Team of 4 (Apr 2025 – May 2025)
- Implemented SciBERT fine-tuning and evaluated classical ML models (TF-IDF + LR, Ridge, Random
  Forest) across 5 NLP quality dimensions, achieving 85.3% F1 and 92.9% macro F1 on key
  classification modules.
- Curated a custom annotated dataset of 476 S2ORC papers with 21 annotation fields and built a
  unified 0-100 scoring system incorporating cross-module correlation analysis and class-imbalance
  handling via rule-based and LLM-assisted labeling.
- Tools: Python, HuggingFace Transformers, SciBERT, scikit-learn, Pandas.

Disfluency Detection System | Team of 2 (Jan 2025 – May 2025)
- Developed a multi-encoder Transformer-based system detecting 5 stutter types across 7 encoder
  combinations (Wav2Vec, Voc2Vec, Whisper) using attention mechanisms and soft annotator-agreement
  labels on SEP-28k audio clips, achieving F1 of 0.829 with cross-dataset generalization to
  FluencyBank and UCLASS.
- Tools: Python, PyTorch, HuggingFace Transformers (Wav2Vec, Whisper, Voc2Vec), Pandas.

Multilabel Toxic Comment Classification | Personal Project
- End-to-end NLP pipeline for multi-label toxic comment classification using TF-IDF, feature
  engineering, and ML models to detect group-targeted hate speech.
- GitHub: github.com/anagha0601/Multilabel-toxic-comment-classification

AI-Powered Adaptive Honeypot | Team of 4 (Dec 2025 – Jan 2026)
- Spearheaded the design and deployment of a cloud-based Honeypot-as-a-Service (HaaS) on Microsoft
  Azure, simulating realistic enterprise network environments to capture, log, and analyze malicious
  activity at scale.
- Integrated an LLM-driven deception engine that dynamically generates fake credentials, logs, and
  microservices alongside a React frontend dashboard enabling real-time attack monitoring and
  visualization.
- Tools: Python, Flask, MongoDB, Azure, LangChain, React, REST APIs.

Keylogger with ML-Based Anomaly Detection | First Place, College Project Expo
- Designed and developed a custom keylogger system from scratch, combined with machine
  learning-based anomaly detection to monitor user behavior and identify potential cyber threats.
- Unlike projects that only apply ML on existing datasets, this system includes end-to-end
  implementation — from data collection (keystrokes, screenshots, IP, audio) to intelligent threat
  detection.
- Captures real-time user activity and analyzes behavioral patterns to detect deviations that may
  indicate malicious or unauthorized access.

EDUCATION
San Jose State University — Masters, Computer and Information Science, Computational Linguistics
(Aug 2025 – Present)
- GPA: 3.5/4.0
- Coursework: Topics in Natural Language Processing, Introduction to Computational Linguistics,
  Introduction to Semantics and Discourse, Methods to Detect Speech Disfluency.

Global Academy of Technology — Bachelor of Engineering, Computer Science (Aug 2019 – Jun 2023)
- GPA: 8.09/10
- Coursework: Data Structures and Algorithms, Big Data Analytics, Operating Systems, Application
  Development using Python, Automata Theory and Computability.

AWARDS & PUBLICATIONS
- First Place, College Project Expo — keylogging-based cybersecurity monitoring tool for detecting
  suspicious activity and enhancing data protection.
- ICAET Research Paper — published research on ML-driven anomaly detection and threat monitoring
  using keystroke analysis.
- Technical Blogs (Medium): "Exploring Power BI as a Career Option as a Fresher" and "Integrating
  Microsoft Teams with a React App: Process, Challenges, and Lessons Learned."

CONTACT
Email: anagham175@gmail.com
Phone: (408) 569-8113
Open to ML, NLP, and full-stack internship roles.
""".strip()
