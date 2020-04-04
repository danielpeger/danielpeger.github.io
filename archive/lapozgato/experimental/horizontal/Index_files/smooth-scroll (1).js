/**
 * Smooth scrollozas oldalon beluli navigaciora
 * @see https://github.com/callmecavs/jump.js
 */
(function(args) {
    // TODO: az issueSwitcher kodokat az index.cimlap.js-bol at kell mozgatni ide
    var jump = args.jump;
    var attribute = args.attribute;
    // camelCase-be alakitjuk a data-attributum data- utani reszet mert az Element.dataset igy hasznalja
    var dataAttribute = attribute.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); });
    var headerSelector = args.headerSelector;
    if (!jump || !("querySelector" in document) || !("getComputedStyle" in window)) {
        return;
    }
    var duration = args.duration || 500;
    var headerHeight = 0;
    var elementSelector = '[data-' + attribute + ']';
    var domReady;
    var scrollInProgress = false;
    var keyNavigationTarget;
    var getOptions = function(el) {
        return JSON.parse(el.dataset[dataAttribute + "Options"] || "{}");
    };
    /**
     * A window.Jump modulnak atadott objektum default allapota
     * a scrollInProgress-ben taroljuk, hogy eppen zajlik-e scroll animacio, hogy ne kezdjunk bele egy ujba menet kozben
     * @type {Object}
     */
    var jumpOptions = {
        callback: function() {
            scrollInProgress = false;
        }
    };
    /**
     * Megnezi, hogy egyaltalan kell-e scrollozni a kovetkezo elemhez, vagy ne adj' isten pont a megfelelo helyen allunk
     * (ami akkor fordul elo leggyakrabban, ha a lapozonyillal eljutottal a legelso/legutolso elemig, es nyomkodnak tovabb boszen, de nincs hova)
     * @param  {HTMLElement} el  a kovetkezo elem
     * @param  {String} dir  up|down
     * @return {Boolean}     true ha mehet a scroll, false ha nem
     */
    var checkTargetPosition = function(el, dir) {
        // ha a user lefele akar lapozni, miutan a legelso elemnel is feljebb gorgetett
        if (dir == 'up' && getPosition(el) >= 0) {
            return false;
        }
        // ha a user lefele akar lapozni, miutan a legutolso elemnel is lejjebb gorgetett:
        if (dir == 'down' && getPosition(el) <= 0) {
            return false;
        }
        return true;
    };
    /**
     * Lapozogombok click esemenye
     * Minden elemere ratesszuk, ami data-smoothscroll attributummal rendelkezik, es vizsgaljuk,
     * hogy vannak-e kiegeszito parameterek a data-smoothscroll-options attribumban.
     * @param  {Object} e event object
     * @return void
     */
    var clickHandler = function(e) {
        e.preventDefault();
        // a jump plugin nem kezeli, majd kezeljuk mi, hogy ha tul buzgon klikkol a user, ne inditsuk ujra a scrollt
        if (scrollInProgress) {
            return;
        }
        var element = e.target.closest(elementSelector);
        var target = element.dataset[dataAttribute];
        var elementOptions = getOptions(element);
        if (!isNaN(target)) { // isNaN("1") vagy isNaN("-1") false lesz, azaz ha numerikus a target erteke, akkor annyi pixellel ugrunk feljebb vagy lejjebb, ezt konvertaljuk Number type-pa
            target = parseInt(target);
            if (target === 0) {
                return;
            }
        } else {
            target = getTarget(target, elementOptions.direction);
            if (!checkTargetPosition(target, elementOptions.direction)) {
                return;
            }
        }
        scrollInProgress = true;
        jump(target, jumpOptions);
    };
    /**
     * Megallapitja az elem bal felso sarkanak Y koordinatajat ugy, hogy beleszamolja a fixed header magassagat (levonva belole azt)
     * A getBoundingClientRect().top megmondja, hogy a viewporthoz kepest hol van az elem teteje
     * @param  {HTMLElement} el a keresett elem
     * @return {Number}      a koordinata
     */
    var getPosition = function(el) {
        return Math.floor(el.getBoundingClientRect().top - headerHeight);
    };
    /**
     * Megnezi, hogy melyik a kovetkezo elem, amelyhez scrollozni kell
     * A logika annyi, hogy ha a getBoundingClientRect().top pozitiv, nullanal nagyobb szam, akkor az a kovetkezo elem
     * @param  {elementList} targetElements querySelectorAll eredmenye, amin iteralunk fontrol lefele az elso pozitiv talalatig
     * @return HTMLElement a kovetkezo item
     */
    var getNextTarget = function(targetElements) {
        for (var i = 0, c = targetElements.length - 1; i <= c; i++) {
            if (getPosition(targetElements[i]) > 0) {
                return targetElements[i];
            }
        }
        return targetElements[targetElements.length - 1];
    };
    /**
     * Megnezi, hogy melyik az elozo elem, amelyhez scrollozni kell
     * A logika annyi, hogy ha a getBoundingClientRect().top negativ, nullanal kisebb szam, akkor az az elozo elem
     * @param  {elementList} targetElements querySelectorAll eredmenye, amin iteralunk lentrol folfele az elso negativ talalatig
     * @return HTMLElement a kovetkezo item
     */
    var getPrevTarget = function(targetElements) {
        for (var i = targetElements.length - 1; i >= 0; i--) {
            if (getPosition(targetElements[i]) < 0) {
                return targetElements[i];
            }
        }
        return targetElements[0];
    };
    /**
     * Megallapitja az elemet, amire gorgetnunk kell
     * Ha a clickelt element data attributumaban egy konkret elemre mutato selector volt, akkor oda gorget,
     * ha pedig tobb elemet talaltunk, akkor megkeressuk, melyik a kovetkezo (pl. nagykep cikkoldalon)
     * @param  {string} targetSelector a querySelectorAll-nak atadott selector, pl. `body,.szerkfotoimage,.szerkfotogallery`
     * @param  {string} direction      up|down
     * @return {HTMLElement}           a scrollozando HTML element
     */
    var getTarget = function(targetSelector, direction) {
        var targetElements = document.querySelectorAll(targetSelector);
        if (targetElements.length === 0) {
            return document.querySelector('body');
        }
        if (targetElements.length === 1) {
            return targetElements[0];
        }
        if (direction == 'up') {
            return getPrevTarget(targetElements);
        }
        return getNextTarget(targetElements);
    };
    /**
     * Billentyulenyomasos navigacio kezelese
     * Ha talaltunk olyan data-smoothscroll elemet az oldalban, amelynek a data-smoothscroll-options attributumaban keysEnabled szerepelt,
     * beallitjuk annak az elementnek a selectorara allitjuk be a billentyuzetes navigaciot.
     * Felfele lapozas: J (ennek hagyomanyos okai vannak kb. a Google Reader es a Boston Globe Big Picture-je oda)
     * Felfele lapozas: -> (nyil gomb)
     * Lefele lapozas:  K (ennek hagyomanyos okai vannak kb. a Google Reader es a Boston Globe Big Picture-je oda)
     * Lefele lapozas: <- (nyil gomb)
     * Lefele lapozas: (szokoz gomb)
     * @param  {Object} e keydown event object
     * @return void
     */
    var keyHandler = function(e) {
        if (scrollInProgress) {
            return;
        }
        var key = e.keyCode || e.charCode;
        if ([ 'INPUT', 'TEXTAREA' ].indexOf(e.target.tagName) !== -1) return;
        var direction;
        switch (key) {
        case 37:
        case 75:
            direction = 'up';
            break;
        case 39:
        case 74:
        case 32:
            direction = 'down';
            break;
        }
        if (direction) {
            e.preventDefault();
            var target = getTarget(keyNavigationTarget, direction);
            if (!checkTargetPosition(target, direction)) {
                return;
            }
            scrollInProgress = true;
            jump(target, jumpOptions);
        }
    };
    /**
     * Ha talaltunk az oldalon olyan data-smoothscroll elemet, amelyben a keysEnabled be volt allitva,
     * akkor inicializaljuk a billentyuzetes navigaciot.
     * Pl. `<button data-smoothscroll="body,.miniapp.szerkfotoimage,.miniapp.szerkfotogallery,.kepala,cikk-vegi-ajanlo-reklamok-container" data-smoothscroll-options="{&quot;direction&quot;:&quot;up&quot;,&quot;keysEnabled&quot;:true}"></button>`
     * @param  {string} a selector, amely a lapozgathato elemekre matchel, pl. `body,.miniapp.szerkfotoimage,.miniapp.szerkfotogallery`
     * @return void
     */
    var registerKeys = function(target) {
        if (!isNaN(target) || keyNavigationTarget) {
            return;
        }
        keyNavigationTarget = target;
        document.addEventListener('keydown', keyHandler);
    };
    /**
     * Feliratkozik a data-smoothscroll elemek click eventjere, szukseg eseten pedig a billentyuzetes navigaciora
     * @return void
     */
    var domReady = function() {
        if (headerSelector) {
            var headerElement = document.querySelector(headerSelector);
            if (headerElement) {
                headerHeight = parseInt(window.getComputedStyle(headerElement).height) || 0;
                jumpOptions.offset = -1 * headerHeight;
            }
        }
        var elements = document.querySelectorAll(elementSelector);
        for (var i = elements.length - 1; i >= 0; i--) {
            if (getOptions(elements[i]).keysEnabled) {
                registerKeys(elements[i].dataset[dataAttribute]);
            }
            elements[i].addEventListener('click', clickHandler, false);
        }
    };
    document.addEventListener('DOMContentLoaded', domReady, false);
})({
    jump: window.Jump,
    attribute: "js-smoothscroll",
    headerSelector: ".m-cf-fejlec"
});


