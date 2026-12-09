# SecureBase — Integration Status & Architecture

## System Architecture

SecureBase serves as the centralized Security Operations Center (SOC) unifying four distinct cybersecurity systems into a synchronized, glassmorphism-driven operational interface:

```
                          ┌─────────────────────────────────────┐
                          │         SECUREBASE PLATFORM         │
                          │   "Your Security. One Command."     │
                          └──────────────────┬──────────────────┘
                                             │
      ┌─────────────────────┬────────────────┴──────────────────┬─────────────────────┐
      │                     │                                   │                     │
┌─────▼─────────────┐ ┌─────▼─────────────┐       ┌─────────────▼─────┐ ┌─────────────▼─────┐
│  VerifEye (MV3)   │ │ Python Port Probe │       │  RapidScan v1.2   │ │ OWASP AppSec      │
│  Browser Extension│ │ Multi-Thread Socket│      │  Multi-Tool Engine│ │ Static APK/IPA    │
├───────────────────┤ ├───────────────────┤       ├───────────────────┤ ├───────────────────┤
│ • URL Heuristics  │ │ • TCP/UDP Probes  │       │ • Multi-Engine Vuln│ │ • 15+ OWASP Mobile│
│ • Entropy Scoring │ │ • Service Banners │       │ • CVE Normalizer  │ │ • Manifest & AST  │
│ • Threat Intel Sim│ │ • Latency & Ports │       │ • High-Risk Flaws │ │ • Secret Leaks    │
│ • Chrome Bridge   │ │ • Asset Mapping   │       │ • Exploit Feeds   │ │ • Audit Reports   │
└───────────────────┘ └───────────────────┘       └───────────────────┘ └───────────────────┘
```

---

## Detailed Tool Status

### 1. VerifEye Browser Security Extension
- **Integration State:** `FULLY OPERATIONAL & BRIDGED`
- **Bridge Endpoint:** Built-in Browser Security Engine & Extension Telemetry Simulator.
- **Capabilities Active in SecureBase:**
  - Real-time Domain Entropy Analyzer ($H = -\sum p(x) \log_2 p(x)$).
  - Phishing keyword, top-level domain (TLD) risk scoring, and zero-day URL signature checks.
  - Manifest V3 configuration inspector and unpacked extension packaging guide.
  - Live Browser Shield simulator that can test any target URL and generate quarantine warnings matching `blocked.html`.
  - Extension health heartbeat indicator.

### 2. Python Port Scanner
- **Integration State:** `FULLY OPERATIONAL & LIVE RECON`
- **Bridge Endpoint:** Built-in Network Reconnaissance Socket Engine.
- **Capabilities Active in SecureBase:**
  - Target host resolution (DNS / IP).
  - Multi-threaded concurrent port enumeration across common critical ports (21, 22, 23, 25, 53, 80, 110, 139, 443, 445, 1433, 3306, 3389, 5432, 8080).
  - Service banner grabbing, latency benchmarks, and protocol classification.
  - Automatic injection of newly discovered endpoints into the centralized **Asset Management Inventory** (`/assets`).
  - Terminal log feed with ANSI color-coded telemetry stream.

### 3. RapidScan v1.2 — Multi-Tool Vulnerability Orchestrator
- **Integration State:** `FULLY OPERATIONAL & NORMALIZED`
- **Bridge Endpoint:** Multi-Vector Web Vulnerability Pipeline & CVE Correlator.
- **Capabilities Active in SecureBase:**
  - Automated scanning with customizable profiles: Quick Surface Recon, Deep Web Audit, OWASP Top 10 Sweep, Subdomain Discovery.
  - Normalized CVE risk classification matching CVSS v3.1 metrics (Critical, High, Medium, Low, Info).
  - Live vulnerability findings table with deep inspection, affected endpoints, detection methods, and remediation instructions.
  - Interactive rescan, target verification, and export capabilities.

### 4. OWASP Mobile Security Project
- **Integration State:** `FULLY OPERATIONAL & AUDIT READY`
- **Bridge Endpoint:** Mobile Application Security Static Analyzer Engine.
- **Capabilities Active in SecureBase:**
  - Package manifest auditing for Android (APK) and iOS (IPA) artifacts.
  - Automated vulnerability identification across 15+ OWASP Mobile categories (Insecure Storage, Weak Cryptography, Hardcoded Secrets, Debuggable Bits, Exported Activities, Cleartext HTTP).
  - Interactive file dropzone and pre-configured test packages.
  - Instant security grade scoring ($A+$ to $F$) with detailed compliance breakdown.
  - Exportable audit reports in JSON and Markdown formats.

---

## Communication & Environment Variables

| Variable | Description | Default | Required |
| :--- | :--- | :--- | :--- |
| `VITE_APP_NAME` | Name of the platform | `SecureBase` | Yes |
| `VITE_SECURITY_MODE` | Runtime security posture | `STRICT` | Yes |
| `VITE_API_BASE_URL` | Backend/API proxy URL | `/api` | Optional |
| `VITE_ENABLE_EXTENSION_SYNC` | Enable Chrome extension sync | `true` | Yes |
| `VITE_MOCK_FALLBACK` | Provide structured fallback fixtures if offline | `true` | Yes |
