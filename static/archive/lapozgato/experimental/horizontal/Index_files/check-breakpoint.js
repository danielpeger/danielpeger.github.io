(function(injector) {
    injector.register('checkBreakpoint', (function() {
        var meta = document.querySelector('meta[name="manis:breakpoints"]');
        if (typeof(meta) == 'undefined') {
            return function() {
                console.warn('Nem található a `manis:breakpoint` nevű <meta> element.');
                return;
            }
        }
        var breakpointsInString = window.getComputedStyle(meta).getPropertyValue('font-family').trim().replace(/^['"]+|['"]+$/g, '');
        var breakpointsInArray = breakpointsInString.split('&');
        var breakpoints = [];
        for (var i = 0; i < breakpointsInArray.length; i++) {
            breakpoints.push(breakpointsInArray[i].split('=')[0]);
        }
        if (breakpoints.length <= 0) {
            return function() {
                console.warn('Üres a breakpoints object.');
                return;
            }
        }
        var directions = ['up', 'down', 'only'];
        return function(keyword, direction) {
            if (breakpoints.indexOf(keyword) > -1) {
                var currentBreakpoint = window.Common.getBreakpoint().current.name;
                var index = breakpoints.indexOf(keyword);
                switch(directions.indexOf(direction)) {
                    case 1:
                        return breakpoints.indexOf(currentBreakpoint) <= index;
                        break;
                    case 2:
                        return breakpoints.indexOf(currentBreakpoint) == index;
                        break;
                    default:
                        return breakpoints.indexOf(currentBreakpoint) >= index;
                }
            }
            else {
                console.warn('A `' + keyword + '` név nem eleme a `breakpoints` objektumnak.');
                return;
            }
        };
    })());
})(window.injector);
