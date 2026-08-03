# Guía de Despliegue: Portfolio React en Oracle Cloud con Dominio .com.ar

Esta guía detalla el paso a paso completo para desplegar tu portfolio personal en una máquina virtual gratuita de Oracle Cloud Infrastructure (OCI), utilizando un servidor web Nginx, un dominio propio `.com.ar` y certificado SSL gratuito (HTTPS).

---

## Requisitos Previos
1. **Cuenta en Oracle Cloud** (con una instancia Ampere ARM en la capa *Always Free* creada y corriendo Ubuntu/Oracle Linux).
2. **Dominio `.com.ar` registrado** a tu nombre en [NIC Argentina](https://nic.ar/).
3. Acceso a la terminal (SSH) de tu servidor en Oracle Cloud.

---

## Paso 1: Obtener y Fijar una IP Pública en OCI
Para evitar que la dirección IP de tu servidor cambie si se reinicia:
1. En la consola de OCI, ve a **Networking** > **Virtual Cloud Networks (VCN)** > tu VCN > **Reserved Public IPs**.
2. Haz clic en **Create Reserved Public IP** y asígnala a tu instancia gratuita.
3. Anota esta **IP pública fija**.

---

## Paso 2: Configurar los Puertos de Red (OCI y Firewall)
Para que el servidor web responda al tráfico de internet:
1. **En OCI (Security Lists):** Agrega reglas de entrada (*Ingress Rules*) permitiendo tráfico TCP en los puertos:
   - **Puerto 80** (HTTP) desde `0.0.0.0/0`
   - **Puerto 443** (HTTPS) desde `0.0.0.0/0`
2. **En la instancia (si UFW está activo):**
   ```bash
   sudo ufw allow 'Nginx Full'
   ```

---

## Paso 3: Instalar y Configurar Nginx en el Servidor
Conéctate por SSH a tu instancia:
```bash
ssh ubuntu@<TU_IP_PUBLICA>
```

Actualiza el sistema e instala Nginx:
```bash
sudo apt update && sudo apt install nginx -y
sudo systemctl enable --now nginx
```

---

## Paso 4: Compilar y Subir tu Portfolio
1. En tu computadora local (dentro de la carpeta de tu portfolio), genera los archivos de producción:
   ```bash
   npm run build
   ```
2. Sube el contenido de la carpeta `dist/` generada al servidor de Oracle usando `scp`:
   ```bash
   scp -r dist/* ubuntu@<TU_IP_PUBLICA>:/var/www/html/
   ```

---

## Paso 5: Configurar Nginx para tu Dominio
1. En tu servidor de Oracle, crea un archivo de configuración para tu sitio:
   ```bash
   sudo nano /etc/nginx/sites-available/portfolio
   ```
2. Pega la siguiente configuración (reemplaza `togenaro.com.ar` por tu dominio real):
   ```nginx
   server {
       listen 80;
       server_name togenaro.com.ar www.togenaro.com.ar;

       root /var/www/html;
       index index.html index.htm;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```
3. Habilítalo y recarga Nginx:
   ```bash
   sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

---

## Paso 6: Apuntar tu Dominio `.com.ar` a Oracle Cloud
1. Ingresa a [NIC Argentina](https://nic.ar/) con tu CUIT y Clave Fiscal.
2. Ve a la sección de **Mis Dominios** y selecciona tu dominio `.com.ar`.
3. Configura las **Zonas DNS** (o apunta los registros DNS):
   - Crea un registro **A** que apunte la raíz (`@` o en blanco) a la **IP pública fija** de tu Oracle Cloud.
   - Crea un registro **A** (o CNAME) para `www` apuntando también a la **IP pública fija** (o hacia el dominio principal).

---

## Paso 7: Configurar HTTPS (Certificado SSL gratuito)
Una vez que los DNS se hayan propagado (puede demorar unos minutos u horas):
1. Conéctate nuevamente a tu servidor por SSH.
2. Instala Certbot:
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   ```
3. Genera y configura el certificado SSL automáticamente:
   ```bash
   sudo certbot --nginx -d togenaro.com.ar -d www.togenaro.com.ar
   ```
4. Sigue los pasos en pantalla (introduce tu correo electrónico y acepta los términos). Certbot configurará la redirección automática de HTTP a HTTPS.

---

¡Listo! Tu portfolio estará en línea, seguro (con HTTPS) y funcionando de forma totalmente gratuita en Oracle Cloud bajo tu dominio `.com.ar`.
