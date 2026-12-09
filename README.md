# SECUREBASE — Unified Cybersecurity Operations Platform
> **"Your Security. One Command Center."**

SecureBase is a unified security operations center (SOC) and command application that integrates Prashant Kumar's four core cybersecurity projects into a synchronized, single-pane-of-glass dashboard.

---

## 🎯 Discovered Projects & Integration Architecture

SecureBase unifies four cybersecurity systems discovered from [prashantk.tech](https://prashantk.tech/):

1. **VerifEye Browser Security Extension** (`/extension`)
   - **Repository:** [PrashantcodeX/VerifEye_extension](https://github.com/PrashantcodeX/VerifEye_extension)
   - **Type:** Chrome Manifest V3 Browser Extension & Real-time Phishing Interceptor.
   - **Capabilities:** Sub-10ms URL heuristics, Shannon character entropy calculation ($H = -\sum p \log_2 p$), suspicious TLD detection, homoglyph attack prevention, and simulated `blocked.html` quarantine modal.

2. **Python Port Reconnaissance Engine** (`/port-scanner` & `/scans`)
   - **Repository:** [PrashantcodeX/Python_port_Scanner](https://github.com/PrashantcodeX/Python_port_Scanner)
   - **Type:** Multi-threaded Network Reconnaissance & Socket Telemetry.
   - **Capabilities:** High-throughput concurrent TCP/UDP socket probes, service version banner extraction (FTP, SSH, Telnet, HTTP, SMB, RDP, MySQL), latency benchmarks, and automatic population into the Asset Inventory.

3. **RapidScan v1.2 Multi-Tool Orchestrator** (`/rapidscan` & `/vulnerabilities`)
   - **Repository:** [PrashantcodeX/rapid-Scan](https://github.com/PrashantcodeX/rapid-Scan)
   - **Type:** Offensive Web Vulnerability Automation & Multi-Tool Orchestrator.
   - **Capabilities:** Coordinates Nmap, Nikto, SQLMap, XSSer, Sublist3r, and WhatWeb. Normalizes disparate scanner outputs into unified CVSS v3.1 vulnerability records with remediation advice.

4. **OWASP Mobile Application Security Analyzer** (`/owasp-mobile` & `/tools`)
   - **Repository:** [PrashantcodeX/OWASP_Project](https://github.com/PrashantcodeX/OWASP_Project)
   - **Type:** Static Application Security Testing (SAST) & AST Analyzer.
   - **Capabilities:** Audits Android APK and iOS IPA packages against 15+ OWASP Mobile Top 10 categories: hardcoded AWS/IAM credentials, cleartext HTTP, debuggable bit flags, ADB backup risks, and dangerous runtime permissions. Computes security grades ($A+$ to $F$).

---

## 🎨 Visual Identity & Design System

- **Glassmorphism Water Morphism:** Deep background blur (`backdrop-blur-2xl` / 24–28px), subtle specular reflections (`water-reflection`), and translucent dark charcoal surfaces (`rgba(20, 21, 26, 0.68)`).
- **Poppy, High-Contrast Cyber Palette (Strictly avoiding generic AI purple/blue):**
  - **Primary Brand Accent:** Red-Orange (`#FF3B24`) & Electric Sunset (`#FF6045`)
  - **Operational & Safe State:** Neon Mint Emerald (`#00F5A0`)
  - **Warning & Probing State:** Cyber Amber (`#FFB800`)
  - **Critical CVE Defect State:** Vivid Crimson (`#FF2E54`)
  - **Network & Socket Telemetry:** Electric Aqua Cyan (`#00E5FF`)
  - **Base Charcoal:** `#08090B` & `#101114`
- **Design Form Factor:**
  - **NO Pill Buttons:** Strict, sharp, modern rectangular beveled aesthetic (`rounded-md` / `rounded-lg`).
  - High information density inspired by the KYNTRA cybersecurity operations layout.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v24)
- npm 9+

### Installation & Local Run
```bash
# Clone or enter workspace
cd SecureBase

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will launch at `http://localhost:3000`.

### Production Build
```bash
npm run build
```
Generates optimized static assets in `/dist`.

---

## 📂 Project Architecture

```
SecureBase/
├── PROJECT_INVENTORY.md         # Detailed discovery inventory of Prashant's projects
├── INTEGRATION_STATUS.md        # Technical architecture and integration matrix
├── README.md                    # Platform documentation
├── .env.example                 # Environment configuration template
├── package.json                 # Scripts and dependencies
├── tailwind.config.js           # Water-glassmorphism tokens & cyber color palette
├── vite.config.js               # Vite build configuration
├── index.html                   # HTML5 root shell
└── src/
    ├── main.jsx                 # Application entry point
    ├── App.jsx                  # Root state container & navigation router
    ├── index.css                # Deep blur glass water morphism & cyber mesh
    ├── data/
    │   └── initialData.js       # Real security data fixtures (tools, CVEs, assets)
    ├── services/
    │   └── securityEngine.js    # Shannon entropy, URL heuristics & socket simulator
    └── components/
        ├── layout/
        │   ├── Sidebar.jsx      # KYNTRA-inspired collapsible navigation
        │   └── TopNav.jsx       # Global search, health telemetry, & quick-actions
        ├── dashboard/
        │   └── OverviewDashboard.jsx # Central SOC overview & severity metrics
        ├── tools/
        │   ├── ToolRegistry.jsx          # Central entry point for all 4 engines
        │   ├── ExtensionWorkspace.jsx    # VerifEye MV3 simulator & quarantine
        │   ├── PortScannerWorkspace.jsx  # Multi-threaded socket probes & banners
        │   ├── RapidScanWorkspace.jsx    # Multi-tool web orchestrator pipeline
        │   └── OwaspAppSecWorkspace.jsx  # Mobile AST decompiler & OWASP audit
        ├── vulnerabilities/
        │   └── VulnerabilitiesTable.jsx  # Compact CVE table with remediation modal
        ├── assets/
        │   └── AssetInventory.jsx        # Monitored perimeter targets & open ports
        ├── scans/
        │   └── ScansManagement.jsx       # Diagnostic profiles & live execution logs
        ├── reports/
        │   └── ReportsCenter.jsx         # Compliance reports & markdown exporter
        ├── activity/
        │   └── ActivityLogs.jsx          # Immutable audit trail
        ├── integrations/
        │   └── IntegrationsHub.jsx       # API bridges & service worker sync
        ├── settings/
        │   └── PlatformSettings.jsx      # Target authorization & security posture
        └── ui/
            ├── CyberButton.jsx           # Sharp, non-pill cyber action button
            ├── GlassCard.jsx             # Water-morphism translucent surface
            ├── SeverityBadge.jsx         # High-contrast severity pills
            └── Modal.jsx                 # Deep blur modal dialog
```

---

## 🔒 Security Best Practices
- **SSRF Prevention:** Enforces authorized target allowlists configured under `/settings`.
- **Target Verification:** Scans restricted to systems owned or explicitly authorized by the security lead.
- **Chrome MV3 Isolation:** Extension operates within standard browser sandbox boundaries.
- **Zero Shell Injection:** Eliminates arbitrary shell command execution risks through structured parameter normalization.
