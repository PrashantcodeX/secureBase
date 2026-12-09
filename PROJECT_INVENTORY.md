# SecureBase — Project Inventory

## Overview
**SecureBase** is a unified cybersecurity operations platform designed to aggregate, manage, and execute offensive and defensive operations from a single pane of glass. This inventory documents the four core cybersecurity tools discovered on Prashant Kumar's portfolio ([prashantk.tech](https://prashantk.tech/)) and GitHub profile ([github.com/PrashantcodeX](https://github.com/PrashantcodeX)).

---

## 1. VerifEye Browser Security Extension
- **Portfolio Title:** VerifEye Browser Security Extension
- **Tag:** `THREAT INTEL`
- **Category:** Threat Intelligence & Anti-Phishing
- **Year:** 2024
- **Repository URL:** [https://github.com/PrashantcodeX/VerifEye_extension](https://github.com/PrashantcodeX/VerifEye_extension)
- **Live Demo / Manifest:** Manifest V3 (`VERIFEYE__EXTENSION/VerifEye - Extension/manifest.json`)
- **Technology Stack:** JavaScript, Chrome Extension API (MV3), URL Heuristics, Shannon Entropy Analysis, Threat Intelligence Blacklists.
- **Implemented Features:**
  - Real-time domain and URL security inspection before page execution.
  - Sub-10ms URL heuristics and domain entropy scoring.
  - Phishing signature detection and malicious pattern matching.
  - Proactive page quarantine warning modal (`blocked.html`).
  - Chrome Extension popup (`popup.html`), dashboard (`dashboard.html`), and telemetry reporter.
  - Permissions: `activeTab`, `scripting`, `storage`, `tabs`, `notifications`, `<all_urls>`.
- **Integration Approach in SecureBase:**
  - Dedicated **Browser Extension Workspace** (`/extension`).
  - Live Browser Security Simulator & URL Risk Analyzer: tests domain entropy, suspicious TLDs, phishing keywords, and threat flags directly in the command center.
  - Direct download & installation package instructions for developer unpacked mode.
  - Extension bridge status monitoring and telemetry log ingestion.
- **Current Availability:** Source code complete and available on GitHub.

---

## 2. Python Port Scanner (Online Port Scanner)
- **Portfolio Title:** Online Port Scanner
- **Tag:** `NETWORK`
- **Category:** Network Reconnaissance & Telemetry
- **Year:** 2024
- **Repository URL:** [https://github.com/PrashantcodeX/Python_port_Scanner](https://github.com/PrashantcodeX/Python_port_Scanner)
- **Technology Stack:** Python, Socket Programming, Multi-threading, Colorama, Flask.
- **Implemented Features:**
  - Fast multi-threaded TCP/UDP port enumeration.
  - Service signature identification and version banner grabbing.
  - Custom port ranges and standard cyber service probes (FTP, SSH, Telnet, SMTP, DNS, HTTP, HTTPS, SMB, RDP, MySQL, etc.).
  - Latency timing and connection status classification (`OPEN`, `FILTERED`, `CLOSED`).
- **Integration Approach in SecureBase:**
  - Integrated into **Network Reconnaissance & Port Engine** (`/scans` & `/tools`).
  - Web-based execution console with real-time target resolution, port probe queue, service banner inspection, and asset population into the unified Asset Inventory (`/assets`).
  - Interactive terminal simulation showing real-time socket events with ANSI-styled live log streams.
- **Current Availability:** Python script available on GitHub.

---

## 3. RapidScan v1.2 — Multi-Tool Web Vulnerability Scanner
- **Portfolio Title:** RapidScan v1.2
- **Tag:** `AUTOMATION`
- **Category:** Security Automation & Multi-Tool Orchestrator
- **Year:** 2024
- **Repository URL:** [https://github.com/PrashantcodeX/rapid-Scan](https://github.com/PrashantcodeX/rapid-Scan)
- **Technology Stack:** Python 3, Docker, Nmap, Nikto, SQLMap, XSSer, Sublist3r, WhatWeb.
- **Implemented Features:**
  - Multi-engine security orchestrator executing parallel reconnaissance and automated vulnerability detection.
  - Normalized CVE vulnerability scoring across diverse underlying scanners.
  - Web application flaw detection (SQL Injection, XSS, insecure headers, directory traversal, open ports).
  - Generates structured console output and audit reports.
- **Integration Approach in SecureBase:**
  - Embedded as the **Offensive Web & Infrastructure Scanner** (`/scans` & `/vulnerabilities`).
  - Configurable scan profiles: *Fast Surface Recon*, *Full Multi-Vector Audit*, *OWASP Web Vulnerability Sweep*, *Subdomain Enumeration*.
  - Feeds directly into the unified **Vulnerabilities Database** (`/vulnerabilities`) with severity categorization (Critical, High, Medium, Low, Informational), CVSS scoring, and actionable remediation steps.
- **Current Availability:** Python 3 code and Dockerfile available on GitHub.

---

## 4. OWASP Mobile Security Project
- **Portfolio Title:** OWASP Mobile App Security Analyzer
- **Tag:** `APPSEC`
- **Category:** Application Security & Static/Dynamic Code Analysis
- **Year:** 2024
- **Repository URL:** [https://github.com/PrashantcodeX/OWASP_Project](https://github.com/PrashantcodeX/OWASP_Project)
- **Technology Stack:** Python, AST & Regex Engine, APK/IPA Decompilation, PyQt6.
- **Implemented Features:**
  - Static vulnerability audit across 15+ OWASP Mobile Top 10 categories.
  - Manifest analysis: exported components, debuggable flags, dangerous permissions, backup allowed.
  - Secret scanning: hardcoded API keys, bearer tokens, AWS credentials, cryptographic seeds.
  - Cryptographic review: weak algorithms (MD5, SHA1, DES, RC4), hardcoded IVs, insecure random generators.
  - Insecure storage detection and cleartext transmission checks.
  - Structured HTML and JSON vulnerability audit report generation.
- **Integration Approach in SecureBase:**
  - Embedded as the **Mobile Application Security Auditor** (`/tools/owasp-mobile`).
  - Interactive package inspector allowing users to analyze APK/IPA manifests, decompile flags, inspect hardcoded secret findings, and generate security audit certificates.
  - Populates unified vulnerability records into the central dashboard and reports pipeline (`/reports`).
- **Current Availability:** Python analyzer code available on GitHub.

---

## Unified Integration Matrix

| Tool Name | Type | Primary Port/Protocol | Integration Mode | SecureBase Module |
| :--- | :--- | :--- | :--- | :--- |
| **VerifEye** | Chrome MV3 Extension | HTTPS / Chrome API | Live Threat Engine & Sim | `/extension` |
| **Python Port Scanner** | CLI / Socket Network | TCP/UDP Sockets | Socket Probe & Asset Mapper | `/scans`, `/assets` |
| **RapidScan v1.2** | Multi-Tool Orchestrator | Python / Multi-Engine | Multi-Vector Vulnerability Pipeline | `/scans`, `/vulnerabilities` |
| **OWASP Mobile Security** | Static / AST Analyzer | Python / Package AST | AppSec Inspector & Report Engine | `/tools`, `/reports` |
