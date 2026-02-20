```mermaid
flowchart LR

%% Core Pipeline
Mic[Mic Input] --> TFJS[TF.js Model]
TFJS --> Pred[Prediction & Scores]

%% Metrics
Pred --> Metrics[Metrics Engine]

%% UI Placement (Right Side)
Pred --> UI[UI Dashboard]
Metrics --> UI

%% User
User --> UI

%% Validation & Export (Left of UI logically)
UI --> Validation[Validation Tools]
UI --> Export[Logs Export]

%% Feedback Loop
Validation --> Metrics
```
