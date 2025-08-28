# Proyecto de ejemplo CI/CD con GitHub Actions

Este proyecto demuestra cómo configurar:
- **CI (Integración Continua)** con Jest.
- **CD (Despliegue Continuo)** para actualizar un servidor por SSH.

## 🚀 Scripts
- `npm test` → corre los tests.

## 📂 Workflows
- `.github/workflows/ci.yml` → corre los tests automáticamente en cada push a `main`.
- `.github/workflows/deploy.yml` → al hacer push a `main`, se conecta por SSH al servidor y hace `git pull`.