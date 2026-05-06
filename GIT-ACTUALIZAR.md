# Actualizar el repo (flujo de cambios)

Esta guía cubre los dos flujos típicos para hacer cambios al repo:

1. **Camino rápido** — para cambios pequeños que vas a aplicar de una. (typo, ajuste de copy, cambiar un color)
2. **Camino con branch** — para cambios más grandes o que quieres probar antes de mezclar a `main`. (refactor, agregar preguntas, rediseño)

> Antes de cualquier flujo, abre PowerShell y posiciónate en la carpeta del repo:
> ```powershell
> Set-Location "C:\Users\raymo\OneDrive\Desktop\Ray\00. Proyectos\00. RAI\04. Plantillas\01. Control de Flujos de Efectivo\_Encuesta_Inicial"
> ```

---

## Camino rápido (commit directo a `main`)

Para cambios chicos y seguros:

```powershell
# 1. Asegúrate que tu main local esté al día con GitHub
git pull

# 2. Edita los archivos que quieras (con VS Code, Notepad, etc.)

# 3. Revisa qué cambió
git status
git diff

# 4. Stage + commit + push
git add .
git commit -m "Descripción corta del cambio"
git push
```

Si tienes GitHub Pages activado, los cambios aparecen en la URL pública en ~1 min.

> **Tip de mensajes de commit**: que la primera línea sea corta (≤ 72 chars) y describa el cambio en presente. Ej: `Ajustar copy de bienvenida`, `Corregir typo en Q14`, `Cambiar color de botón a #E5934A`.

---

## Camino con branch (cambio grande o experimental)

Sirve cuando el cambio es lo suficientemente grande como para querer:

- Probar la versión nueva sin romper la que está publicada.
- Tener un punto claro al que volver si algo sale mal.
- Revisarlo en GitHub (vía Pull Request) antes de mezclarlo.

### 1. Crear y cambiarte a una branch nueva

```powershell
# Asegúrate que main esté al día primero
git checkout main
git pull

# Crear branch nueva y cambiarte a ella
git checkout -b feat/agregar-preguntas-impuestos
```

> **Convención de nombres** (sugerida, no obligatoria):
> - `feat/...` — nueva funcionalidad o pregunta
> - `fix/...` — corrección de bug
> - `copy/...` — solo cambios de texto
> - `style/...` — cambios visuales

### 2. Hacer cambios y commits

Edita los archivos como siempre. Puedes hacer varios commits en la misma branch:

```powershell
git add .
git commit -m "Agregar pregunta sobre impuestos diferidos"

# … más cambios …

git add .
git commit -m "Ajustar validación del nuevo campo"
```

### 3. Subir la branch a GitHub

```powershell
git push -u origin feat/agregar-preguntas-impuestos
```

El `-u` solo se necesita la primera vez que pusheas la branch. Después basta con `git push`.

### 4. (Opcional) Crear Pull Request en GitHub

Cuando vas a [tu repo en GitHub](https://github.com/raymondsarraf13-hash/Demo-Encuesta-Inicial), te aparece un banner amarillo:

> "feat/agregar-preguntas-impuestos had recent pushes — Compare & pull request"

Click en el botón, agrega un título y descripción, y crea el PR. El PR es una "propuesta de merge" — útil porque:

- Ves todos los cambios línea por línea.
- Puedes dejar comentarios en cada parte.
- Queda un registro histórico de por qué se hizo el cambio.
- Si algún día trabajas con alguien más, ahí discuten.

Para mergear desde GitHub: click en **Merge pull request** → **Confirm merge** → **Delete branch** (en el repo remoto).

### 5. Mergear a `main` (sin PR, todo desde la terminal)

Si no quieres usar PR, puedes mezclar la branch a `main` localmente y subir:

```powershell
git checkout main
git pull
git merge feat/agregar-preguntas-impuestos
git push
```

### 6. Limpiar la branch ya mezclada

Después de mergear (por PR o por terminal), borra la branch local y la remota:

```powershell
# Borrar branch local
git branch -d feat/agregar-preguntas-impuestos

# Borrar branch remota (si no se borró desde el PR)
git push origin --delete feat/agregar-preguntas-impuestos
```

---

## Versionado con tags (releases)

Cuando quieras marcar una versión "estable" para poder volver a ella siempre:

```powershell
# Asegúrate de estar en main al día
git checkout main
git pull

# Crear el tag
git tag -a v1.0.0 -m "Primera versión publicada"

# Subir el tag
git push origin v1.0.0
```

En GitHub, **Releases** te deja convertir tags en releases formales (con notas, archivos descargables, etc.). Convención recomendada (semver):
- `v1.0.0` — primera versión pública
- `v1.0.1` — fix pequeño (typo, bug menor)
- `v1.1.0` — feature nueva sin romper compatibilidad
- `v2.0.0` — cambio grande (rediseño, restructura)

---

## Comandos útiles para el día a día

```powershell
# Ver el estado del repo
git status

# Ver el historial de commits (resumido)
git log --oneline --decorate --graph -20

# Ver qué cambiaste antes de hacer commit
git diff

# Ver qué cambió en un archivo específico
git diff index.html

# Descartar cambios locales (¡cuidado!) en un archivo
git checkout -- index.html

# Ver branches locales
git branch

# Ver branches incluyendo las del remoto
git branch -a

# Cambiarte a una branch existente
git checkout nombre-de-la-branch

# Traer cambios del remoto sin mezclar
git fetch

# Traer cambios y mezclar
git pull
```

---

## Errores comunes

| Error | Solución |
|---|---|
| `Your branch is behind 'origin/main' by N commits` | Hiciste cambios desde otra PC o desde GitHub. Corre `git pull` antes de seguir. |
| `CONFLICT (content): Merge conflict in <archivo>` | Editaste la misma línea en dos lugares. Abre el archivo, busca las marcas `<<<<<<<`, decide qué versión dejar, borra las marcas, `git add <archivo>` y `git commit`. |
| `error: Your local changes ... would be overwritten by merge` | Tienes cambios sin commitear. Decide: o `git stash` (guardar temporal) → `git pull` → `git stash pop`, o haz commit primero. |
| `fatal: refusing to merge unrelated histories` | Pasa cuando inicializaste mal o el repo de GitHub tenía algo. Solo en setup inicial: `git pull origin main --allow-unrelated-histories` |
| Pushaste secretos por error (URL del Apps Script no debería ser secreta, pero como referencia) | No uses `--force` para "ocultarlo": el commit queda en el historial. Lo correcto es rotar la URL/secreto. |

---

## Workflow recomendado para ti

Como trabajas solo, lo más práctico es:

- **Cambios chicos y rápidos** → camino rápido directo a `main`.
- **Cambios grandes (más de 30 min de trabajo, o que cambian comportamiento)** → branch + merge local sin PR.
- **Versiones estables que quieres poder restaurar** → tag con `v1.x.y`.

Los Pull Requests son más útiles cuando trabajas con alguien más o cuando quieres revisar tus propios cambios "con perspectiva" antes de mergear. Para solo tú, opcional.
