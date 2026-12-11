# Architecture

## Internal Developer Platform

```
┌──────────────────────────────────────────────────────────────────┐
│                    Backstage Developer Portal                      │
│  ┌────────────┐  ┌───────────┐  ┌──────────┐  ┌──────────────┐ │
│  │ Software   │  │ Scaffolder│  │ TechDocs │  │ Kubernetes   │ │
│  │ Catalog    │  │ (Create)  │  │          │  │ Plugin       │ │
│  └─────┬──────┘  └─────┬─────┘  └──────────┘  └──────┬───────┘ │
└────────┼───────────────┼────────────────────────────────┼────────┘
         │               │                                │
         ▼               ▼                                ▼
  ┌──────────────┐ ┌───────────┐                  ┌──────────────┐
  │ catalog-info │ │  GitHub   │                  │  Kubernetes  │
  │ .yaml files  │ │  Repos    │                  │  Clusters    │
  │ (entities)   │ │ (created) │                  │  (live view) │
  └──────────────┘ └───────────┘                  └──────────────┘
```

## Self-Service Flow

```
Developer                    Backstage                    Infrastructure
    │                            │                              │
    │  "Create Microservice"     │                              │
    ├───────────────────────────→│                              │
    │                            │  Scaffold from template      │
    │                            ├─────────────────────────────→│
    │                            │  Create GitHub repo          │
    │                            │  Push boilerplate code       │
    │                            │  Register in catalog         │
    │                            │  Trigger CI/CD pipeline      │
    │                            │                              │
    │  "View my services"        │                              │
    ├───────────────────────────→│                              │
    │                            │  Show catalog + K8s status   │
    │  ◀─────────────────────────┤                              │
    │  Service health, pods,     │                              │
    │  deploys, API docs, owner  │                              │
```

## Catalog Entity Model

```
System: taskflow
├── Component: taskflow-backend (service)
│   ├── API: tasks-api (openapi)
│   └── Resource: taskflow-db (database)
├── Component: taskflow-frontend (website)
└── Template: microservice-template
    └── Template: terraform-module-template

Groups:
├── platform-team (owns templates, infra)
├── backend-team (owns backend services)
└── frontend-team (owns frontend apps)
```

## Scaffolder Templates

| Template | What it Creates | Includes |
|----------|----------------|----------|
| Microservice | Python Flask service | Dockerfile, CI/CD, K8s manifests, Prometheus metrics, catalog-info.yaml |
| Terraform Module | Reusable IaC module | main.tf, variables.tf, outputs.tf, CI validation, README |

## Trade-offs

| Decision | Why | Alternative |
|----------|-----|-------------|
| Backstage over Port/Cortex | Open-source, extensible, CNCF-backed | Port — SaaS, less customizable |
| GitHub integration | Most common, free for public repos | GitLab — better built-in CI |
| PostgreSQL for Backstage | Required by Backstage, reliable | SQLite — simpler, not prod-ready |
| Scaffolder templates | Self-service reduces platform team load | Manual repo creation — slow |
| Kubernetes plugin | Real-time pod/deploy visibility | CLI-only — devs need kubectl access |
