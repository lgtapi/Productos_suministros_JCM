# JMC Repuestos y Suministros — Catálogo de cascos y accesorios

Proyecto: **productos_suministros_jcm**

Catálogo de productos construido con **Next.js 14 (App Router)** y **Tailwind CSS**. Incluye filtro por categoría, búsqueda por nombre, ordenamiento por precio/calificación, **carrito de compras persistente** y **pago simulado con código QR** (usando `qrcode.react`, generado 100% en el cliente, sin llamadas a ninguna pasarela real).

## Catálogo actual

- **Cascos** — 22 modelos con foto real, cada uno a **$300.000 COP**.
- **Guantes** — 5 modelos con foto real, cada uno a **$50.000 COP**.
- **Rodilleras** — 3 modelos con foto real, cada uno a **$170.000 COP**.
- **Candados** — 3 modelos con foto real, cada uno a **$80.000 COP**.

Todas las fotos están en `public/products/` y el logo en `public/brand/logo-jmc.jpeg`.

### Cómo funciona el carrito y el "pago con QR"

- Cada tarjeta de producto tiene un botón **Agregar** que suma el ítem al carrito (`context/CartContext.js`), guardado en `localStorage` para que persista al recargar la página.
- El ícono de carrito en el header (`components/Header.js`) abre un panel lateral (`components/CartDrawer.js`) donde se pueden ajustar cantidades, quitar ítems o vaciar el carrito.
- El botón **Pagar con QR** abre `components/CheckoutModal.js`, que genera una referencia de pedido y un código QR con un payload de demostración (no es una URL de pasarela real). Incluye una cuenta regresiva de expiración y un botón **"Simular escaneo y pago"** que, tras una breve espera, marca el pedido como pagado y vacía el carrito.
- El modal muestra explícitamente el aviso: *"Este es un pago simulado con fines de demostración. No se procesa ningún cobro real"*, para que quede claro que no hay una pasarela de pagos conectada.

**Para conectar un pago real** más adelante, reemplaza la lógica de `CheckoutModal.js` por una llamada a tu proveedor (ej. Wompi, PayU, Mercado Pago, Stripe), que normalmente te entrega la imagen/URL del QR real desde su API, y verifica el estado del pago con un webhook en vez del `setTimeout` de simulación.

## Estructura del proyecto

```
productos_suministros_jcm/
├── app/
│   ├── layout.js          # Layout raíz, fuentes, metadata y CartProvider
│   ├── page.js            # Página del catálogo (filtros, búsqueda, grid)
│   └── globals.css        # Estilos globales + Tailwind
├── components/
│   ├── ProductCard.js     # Tarjeta de producto + botón "Agregar"
│   ├── CategoryFilter.js
│   ├── Header.js          # Barra superior con logo JMC y acceso al carrito
│   ├── CartDrawer.js      # Panel lateral del carrito
│   └── CheckoutModal.js   # Modal de pago simulado con QR
├── context/
│   └── CartContext.js     # Estado global del carrito (React Context + localStorage)
├── data/
│   └── products.js        # Catálogo: cascos, guantes, rodilleras, candados
├── public/
│   ├── brand/logo-jmc.jpeg
│   └── products/          # Fotos reales de los 19 cascos
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json
├── package.json
└── .gitignore
```

## 1. Ejecutar el proyecto en local

Requisitos: Node.js 18.17 o superior.

```bash
cd moto-catalog
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador.

## 2. Editar el catálogo

Todos los productos viven en `data/products.js`. Cada objeto tiene esta forma:

```js
{
  id: "hx-apex-carbon",
  name: "Apex Carbon RR",
  category: "cascos-integrales", // debe coincidir con un id de `categories`
  price: 890000,
  currency: "COP",
  rating: 4.8,
  stock: 12,
  badge: "Más vendido", // o null
  spec: "1190 g · Fibra de carbono",
  cert: "ECE 22.06",
  image: "https://...",
  description: "..."
}
```

Para conectar el catálogo a datos reales (una API, un CMS o una base de datos), reemplaza el arreglo `products` por un `fetch` dentro de un Server Component, o crea una ruta API en `app/api/`.

## 3. Subir el proyecto a un repositorio Git (GitHub)

Desde la carpeta `moto-catalog`:

```bash
git init
git add .
git commit -m "Catálogo inicial de cascos y accesorios"
```

Crea un repositorio vacío en GitHub (sin README, sin .gitignore, para no chocar con los tuyos):

```bash
git branch -M main
git remote add origin https://github.com/TU_USUARIO/moto-catalog.git
git push -u origin main
```

> Si prefieres usar la CLI de GitHub: `gh repo create moto-catalog --public --source=. --push`

## 4. Desplegar en Vercel

**Opción A — Desde el panel web (recomendada):**

1. Entra a https://vercel.com y crea una cuenta o inicia sesión (puedes usar tu cuenta de GitHub).
2. Clic en **"Add New… → Project"**.
3. Selecciona el repositorio `moto-catalog` que acabas de subir a GitHub (autoriza el acceso si es la primera vez).
4. Vercel detecta automáticamente que es un proyecto Next.js — no necesitas cambiar ningún ajuste de build.
   - Build Command: `next build` (por defecto)
   - Output: gestionado automáticamente por Vercel
5. Clic en **"Deploy"**. En 1–2 minutos tendrás una URL pública tipo `https://moto-catalog.vercel.app`.

**Opción B — Desde la terminal con Vercel CLI:**

```bash
npm install -g vercel
cd moto-catalog
vercel        # sigue las preguntas (crea el proyecto y hace un deploy de preview)
vercel --prod # publica en producción
```

**Despliegues automáticos:** una vez conectado el repo, cada `git push` a `main` genera un deploy de producción, y cada push a otra rama o Pull Request genera una URL de preview automática.

## 5. Variables de entorno (si luego conectas una API real)

Si más adelante conectas el catálogo a un backend, crea un archivo `.env.local` (ya está ignorado por Git) con tus variables, por ejemplo:

```
NEXT_PUBLIC_API_URL=https://api.tuservicio.com
```

y agrégalas también en Vercel en **Project → Settings → Environment Variables** antes de desplegar.

## Notas de diseño

- Paleta "taller/pista": asfalto (`#14171A`), acero (`#2A2F35`), naranja de seguridad (`#FF5A1F`) y amarillo precaución (`#FFC93C`).
- Tipografía: `Rajdhani` (títulos, look industrial/racing) + `Inter` (texto).
- Las tarjetas de producto muestran una etiqueta de homologación (ECE/DOT) en la esquina, como las calcomanías reales de certificación de los cascos.
