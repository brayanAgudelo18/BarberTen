# Subir BarberTen a GitHub y publicar en GitHub Pages

## 1. Conectar y subir el código al repo BarberTen

Abre una terminal en la carpeta del proyecto (`Modelo`) y ejecuta:

```bash
cd c:\Users\braya\Modelo

git init
git add .
git commit -m "BarberTen: barbería, tienda, citas, rifas y promociones"

git branch -M main
git remote add origin https://github.com/brayanAgudelo18/BarberTen.git
git push -u origin main
```

Si el repo ya tiene contenido (por ejemplo el README), puede que tengas que hacer antes un `git pull origin main --allow-unrelated-histories` y luego resolver conflictos, o clonar el repo, copiar estos archivos dentro y volver a subir.

## 2. Activar GitHub Pages con GitHub Actions

1. Entra en **https://github.com/brayanAgudelo18/BarberTen**
2. Ve a **Settings** → **Pages**
3. En **Build and deployment** → **Source** elige **GitHub Actions**
4. Guarda si hace falta

Con eso, cada vez que hagas **push a `main`**, se ejecutará el workflow y se publicará la web.

## 3. Ver la web publicada

Cuando el workflow termine (pestaña **Actions** del repo), la web quedará en:

**https://brayanagudelo18.github.io/BarberTen/**

---

### Despliegue manual (opcional)

Si prefieres publicar tú mismo sin usar Actions:

```bash
npm install
npm run deploy
```

Necesitas tener permisos de escritura en el repo y, la primera vez, puede que te pida iniciar sesión en GitHub.
