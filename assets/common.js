/* ==========================================================================
   TDT Studio — Utilidades compartidas
   Copiar al portapapeles (con fallback), descargar archivos y feedback visual.
   ========================================================================== */

(function () {
    'use strict';

    /**
     * Copia texto al portapapeles. Usa la API moderna cuando está disponible y
     * cae a un textarea temporal + execCommand para file:// o navegadores antiguos.
     */
    window.copiarAlPortapapeles = async function (texto) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(texto);
                return true;
            }
        } catch (err) {
            // Continúa con el método alternativo.
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = texto;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            const ok = document.execCommand('copy');
            ta.remove();
            return ok;
        } catch (err) {
            return false;
        }
    };

    /**
     * Muestra un aviso temporal en el texto de un botón sin cambiar su acción.
     */
    window.avisarBoton = function (boton, mensaje) {
        if (!boton) {
            return;
        }
        if (!boton.dataset.textoOriginal) {
            boton.dataset.textoOriginal = boton.textContent;
        }
        if (boton._tdtTimer) {
            clearTimeout(boton._tdtTimer);
        }
        boton.textContent = mensaje;
        boton._tdtTimer = setTimeout(function () {
            boton.textContent = boton.dataset.textoOriginal;
            boton._tdtTimer = null;
        }, 1800);
    };

    /**
     * Copia texto y muestra feedback temporal en el botón pulsado.
     */
    window.copiarConFeedback = async function (texto, boton, textoExito) {
        if (!boton) {
            return window.copiarAlPortapapeles(texto);
        }
        if (!boton.dataset.textoOriginal) {
            boton.dataset.textoOriginal = boton.textContent;
        }
        if (boton._tdtTimer) {
            clearTimeout(boton._tdtTimer);
        }
        const ok = await window.copiarAlPortapapeles(texto);
        boton.textContent = ok ? (textoExito || '¡Copiado! ✓') : 'No se pudo copiar';
        boton._tdtTimer = setTimeout(function () {
            boton.textContent = boton.dataset.textoOriginal;
            boton._tdtTimer = null;
        }, 1800);
        return ok;
    };

    /**
     * Descarga un texto como archivo en el navegador.
     */
    window.descargarTexto = function (nombreArchivo, contenido, mime) {
        const blob = new Blob([contenido], { type: mime || 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = nombreArchivo || 'archivo.txt';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    };
})();
