(function($, Modernizr) {
    'use strict';
    // ellenorizzuk, hogy ha van Modernizr betoltve, akkor tamogatja-e a browser a classlistet
    if (Modernizr && !Modernizr.classlist) {
        return;
    }
    var historyEnabled = false;
    if (Modernizr && Modernizr.history) {
        historyEnabled = true;
    }
    var docScrollTop;
    var supportPageOffset = window.pageXOffset !== undefined;
    var isCSS1Compat = ((document.compatMode || "") === "CSS1Compat");

    /**
     * Ablak bezárása
     *
     * Csak akkor zárjuk be az ablakot, ha a kattintás az ablak mellett történt, a szürke backdrop layeren, és nem azon belüli elementen.
     * Nem használjuk a Bootstrap beépített backdrop layerét, mert szebb implementációnk van annál. 
     * @param  {Object} e event object
     */
    var closeClickListener = function(e) {
        if (e.target.classList.contains("modal")) {
            $(e.target).modal("hide");
        }
    };
    var historyBackListener = function(e) {
        var modalWindow = document.querySelector(".modal.in");
        if (modalWindow) {
            $(modalWindow).modal("hide");
            e.preventDefault();
        }
    };
    document.addEventListener("DOMContentLoaded", function() {
        $(document).on("show.bs.modal", function(e) {
            e.target.addEventListener("click", closeClickListener, false);
            docScrollTop = supportPageOffset ? window.pageYOffset : isCSS1Compat ? document.documentElement.scrollTop : document.body.scrollTop;
            if (docScrollTop) {
                // rateszunk egy sajat classt a bodyra, egyidoben a top pozicio beallitasaval.
                // a bootstrap sajat model-open classaban nem bizhatunk, mert picit hamar rakerul a bodyra, es attol ugrik egyet az oldal
                document.body.classList.add("modal-isOpen");
                document.body.style.top = "-" + docScrollTop + "px";
            }
            if (historyEnabled) {
                window.history.pushState({modalOpen: true}, window.title);
                window.addEventListener("popstate", historyBackListener);
            }
        });
        /**
         * Az ablakon beluli elso szoveges input mezobe fokuszal
         */
        $(document).on("shown.bs.modal", function(e) {
            var inputElement = e.target.querySelector("input[type=text], input[type=search]");
            if (inputElement) {
                inputElement.focus();
            }
        });
        $(document).on("hide.bs.modal", function(e) {
            e.target.removeEventListener("click", closeClickListener);
            window.removeEventListener("popstate", historyBackListener);
            if (docScrollTop) {
                // leveszunk egy sajat classt a bodyrol, egyidoben a top pozicio beallitasaval.
                // a bootstrap sajat model-open classaban nem bizhatunk, mert picit hamar lekerul a bodyrol, es attol ugrik egyet az oldal
                document.body.classList.remove("modal-isOpen");
                window.scrollTo(0, docScrollTop);
            }
        });
        /**
         * Ugyelunk ra, nehogy benne maradjon a historyban a megnyitott ablak altal elhelyezett entry
         * @param  {Object}    event object
         */
        $(document).on("hidden.bs.modal", function(e) {
            if (historyEnabled && window.history.state && window.history.state.modalOpen) {
                window.history.back();
            }
        });
    }, false);
})(jQuery, window.Modernizr);
