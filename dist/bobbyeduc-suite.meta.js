// ==UserScript==
// @name         BobbyEduc - Reabertura de diarios em lote
// @namespace    local.bobbyeduc.chapadinha
// @version      3.5.0
// @author       Louan Fontenele
// @copyright    Louan Fontenele
// @license      BobbyEduc Suite License 1.0; https://github.com/louanfontenele/BobbyEduc-Suite/blob/main/LICENSE
// @description  BobbyEduc Suite: reabertura rápida, filtros, histórico, relatórios e backup local.
// @icon         data:image/png;base64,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
// @match        https://*.bobbyeduc.com.br/Admin/Diarios/Solicitacoes*
// @run-at       document-idle
// @grant        none
// @noframes
// @homepage     https://github.com/louanfontenele/BobbyEduc-Suite
// @homepageURL  https://github.com/louanfontenele/BobbyEduc-Suite
// @source       https://github.com/louanfontenele/BobbyEduc-Suite
// @supportURL   https://github.com/louanfontenele/BobbyEduc-Suite/issues
// @updateURL    https://raw.githubusercontent.com/louanfontenele/BobbyEduc-Suite/main/dist/bobbyeduc-suite.meta.js
// @downloadURL  https://raw.githubusercontent.com/louanfontenele/BobbyEduc-Suite/main/dist/bobbyeduc-suite.user.js
// ==/UserScript==
