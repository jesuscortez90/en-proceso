
(function () {
    const ID = "G-7532GHGJ24";
    const KEY = "jc_analytics_consent";
    let loaded = false;

    function getConsent() {
        try {
            return localStorage.getItem(KEY);
        } catch {
            return null;
        }
    }

    function saveConsent(value) {
        try {
            localStorage.setItem(KEY, value);
        } catch {}
    }

    function startAnalytics() {
        if (loaded) return;
        loaded = true;

        window["ga-disable-" + ID] = false;
        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        gtag("js", new Date());

        gtag("config", ID, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });

        const script = document.createElement("script");
        script.async = true;
        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" + ID;

        document.head.appendChild(script);
    }

    function removeAnalyticsCookies() {
        document.cookie.split(";").forEach(function (cookie) {
            const name = cookie.split("=")[0].trim();

            if (name === "_ga" || name.startsWith("_ga_")) {
                ["", "; domain=" + location.hostname].forEach(
                    function (domain) {
                        document.cookie =
                            name +
                            "=; Max-Age=0; path=/" +
                            domain;
                    }
                );
            }
        });
    }

    function showBanner() {
        if (document.getElementById("jc-cookie-banner")) return;

        const banner = document.createElement("section");
        banner.id = "jc-cookie-banner";
        banner.setAttribute("aria-label", "Preferencias de cookies");

        banner.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: calc(100% - 40px);
            max-width: 430px;
            box-sizing: border-box;
            background: #263C49;
            color: #F5F2EB;
            padding: 24px;
            border-radius: 8px;
            box-shadow: 0 8px 35px rgba(0,0,0,.25);
            z-index: 99999;
            font-family: Arial, sans-serif;
            line-height: 1.6;
        `;

        banner.innerHTML = `
            <h3 style="color:#F5F2EB;margin:0 0 12px;
                font-size:21px;">
                Tu privacidad es importante
            </h3>

            <p style="color:#F5F2EB;font-size:14px;">
                Utilizamos cookies de análisis para conocer
                cómo interactúas con nuestro sitio y mejorar
                los contenidos que compartimos.
                Puedes aceptarlas o rechazarlas.
            </p>

            <div style="display:flex;gap:10px;
                flex-wrap:wrap;margin:20px 0;">

                <button id="jc-accept" style="
                    flex:1;
                    padding:12px;
                    background:#414D36;
                    color:#F5F2EB;
                    border:1px solid #D8C8B4;
                    border-radius:4px;
                    cursor:pointer;
                    font:inherit;
                    font-size:14px;">
                    Aceptar
                </button>

                <button id="jc-reject" style="
                    flex:1;
                    padding:12px;
                    background:#414D36;
                    color:#F5F2EB;
                    border:1px solid #D8C8B4;
                    border-radius:4px;
                    cursor:pointer;
                    font:inherit;
                    font-size:14px;">
                    Rechazar
                </button>

            </div>

            <a href="privacidad.html" style="
                color:#D8C8B4;
                font-size:12px;
                text-decoration:underline;">
                Política de privacidad
            </a>
        `;

        document.body.appendChild(banner);

        document.getElementById("jc-accept").onclick = function () {
            saveConsent("accepted");
            startAnalytics();
            banner.remove();
        };

        document.getElementById("jc-reject").onclick = function () {
            saveConsent("rejected");
            window["ga-disable-" + ID] = true;
            removeAnalyticsCookies();
            banner.remove();

            if (loaded) location.reload();
        };
    }

    function init() {
        const consent = getConsent();

        if (consent === "accepted") {
            startAnalytics();
        } else if (consent !== "rejected") {
            showBanner();
        }

        const preferences = document.createElement("button");

        preferences.textContent = "Preferencias de cookies";
        preferences.type = "button";

        preferences.style.cssText = `
            background:transparent;
            color:inherit;
            border:none;
            padding:10px 0;
            font:inherit;
            font-size:12px;
            text-decoration:underline;
            cursor:pointer;
            display:block;
        `;

        preferences.onclick = showBanner;

        const footer = document.querySelector("footer");

        (footer || document.body).appendChild(preferences);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
