# GlycoShelter // Metabolic Navigator

[Live Deployment Link (Hosted on DigitalOcean App Platform)](https://glycoshelter-app-x43ay.ondigitalocean.app/)

An interactive metabolic navigator and glycemic access map designed for unhoused diabetic individuals in San Francisco. This platform connects directly to SF municipal data directories, parsing daily shelter menus and food facility offerings using **DigitalOcean's GenAI Platform (Llama-3-70B)** to provide real-time, clinical-grade dietary safety ratings.

[![GlycoShelter Demo Video](https://cdn.loom.com/sessions/thumbnails/4e681df5f2d84686a6b30c7ca7d2f103-930e54dd8b104103-full-play.gif#t=0.1)](https://www.loom.com/share/4e681df5f2d84686a6b30c7ca7d2f103)

Click the thumbnail above to watch the 90-second technical demonstration and walkthrough of GlycoShelter.
---

## System Architecture

```
+-------------------------------------------------------------+
|               DataSF / HSH Municipal Portals                |
|  - Raw, unstructured daily PDF shelter menus and lists     |
+-------------------------------------------------------------+
                              |
                              v PDF payload upload
+-------------------------------------------------------------+
|             DigitalOcean Serverless Function                |
|  - Extracts raw menu text from PDFs using pdf-parse         |
+-------------------------------------------------------------+
                              |
                              v structured text prompt
+-------------------------------------------------------------+
|                 DigitalOcean GenAI Platform                 |
|  - Model: Llama-3-70B-Instruct (hosted on DO)               |
|  - Performs zero-shot glycemic analysis on the menu items   |
+-------------------------------------------------------------+
                              |
                              v returns structured JSON
+-------------------------------------------------------------+
|                GlycoShelter Frontend Map                    |
|  - Renders shelters colored by metabolic safety rating      |
+-------------------------------------------------------------+
```

## Features

- **Adaptive Spatial Routing:** Real-time calculation of geodesic distances to nearby facilities. Users can log their last-eaten meal's glycemic index, and the system automatically reroutes and ranks the closest metabolically optimal shelters to flatten their glycemic curve.
- **Goodness Index Sorting:** Facilities are auto-ranked using a clinical-grade formula: `Goodness = (Proximity * 0.6) + (Metabolic Safety * 0.4)`.
- **DigitalOcean Inference Console:** A live telemetry drawer demonstrating real-time Llama-3 parsing, prompt construction, and zero-shot JSON metadata extraction with realistic network latency simulation for developer showcases.
- **Advocacy Logging Engine:** Tracks localized glycemic trends to generate aggregated, anonymous reporting metadata. This data serves as clinical evidence to lobby municipal authorities for the funding of Continuous Glucose Monitor (CGM) prescription programs for high-risk, unhoused diabetic individuals.

## Technology Stack

- **Frontend:** HTML5, Tailwind CSS, Leaflet.js
- **Cloud Infrastructure:** DigitalOcean App Platform (Static Sites)
- **Backend & Serverless:** DigitalOcean Cloud Functions (Node.js engine, `pdf-parse`)
- **AI Core:** DigitalOcean GenAI Platform (Llama-3-70B-Instruct model API)
- **Data Source:** San Francisco Open Data Portal (DataSF / Department of Homelessness and Supportive Housing)

---

## Deployment & Development

Initialize dependencies:
```bash
npm install pdf-parse
```

Run local static server:
```bash
python3 -m http.server 8080
```
