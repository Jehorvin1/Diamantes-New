# Mis Diamantes PRO

App para llevar las ventas de recargas, los cobros y el historial de cada cliente. Se abre desde el navegador, se instala en el teléfono y funciona sin internet.

**Versión 23**

## Publicarla (una sola vez)

1. Creá un repositorio **público** en GitHub, por ejemplo `Diamantes`.
2. Tocá **Add file → Upload files** y subí todos los archivos de esta carpeta, sueltos (no el zip).
3. Tocá **Commit changes**.
4. Entrá a **Settings → Pages**. En *Branch* escogé `main`, carpeta `/ (root)`, y tocá **Save**.
5. Esperá un par de minutos. La dirección queda así: `https://TU-USUARIO.github.io/Diamantes/`

## Instalarla en el teléfono

- **Android:** abrí la dirección en Chrome, tocá ⋮ y después **Instalar app**.
- **iPhone:** abrila en Safari, tocá Compartir y después **Agregar a inicio**.

## Traer tus datos

1. En la app que usás ahora: **Ajustes → Compartir** (o Exportar).
2. En la nueva: **Importar mi respaldo**.

Vuelve todo: ventas, clientes, abonos, tarjeta, catálogo y fotos de comprobantes.

## Subir una versión nueva

Subí los archivos nuevos encima de los viejos y tocá **Commit changes**. Cuando abrás la app te avisa que hay versión nueva. Tus datos no se tocan.

## Volver a una versión anterior

La versión 22 quedó en la carpeta `version-22`, la 21 en `version-21`, la 20 en `version-20`, la 19 en `version-19` y la 16 en `version-16`. Todas se abren con los mismos datos: en la app, **Ajustes → La app en este teléfono**. Para dejar una como la principal otra vez, copiá los archivos de su carpeta encima de los de afuera (las más viejas también están en las ramas `version-21`, `version-20`, `version-19` y `version-16`).

## Dónde están tus datos

En tu teléfono, y **nunca en GitHub**. Si creás tu acceso (**Ajustes → Tus datos en línea**), también quedan en tu base privada de Supabase, a la que solo se entra con tu correo y tu clave. Es opcional: sin acceso, la app funciona igual que siempre.

La llave que aparece en `index.html` es la pública: identifica la base, pero sola no deja ver ni escribir nada. No subás a este repositorio tus respaldos, tu clave ni tus códigos: es público.

Igual conviene sacar un respaldo de vez en cuando.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa |
| `sw.js` | Hace que abra sin internet y avisa cuando hay versión nueva |
| `manifest.json` | Nombre, ícono, atajos y recibir comprobantes compartidos |
| `icono-*.png` | Íconos de la app |
| `version-22/`, `version-21/`, `version-20/`, `version-19/` y `version-16/` | Versiones anteriores completas, por si las querés de vuelta |
