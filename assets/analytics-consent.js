(function () {
  'use strict';
  var MEASUREMENT_ID = 'G-ZKFVGR3XP1';
  var STORAGE_KEY = 'soloflow_analytics_consent';
  function readChoice() { try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } }
  function saveChoice(value) { try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) {} }
  function loadAnalytics() {
    if (window.__soloflowAnalyticsLoaded) return;
    window.__soloflowAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID);
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(tag);
  }
  function showBanner() {
    if (document.getElementById('sf-analytics-consent')) return;
    var style = document.createElement('style');
    style.textContent = "#sf-analytics-consent{position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;max-width:980px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:16px 18px;border:1px solid #dce5da;border-radius:16px;background:#fffefa;color:#15241e;box-shadow:0 16px 50px rgba(16,43,35,.18);font:13px/1.5 Inter,system-ui,-apple-system,\"Segoe UI\",Arial,sans-serif}\n#sf-analytics-consent .sf-consent-copy p{margin:0;max-width:650px}\n#sf-analytics-consent .sf-consent-copy strong{font-size:13px}\n#sf-analytics-consent .sf-consent-copy a{color:#1f6049;font-weight:750;text-decoration:underline}\n#sf-analytics-consent .sf-consent-actions{display:flex;gap:8px;flex-shrink:0}\n#sf-analytics-consent .sf-consent-actions button{border:1px solid #d5dfd4;border-radius:999px;padding:10px 14px;background:#fff;color:#1b3328;font:inherit;font-weight:750;cursor:pointer}\n#sf-analytics-consent .sf-consent-actions button[data-choice=\"accept\"]{background:#1f6049;border-color:#1f6049;color:#fff}\n@media(max-width:640px){#sf-analytics-consent{left:10px;right:10px;bottom:10px;display:block;padding:14px}#sf-analytics-consent .sf-consent-actions{margin-top:12px}#sf-analytics-consent .sf-consent-actions button{flex:1}}";
    document.head.appendChild(style);
    var banner = document.createElement('div');
    banner.id = 'sf-analytics-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Analytics preferences');
    banner.innerHTML = "<div class=\"sf-consent-copy\"><p><strong>Privacy choices</strong><br>We use optional analytics to understand site traffic. You can accept or reject analytics. <a href=\"/privacy.html\">Privacy policy</a>.</p></div><div class=\"sf-consent-actions\"><button type=\"button\" data-choice=\"reject\">Reject</button><button type=\"button\" data-choice=\"accept\">Accept analytics</button></div>";
    document.body.appendChild(banner);
    banner.querySelector('[data-choice="accept"]').addEventListener('click', function () { saveChoice('accepted'); banner.remove(); loadAnalytics(); });
    banner.querySelector('[data-choice="reject"]').addEventListener('click', function () { saveChoice('rejected'); banner.remove(); });
  }
  var choice = readChoice();
  if (choice === 'accepted') { loadAnalytics(); return; }
  if (choice === 'rejected') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner, { once: true });
  else showBanner();
}());
