#!/usr/bin/env bash
set -euo pipefail

echo "==> Creating Kind cluster..."
kind create cluster --name backstage-portal --config - <<'YAML'
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
  - role: control-plane
  - role: worker
  - role: worker
YAML

echo "==> Creating namespaces..."
kubectl create namespace backstage

echo "==> Deploying PostgreSQL..."
kubectl apply -f kubernetes/base/postgres/

echo "==> Waiting for PostgreSQL..."
kubectl wait --for=condition=available deployment/postgres -n backstage --timeout=120s

echo "==> Deploying Backstage..."
kubectl apply -f kubernetes/base/backstage/

echo "==> Waiting for Backstage..."
kubectl wait --for=condition=available deployment/backstage -n backstage --timeout=180s

echo ""
echo "==> Setup complete!"
echo "    Portal:   kubectl port-forward svc/backstage -n backstage 7007:80"
echo "    Open:     http://localhost:7007"
echo ""
echo "==> To use scaffolder templates, set GITHUB_TOKEN:"
echo "    kubectl set env deployment/backstage -n backstage GITHUB_TOKEN=ghp_your_token"
