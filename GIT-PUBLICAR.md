# Publicar el repo en GitHub (setup inicial)

Esta guía documenta los pasos que se hicieron una sola vez para publicar este repo en GitHub. Se conserva como referencia por si necesitas:

- Recrear el repo desde cero.
- Publicar otro proyecto similar siguiendo la misma receta.
- Recordar la URL del remote o la URL de Pages.

> **Pre-requisito**: Git instalado en Windows (`git --version` debe responder algo como `git version 2.x`). Si no, descárgalo de [git-scm.com](https://git-scm.com/download/win).

---

## Paso 1 — Crear el repo vacío en GitHub

1. Entra a [https://github.com/new](https://github.com/new) (logueado en tu cuenta).
2. Llena los campos:
   - **Repository name**: el nombre que quieras (en este caso fue `Demo-Encuesta-Inicial`).
   - **Description**: una línea explicando qué es.
   - **Public** (necesario para usar GitHub Pages gratis).
   - **NO marques** "Add README", "Add .gitignore" ni "Add license" — el repo debe quedar 100% vacío para que el primer push no choque.
3. Click en **Create repository**.
4. Copia la URL que termina en `.git`. La de este repo es:
   ```
   https://github.com/raymondsarraf13-hash/Demo-Encuesta-Inicial.git
   ```

## Paso 2 — Configurar git (solo la primera vez en cada PC)

Abre PowerShell y corre:

```powershell
git config --global user.name "Raymond Sarraf"
git config --global user.email "raymondsarraf13@gmail.com"
git config --global init.defaultBranch main
```

Si ya lo configuraste antes en esta máquina, puedes saltarlo.

## Paso 3 — Inicializar el repo local y hacer el primer commit

```powershell
Set-Location "C:\Users\raymo\OneDrive\Desktop\Ray\00. Proyectos\00. RAI\04. Plantillas\01. Control de Flujos de Efectivo\_Encuesta_Inicial"
git init
git add .
git commit -m "Initial: encuesta inicial v1"
```

> Si los archivos viven en otra carpeta, ajusta la ruta del `Set-Location`.

## Paso 4 — Conectar el repo local con GitHub y subir

```powershell
git remote add origin https://github.com/raymondsarraf13-hash/Demo-Encuesta-Inicial.git
git branch -M main
git push -u origin main
```

La primera vez que haces `push`, Windows abre una ventana del navegador → loguéate en GitHub y autoriza **Git Credential Manager**. Después no te lo vuelve a pedir.

Verifica refrescando el repo en GitHub: deberías ver todos los archivos.

## Paso 5 — Activar GitHub Pages (URL pública)

1. Entra a tu repo en GitHub.
2. Click en **Settings** (pestaña superior derecha).
3. Menú izquierdo: **Pages**.
4. En "Build and deployment" → "Source" elige: **Deploy from a branch**.
5. Branch: **main** / Folder: **/ (root)** → **Save**.
6. Espera 1–2 min y refresca. Aparece arriba un mensaje verde con tu URL pública:

```
https://raymondsarraf13-hash.github.io/Demo-Encuesta-Inicial/
```

Esa URL abre `index.html` directamente. Es la que se comparte con clientes.

---

## Errores comunes

| Error | Causa | Solución |
|---|---|---|
| `remote origin already exists` | Ya configuraste un remote antes | `git remote remove origin` y vuelve a hacer `git remote add origin <URL>` |
| `failed to push some refs ... rejected` | El repo en GitHub no estaba vacío | `git pull origin main --rebase` y luego `git push` de nuevo |
| `Authentication failed` | Cancelaste o falló el login | Vuelve a correr `git push`, debería re-abrir el navegador |
| `fatal: not a git repository` | No estás dentro de la carpeta del repo | `Set-Location` a la carpeta correcta primero |
