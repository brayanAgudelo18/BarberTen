# Cómo publicar BarberTen en GitHub Pages

Sigue estos pasos **en orden**. No hace falta GitHub Actions ni la rama gh-pages.

---

## Paso 1: Generar la carpeta `docs` (la web lista para publicar)

Abre **PowerShell** o **Símbolo del sistema** en la carpeta del proyecto y ejecuta:

```bash
cd c:\Users\braya\Modelo
npm run deploy
```

(Si sale error, ejecuta antes `npm install` y vuelve a probar.)

Eso crea la carpeta **docs** con la web ya construida.

---

## Paso 2: Subir la carpeta `docs` a GitHub

En la **misma carpeta** ejecuta:

```bash
git add docs
git commit -m "Publicar web en GitHub Pages"
git push origin main
```

Si te pide usuario y contraseña, usa tu **usuario de GitHub** y un **Personal Access Token** (no la contraseña de la cuenta).

---

## Paso 3: Decirle a GitHub que use la carpeta `docs` para Pages

1. Entra en: **https://github.com/brayanAgudelo18/BarberTen**
2. Arriba a la derecha: **Settings**
3. En el menú de la izquierda: **Pages**
4. En **Build and deployment**:
   - **Source**: elige **Deploy from a branch**
   - **Branch**: elige **main**
   - **Folder**: elige **/docs**
   - Pulsa **Save**

---

## Paso 4: Ver tu página

En 1–2 minutos tu sitio estará en:

**https://brayanagudelo18.github.io/BarberTen/**

---

## Resumen

| Dónde              | Qué poner                    |
|--------------------|------------------------------|
| Settings → Pages   | **Source:** Deploy from a branch |
| Branch             | **main**                     |
| Folder             | **/docs**                    |

---

## Cuando quieras actualizar la web

1. `npm run deploy`
2. `git add docs`
3. `git commit -m "Actualizar web"`
4. `git push origin main`

No hace falta cambiar nada más en GitHub; se actualizará solo.
