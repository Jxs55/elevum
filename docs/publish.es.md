# Publicar Elevum en GitHub

El repositorio https://github.com/Jxs55/elevum ya fue creado. Verifica que siga vacío antes del primer push. Revisa los derechos del contenido y confirma el titular Jxs55 en ambas licencias; cámbialo si corresponde. No incluyas credenciales ni material privado.

Desde la carpeta que contiene este README, con Git y Node.js instalados (GitHub CLI opcional para autenticación):

```bash
node --test skills/elevum/scripts/visual-audit.test.mjs
git init -b main
git add .
git diff --cached --stat
git diff --cached
git commit -m "feat: introduce Elevum"
git remote add origin https://github.com/Jxs55/elevum.git
git ls-remote origin
git push -u origin main
```

Si `git ls-remote origin` muestra ramas o tags, detente y revisa el historial antes de subir; no fuerces el push. Si necesitas autenticarte con GitHub CLI, usa `gh auth login` y `gh auth setup-git` antes del push. Si ya hay un remote, comprueba `git remote -v` en vez de añadir otro.

Después del push, prueba desde otro proyecto o un directorio desechable:

```bash
npx skills add Jxs55/elevum --list
npx skills add Jxs55/elevum --skill elevum
```

Cuando valides la instalación, el funcionamiento y las limitaciones de la primera versión, crea el tag y una release en GitHub:

```bash
git tag -a v1.0.0 -m "Elevum v1.0.0"
git push origin v1.0.0
```

Publica la release desde GitHub Releases. La instalación directa desde GitHub no garantiza la indexación en un directorio. Consulta https://github.com/vercel-labs/skills y https://docs.github.com/ para detalles actuales.
