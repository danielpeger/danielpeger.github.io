/*
 * CEMP fejléc.
 * @pentzzs
 * 19/08/2016
 * Verzió: 1.0
 * Redmine: IssueID #4714
 * Git branch: miniredesign-cemp-fejlec-4714
 *
 * Reszponzív kiadványok alján, illetve tetején megjelenő fejléc, különböző
 * eszközökkel, mint a keresés, bejelentkezés, címlap gomb.
 *
 * Template fájlok:
 * • /php/hires/public/templates/
 *
 * Sass fájlok:
 * • /php/hires/public/assets/index.hu/indexnew_scss/
 */

(function($, _) {
    /**
     * Ezt az elementet kiszerveztem valtozoba, mert minden gorgeteskor manipulaljuk
     */
    function closeContentDropdowns() {
        var chapterDropdown = document.querySelector(".open[data-js-cemp-chapters]");
        var shareDropdown   = document.querySelector(".open[data-js-cemp-social]");
        if(chapterDropdown) {
            chapterDropdown.classList.remove("open");
        }
        if(shareDropdown) {
            shareDropdown.classList.remove("open");
        }
    }

    function handleScroll() {
        if (window.pageYOffset > 0) {
            document.getElementsByTagName('html')[0].classList.add('isScrolledDown');
        }
        else {
            document.getElementsByTagName('html')[0].classList.remove('isScrolledDown');
            // closeContentDropdowns();
        }
    }
    function handleDropdownOpen(e) {
        if (!e.relatedTarget || !e.target) {
            return;
        }
        var indalista = e.target.querySelector(".m-cf-indalista_container_list");
        var breakpoint = Common.getBreakpoint().current.name;
        if (["mid-small","medium","mid-large","large","x-large"].indexOf(breakpoint) !== -1) {
            var right = parseInt(e.target.getBoundingClientRect().width - e.relatedTarget.getBoundingClientRect().right) + "px";
            indalista.style.right = right;
        } else {
            indalista.style.right = "";
        }
    }

    function getCoords(elem) {
        var box = elem.getBoundingClientRect();

        var body = document.body;
        var docEl = document.documentElement;

        var scrollTop = window.pageYOffset || docEl.scrollTop || body.scrollTop;
        var scrollLeft = window.pageXOffset || docEl.scrollLeft || body.scrollLeft;

        var clientTop = docEl.clientTop || body.clientTop || 0;
        var clientLeft = docEl.clientLeft || body.clientLeft || 0;

        var top  = box.top +  scrollTop - clientTop;
        var left = box.left + scrollLeft - clientLeft;

        return { top: Math.round(top), left: Math.round(left) };
    }

    var setProgressValueTimeout = null;
    function setProgressValue(progress) {
        if (!setProgressValueTimeout) {
            setProgressValueTimeout = setTimeout(function() {
                setProgressValueTimeout = null;
                var content = document.querySelector('[data-js-tracking-content-container]');
                var value = (window.pageYOffset + (window.innerHeight) - (getCoords(content).top)) / content.getBoundingClientRect().height * 100;
                var roundedValue = Math.round(value / 5) * 5;
                if (progress.value != roundedValue) {
                    progress.value = Math.round(value / 5) * 5;
                }
            }, (1000 / 4));
        }
    }

    document.addEventListener('DOMContentLoaded', function(event) {
        var progress = document.querySelector('[data-js-cemp-progress]');
        if (progress) {
            document.addEventListener('scroll', function(event) {
                setProgressValue(progress);
            }, false);
        }

        var dropdownButton = document.querySelector("[data-js-dropdown=inda]");
        if (dropdownButton) {
            $(dropdownButton).on("shown.bs.dropdown", handleDropdownOpen);
        }

        var menuButton = document.querySelector("[data-js-cemp-menu]");
        if (menuButton) {
            Navi.loadFeed();
        }
        /*
         * <html> element plusz osztály kezelése.
         */
        window.addEventListener('scroll', _ ? _.throttle(handleScroll, 100) : handleScroll, false);
        /**
         * Oldalletolteskor azonnal futtatunk egy handleScrollt,
         * mert ha refreshelt a user (vagy #anchor linket nyitott meg),
         * akkor nem biztos, hogy az oldal tetejen fog indulni
         */
        handleScroll();
    });
})(window.jQuery, window._);
