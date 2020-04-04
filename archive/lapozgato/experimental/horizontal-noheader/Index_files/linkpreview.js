;(function (window, $, undefined) {

    var partnerSites = /(?:index|dex|velvet|totalcar|sportgeza|divany|travelo|totalbike|totalcarmagazine|nepitelet)\.(com|hu)/gi;
    var requiredMetaTags = ['og:description', 'og:image', 'og:title', 'age_hu'];
    var isTestUrl = function (url) {
        return ~url.indexOf('test.');
    };
    var Adapter = {
        p: function (data) {
            throw new Error('Not implemented');
        },

        s: function (href, sel) {
            var dfd = $.Deferred(),
                url,
                resolve,
                type = 'html',
                Request;

            // same origin -> partnersites check
            if (!~href.indexOf(location.origin) && !href.match(partnerSites) ) {
                // href = href.replace(/https?:\/\//, '');
                url = "https://jsonp.nodejitsu.com/?url=" + href;
                type = 'html';
            } else {
                url = href;
            }

            Request = $.ajax({
                type: "GET",
                url: url,
                dataType: type
            });

            Request.done(function(data){
                dfd.resolve({ sel: sel, contents: resolve ? data[resolve] : data});
            }).fail(function (data) {
                var response;
                try {
                    if (data && data.responseText && (response = JSON.parse(data.responseText))) {
                        dfd.resolve({ sel: sel, contents: response.error });
                    }
                } catch (e) {
                    dfd.reject(data);
                }
            });

            return dfd.promise();
        }
    };

    var Dom = {
        selector: 'a[id^="hyperlink_"][data-recommendation]',
        position: false,
        parse: function (selector_) {
            var sel = selector_ || Dom.selector + ':not([data-recommendation-preview])';

            var data = [], i, len, cb;

            $(sel).each(function () {
                var $this = $(this),
                    href = $this.attr('href'),
                    tmp;

                if (~href.indexOf('/x?')) {
                    tmp = href.match(/=(http[^&]+)$/);
                    if (tmp[1]) {
                        href = decodeURIComponent(tmp[1]);
                    }
                }
                if (isTestUrl(href) && !~href.indexOf('~')) {
                    href = href.replace(/(test\.[^\/]+\/)/,'$1' + Common.parsed_url.user);
                }

                data.push({ href: href, id: $this.attr('id') });
            });

            return data;
        },
        store: function (data) {
            var i, len;
            if ( (len = arguments.length) > 1) {
                for (i=0; i<len; i++) {
                    Dom.store(arguments[i]);
                }
                return true;
            }

            var $obj = $(data.sel);
            if (!$obj.length) {
                return false;
            }

            $obj.attr('data-recommendation-preview', JSON.stringify(LinkPreview.parseMeta(data.contents)));
            return true;
        }
    };

    var templateParamStart = '{%';
    var templateParamEnd = '%}';

    var template = function (tpl, data) {
        for(var i in data) {
            if (!data.hasOwnProperty(i)) {
                continue;
            }

            var element = document.createElement('div');
            element.innerHTML = data[i];
            data[i] = element.textContent;

            tpl = tpl.replace(
                new RegExp(
                    templateParamStart + i + templateParamEnd,
                    'gi'),
                data[i]);
        }
        return tpl;
    };

    var Ui = {
        adultWarningTpl: '<div class="cimke cimke-18">' +
                                '<span>18+</span>' +
                            '</div>',
        tpl: '<div class="linkpreview-box {%position%}">' +
                '<div class="linkpreview {%classes%}" data-for="{%id%}">' +
                    '<div class="linkpreview-img-container">' +
                        '<div class="linkpreview-image">' +
                            '<a href="{%url%}" {%linktarget%}><img src="{%og:image%}" alt="{%og:title%}"/></a>' +
                                '{%adultWarning%}' +
                            '</div>' +
                        '</div>' +
                        '<div class="linkpreview-content-container">' +
                            '<h2 class="linkpreview-title">' +
                                '{%adultWarning%}' +
                                '<a href="{%url%}" {%linktarget%}>{%og:title%}</a>' +
                            '</h2>' +
                            '<div class="linkpreview-desc">' +
                                '{%og:description%}' +
                                '<a href="{%url%}" class="linkpreview-read-more" {%linktarget%}>Tovább</a>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>',
        dataAttr: 'data-recommendation-preview',
        create: function (selector, template_) {
            var tpl = template_ || Ui.tpl,
                $el = (selector.context && selector.selector) ? selector : $(selector),
                position = $el.attr('data-recommendation'),
                stored = $el.attr(Ui.dataAttr),
                data,
                overlap,
                linkPos,
                $tpl,
                $target,
                $prev;

            if (!stored) {
                // :(
                return;
            }

            try {
                data = JSON.parse( stored );
            } catch (e) {
                data = JSON.parse( stored.replace(/'/gi, '"') );
            }

            data.id = $el.attr('id');
            data.position = position === 'jobb_hasab' ? 'szelsojobb' : 'bekezdes_utan';
            data.adultWarning = data.adult ? Ui.adultWarningTpl : '';
            data.url = $el.attr('href');
            data.linktarget = $el.attr('target') != '' ? 'target="' + $el.attr('target') + '"' : '';
            data.classes = '';

            if (!data['og:image']) {
                data.classes +=' kep-nelkul';
            }
            if (data['og:image'] &&
                    ~data['og:image'].indexOf('facebook_logo.png') &&
                    partnerSites.test(data['og:image']) ) {
                data.classes +=' ajanlo-nelkul';
            }

            $tpl = $(template(tpl,data));
            if (!data['og:image']) {
                $tpl.find('.linkpreview-img-container').remove();
            }

            if ($el.parents('.ajanlo > *').length) {
                return;
            }

            $target = $el.parents('.cikk-torzs > *');

            if (Dom.position && data.position === 'szelsojobb') {
                $target.before( $tpl );
                // check prev position
                $prev = $target.prev('.linkpreview.szelsojobb:last');
                linkPos = $el.position().top;
                if ($prev.length) {
                    overlap = $prev.position().top + $prev.height() + 5;
//                    console.log(linkPos, $prev.position().top, overlap);
                    overlap = overlap >= linkPos;
                }
                if (!overlap) {
                    $tpl.css({
                        position: 'relative',
                        top: linkPos - $tpl.find('.linkpreview-content-container').position().top
                    });
                }
            }
            else if (data.position === 'szelsojobb')
            {
                $target.before( $tpl );
            }
            else
            {
                $target.after( $tpl );
            }
        },
        batch: function (elems) {
            var els = elems, i, len,
                callback = function (i, el) {
                    Ui.create(el.sel ? el.sel : el);
                }
                ;

            if (arguments.length > 1) {
                els = arguments;
            }
            len = els ? els.length : 0;
            if (!len && !els) {
                $(Dom.selector).each(callback);
                return true;
            }

            for(i=0;i<len;i++) {
                callback(i, els[i]);
            }

            return true;
        }
    };

    var LinkPreview = {
        switchParallel: false,
        dom: Dom,

        parseMeta: function (content) {
            // @todo test reg vs jquery selector
            var regexp = /<meta\s*property=['"](og:[^'"]+)['"]\s*content=['"]([^'"]+)['"]\/?/gi,
                data = {},
                match;

            while( match = regexp.exec(content) ) {
                if (match && ~requiredMetaTags.indexOf(match[1])) {
                    data[match[1]] = match[2];
                }
            }

            if ( content.match(/<meta\s*name=['"]age_hu['"]\s*content=['"]18['"]/) ) {
                data.adult = '18+';
            }

            return data;
        },
        ui: Ui,
        init: function (selector_) {
            var els = LinkPreview.dom.parse(selector_);

            LinkPreview.load(els)
                .done(function () {
                    if( arguments.length ) {
                        LinkPreview.dom.store.apply(null, arguments);
                    }
                    LinkPreview.ui.batch();
                });
        },

        load: function (data) {
            var href, sel, i, len, dfd;
            if ($.isArray(data)) {
                len = data.length;
                if (LinkPreview.switchParallel!== false &&
                    len > LinkPreview.switchParallel) {
                    return Adapter.p(data);
                } else {
                    var dfds = [];
                    for(i = 0; i<len; i++) {
                        dfds.push(LinkPreview.load(data[i]));
                    }

                    return $.when.apply($, dfds);
                }
            }

            if (typeof data === 'object' && data.href) {
                href = data.href;
                sel = '#' + data.id;
            } else if (typeof data === 'string') {
                href = data;
                sel = 'a[href="'+href+'"]';
            } else if (typeof data === 'object' && data.length && data.attr) {
                href = data.attr('href');
                sel = '#' + data.attr('id');
            } else if (typeof data === 'object' && data instanceof HTMLElement) {
                href = data.getAttribute('href');
                sel = '#' + data.getAttribute('id');
            }

            if (!href) {
                return $.Deferred().reject('no href').promise();
            }
            sel = sel.length === 1 ? sel = 'a[href="'+href+'"]' : sel;

            return Adapter.s(href, sel);
        }
    };

    window.LinkPreview = LinkPreview;

})(window, jQuery);
