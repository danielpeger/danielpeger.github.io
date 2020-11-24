(function(injector) {
    injector.register('getBreakpoint', (function() {
        var meta = document.querySelector('meta[name="manis:breakpoint"]');
        if (typeof(meta) == 'undefined') {
            return function() {
                console.warn('Nem található a `manis:breakpoint` nevű <meta> element.');
                return;
            }
        }
        return function() {
            var styles = {
                current: window.getComputedStyle(meta),
                before: window.getComputedStyle(meta, ':before'),
                after: window.getComputedStyle(meta, ':after')
            };
            var result = {
                current: {
                    name: styles.current.getPropertyValue('font-family'),
                    value: styles.current.getPropertyValue('font-size')
                }
            };
            if (styles.current.getPropertyValue('font-family') != styles.before.getPropertyValue('font-family')) {
                result.before = {
                    name: styles.before.getPropertyValue('font-family'),
                    value: styles.before.getPropertyValue('font-size')
                };
            }
            if (styles.current.getPropertyValue('font-family') != styles.after.getPropertyValue('font-family')) {
                result.after = {
                    name: styles.after.getPropertyValue('font-family'),
                    value: styles.after.getPropertyValue('font-size')
                };
            }
            return result;
        };
    })());
})(window.injector);
