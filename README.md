# Internal Developer Platform — Backstage Portal

A self-service developer portal built on Backstage that lets engineering teams discover services, create new microservices from templates, view Kubernetes workloads, and browse API documentation — all from one place. No kubectl access needed.

## What This Demonstrates

- **Platform Engineering** — Building internal tooling that improves developer experience
- **Software Catalog** — Service ownership, dependency tracking, API documentation
- **Self-Service Scaffolding** — One-click microservice and Terraform module creation
- **Kubernetes Integration** — Live pod/deployment status inside the portal
- **Golden Path Templates** — Standardized, production-ready project scaffolding

## Architecture

```
┌─────────────────────────────────────────────┐
│          Backstage Developer Portal          │
│  ┌──────────┐ ┌──────────┐ ┌──────────────┐ │
│  │ Catalog  │ │Scaffolder│ │  K8s Plugin  │ │
│  │(services)│ │(create)  │ │ (live pods)  │ │
│  └────┬─────┘ └────┬─────┘ └──────┬───────┘ │
└───────┼─────────────┼──────────────┼─────────┘
        ▼             ▼              ▼
  catalog-info     GitHub        Kubernetes
  .yaml files      Repos         Clusters
```

## Project Structure

```
├── backstage/
│   ├── app-config.yaml                 # Portal configuration
│   ├── package.json                    # Backstage workspace
│   ├── packages/app/src/App.tsx        # Frontend routes + plugins
│   └── plugins/scaffolder-templates/
│       └── microservice/skeleton/      # Template: Flask microservice
├── catalog/
│   ├── systems/taskflow-system.yaml    # System definition
│   ├── components/backend-api.yaml     # Service + database entities
│   ├── apis/tasks-api.yaml             # OpenAPI spec
│   ├── groups/engineering.yaml         # Team ownership
│   └── templates/
│       ├── microservice-template.yaml  # Self-service: create a service
│       └── terraform-module-template.yaml
├── kubernetes/
│   └── base/
│       ├── backstage/deployment.yaml   # Portal K8s deployment
│       └── postgres/deployment.yaml    # Backstage database
├── .github/workflows/
│   └── backstage-ci.yml               # Validate catalog + build
├── scripts/
│   └── setup-portal.sh                # One-command cluster setup
└── docs/
    └── architecture.md
```

## Quick Start

```bash
# Set up Kind cluster with Backstage
chmod +x scripts/setup-portal.sh
./scripts/setup-portal.sh

# Access the portal
kubectl port-forward svc/backstage -n backstage 7007:80
open http://localhost:7007
```

## Scaffolder Templates

### Create a Microservice
1. Open the portal → **Create** tab
2. Choose "Create a Microservice"
3. Fill in: name, owner, port, database needed
4. Click Create → Backstage will:
   - Create a GitHub repo with production-ready boilerplate
   - Push Flask app + Dockerfile + K8s manifests + CI/CD
   - Register the service in the catalog

### Create a Terraform Module
1. Open the portal → **Create** tab
2. Choose "Create a Terraform Module"
3. Fill in: module name, cloud provider
4. Click Create → repo with main.tf, variables.tf, CI validation

## Software Catalog

| Entity | Type | Description |
|--------|------|-------------|
| taskflow | System | The TaskFlow platform |
| taskflow-backend | Component (service) | Flask REST API |
| taskflow-db | Resource (database) | PostgreSQL |
| tasks-api | API (openapi) | Task CRUD endpoints |
| platform-team | Group | Owns templates + infra |
| backend-team | Group | Owns backend services |

## License

MIT
