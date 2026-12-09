# cicd-final-project

## Project Overview
This repository (`cicd-final-project`) implements an end-to-end CI/CD pipeline using GitHub Actions, Tekton, and OpenShift Pipelines to lint, test, build, and deploy a containerized sample application.

## Pipeline Components
- **GitHub Actions (`.github/workflows/workflow.yml`):** Runs automated code linting (`ESLint` / `flake8`) and unit tests (`Jest` / `nose`) on push and pull request events.
- **Tekton Tasks (`.tekton/tasks.yml`):** Defines custom Tekton tasks for workspace cleanup and automated unit test execution.
- **OpenShift Pipelines (`oc-pipelines-oc-final`):** Builds and deploys the verified application to an OpenShift cluster using a PersistentVolumeClaim workspace.

## Repository Structure
- `README.md` — Project name and documentation
- `.github/workflows/workflow.yml` — GitHub Actions CI workflow
- `.tekton/tasks.yml` — Tekton task definitions
