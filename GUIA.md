# 🍗 Bonelee Bot – Guía de Instalación Completa

## ¿Qué hace este bot?

Cuando un nuevo miembro entra al servidor, el bot le manda un mensaje en el canal `#bienvenida` con un botón para iniciar el **Test Bonelee** (10 preguntas). El test analiza su personalidad gamer, musical y social para asignarle uno de **8 roles únicos**.

---

## 📋 Roles disponibles

| Rol | Descripción corta |
|---|---|
| 🔥 Boneless Buffalo | El enojón auténtico, intenso pero leal |
| 🍯 Boneless BBQ | El más dulce y buena onda del grupo |
| 🥭 Mango Habanero | Impredecible, entre dulce y explosivo |
| 🧀 Queso Parmesano | Refinado, aporta cosas especiales |
| 🍋 Lemon Pepper | Tranquilo, el balance del grupo |
| 🥛 Aderezo Ranch | El pegamento social del servidor |
| 🌶️ Aderezo Picante | Puro fuego, sin filtros, genera contenido |
| 🥕 Las Verduras | El misterioso lurker que sorprende |

---

## 🛠️ Instalación paso a paso

### 1. Crear el Bot en Discord

1. Entra a [discord.com/developers/applications](https://discord.com/developers/applications)
2. Clic en **New Application** → ponle nombre (ej: "Bonelee Bot")
3. Ve a **Bot** en el menú izquierdo
4. Clic en **Reset Token** y copia el token
5. Activa estas opciones en **Privileged Gateway Intents**:
   - ✅ **Server Members Intent**
   - ✅ **Message Content Intent**

### 2. Invitar el bot al servidor

En **OAuth2 → URL Generator**, selecciona:
- Scopes: `bot`
- Bot Permissions:
  - ✅ Manage Roles
  - ✅ Send Messages
  - ✅ Read Messages/View Channels
  - ✅ Embed Links
  - ✅ Attach Files
  - ✅ Use External Emojis

Copia el link generado y ábrelo para invitar el bot.

### 3. Instalar dependencias

```bash
# Asegúrate de tener Node.js 18+ instalado
node --version

# Entra a la carpeta del bot
cd bonelee-bot

# Instala las dependencias
npm install
```

### 4. Configurar variables de entorno

```bash
# Copia el archivo de ejemplo
cp .env.example .env

# Edita .env y pon tu token real
# DISCORD_TOKEN=tu_token_aqui
```

### 5. Crear los roles en Discord

En tu servidor ve a **Configuración → Roles** y crea estos roles **exactamente con estos nombres**:

```
🔥 Boneless Buffalo
🍯 Boneless BBQ
🥭 Mango Habanero
🧀 Queso Parmesano
🍋 Lemon Pepper
🥛 Aderezo Ranch
🌶️ Aderezo Picante
🥕 Las Verduras
Verificado
```

> ⚠️ El bot debe estar **por encima** de estos roles en la jerarquía para poder asignarlos.

### 6. Configurar el canal #bienvenida

1. Crea un canal llamado `bienvenida`
2. Los nuevos miembros **solo deben ver ese canal** hasta que completen el test
3. Usa los permisos de rol `@everyone` para restringir el acceso al resto del servidor
4. El rol `Verificado` debe tener acceso a los demás canales

### 7. Poner imágenes en la carpeta del bot

Coloca todas las imágenes en la **misma carpeta** que `index.js`:
```
bonelee-bot/
├── index.js
├── package.json
├── .env
├── Bienvenida.jpg   ← imagen de bienvenida
├── buffalo.jpg
├── bbq.jpg
├── mango.jpg
├── parmesano.jpg
├── lemon.jpg
├── ranch.jpg
├── picante.jpg
└── verdura.jpg
```

### 8. Iniciar el bot

```bash
npm start
```

Si ves esto en consola, el bot está activo:
```
✅ Bonelee Bot activo como Bonelee Bot#1234
📋 Servidores conectados: 1
```

---

## 🎮 Comandos disponibles

| Comando | Quién puede usarlo | Descripción |
|---|---|---|
| `!bonelee-test` | Solo admins | Muestra el test en el canal actual (para probar) |

---

## 🔧 Personalización

Para cambiar preguntas, roles o puntajes, edita el archivo `index.js`:

- **`QUESTIONS`** – Las 10 preguntas con sus opciones y puntajes
- **`ROLE_PROFILES`** – Descripción y características de cada rol
- **`CONFIG`** – Nombres de canales y roles

---

## 🌐 Hospedar el bot 24/7 (gratis)

Opciones recomendadas:
- **Railway.app** – Gratis para bots pequeños, fácil deploy desde GitHub
- **Render.com** – Plan gratuito disponible
- **Fly.io** – Para proyectos más serios

### Deploy en Railway (más fácil):
1. Sube el código a un repositorio de GitHub
2. Entra a [railway.app](https://railway.app) y conecta tu repo
3. Agrega la variable de entorno `DISCORD_TOKEN` en el dashboard
4. ¡Listo! Railway lo mantiene activo automáticamente

---

## ❓ Problemas comunes

**El bot no asigna el rol:**
→ Asegúrate de que el rol del bot esté **por encima** de los roles Bonelee en la jerarquía.

**El bot no responde a nuevos miembros:**
→ Verifica que **Server Members Intent** esté activado en el portal de desarrolladores.

**El test se traba:**
→ Las sesiones duran mientras el bot esté activo. Si reinicias el bot, las sesiones activas se pierden (el usuario puede pedir el test de nuevo con `!bonelee-test` o entrando al servidor).
