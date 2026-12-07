# Revisiones del arte premium

## Revisión 1 — cabezas refinadas (diciembre de 2026, PR #10) — **aprobada**

**Estado:** aprobada y fusionada el 6 de diciembre de 2026. Es la nueva base oficial de personajes (ver `BASE_PERSONAJES.md`).

Es una **revisión posterior** de la cabeza de Nina aprobada y de las tres cabezas derivadas de ella. **No sustituye el respaldo histórico:** la rama `base/nina-premium-v1` conserva sin cambios la versión aprobada original (commit `2facdcd`).

**Qué cambió:** se suavizó la unión entre orejas y mejillas y la banda horizontal alrededor de y≈1010 px. Es una corrección local; no hay escultura ni tono de piel nuevos.

**Qué no cambió:**
- El canal alfa es idéntico al anterior.
- Los cambios visibles se limitan a x 383–1217 y y 799–1090 px.
- Ojos, cejas, nariz, labios, anclajes y máscaras no se tocaron.
- Cuerpos, manos y máscaras de uñas siguen intactos.

**Verificación previa a la sustitución:** las huellas SHA-256 de los archivos que había en la rama coincidían con `sha256_original`, y las de los archivos nuevos con `sha256_nuevo`, de `validacion.json`.

| Archivo | SHA-256 anterior (16) | SHA-256 revisión 1 (16) |
|---|---|---|
| `characters/nina/head.webp` | `741ef0198424edee` | `486d5aecd4ad8424` |
| `characters/lia/head.webp` | `16f80d29f78c6f93` | `e76cdec711e53cb0` |
| `characters/vera/head.webp` | `1707398c7b0f7595` | `9cb483e50d91bd19` |
| `characters/sofi/head.webp` | `6a5be23f14ea8208` | `9a9f419527d95838` |

Capturas comparativas en `docs/capturas/rostros-refinados/`.

`docs/BASE_PERSONAJES.md` (PR #9) ya usa la huella de la revisión 1 para `characters/nina/head.webp`. El respaldo `base/nina-premium-v1` no se modifica.
