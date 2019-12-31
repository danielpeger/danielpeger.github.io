(function($) {
    $.fn.quickEach = function(f) {
        var j = $([0]),
            i = -1,
            l = this.length,
            c;
        while (++i < l && (c = j[0] = this[i]) && f.call(j, i, c) !== false) {}
        return this;
    };
 })(jQuery);

//  array indexof function fix regi IE-khez.
if(!Array.prototype.indexOf) {
    Array.prototype.indexOf = function(elt /* , from */) {
        var len = this.length, from = Number(arguments[1]) || 0;
        from = (from < 0) ? Math.ceil(from) : Math.floor(from);
        if(from < 0) from += len;
        for (; from < len; from++) {
            if(from in this && this[from] === elt) return from;
        }
        return -1;
    };
}
// ha hianyozna a String objectbol a trim function
if( typeof String.prototype.trim !== 'function' ) {
    String.prototype.trim = function() {
        return this.replace( /^\s+|\s+$/g, '' );
    };
}
var cAF,
    rAF,
    props = {},
    gpuAcceleration;
(function (w) {
    var vendors = ['moz', 'webkit', 'o'];
    var lastTime = 0;

    // For a more accurate WindowAnimationTiming interface implementation, ditch the native
    // requestAnimationFrame when cancelAnimationFrame is not present (older versions of Firefox)
    for(var i = 0, l = vendors.length; i < l && !cAF; ++i) {
        cAF = w[vendors[i]+'CancelAnimationFrame'] || w[vendors[i]+'CancelRequestAnimationFrame'];
        rAF = cAF && w[vendors[i]+'RequestAnimationFrame'];
    }

    if (!cAF) {
        rAF = function (callback) {
            var currTime = +new Date();
            var timeToCall = Math.max(0, 16 - (currTime - lastTime));
            lastTime = currTime + timeToCall;
            return w.setTimeout(function () { callback(currTime + timeToCall); }, timeToCall);
        };

        cAF = function (id) {
            clearTimeout(id);
        };
    }
}(window));
(function () {
    var prefixes = ['', 'webkit', 'moz', 'ms', 'o'];
    var el = document.createElement('div');

    function testProp(prop) {
        for (var p = 0, pl = prefixes.length; p < pl; p++) {
            var prefixedProp = prefixes[p] ? prefixes[p] + prop.charAt(0).toUpperCase() + prop.slice(1) : prop;
            if (el.style[prefixedProp] !== undefined) {
                return prefixedProp;
            }
        }
    }

    // Global support indicators
    props.transform = testProp('transform');
    gpuAcceleration = testProp('perspective') ? 'translateZ(0) ' : '';
}());
( function( $ ) {
window.Common = {
    ajanlunkmeg_counter: 0,
    dom: {
        document: $( document ),
        window: $( window )
    },
    dobozFlags: {},
    flags: {},
    ga_secondary: false,
    refresh_enabled: true,
    refresh_delay: 1740000, // 29 percenkent toltjuk ujra az oldalt
    scripts_loaded: [],
    sites: [ 'divany', 'index', 'nepitelet', 'sportgeza', 'totalbike', 'totalcar', 'travelo', 'velvet' ],
    _gaqEvents: [
        {name:'jobb_hasab', description:'Cimke'}, // 0
        {name:'content_tag', description:'Cimke'}, // 1
        {name:'cikklink', description:'Cikk link'} // 2
    ],
    togglables: {},
    topfolder: 'cimlap',
    topfolderName: '',
    url: '',
    parsed_url: {},
    fbskin : 'light',
    fbStatic : ( ( [ 'index.hu' , 'velvet.hu', 'totalcar.hu' ] ).indexOf( document.domain ) !== -1 ) ? true : false,

    __init: function() {
        this.dom.body = $( 'body' );
        this.gallery_audit.bindings();
        this.url = document.location.href.split( '?' )[ 0 ].split( '#' )[ 0 ];
        // Google Plus gomb magyarositasa
        window.___gcfg = {
            lang: 'hu'
        };

        /* Velveten a fb skin az dark */
        if( ('velvet.hu' ).indexOf( document.domain ) !== -1 ) {
            this.fbskin = 'dark';
        }

        this.isIE = navigator.appVersion.match( /MSIE (\d+)/m );
        this.isTouchScreen = !!( 'ontouchstart' in window );
        if( this.isIE !== null ) {
            this.isIE = parseInt( this.isIE[ 1 ] );
        }
        // url elemzes
        this.parseUrl();
        // sutik felolvasasa
        this.cookie.__init();

        PP.__init();
        /*
        // pp funkciok inicializalasa
        // ez a funkció átköltözött a pepe.js-ben az új index alatt, ezért csak a régi működés esetén húzzuk be.
        if (typeof this.cookie.get('indexnew') === 'undefined' || !this.cookie.get('indexnew') ) {
        } else {
            // mindekozben fejlecmegjelenes
            $('.icon-villam').click(function() {
                $(this).addClass('open');

                if (typeof PP == 'undefined' || typeof PP.version == 'undefined')  {
                    $.ajax( {
                        url: Common.parsed_url.host + Common.parsed_url.user + 'assets/js/pepe.js',
                        dataType: 'script',
                        async: true,
                        success:function() {}
                    } );
                }
            });
        }
        */
        // scrollozhato dobozok
        $( '.scrollbox' ).boxScroller();
        // hirdetes felirat elrejtese ha nincs benne semmi
        this.handleAdverticum();
        if( document.location.pathname.match( /\/\w+(\/|)/g ) ) {
            this.topfolder = document.location.pathname.match( /\/\w+(\/|)/g )[ 0 ].replace( /\//g, '' );
        }
        // indacsik
        if( $( '#passportHeader, #fixed-header' ).length ) {
            Common.createIndaHeader();
        }
        this.ajanloBanner.__init();
        // kezzel beszurt regi kep kepala fix
        this.fixOldImages();
        // korhatar igazolas
        this.korhatar();
        // featuresben a .selectable divben levo ul-ekbol select taget csinal (navmenut)
        this.buildSelectable();
        // sajat linkek ct merese

        this.ownLinks();
        // grafikonok renderelese
        this.charts.init();
        // galeria init
        this.galleryInit();
        // elonezetes tablazatok kezelese
        this.tablePreview();
        // google analytics scroll events
        /*
        // ideiglenesen kikotve a scrollozas GA track-elese
        if( ( [ 'index.hu', 'travelo.hu' ] ).indexOf( document.domain ) != -1 ) {
            ScrollTracker.__init();
        }
        */
        // gemius mérőpont ujratoltese 29 perc utan
        this.refresh_timeout = setTimeout( function() {
            Common.reloadPage();
        }, this.refresh_delay );
        // ujratoltes timer ujrainditasa ha van interakcio (csak permalinkes cikkoldalon)
        if( $( 'body.cikk' ).length ) {
            $( document ).on( 'scroll keydown', Common.resetRefresh );
        }
        if( $( 'body.cikk, body.rovat' ).length ) {
            // nagykep
            PopupImage.__init();
        }
        //}
        // indavideok overlay-es megjelenitese
        this.overlayVideo();
        this.csokker();
        this.setBindings();
        this.checkTumblr();
    },
    hasLocalStorage: function() {
        if( !window.localStorage ) {
            return false;
        }
        var testKey = 'test', storage = window.sessionStorage;
        try {
            storage.setItem(testKey, '1');
            storage.removeItem(testKey);
            return true;
        } catch (error) {
            return false;
        }
    },
    _gaqPushEvent: function(num) {
        var eventObj = Common._gaqEvents[num];
        if( eventObj !== null && typeof eventObj !== 'undefined' ) {
            Analytics.add( 'send', {
                hitType: 'event',
                eventCategory: eventObj.name,
                eventAction: eventObj.description,
                eventLabel: Common.url
            } );
        }
    },
    buildSelectable: function() {
        $( '.selectable' ).each( function( k, seldiv ) {
            $( seldiv ).children( 'ul' ).each( function( k, ul ) {
                var s = $( '<select></select>' ).change( function() {
                    if( this.value ) {
                        window.open( this.value );
                    }
                } );
                var $ul = $( ul );
                $ul.children().each( function( k, li ) {
                    var $li = $( li );
                    s.append( $( '<option></option>' ).
                        text( $li.children( 'a' ).text() ).
                        attr( 'value', $li.children( 'a' ).attr( 'href' ) ) );
                } );
                $ul.after( $( '<p></p>' ).append( s ) ).remove();
            } );
        } );
    },
    charts: {
        in_page: {},
        in_page_count: 0,
        in_page_zoomable: false,

        draw: function( id, zoomed ) {
            this.in_page[ id ].chart = new Highcharts.Chart( this.in_page[ id ][ zoomed ? 'zoomed' : 'config' ] );
            return this.in_page[ id ].chart;
        },
        init: function() {
            // default opciok, nyelv, tortek, stb
            if( typeof Highcharts !== 'undefined' ) {
                Highcharts.setOptions( { // a highcharts js-t nem huzzuk be mindenhol, csak az index oldalakon
                    lang: {
                        decimalPoint: ',',
                        thousandsSep: ' ',
                        weekdays: [ 'Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat' ],
                        months: [ 'Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December' ]
                    }
                } );
            }
            // overlay zoomolhato grafikonokhoz
            this.renderOverlay();
            $( document ).on( 'updatelayout', function() {
                Common.charts.render();
            } ).on( 'resetlayout', function() {
                Common.charts.in_page = {};
                Common.charts.in_page_count = 0;
                Common.charts.in_page_zoomable = false;
            } ).on( 'click', '.highcharts_embed', function( e ) {
                e.preventDefault();
                var t = $( this ),
                    container = t.parents( '.miniapp' );
                if( !container.length ) {
                    return;
                }
                var textfield = container.find( '.embed_code' ),
                    chart = container.find( '.highcharts' );
                if( !textfield.length ) {
                    textfield = $( '<input/>' ).attr( 'readonly', 'readonly' ).addClass( 'transition embed_code' ).appendTo( container );
                }
                $( 'body' ).toggleClass( 'highcharts_embed_visible' );
                textfield.toggleClass( 'visible' ).val( '<iframe src="' + Common.parsed_url.host + Common.parsed_url.user + 'assets/static/chart/' + t.data( 'id' ) + '.html?url=' + encodeURIComponent( Common.parsed_url.full_path + '#' + container.attr( 'id' ) ) + '&cim=' + encodeURIComponent( $( 'h1' ).first().text() ) + '" scrolling="no" width="' + chart.width() + '" height="' + ( chart.height() + 25 ) + '" frameborder="0"></iframe>' ).select();
            } ).on( 'click', 'body.highcharts_embed_visible', function( e ) {
                e.preventDefault();
                if( !$( e.target ).hasClass( 'embed_code' ) ) {
                    $( '.embed_code.visible' ).siblings( '.highcharts_embed' ).trigger( 'click' );
                }
            } ).on( 'click', '.embed_code.visible', function() {
                $( this ).select();
            } );
            if( this.in_page_count ) {
                this.render();
            }
        },
        register: function( id, config, zoomed ) {
            if( !this.in_page[ id ] ) {
                this.in_page_count++;
                if( zoomed ) {
                    this.in_page_zoomable = true;
                }
                if( typeof config.chart.type === 'undefined' ) {
                    if( typeof config.chart.defaultSeriesType === 'undefined' ) {
                        config.chart.type = 'line';
                    }
                    else {
                        config.chart.type = config.chart.defaultSeriesType;
                    }
                }
                this.in_page[ id ] = {
                    config: config,
                    zoomed: zoomed
                };
                return this.in_page[ id ];
            }
            return false;
        },
        render: function() {
            for( var i in this.in_page ) {
                this.draw( i );
            }
        },
        renderOverlay: function() {
            $( document ).on( 'click', '.highcharts_control.highcharts_close, .highcharts_overlay_wrapper', function( e ) {
                e.preventDefault();
                Common.charts.overlay.fadeOut();
                Common.charts.overlay_wrapper.fadeOut();
            } ).on( 'click', '.highcharts_control.highcharts_open', function( e ) {
                e.preventDefault();
                var id = this.id;
                Common.charts.overlay.find( 'div' ).first().attr( 'id', id.replace( 'zoom', 'container' ) );
                Common.charts.draw( 'charts_' + id.split( '_' ).pop(), true );
                Common.charts.overlay.css( {
                    top: $( document ).scrollTop() + 'px'
                } ).fadeIn();
                Common.charts.overlay_wrapper.fadeIn();
            } );
            this.overlay = $( '<div></div>' ).addClass( 'highcharts_overlay' ).append(
                $( '<div></div>' ),
                $( '<a></a>' ).attr( 'href', '#' ).addClass( 'highcharts_control highcharts_close' ).text( 'Bezárás' )
            );
            this.overlay_wrapper = $( '<div></div>' ).addClass( 'highcharts_overlay_wrapper' );
            $( 'body' ).append( this.overlay_wrapper, this.overlay );
        }
    },
    cookie: {
        store: {},
        __init: function() {
            var cookies = document.cookie.split( ';' );
            for( var i = 0, len = cookies.length; i < len; i++ ) {
                var parts = cookies[ i ].trim().split( '=' );
                this.store[ parts[ 0 ] ] = parts[ 1 ];
            }
        },
        get: function( name ) {
            return this.store[ name ];
        },
        inc: function( name, expiry ) {
            var value = this.get( name );
            if( !value ) {
                value = 1;
            }
            else {
                value += 1;
            }
            this.set( name, value, expiry );
            return value;
        },
        getRawCookie: function(c_name) {
            var i, x, y, cookieArr = document.cookie.split(";");
            for (i = 0; i < cookieArr.length; i++) {
                x = cookieArr[i].substr(0, cookieArr[i].indexOf("="));
                y = cookieArr[i].substr(cookieArr[i].indexOf("=") + 1);
                x = x.replace(/^\s+|\s+$/g, "");
                if (x == c_name) {
                    return unescape(y);
                }
            }
            return null;
        },
        set: function( name, value, expiry, domain_name ) {
            if( typeof expiry === 'undefined' ) {
                expiry = 365;
            }
            var date = new Date();
            date.setDate( date.getDate() + expiry );
            var cookie_set_text = name + '=' + value + ';path=/;expires=' + date.toUTCString();
            if( typeof domain_name != 'undefined' ) {
                cookie_set_text = cookie_set_text + '; domain=' + domain_name;
            }
            document.cookie = cookie_set_text;
            this.store[ name ] = value;
        }
    },
    checkTumblr: function() {
        if( $( 'div.tumblr-post[data-href]' ).length ) {
            $.getScript( 'https://secure.assets.tumblr.com/post.js', function() {
                setTimeout( function() {
                    $( 'iframe.tumblr-embed' ).css( 'margin-left', '16px' );
                }, 1 );
            } );
        }
    },
    createIndaHeader: function() {
        if( typeof oldaltipus === 'undefined' ) {
            return;
        }
        if( typeof __passportHeader_config === 'undefined' ) {
            __passportHeader_config = {};
        }
    },
    fixIframes: function() {
        $( 'iframe' ).quickEach( function() {
            var frame = this,
                src = frame.attr( 'src' );
            if( typeof src != 'undefined' && ( src.indexOf( 'indavideo' ) != -1 || src.indexOf( 'discoverymedia.com' ) != -1 ) ) frame.attr( 'src', src );
        } );
    },
    fixOldImages: function() {
        if( $( 'body' ).hasClass( 'nagykep' ) ) return;
        $( '.kep' ).quickEach( function() {
            var div = this,
                img = div.find( 'img' ),
                next = img.next(),
                open_popup = div.find( '.open_popup' ),
                correction = 8;
            if( next.length && next.css( 'width' ).indexOf( '%' ) !== false ) {
                return;
            }
            if( document.domain === 'travelo.hu' ) {
                correction = 10;
            }
            if( !div.parents( 'szerkfotoimage' ).length && next.hasClass( 'kepala' ) ) next.width( img.width() - correction );
            //if( div.hasClass( 'popup' ) && open_popup.length && open_popup.css( 'top' ) == 'auto' ) open_popup.css( { top: ( img.height() - ( document.domain == 'sportgeza.hu' ? ( next.hasClass( 'kepala' ) ? 25 : 30 ) : 32 ) ) + 'px' } );
        } );
    },
    fixIndaIframes: function( old_embed_iframes ) {
        if( typeof old_embed_iframes == 'undefined' ) {
            var old_embed_iframes = $( 'iframe' ).not( '.indavideo_newembed' ).filter( '[src*="indavideo.hu"]' );
        }
        old_embed_iframes.quickEach( function(i, item) {
            var video_parent = this.parent();
            var w = video_parent.width();

            this.css( {
                height: Math.floor( w * 0.5625 ) + 'px'
            } ).attr( 'width', w );

            if ( video_parent.hasClass( 'indavideo_container' ) && !video_parent.find( '.cikk_overlay_video' ).length ) {
                video_parent.css( 'padding', 0 );
                this.css( 'position', 'relative' );
            };

        } );
    },
    gallery_audit: {
        bindings: function() {
            Common.universal_analytics = typeof ga === 'function';
            Common.gallery_audit.audit_frame = $( '<iframe/>' ).attr( {
                frameborder: 'no',
                scrolling: 'no',
                src: 'about:blank',
                style: 'width:0;height:0;position:absolute;z-index:0'
            } ).prependTo( 'body' );
            $( document ).on( 'glr_open', function( e, data ) {
                Analytics.add( 'set', {
                    dimension1: Common.topfolderName + Common.gallery_audit.suffix
                } );
                if( Common.ga_secondary ) {
                    Analytics.add( 'set', {
                        dimension1: Common.topfolderName + Common.gallery_audit.suffix
                    }, 'secondary' );
                }
                Common.refresh_enabled = false;
            } ).on( 'glr_close', function() {
                Common.refresh_enabled = true;
            } ).on( 'glr_pageview', function( e, data ) {
                if( Common.gallery_audit.setlayout ) {
                    var layout = ( Common.gallery_audit.widescreen ? 'wide' : 'normal' ) + ( Common.gallery_audit.fullscreen ? '_fullscreen' : '' );
                    Analytics.add( 'set', {
                        dimension4: layout
                    } );
                    if( Common.ga_secondary ) {
                        Analytics.add( 'set', {
                            dimension4: layout
                        }, 'secondary' );
                    }
                }
                var gal_url;
                if( Common.gallery_audit.parse_gal_url ) {
                    gal_url = data.url.split( '/' );
                    gal_url = '/' + Common.topfolderName + '/galeria/' + gal_url.slice( -5 ).join( '/' );
                } else {
                    gal_url = data.url.split(/\.hu|\.com/, 2).pop();
                }
                if( typeof data.eventtype !== 'undefined' && data.eventtype !== 'thumbnail' ) {
                    var label;
                    if(data.eventtype === 'restart') {
                        label = 'újranéz';
                    } else {
                        label = data.delta > 0 ? 'előre' : 'hátra';
                    }
                    var value = Math.round((Common.gallery_audit.images_viewed++ / data.image_count) * 100);
                    var cfg = {
                        hitType: 'event',
                        eventCategory: Common.gallery_audit.prefix + 'lapozas',
                        eventAction: data.eventtype,
                        eventLabel: label,
                        eventValue: value
                    };
                    Analytics.add( 'send', cfg );
                    if( Common.ga_secondary ) {
                        Analytics.add( 'send', cfg, 'secondary' );
                    }
                }
                Analytics.add( 'send', {
                    hitType: 'pageview',
                    page: gal_url
                } );
                if( Common.ga_secondary ) {
                    Analytics.add( 'send', {
                        hitType: 'pageview',
                        page: gal_url
                    }, 'secondary' );
                }
                if( typeof data.audit_frame !== 'undefined' && data.audit_frame ) {
                    var glue = data.audit_frame.indexOf('?') > 0 ? '&' : '?';
                    var extra_params = glue + 'gemius_disabled=1'; // ezzel a modszerrel oldottam meg hogy ne romoljon el a regi gemius meres es az uj is mukodjon
                    Common.gallery_audit.audit_frame.attr( 'src', data.audit_frame+extra_params );
                }
                if( typeof pp_gemius_hit !== 'undefined' && typeof pp_gemius_identifier !== 'undefined' ) {
                    pp_gemius_identifier = pp_gemius_identifier.replace( 'USED_', '' );
                    pp_gemius_hit(pp_gemius_identifier);
                    pp_gemius_identifier = 'USED_'+pp_gemius_identifier.replace(/id=/g,'id=USED_');
                }
                if( typeof data.content_id !== 'undefined' && data.content_id ) {
                    var cid = Common.content_id;
                    Common.content_id = data.content_id;
                    if( typeof IndexStat != 'undefined' ) {
                        IndexStat.start( [ { id: data.content_id, type: 1 } ], null );
                    }
                    if( typeof IndexStatHandler != 'undefined' ) {
                        IndexStatHandler.push( [ { id: data.content_id, type: 1 } ] );
                    }
                    Common.content_id = cid;
                }
            } ).on( 'glr_resize', function( e, data ) {
                Common.gallery_audit.fullscreen = data.fullscreen;
                Common.gallery_audit.widescreen = data.widescreen;
            } );
        },
        setlayout: true,
        fullscreen: false,
        images_viewed: 1, // merjuk, hogy hany kepet nezett meg a user. megnyitaskor egy keppel kezd rogton, ezert a default 1.
        parse_gal_url: true,
        prefix: 'gallery_',
        suffix: '_galeria_layer',
        widescreen: null
    },
    galleryInit: function() {
        if( typeof Gallery === 'object' && Gallery.__init ) {
            Gallery.siteDict = {
                divany: 'Dívány',
                index: 'Index',
                sportgeza: 'Sport Géza',
                totalcarmagazine: 'Totalcar Magazine',
                tcmagazine: 'Totalcar Magazine',
                totalcar: 'Totalcar',
                totalbike: 'Totalbike',
                travelo: 'Travelo',
                velvet: 'Velvet'
            };
            Gallery.__init( {
                age_confirmed_event: 'korhatarremoved',
                css_url: Common.parsed_url.host.replace( Common.parsed_url.domain, 'index.hu' ) +
                         Common.parsed_url.user +
                         'assets/static/indexnew_css/' +
                         ( Common.parsed_url.user ? Common.parsed_url.user.replace( /\W/g, '' ) : 'public' )
                         + '/galeria.css?v=20150408', // ezzel a fapados megoldassal mindig a [test.]index.hu domainrol huzzuk be a css-t
                layered: true,
                style_prefix: 'glr_',
                // ezt a galeria 3-ban kivezettem:
                parse_advert: function( ad, parent, callback ) {
                    if( typeof goAdverticum3 === 'undefined' ) {
                        callback();
                        return false;
                    }
                    var ad_div;
                    $( parent ).append( ad_div = crel( 'div', {
                        id: 'zone' + ad
                    } ) );
                    goAdverticum3.invocation( [ {
                        node: ad_div,
                        id: ad
                    } ], callback );
                    return true;
                },
                proxy: function( url, params ) {
                    return url + (url.indexOf( '?' ) === -1 ? '?json=1' : '&json=1');
                },
                jsonp: true,
                parse_rewrite_url: function gallery_parse_rewrite_url( url_obj, page_url ) {
                    // return page_url.path + '#' + url_obj.host.split( '.' ).slice( 0, -1 ).join( '/' ) + '/' + url_obj.userdir + url_obj.path;
                    return '/' + Common.parsed_url.user + url_obj.host.split( '.' ).slice( 0, -1 ).join( '/' ) + '/' + url_obj.userdir + url_obj.path;
                },
                parse_anchor: function gallery_parse_anchor( url_obj, page_url ) {
                    return '#' + url_obj.host.split( '.' ).slice( 0, -1 ).join( '/' ) + '/' + url_obj.userdir + url_obj.path;
                },
                parse_title: function gallery_parse_title( gal, picture ) {
                    return Gallery.siteDict[ gal.site ] +
                           ' &ndash; ' + gal.title + ' &ndash; ' + Gallery.dict.gallery /* +
                           ( typeof picture !== 'undefined' && picture.no ? ' &ndash; ' + picture.no : '' ) */;
                },
                transition_speed: Common.transition.speed
            } );
            if( !$( 'body' ).hasClass( 'device_mobile' ) || Gallery.version === '3.0.0' ) {
                $( document ).on( 'click', '.overlay_gallery, .szerkfotogallery .kep > a', Common.openGallery );
            }
        }
    },
    openGallery: function( e ) {
        if( parseFloat( Gallery.version ) >= 2 ) {
            if(parseFloat(Gallery.version) < 3) {
                var href = $( this ).attr( 'href' );
                var matches;
                var currpic;
                if( href.indexOf( 'x.php' ) !== -1 ) {
                    $.get( href + '&noredirect' );
                }
                href = decodeURIComponent( href.split( '&url=' ).pop() );
                if( href.indexOf( '//galeria.' ) === -1 && href.indexOf( '//gallery.' ) === -1 ) return;
                matches = href.match( /(currpic|openwith)=(\d+)/ );
                if( matches && matches[ 2 ] !== undefined ) {
                    currpic = parseInt( matches[ 2 ] );
                }
                href = href.replace( /currpic=\d+/, '' ).replace( /\?$/, '' );
                e.preventDefault();
                Gallery.open( href, undefined, undefined, currpic );
            } else {
                e.preventDefault();
                Gallery.open(this.dataset['jsGaleriaUrl'], null, this.dataset['jsGaleriaOpenWith']);
            }
        }
    },
    getBreakpoint: window.injector && injector.get("getBreakpoint"),
    checkBreakpoint: window.injector && injector.get('checkBreakpoint'),
    getVideo: function( id ) {
        return Common.isIE ? window[ id ] : document[ id ];
    },
    handleAdverticum: function() {
        if( typeof Overlay === 'undefined' ) {
            setTimeout( function() {
                $( '#korhatar input' ).attr( 'disabled', null );
            }, typeof goAdverticum3 === 'undefined' ? 0 : 1024 );
            if( typeof goAdverticum3 === 'undefined' ) {
                $( '.goAdverticum' ).hide();
            }
        }
        if( typeof goAdverticum3 !== 'undefined' && ( [ 'totalcar.hu', 'divany.hu', 'velvet.hu' ] ).indexOf( document.domain ) !== -1 ) {
            var szoveg = $( '#szoveg' ),
                features = $( '#features' );
            if( szoveg.length && features.length && szoveg.offset().top + szoveg.height() < features.offset().top + features.height() + 275 ) {
                features.find( '.goAdverticum.removable' ).remove();
            }
        }

        Common.handleAdTexts();
        Common.handleZones();


        typeof window.goAdverticum3 != 'undefined' && window.goAdverticum3.onReady( function( goa3 ) {
            setTimeout( function() {
                Common.handleDelayedAds();
                //Common.handleAdTexts();
                var micro404 = $('.microsite404');
                if (micro404.length > 0 && micro404.find('.goAdverticum').html() !== '') { //404-es oldalakon a kép helyére microsite
                    micro404.addClass('enabled');
                    micro404.children('img').remove();
                }

                if( typeof CimlapMindekozben !== 'undefined' ) {
                    CimlapMindekozben.setTabletLayout();
                }

                if( typeof CimlapBpMa !== 'undefined' ) {
                    CimlapBpMa.setHeight();
                }

                // ezzel a custom evenntel tovabbi handlereket is ra lehet kotni
                // a bannerek betoltodesere
                $( document ).trigger( 'banners_loaded' );
                var navi = $( '.custom_navi.blog' );
                if( navi.length && navi.find( '.goAdverticum *' ).length ) {
                    navi.show();
                }
                var t = $( '#korhatar .goAdverticum' );
                if( t.length && !t.html() )  {
                    t.hide();
                }
            }, 128 );
        });
        $( document ).on( 'overlay_rendercontent', function() {
            setTimeout( function() {
                $( '#korhatar input' ).attr( 'disabled', null );
            }, typeof goAdverticum3 === 'undefined' ? 0 : 1024 );
        } );
    },
    handleZones: function(){
        if( window.goAdverticum3 ) {
            //TOPSZPONZOR
            if(typeof zones != 'undefined' && zones.top_sponsor && zones.top_sponsor[0]) {
                var zoneData = window.goAdverticum3.getZone( zones.top_sponsor[0] );
                if(zoneData != null && !zoneData.hasOwnProperty('empty') && zoneData.width > 0 && zoneData.height > 0) {
                    $('body.rovat').addClass('topszponzor_not_empty');
                }
            }
        }
    },
    handleAdTexts: function() {

        $( window ).on( 'load', function(){
            $( '.gpt' ).quickEach( function() {
                var iframe = this.find( 'iframe' );
                if( iframe.html() == '' ) {
                    this.removeClass( 'ad-label' );
                    this.remove();
                }
            });
        });

        var add_to = [],
            cimlap = $( 'body' ).hasClass( 'cimlap' );
        $( '.goAdverticum' ).each( function() {
            var t = $( this ),
                p = t.parents( '.prcikk' );

            var html = t.clone().find("script,noscript,style").remove().end().html();

            if( [ 'zone2200743', 'zone2355407' ].indexOf( t.attr( 'id' ) ) !== -1 ||
                t.hasClass( 'rovatlink' ) ) {
                return;
            }
            if( t.parents( '#cemp_doboz' ).length ) {
                var cempdoboz = t.parents( '#cemp_doboz' ).find( 'iframe' );
                if( !cempdoboz.length ) $( '#cemp_doboz' ).hide();
                return;
            }
            if( t.parents( '.goAdverticum' ).length ) {
                // zónába ágyazott zóne esetén
                return;
            }
            //index2-n a halfpage nem jelent meg:
            // if( t.html() === '' && t.parents( '.adblokk.sziget' ).length ) {
                // t.parents( '.adblokk.sziget' ).hide();
            // }

            /*if ( html !== '' && t.parents( '.slb_placeholder' ).length) {

                if (t.find('.politika').length > 0) { //ha politika markup sablon van, akkor elrejtjük a hirdetésfeliratot
                    t.closest('.hirdetes_container').css('overflow','hidden');
                }
                t.parents('.slb_placeholder').removeClass().addClass('slb_placeholder_styled');
            }*/

            if (t.hasClass('topszponzor') && t.html() !== '') {

                t.next('.indexnavi').addClass('whitefont');
            }

            //&& !t.parents( '.hirdetes_container' ).length Docwrite miatt off, divany leaderboard-hoz kellett hirdetes felirat
            if( html !== '' && t.html() != '<div></div>' &&
                !t.parents( '#custom_navi' ).length && !t.hasClass( 'topszponzor' ) &&
                 !t.parent().children( '.hirdetes_bottom' ).length &&
                 !t.parent().children( '.hirdetes_top_politika' ).length &&
                 !t.find('#video-bubble-1').length &&
                 !t.find('.goa-swimmer').length &&
                 !t.hasClass( 'no-ad-label' ) )
            {

                //docwrite miatt off
                //if( !p.length && $( 'body' ).hasClass( 'cimlap' ) && ( t.parents( '#content' ).length && document.domain != 'divany.hu' ) ) return;

                if( ( $( 'body' ).hasClass( 'cimlap' ) && document.domain != 'divany.hu' ) || !p.length ) {
                    add_to.push( t );
                    //t.after( ad_text );
                }
                else {
                    t = t.parent();
                    if( !t.next().hasClass( 'hirdetes_bottom' ) ) {
                        // a no-ad-label class akkor kerulhet ra, ha third-party hirdeteskiszolgalo nem tud betolteni hirdetest.
                        // ilyenkor az adverticum zona nem lesz ures a third-party scriptek miatt, es a third-party scriptnek kell
                        // kiszolnia, hogy vegyuk le a hirdetes feliratot. ilyenkor rateszik a no-ad-label classt a goAdverticum divre.
                        add_to.push( t );
                        //t.after( ad_text );
                    }
                }
            }

            /*if( t.html() === '' && p.length ) {
                var empty = true;
                p.find( '.goAdverticum' ).each( function() {
                    if( $( this ).html() !== '' ) {
                        empty = false;
                    }
                } );
                if( empty ) {
                    p.hide();
                    if( p.next().hasClass( 'hirdetes_bottom' ) ) p.next().hide();
                }
            }*/
            /**
             * Google AdSense init
             *
             * Adverticumbol beszurva nem lehet rendesen inicializalni
             * az adsense-et. Ezert ott csak a valtozok ertekeit allitjuk be,
             * es itt dolgozzuk fel oket.
             */
            if( t.find( '#googleadsensescript' ).length ) {
                Common.adsenseInit( t );
            }
        } );
        if( $( '.hirdetes_container param[value*=politika]' ).length ) {
            $( '.hirdetes_container > div' ).addClass( 'politikai' );
        }

        for( var i = 0; i < add_to.length; i++ ) {
            var t = add_to[ i ];
            //ha tartalmazza a politika class-t a hirdetés belül, akkor nem teszünk ki hirdetés feliratot

            if( !t.find('> div > span.politika.hirdetes_disc').length ) {
                //ha tartalmazza param elem értékeként, akkor politikai hirdetésfeliratot rakunk ki
                if( t.find( 'param[value*=politika]' ).length ) {
                    //t.before( $( '<div></div>' ).addClass( 'hirdetes_top_politika' ).append( $( '<span></span>' ).addClass( 'hirdetes_disc' ).text( 'fizetett politikai hirdetés' ) ) );
                    t.addClass('ad-label-politikai-top');
                } else if( t.find('.politika').length > 0 ) {
                    t.addClass('ad-label-politikai');
                }
                else { //különben sima hirdetésfeliratot rakunk ki
                    t.addClass('ad-label');
                }
            }
        }
    },
    handleDelayedAds: function() {
        $( '.goAdverticum_holder.withholded' ).quickEach( function() {
            /**
             * Ami itt tortenik:
             * Az alapbol be nem toltott zonakat invokaljuk.
             * Pl. az XL layert csak akkor tolthetjuk be, ha a tobbi
             * banner mar betoltodott. Ezert az ongoa3invocation
             * esemenyre invokalunk minden olyan bannert, amely a
             * goAdverticum class _helyett_ a goAddverticum_holder es
             * a withholded classokkal rendelkezik. Ezeket a config.php-bol
             * lehet szabalyozni.
             */
            var t = this;

            t.removeClass( 'goAdverticum_holder' ).removeClass( 'withholded' ).addClass( 'goAdverticum' );
            window.goAdverticum3 && window.goAdverticum3.invocation([{
                node: t,
                id: t.html() != '' ? t.children('div[id^="zone"]').first().attr( 'id' ).replace( 'zone', '' ) : ''
            }]);
        } );
    },
    /**
     * Google AdSense globalis valtozok inicializalasa
     *
     * Az adverticum markup sablonjaban nagyon korlatozott a js lehetoseg,
     * ezert itt inicializaljuk a szukseges valtozokat.
     *
     * @return {[type]} [description]
     */
    adsenseInit: function( t ) {
        window.google_ad_client = t.find( '#adverticum-google_ad_client' ).text();
        window.google_ad_slot = t.find( '#adverticum-google_ad_slot' ).text();
        window.google_ad_width = t.find( '#adverticum-google_ad_width' ).text();
        window.google_ad_height = t.find( '#adverticum-google_ad_height' ).text();
        t.find( 'script' ).attr( 'src', t.find( '#adverticum-google_ad_src' ).text() );
    },
    /**
     * Cimlaprol ajanljuk dobozban megjelenitett szoveges hirdetes
     *
     * A dobozban megjelenik random pozicioban egy textualis banner. Ez a metodus
     * a cimlaprol ajanljuk doboz betoltodesenek esemenyere van rakotve. Amikor
     * a doboz feltoltodik tartalommal, a li elemek koze beszurjuk a hirdetest.
     *
     * Ha a hirdetes meg nem volt betoltve, akkor betoltjuk goa3-bol, es utana
     * illesztjuk a helyere.
     */
    ajanloBanner: {
        banner_text: $( '<li />' ).addClass( 'ajanlodoboz_banner_text_li' ).hide(),
        banner_image: $( '<div />' ).addClass( 'cimlapi_kep ajanlodoboz_banner_image_div' ).hide(),
        bannerPos: 1,
        __init: function() {
            if( typeof window.goAdverticum3 !== 'object' ||
                !$( '.ajanlodoboz_banner_text' ).length ) return;
            Common.ajanloBanner.bannerPos = Math.round( Math.random() * 3 ) + 1;
            $( document ).on( 'jsonrotater_loaded', Common.ajanloBanner.handleAjanloText );

            /**
             * A li elemen mar van egy mouseover handler, ami megjeleniti az ajanlot.
             * Itt arrol gondoskodunk, hogy betoltodjon az ajanloba a banner.
             */
            $( document ).on( 'mouseover', '.ajanlodoboz_banner_text_li', function() {
                if( !Common.ajanloBanner.banner_image.children().html().length ) {
                    window.goAdverticum3.onReady( function( goa3 ) {
                        goa3.invocation([{
                            node: Common.ajanloBanner.banner_image.children().eq( 0 ),
                            id: Common.ajanloBanner.banner_image.children().attr( 'id' ).replace( 'zone', '' )
                        }]);
                    });
                }
            } );
        },
        handleAjanloText: function( evt, dobozEl ) {
            Common.ajanloBanner.dobozEl = $( dobozEl );
            if( !Common.ajanloBanner.banner_text.children().length ) {
                window.goAdverticum3.onReady( Common.ajanloBanner.handleAjanloTextLoad );
            } else {
                Common.ajanloBanner.placeBanner();
            }
        },
        handleAjanloTextLoad: function( goa3 ) {
            var doboz = $( '.ajanlodoboz_banner_text' );
            goa3.invocation([{
                node: doboz,
                id: doboz.attr( 'id' ).replace( 'zone', '' )
            }], Common.ajanloBanner.placeBanner );
        },
        placeBanner: function() {
            Common.ajanloBanner.banner_text.show();
            Common.ajanloBanner.banner_text.
                append( $( '.ajanlodoboz_banner_text' ) );

            if( !Common.ajanloBanner.banner_image.children().length )
                Common.ajanloBanner.banner_image.
                    append( $( '.ajanlodoboz_banner_image' ) );

            var cimlapUl = Common.ajanloBanner.dobozEl.children( 'ul' ).find( 'li' ),
                ajanlok  = Common.ajanloBanner.dobozEl.find( '.cimlapi_kep' );
            if( cimlapUl.length < 5 ) {
                Common.ajanloBanner.bannerPos = Math.round( Math.random() * ( cimlapUl.length - 2 ) ) + 1;
            }
            cimlapUl.eq( Common.ajanloBanner.bannerPos ).
                after( Common.ajanloBanner.banner_text );
            ajanlok.eq( Common.ajanloBanner.bannerPos ).
                after( Common.ajanloBanner.banner_image );
        }
    },
    handleCharts: function() {
        $( document ).click( function( e ) {
            var overlay = $( '#highcharts_overlay' ),
                target  = $( e.target );
            if( overlay.css( 'opacity' ) == 1 && target.attr( 'id' ) != 'highcharts_overlay' && !target.parents( '#highcharts_overlay' ).length ) {
                overlay.find( '.highcharts_close' ).trigger( 'click' );
            }
        } );
    },
    korhatar: function() {
        if( $( 'body' ).hasClass( 'korhataros' ) ) {
            $( window ).on( 'beforeunload', Common.korhatarUnload );
        }

        var cikktorzs = $( '.cikk-torzs, .pp-list' );
        if( cikktorzs.length == 0 ) {
            cikktorzs = $( '#szoveg' );
        }
        if( cikktorzs.length == 0 ) {
            cikktorzs = $( '#content' );
        };
        if( cikktorzs.length ) {
            cikktorzs.on( 'click', '.m-warning-layer_disclaimer_button', function() {
                // inkabb data attributumba tesszuk a dolgot, mint a konkret data()-t
                // hasznalnank, mert ez kulonbozo $ instance-ok kozott is mukodik
                // (nem mintha szamitanank ilyesmire)
                var warning = $( this ).parents( '.m-warning-layer' );
                warning.hide().siblings( 'a' );
                warning.parent().css('min-height','inherit');
                $( document ).trigger( 'korhatarremoved' );
            } );
        }

        $( document ).on( 'click', '#korhatar_elmult, .korhatar_elmult', function() {
            $( window ).unbind( 'beforeunload', Common.korhatarUnload );
            $( document.body ).removeClass( 'korhataros' );
            $( document ).trigger( 'korhatarremoved' ).trigger( 'updatelayout' );
            $( 'img.lazy' ).filter( '[data-original]:visible' ).lazy( {
                threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'beforelazy', removeClassOnLoad: true
            } );
            $( 'iframe.lazy' ).filter( '[data-original]:visible' ).lazy( {
                threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'iframe-lazy-placeholder icon-embed', removeClassOnLoad: true
            } );
            Common.fixIframes();
            rotaterPool.imagesScanned = false;
        } ).on( 'click', '#korhatar_megnincs, .korhatar_megnincs', function() {
            $( window ).unbind( 'beforeunload', Common.korhatarUnload );
            if( !$( 'body' ).hasClass( 'overlay' ) ) {
                document.location.href = 'http://' + document.domain + '/';
            }
            else {
                Overlay.overlayCloseHandler();
            }
        } ).on( 'click', '.ajanlunkmeg a', function() {
            Common.sendCt( 'okos_more_' + Common.topfolder, $( this).attr( 'href' ) );
        } ).on( 'mousedown', '#content .jsonrotater .cikk_also_ajanlo a', function() {
            var $this = $( this);
            var container = $this.parents('.cikk_also_ajanlo');
            var order = '';
            if( container.length && typeof container.first().data( 'order' ) != 'undefined' ) {
                order = '_' + container.first().data('order');
            }
            Common.sendCt( 'okos_' + Common.topfolder.substr(0,6) + order, $this.attr( 'href' ) );
        } ).on( 'mousedown', '.cikk #content .flipside-container a', function() {
            Common.sendCt( 'flipside_' + Common.topfolder, $( this).attr( 'href' ) );
        } );
    },
    korhatarUnload: function() {
    },
    loadScript: function( location, callback ) {
        if( this.scripts_loaded.indexOf( location ) === -1 ) {
            var script = $( '<script></script>' ).attr( {
                type: 'text/javascript',
                src: location
            } ).on( 'load', callback );
            $( 'head' )[ 0 ].appendChild( script[ 0 ] );
            this.scripts_loaded.push( location );
        } else {
            callback();
        }
    },
    overlayVideo: function() {
        $( document ).on( 'click', '.cikk_overlay_video', function( e ) {
            var t = $( this ),
                url = t.attr( 'href' );
            if( url && ( url.indexOf( 'http://film.indavideo' ) === 0 || url.indexOf( 'http://axnplayer.indavideo' ) === 0 ) ) {
                return;
            }
            e.preventDefault();
            Common.refresh_enabled = false;
            $( '.indavideo_container .video_iframe' ).remove();
            $( '.cikk_overlay_video' ).removeClass( 'playing faded' );
            t.addClass( 'playing' ).after(
                $( '<iframe/>' ).addClass( 'video_iframe' ).attr( {
                    frameborder: '0',
                    height: t.height(),
                    scrolling: 'no',
                    src: 'http://embed.indavideo.hu/player/video/' + t.attr( 'data-hash' ) + '/autostart=1',
                    width: t.width()
                } )
            );
            setTimeout( function() {
                t.addClass( 'faded' );
            }, 201 );
        } );
    },
    ownLinks: function() {
        $( 'body #szoveg a, body .cikk-torzs a, body #movie_info a, .rovat_mindekozben .hasab-1 a' ).quickEach( function() {
            var t = this,
                href = t.attr( 'href' );

            if( $(this).parents('.instagram-media').length ) {
                return true;
            }

            if( typeof href !== 'undefined' &&
                href !== '' &&
                !t.parents( '#tag_wrap, .indapass-login' ).length &&
                !( t.parents( '.miniapp' ).length && !t.hasClass( 'keplink' ) ) &&
                !t.hasClass( 'email' ) &&
                href.indexOf( 'mailto:' ) === -1
            ) {
                href = urlFix(href);

                var domain = href.match( /[http|https]:\/\/([\w\.]*)[^\/]\.[hu|info]/g );
                if( domain && ( document.domain != 'travelo.hu' || domain[ 0 ].indexOf( document.domain ) !== -1 ) ) {
                    var ctid = t.parents( 'ul' ).length && t.parents( '#movie_info' ).length ? 'inxcikk_rel' : document.domain.replace( '.hu', '' ) + '_' + Common.parsed_url.full_path.match( /\/(\w+)\//g ).shift().replace( /\//g, '' ) + '_cikklink';
                    if (!t.hasClass('no_ct')) {
                        t.attr( 'href', 'http://dex.hu/x.php?id=' + ctid + '&url=' + encodeURIComponent( href ) );
                    }
                }
            }

        } );
        $( 'body .m-akta-numbered-list_item a' ).quickEach( function() {
            var t = this,
                href = t.attr( 'href' );
            if( $(this).parents('.instagram-media').length ) {
                return true;
            }

            if( typeof href !== 'undefined' &&
                href !== '' &&
                !t.parents( '#tag_wrap, .indapass-login' ).length &&
                !( t.parents( '.miniapp' ).length && !t.hasClass( 'keplink' ) ) &&
                !t.hasClass( 'email' ) &&
                href.indexOf( 'mailto:' ) === -1
            ) {
                href = urlFix(href);

                var domain = href.match( /[http|https]:\/\/([\w\.]*)[^\/]\.[hu|info]/g );
                if( domain && ( document.domain != 'travelo.hu' || domain[ 0 ].indexOf( document.domain ) !== -1 ) ) {
                    var ctid = 'akta_cover';
                    if (!t.hasClass('no_ct')) {
                        t.attr( 'href', 'http://dex.hu/x.php?id=' + ctid + '&url=' + encodeURIComponent( href ) );
                    }
                }
            }

        } );
    },
    /**
     * Reszekre bontja es egy objectben eltarolja a parameterben kapott URL-t
     *
     * Ha nem kapott parametert, akkor a document.locationt dolgozza fel.
     * Mukodik blog.hu-s url-ekkel is, amelyeket az index2-n hasznalunk. Kulonosen
     * a preview miatt fontos.
     * @param  {String} loc a feldolgozando URL
     */
    parseUrl: function( loc ) {
        loc = loc || document.location.href;

        this.parsed_url.domain = document.domain;
        this.parsed_url.top_domain = document.domain.replace(/test.|debug./, '');
        this.parsed_url.params = {};
        tmp_params = loc.split( '?' );
        this.parsed_url.full_path = tmp_params[ 0 ].split( '#' )[ 0 ];
        if( this.parsed_url.full_path.substring( this.parsed_url.full_path.length -1 ) != '/' ) {
            this.parsed_url.full_path += '/';
        }
        tmp_path = this.parsed_url.full_path.split( '://' );
        this.parsed_url.scheme = tmp_path[ 0 ];
        tmp_path = tmp_path[ 1 ].split( '/' );
        // tmp_path = this.parsed_url.full_path.split( this.parsed_url.domain );
        this.parsed_url.host = this.parsed_url.scheme + '://' + tmp_path.shift() + '/';
        this.parsed_url.path = '/' + tmp_path.join( '/' );
        this.parsed_url.user = this.parsed_url.path.match( /~\w+\// );
        if( !this.parsed_url.user ) {
            this.parsed_url.user = '';
        }
        else {
            this.parsed_url.user = this.parsed_url.user[ 0 ];
        }
        if( tmp_params[ 1 ] !== undefined ) {
            tmp_params = tmp_params[ 1 ].split( '#' )[ 0 ].split( '&' );
            if( tmp_params.length )
            {
                var param = [];
                for( var i = 0; i < tmp_params.length; i++ )
                {
                    param = tmp_params[ i ].split( '=' );
                    this.parsed_url.params[ param[ 0 ] ] = param[ 1 ] === undefined ? null : param[ 1 ];
                }
            }
        }
        this.parsed_url.hash = loc.split( '#' );
        this.parsed_url.hash = this.parsed_url.hash[ 1 ] === undefined ? null : '#' + this.parsed_url.hash[ 1 ];
        if( $( 'body' ).hasClass( 'cimlap' ) &&
            this.parsed_url.hash !== null &&
            this.togglables[ this.parsed_url.hash.substr( 1 ) ]
        ) {
            $( 'head' ).append(
                $( '<script/>' ).attr( {
                    type: 'text/javascript',
                    src: Common.parsed_url.host + Common.parsed_url.user + 'assets/js/' + this.togglables[ this.parsed_url.hash.substr( 1 ) ].replace( '.js', ( $( 'body' ).hasClass( 'nemo' )?'.js':'.min.js' ) )
                } ).on( 'load', function() {
                    $( document ).trigger( 'showfeature' );
                } )
            );
        }
        $( document ).trigger( 'url_parsed' );
    },
    reloadPage: function() {
        // Nem toltjuk ujra az oldalt, helyette csak meghivjuk a gemius kodjat es reseteljuk a timert
        if( typeof pp_gemius_identifier !== 'undefined' && typeof gemius_hcconn !== 'undefined' ) {
            var s = (typeof pp_gemius_mode != 'undefined') ? 0 : 1;
            var v = 91-s;
            pp_gemius_identifier = pp_gemius_identifier.replace( 'USED_', '' );
            gemius_hcconn.ghit(s,v,[pp_gemius_identifier],2,1);
            pp_gemius_identifier = 'USED_'+pp_gemius_identifier.replace(/id=/g,'id=USED_');
        }
        Common.refresh_timeout = setTimeout( Common.reloadPage, Common.refresh_delay );
    },
    renderMap: function( id, data ) {
        var holder = $( id );
        holder.width( data.width ).height( data.height );
        var map = new google.maps.Map( holder[ 0 ], {
            center: new google.maps.LatLng( data.center.latitude, data.center.longitude ),
            mapTypeId: data.type,
            zoom: data.zoom
        } );
        for( var i = 0; i < data.markers.length; i++ ) {
            new google.maps.Marker( {
                draggable: true,
                map: map,
                position: new google.maps.LatLng( data.markers[ i ].position.Xa, data.markers[ i ].position.Ya )
            } );
        }
    },
    renderVideo: function( target, width, height, video_id ) {
        Page.videocfg = Page.videocfg || {};
        Page.videocfg[ video_id ] = {
            height: height,
            target: target,
            width: width
        };
    },
    triggerVideo: function( video_id ) {
        var config = Page.videocfg[ video_id ];
        swfobject.embedSWF( 'http://assets.indavideo.hu/swf/player.swf?v=30132',
                            config.target,
                            config.width.toString(),
                            config.height.toString(),
                            '9.0.0',
                            '',
                            {
                                vID: video_id,
                                autostart: 0
                            },
                            {
                                menu: 'false',
                                scale: 'noScale',
                                allowFullscreen: 'true',
                                allowScriptAccess: 'always',
                                bgcolor: '#333333',
                                wmode: 'transparent'
                            },
                            {
                                styleclass: 'hidden'
                            } );
    },
    resetRefresh: function() {
        clearTimeout( Common.refresh_timeout );
        Common.refresh_enabled = true;
        Common.refresh_timeout = setTimeout( function() {
            Common.reloadPage();
        }, Common.refresh_delay );
    },
    /**
     * A cikktorzsbeli interaktiv elemeket bindeljuk
     *
     * A .szoveg_spec a legordulo dobozokat tartalmazza. Az ezekben levo iframe-eket
     * ujratoltjuk, amikor a legordulot kinyitjak (de csak eloszor), mert van olyan
     * embed kod, ami nem szereti, ha display:none-ban toltodik be. Pl. a javascriptek
     * nem tudjak kiszamolni a poziciokat.
     */
    setBindings: function() {
        $( '.szoveg_spec iframe' ).quickEach( function() {
            var src = this.attr( 'src' );
            if ( src ) {
                this.attr( 'data-inx-original-src', src ).attr( 'src', '' );
            }
        } );
        $( document ).on( 'click', '.szoveg_spec_container h2 a', function( e ) {
            $( this ).parents( '.szoveg_spec_container' ).find( '.szoveg_spec' ).slideToggle( function() {
                var $this = $( this );
                $this.parents( '.szoveg_spec_container' ).find( 'a' ).first().toggleClass( 'open' ).toggleClass( 'close' );
                $this.find( 'iframe' ).quickEach( function() {
                    if( !this.attr( 'src' ) ) {
                        if(typeof this.attr('data-inx-original-src') !== 'undefined') {
                            this.attr('src', this.attr('data-inx-original-src'));
                        }
                        if(typeof this.attr('data-original') !== 'undefined') {
                            this.attr('src', this.attr('data-original'));
                        }
                        this.removeClass("lazy");
                    }
                } );
                $( document ).trigger( 'updatelayout' );
            } );
            e.preventDefault();
        } ).on( 'click', '.szoveg_spec_container .szoveg_close a', function( e ) {
            e.preventDefault();
            $( this ).parent().parent().prev().find( 'a' ).trigger( 'click' );
        } ).on( 'click', 'div.table_container .table .table_close', function( e ) {
            // kinyithato tablazat
            e.preventDefault();
            var table_container = $( this ).parents( '.table_container' );
            table_container.toggleClass('opened');
            table_container.find( '.table' ).slideToggle( function() {
                $( document ).trigger( 'updatelayout' );
                $( this ).css( 'overflow', 'visible' );
            } );
        } ).on( 'click', 'div.table_container .table_open', function( e ) {
            e.preventDefault();
            var $this = $( this );
            var table_container = $this.parent( 'div' );
            table_container.toggleClass('opened');
            table_container.children( '.table' ).slideToggle( function() {
                $( document ).trigger( 'updatelayout' );
                $( this ).css( 'overflow', 'visible' );
            } );
            $this.blur();
        } );
    },
    set_flag: function( name, value ) {
        this.flags[ name ] = value;
    },
    get_flag: function( name ) {
        if( typeof this.flags[ name ] == 'undefined' ) {
            return false;
        }
        return this.flags[ name ];
    },
    transition: {
        speed: {
            fast: 175,
            medium: 350,
            normal: 200,
            slow: 700
        },
        detect: function() {
            var b = document.body || document.documentElement,
                s = b.style,
                p = 'transition';
            if(typeof s[ p ] == 'string') {
                return true;
            }
            v = [ 'Moz', 'Webkit', 'Khtml', 'O', 'ms' ];
            p = p.charAt( 0 ).toUpperCase() + p.substr( 1 );
            for( var i = 0; i < v.length; i++ ) {
                if(typeof s[ v[ i ] + p ] == 'string') {
                    return true;
                }
            }
            for( i in Common.transition.speed ) {
                Common.transition.speed[ i ] = 0;
            }
            return false;
        }
    },
    tablePreview: function() {
        $( '.itabla.preview' ).quickEach( function() {
            this.after(
                $( '<a/>' ).addClass( 'table_preview' ).append(
                    $( '<span/>' ).addClass( 'icon' ),
                    $( '<span/>' ).addClass( 'text' ).text( 'Részletek' )
                )
            );
        } );
        $( document ).on( 'click', '.table_preview', function( e ) {
            e.preventDefault();
            var t = $( this ),
                text = t.find( '.text' ),
                table = t.prev();
            if( table.hasClass( 'preview' ) ) {
                text.text( 'Elrejtés' );
            }
            else {
                text.text( 'Részletek' );
                $( document ).scrollTop( table.offset().top - 10 );
            }
            table.toggleClass( 'preview' );
            t.toggleClass( 'open' );
        } );
    },
    csokker: function() {
        $( document ).on( 'click', '.szavazas_submit input:submit', function( e ) {
            e.preventDefault();
            var csokkerForm = $( '<form>', {
                'action': document.location.href.split( '?' ).shift().split( '#' ).shift() + ( typeof Common.parsed_url.params.preview == 'object' ? '?preview' : '' ),
                'method': 'post'
            }).appendTo( 'body' );
            csokkerForm.append( $( '<input>', {
                'name': 'op',
                'value': 'castvotes',
                'type': 'hidden'
            }));
            $( '.szavazas_container input' ).filter( ':checked' ).quickEach( function(){
                csokkerForm.append( $( '<input>', {
                    'name': this.attr( 'name' ),
                    'value': this.val(),
                    'type': 'hidden'
                }));
            });
            if( typeof Overlay !== 'undefined' && Overlay.show_olvasobarat ) {
                $.ajax( csokkerForm.attr( 'action' ), {
                    type: 'POST',
                    dataType: 'html',
                    data: csokkerForm.serialize(),
                    success: function( r ) {
                        $( '.main .szoveg' ).html( $( '<div>' + r + '</div>' ).find( '.szoveg' ).html() )[0].scrollIntoView();
                        $( document ).trigger( 'updatelayout' );
                    }
                } );
            } else {
                csokkerForm.submit();
            }
            return false;
        } );
    },
    viewport: function() {
        var e = window, a = 'inner';
        if ( !( 'innerWidth' in window ) ) {
            a = 'client';
            e = document.documentElement || document.body;
        }
        return {
            width: e[ a + 'Width' ],
            height: e[ a + 'Height' ]
        };
    },
    generateSlug: function( text ) {
        var from = "éáűőúöüóí/_,:;";
        var to   = "eauououoi-----";
        text = text.toLowerCase();
        for (var i=0, l=from.length ; i<l ; i++) {
            text = text.replace(new RegExp(from.charAt(i), 'g'), to.charAt(i));
        }
        return text.replace(/[^\w ]+/g,'')
                   .replace(/ +/g,'-');
    },
    isValidEmail: function( email ) {
        var re = /^([\w-]+(?:[\.\+][\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
        return re.test( email );
    },
    ctl: {
        containerSelector: '',
        __init: function( buttonSelector ) {
            $( buttonSelector ).one( 'click', Common.ctl.handleClick );
            Common.ctl.containerSelector = '.gif-loadable';
        },
        handleClick : function( e ) {
            var img = $( $( this ).attr( 'data-img' ) ).first();
            img.one( 'load', Common.ctl.loaded );
            img.parent( Common.ctl.containerSelector ).addClass( 'gif-loading' );
            img.attr( 'src', img.attr( 'data-ctl' ) );
        },
        loaded: function( e ) {
            $( e.target ).parent( Common.ctl.containerSelector ).removeClass( 'gif-loading' ).addClass( 'gif-loaded' );
        }
    },
    checkAdverticumZones: function( forced ) {
        var alert_text = '';
        $(window.adverticum_zones).quickEach(function(){
            var zona_id = this[ 0 ].id;
            var zona = $( document ).find("[data-zone='" + zona_id + "']");
            if( zona.length == 0 ) {
                alert_text = alert_text + 'Hiányzik a ' + zona_id + ' ID-jű zóna a HTML-ból!' + "\n";
            }
        });
        if ( alert_text ) {
            if( typeof forced == 'undefined' || !forced ) {
                if( console ) {
                    console.error( alert_text );
                }
            } else {
                window.alert( alert_text );
            }
        }
        return alert_text;
    },
    sendCt: function( ctid, url, pos ) {
        var ct_url = 'http://dex.hu/x.php?id=' + ctid + '&url=' + encodeURIComponent( url ) + '&noredirect';
        if( typeof pos != 'undefined' ) {
            ct_url = ct_url + '&pos=' + pos;
        }
        $.ajax( {
            url: ct_url
        } );
    },
    jumpVideo: function( second ) {
        $('.cikk.video .video-torzs .video-wrapper iframe').attr('src', $('.cikk.video .video-torzs .video-wrapper iframe').attr('src').replace(/&start=[0-9]+/ig, "") + ('&start=' + second) );
        return false;
    }
};
} )( jQuery );

( function( $ ) {
    window.PP = {
        avatarfilter: '',
        base_url: null,
        check_timeout: 0,
        fresh_posts: null,
        filters: {
            avatar: /[?|&]a=(\w+)/gi,
            kateg: /[?|&]kateg=(\w+)/gi,
            page: /[?|&]p=(\w+)/gi,
            spec: /[?|&]spec=(\w+)/gi,
            sportag: /[?|&]sportag=(\w+)/gi,
            datum: /[?|&]datum=(\w+)/gi,
            helyszin: /[?|&]h=(\d+)/gi
        },
        filters_found: {},
        id: null,
        ids: null,
        important_list: null,
        stored_important_list: [],
        items: null,
        init_functions: [],
        load_trigger: null,
        loaded_id_list: [],
        new_posts: [],
        nofitied: false,
        refreshtime_timeout: 0,
        refresh_interval: 9000,
        mindekozben_refresh_interval: 120000,
        refresh_interval_default: 30000,
        mindekozben_refresh_interval_default: 300000,
        scroll_step: 10,
        status: {},
        showPrevDay: true,
        showNextDay: false,
        newPPIds: [],
        __init: function() {

            PP.ga_category = Common.topfolder === 'mindekozben' || Common.topfolder.indexOf( 'cimlap' ) !== -1 ? 'mindekozben' : 'pepe';

            if( PP.ga_category == 'mindekozben' ) {
                PP.refresh_interval = PP.mindekozben_refresh_interval;
            }

            if( document.domain === 'index.hu'  ) {
                Common.dom.window.on( 'load', PP.refreshTime );
            }
            if( Common.topfolder === 'mindekozben' || !Common.dom.body.hasClass( 'cikk pepe' ) ) {
                return;
            }
            Common.dom.document.on( 'click', '#pp_search .close', function( e ) {
                $( '#pp_navi .search' ).trigger( 'click' );
            } ).on( 'click', '#pp_navi .search', function( e ) {
                var $this = $( this );
                $this.toggleClass( 'open' );
                PP.setStatus( 'search', $this.hasClass( 'open' ) );
                $( '#pp_search' ).fadeToggle();
            } ).on( 'click', '#pp_navi .important', function() {
                var t = $( this ),
                    important = $( '.pp_important' );
                t.toggleClass( 'open' );
                PP.setStatus( 'important', t.hasClass( 'open' ) );
                if( !PP.notified ) important.slideToggle( 384, PP.checkNavi );
                else {
                    if( t.hasClass( 'open' ) ) {
                        PP.updateImportant();
                        important.slideDown( 384, PP.checkNavi );
                    }
                    else {
                        important.slideUp( 384, function() {
                            t.toggleClass( 'open' );
                            PP.updateImportant();
                            $( this ).slideDown( 384, PP.checkNavi );
                        } );
                    }
                }
            } ).on( 'click', '#pp_navi .map', function() {
                var $this = $( this );
                $this.toggleClass( 'open' );
                PP.setStatus( 'map', $this.hasClass( 'open' ) );
                $( '.pp_map' ).slideToggle( 384, PP.checkNavi );
            } ).on( 'click', '#pp_navi .video', function() {
                var $this = $( this );
                $this.toggleClass( 'open' );
                PP.setStatus( 'video', $this.hasClass( 'open' ) );
                $( '.pp_video' ).slideToggle( 384, PP.checkNavi );
            } ).on( 'click', '#pp_navi .avatarlist', function() {
                var $this = $( this );
                $this.toggleClass( 'open' );
                PP.setStatus( 'avatarlist', $this.hasClass( 'open' ) );
                $( '.main .pp_avatarlist' ).slideToggle( 384, PP.checkNavi );
            } ).on( 'mouseover', '.main .pp_avatarlist .avatar', function() {
                $( '.main .pp_avatarlist .fullname span' ).text( $( this ).attr( 'alt' ) );
            } ).on( 'mouseout', '.main .pp_avatarlist .avatar', function() {
                $( '.main .pp_avatarlist .fullname span' ).text( '' );
            } ).on( 'mouseover', '.main .pp_avatarlist .scroll', function( e ) {
                    e.preventDefault();
                    PP.scrollAvatar( $( this ).hasClass( 'left' ) ? 1 : -1 );
            } ).on( 'mouseout', '.main .pp_avatarlist .scroll', function( e ) {
                    e.preventDefault();
                    PP.stopScrollAvatar();
            } ).on( 'click', '.main .pp_avatarlist .scroll a', function( e ) {
                e.preventDefault();
            } ).on( 'mousemove', '.main .pp_avatarlist', function( e ) {
                var $this = $( this );
                var fullname = $this.find( '.fullname' );
                fullname.css( 'padding-left', Math.min( e.pageX - $this.offset().left - 10, fullname.outerWidth() - fullname.find( 'span' ).width() - 10 ) + 'px' );
            }).on( 'click','.pp_frissites',function( e ) {
                PP.manualCheckPP();
            } );
        },
        addCallback: function( fnct ) {
            this.init_functions.push( fnct );
        },
        checkNavi: function() {
            var navi = $( '.main .pp_navi' );
            navi.toggleClass( 'open', !!navi.filter( '.open' ).length );
        },
        postBeforeItem: {},
        fontosEsemenyekIds: [],
        loadFontosEsemenyek: true,
        checkPPInterval: function() {
            var deferred = new $.Deferred();
            if( !PP.id ) { // a hatterben le lehet kapcsolni a PP frissiteset (ld. overlay bezarasa)
                deferred.resolve( false );
                return deferred.promise();
            }

            var d = new Date(),
                dta = {};

            dta['t'+d.getTime()] = true;

            // pp post id lista lekeres
            // @todo [z] ezt az egészet a picsába át kell írni, mer kurvalassú és butaság az egész bazmeg.
            $.ajax( {
                url: PP.base_url + PP.id + '.json',
                type: 'GET',
                data: dta,
                success: function( r ) {
                    if (!r) {
                        deferred.resolve( false );
                        PP.newPPIds = [];
                        return deferred.promise();
                    }

                    if( r ) {
                        PP.newPPIds = r;
                    }

                    var fontids = [];
                    if (r && $.isPlainObject(r)) {
                        fontids = r.events;
                        r = r.posts;
                    }

                    if (!PP.fontosEsemenyekIds.length) {
                        PP.loadFontosEsemenyek = true;
                    } else {
                        var i=0, len = fontids.length;
                        for(;i<len;i++) {
                            if (!~PP.fontosEsemenyekIds.indexOf(fontids[i])) {
                                PP.loadFontosEsemenyek = true;
                                break;
                            }
                        }
                    }

                    PP.ids = [];
                    PP.items = $( '.main .pp_post:not(.fresh_posts)' );
                    if( typeof Mindekozben === 'object' && PP.ga_category === 'mindekozben' && Common.folder_parent_ids.length ) {
                         PP.items = Mindekozben.checkMidnight(r.length, PP.items);
                         if (PP.items === false) {
                            PP.checkPP();
                            deferred.resolve( false );
                            return deferred.promise();
                         }
                    }

                    PP.items.quickEach( function() {
                        PP.ids.push( parseInt( this.attr( 'id' ).replace( 'p', '' ) ) );
                    } );
                    PP.new_posts = [];
                    var ajaxpostloadbaseurl = $( '#ajaxpostloadbaseurl' );

                    if( typeof Mindekozben === 'object' && PP.ga_category === 'mindekozben' && !Common.folder_parent_ids.length ) {
                        r = r.slice( 0, $( '#pp-posts-container .pp-post' ).length );
                    }

                    // @todo [z] ez nem ugyanaz, mint a PP.items ?
                    var posts = /*PP.items, // */ $( 'ul.main .pp-post' ),
                        lastPost = posts.last();

                    PP.postBeforeItem = {};
                    for( var i = 0; i < r.length; i++ ) {

                        if( PP.ids.indexOf( r[ i ] ) == -1 ) {
                            // ha a vizsgált elem előtti nincs benne az új postokba,
                            // akkor betoljuk,h mi után következik
                            if (r[i-1] && !~PP.new_posts.indexOf( r[i-1] ) ) {
                                PP.postBeforeItem[ r[i] ] = r[i-1];
                            } else {
                                PP.postBeforeItem[ r[i] ] = 0;
                            }
                            PP.new_posts.push( r[ i ] );
                        }

                        if( lastPost.length &&
                            ajaxpostloadbaseurl.length &&
                            r[ i ] == parseInt( lastPost.attr( 'id' ).replace( 'p', '' ) )
                        ) {
                            break;
                        }
                    }

                    PP.loaded_id_list = r;

                    if( PP.new_posts.length ) {
                        window.Mindekozben &&
                            window.Mindekozben.switchOffPreventLoad &&
                            window.Mindekozben.switchOffPreventLoad();

                        if( typeof Mindekozben === 'object' && PP.ga_category === 'mindekozben' ) {
                            PP.refresh_interval = PP.mindekozben_refresh_interval_default;
                        }
                        PP.newPostsPP();
                        deferred.resolve( r );
                    }
                    else {
                        if( PP.ga_category != 'mindekozben' ) {
                            PP.refresh_interval = PP.refresh_interval_default;
                        }

                        PP.checkPP();
                    }

                },
                error: function( r ) {
                    deferred.resolve( false );
                    if( r.status != 404 ) PP.checkPP();
                },
                dataType: 'json'
            } );
            // fontosabb reszletek lekeres - mindekozbenben ez nem ertelmezheto
            if( PP.ga_category === 'mindekozben' ) {
                return deferred.promise();
            }
            $.ajax( {
                url: PP.base_url + PP.id + '_important.json',
                type: 'GET',
                data: dta,
                success: function( r ) {
                    if( r !== null ) {
                        var changed = false,
                            list = PP.important_list.find( 'li' );
                        if( list.length != r.length ) {
                            changed = true;
                        } else {
                            list.each( function( k, i ) {
                                if( $( this ).html() != r[ k ] ) {
                                    changed = true;
                                }
                            } );
                        }
                        if( changed ) {
                            if( ( !PP.notified || PP.stored_important_list.toString() != r.toString() ) && PP.important_list.length ) PP.importantNotify();
                            PP.stored_important_list = r;
                        }
                    }
                },
                error: function( r ) {
                    if( r.status != 404 ) PP.checkPP();
                },
                dataType: 'json'
            } );


            return deferred.promise();
        },
        manualCheckPP: function() {
            var that = this;
            clearTimeout( this.check_timeout );
            this.checkPPInterval().done( function( r ) {
                if( r ) {
                    that.loadPPtrigger();
                }
            });

        },
        checkPP: function() {
            clearTimeout( this.check_timeout );
            this.check_timeout = setTimeout( PP.checkPPInterval, this.refresh_interval );
        },

        checkStatus: function() {
            if( !Common.cookie.get( this.cookie_name ) ) {
                return;
            }
            this.status = JSON.parse( Common.cookie.get( this.cookie_name ) );
            for( var i in this.status ) {
                var t = $( '.main .pp_navi.' + i );
                if( this.status[ i ] != t.hasClass( 'open' ) ) t.trigger( 'click' );
            }
        },
        handleLoadPP: function( r ) {
            /* Cover handler */
            if( r.cover && r.cover.length > 0 ) {
                 var coverP = $('.cikk-cover-v2').parent();
                 var coverPP = coverP.parent();
                 coverP.remove();
                 coverPP.append( r.cover );

            }
            PP.handlePager( r );
        },
        handlePager: function( r ) {
            $('.pp-list .noentry').hide();
            PP.scrollToTop();
            var top_pager = $( '.main .pager.top' );
            if( typeof r.pager !== 'undefined' && r.pager !== '' ) {
                top_pager.each( function( k ) {
                    var $rpager = $( r.pager );
                    var $this = $( this );
                    var tmp = $rpager.find( 'a' ).length;
                    var a = $this.find( 'a' );
                    if( a.length != tmp ||
                        ( a.length == tmp &&
                          $rpager.find( 'a' ).last().attr( 'href' ) != a.last().attr( 'href' )
                        )
                    ) {
                        $this.fadeOut( 511, function() {
                            $( '.main .pager.top' )[ k ? 'last' : 'first' ]().remove();
                            $( '.main .pp_post' )[ k ? 'last' : 'first' ]()[ k ? 'first' : 'prev' ]().before( $rpager.css( { display: 'none' } ).fadeIn( function() {
                                if( k ) {
                                    PP.handlePosts( r.posts );
                                }
                            } ) );
                        } );
                    }
                    else if( !k ) PP.handlePosts( r.posts );
                } );
                if( !top_pager.length ) {
                    var posts = $( '.main .pp_post' );
                    // Ha nincs rpager akkor is tegye ki a postokat.
                    if( typeof $rpager === 'undefined' ) {
                        PP.handlePosts( r.posts );
                    } else {
                        posts.first().prev().before( $rpager.hide().fadeIn( function() {
                            PP.handlePosts( r.posts );
                        } ) );
                        posts.last().after( $rpager.hide().fadeIn() );
                    }
                }
            }
            else PP.handlePosts( r.posts );
        },
        handlePosts: function( r ) {
            if (!Object.keys(r).length) {
                return;
            }

            if( ! $.isArray( r ) && ! $.isEmptyObject( r ) ) {
               var rArr = [];
               $.each( r, function( p, v ) {
                   rArr.push( v );
               } );
               r = rArr.reverse();
           }

            var numDivs = PP.fresh_posts.length;
            // @todo [z] ez miert került ide
            PP.fresh_posts.fadeOut( 384 );
            // @todo [z] ez azt jelenti, hogy ha több fresh post jelző cucc van, akkor nem csinálunk semmit. wut?!
            if( --numDivs > 0 ) return;
            $( this ).toggleClass( 'loading', false );

            // ez a posts nem PP.items ?!
            var posts = /* PP.items, // */$( '.main .pp_post' ),
                visibleFirstPost = posts.eq(0),
                postsLen = posts.children().length,
                currposts = posts.removeClass( 'fresh' ),
                top_pager = currposts.first().prev(),
                roadblock = $( '.main .pp_roadblock, .main .pp-ad-container' ),
                items = Object.keys(r).length,
                count = posts.length - 1,
                currpos = 0;

            var obj, id;
            Object.keys(r).forEach(function (key) {
                obj = $( r[key] );

                if( typeof Mindekozben === 'object' && PP.ga_category === 'mindekozben' ) {
                    obj.find( 'img').filter('[data-original]' ).quickEach( function() {
                        var t = this;
                        t.attr( 'src', t.attr( 'data-original' ) ).removeAttr('data-original');
                    } );
                }

                obj.find( 'iframe').filter('[data-original]' ).quickEach( function() {
                    var t = this;
                    t.attr( 'src', t.attr( 'data-original' ) ).removeClass( 'iframe-lazy-placeholder icon-embed' ).removeAttr('data-original');
                } );

                id = obj.attr( 'id' ) ? parseInt( obj.attr( 'id' ).replace( 'p', '' ) ) : '';

                if( PP.new_posts.indexOf( id ) != -1  ) {
                    obj.addClass( 'fresh' );
                }
                /**
                 * Ha tok uj a poszt, akkor az eddigi elso poszt ele prependeljuk
                 *
                 * @todo [z] - dancsa: NEM, az eredeti helyere rendereljuk a postlistaban
                 */

                if( PP.ids.indexOf( id ) == -1 ) {
                    if (postsLen) {
                        if (PP.postBeforeItem &&
                                PP.postBeforeItem[id]) {
                            target = posts.find( '#p' + PP.postBeforeItem[id]);
                            if (!target.length) {
                                // ez azt jelenti, hogy egy újonnan bekerült post elé kell renderelni, szóval
                                target = $('#p' + PP.postBeforeItem[id]);
                            }
                            target.after( obj.hide() );
                        } else {
                            visibleFirstPost.before( obj.hide() );
                        }
                    } else {
                        $( '.pp-list ul.main' ).append( obj.hide() );
                    }
                } else {
                    /**
                     * Egyebkent pedig csereljuk a regi, azonos id-ju posztot,
                     * hatha frissult a tartalma (pl. keppel)
                     */
                    posts.filter( '#p' + id ).replaceWith( obj );
                }
            });

            if( typeof Mindekozben === 'object' && PP.ga_category === 'mindekozben' ) {
                if( !Common.folder_parent_ids.length ) {
                    var more = $( '#pp-container .more_link' ).offset().top;
                    $( '#pp-posts-container li' ).quickEach( function() {
                        var t = this;
                        if( t.offset().top > more ) {
                            t.remove();
                        }
                    } );
                }
                PP.refreshTime();
            }

            /**
             * A posztok betoltese utan fixen a harmadik utan helyezzuk a roadblockot
             */
            if( roadblock.length ) {
                roadblock.insertAfter( posts.get( Math.min( 2, posts.length - 1 ) ) ).toggleClass( 'before_fresh', items > 3 );
            }
            /**
             * Ha tobb elem van, mint 30, akkor a maradekot kitoroljuk
             * Fontos, hogy nem minden beillesztett poszt utan torlunk egy
             * regi posztot, hisz lehet, hogy a friss pp-ben meg nem is volt
             * osszesen 30 poszt se.
             */

            posts = $( '.main .pp_post' );
            var hiddenPosts = posts.filter(':hidden');
            hiddenPosts.slideDown(600, function() {
                hiddenPosts.css('overflow','visible');
                posts.filter(':gt(29)').slideUp( 600, function() {
                    posts.filter(':gt(29').remove();
                });
            } );

            setTimeout( function() {
                // a default fadein idovel ellojuk az updatelayoutot, hogy a cikk magassaga rendben legyen
                $( document ).trigger( 'updatelayout' );
            }, 410 );

            Tinycon.setBubble( 0 );
            PP.newPPIds = [];
            PP.refresh_interval = 60000;
            PP.checkPP();

            if( window.FB && FB.XFBML && window.fb_initialized ) {
                // @todo [z] ez okoz lagot egyszer

                FB.XFBML.parse();
            }
        },
        importantNotify: function() {
            var navi = $( '.main .pp_navi.important');
            if( !this.notified ) {
                var notif = $( '<span></span>' ).text( '*' ).addClass( 'notif' );
                navi.find( '.icon' ).before( notif );
                notif.fadeIn();
            }
            navi.animate( { color: '#f60' }, 384, function() {
                $( this ).animate( { color: '#24468a' }, 1536 );
            } );
            this.notified = true;
        },
        init: function( id, list ) {
            var date = new Date( $( '.main span.date' ).text() );
            date = date.getTime() / 3600000;
            this.cookie_name = 'ppstatus' + date;
            $( '.main .pp_avatarlist ul' ).width( $( '.main .pp_avatarlist .avatar' ).length * 52 );
            this.checkStatus();
            this.id = id;
            if( typeof list === 'undefined' ) {
                if( ['index.hu','velvet.hu'].indexOf(Common.parsed_url.domain) != -1) {
                    this.list = id + '_list_new';
                } else {
                    this.list = id + '_list';
                }
            }
            else {
                this.list = list;
            }
            this.base_url = document.location.href.match( /http:\/\/[^\/]+\/(~\w+\/|)/g )[ 0 ] + 'assets/static/pepe/';
            if ($('body').hasClass('cimlap')) {
                this.fresh_posts = $( '.main .new_posts, #pp-article-site .new-posts, .main .new-posts' ).on( 'click', this.loadPPtrigger );
                this.fresh_post_counter = $( '.main .new_posts .count,  #pp-article-site .new-posts .count, .main .new-posts .count' );
            } else {
                this.fresh_posts = $( '.main .new_posts, .new-posts' ).on( 'click', this.loadPPtrigger );
                this.fresh_post_counter = $( '.main .new_posts .count, .new-posts .count' );
            }


            this.important_list = $( '.main .pp_important.pp_navi ul, .pp-map .wrapper ul' );
            for( var i = 0; i < this.init_functions.length; i++ ) {
                this.init_functions[ i ]();
            }
            for( i in this.filters ) {
                var tmp = document.location.href.match( this.filters[ i ] );
                if( tmp && tmp[ 0 ].split( '=' )[ 1 ] != '0' ) {
                    this.filters_found[ i ] = tmp[ 0 ].split( '=' )[ 1 ];
                    return;
                }
                else {
                    this.filters_found[ i ] = '';
                }
            }
            //if( this.filters_found.avatar.length && $( '#orszaglista' ).length ) $( document ).scrollTop( $( '#orszaglista' ).offset().top );
            this.checkPP();
            // hide pager buttons
            $('body.rovat_mindekozben .pager .btn').hide();
        },
        loadPP: function( posts ) {
            var url = this.base_url + this.list + '.json';
            // url = 'http://index.hu/assets/static/2068124_list_new.json';
            var dta = {};

            if (parseInt(this.id) === 1)  {
                return;
            }

            dta[ 't' + ( new Date() ).getTime() ] = true;
            var list = $.ajax( {
                url: url,
                type: 'GET',
                data: dta,
                dataType: 'json'
            } );
            list.done(PP.handleLoadPP);

            if ( PP.loadFontosEsemenyek && (window.zime || window.Field) ) {

                $.ajax( {
                    url: this.base_url + this.id + '_fontosesemenyek.json',
                    type: 'GET',
                    data: dta,
                    dataType: 'json'
                }).done(function (r) {
                    PP.loadFontosEsemenyek = false;
                    r.forEach(function (rec) {
                        PP.fontosEsemenyekIds.push( rec.id );
                    });

                    if (window.zime) {
                        window.zime.refresh(r);
                    }
                    if (window.Field) {
                        window.Field.addEvents(r);
                    }
                });
            }
            if( typeof pp_gemius_identifier !== 'undefined' && typeof gemius_hcconn !== 'undefined' ) {
                var s = (typeof pp_gemius_mode != 'undefined') ? 0 : 1;
                var v = 91-s;
                pp_gemius_identifier = pp_gemius_identifier.replace( 'USED_', '' );
                gemius_hcconn.ghit(s,v,[pp_gemius_identifier],2,1);
                pp_gemius_identifier = 'USED_'+pp_gemius_identifier.replace(/id=/g,'id=USED_');
            }
            Common.sendCt( 'pp_newpost', Common.parsed_url.full_path );
            PP.refreshFirstMicrosite();
        },
        refreshFirstMicrosite: function() {
            if( $( 'body' ).hasClass( 'device_mobile' ) ) {
                return;
            }
            var ad_div = $( '#pp-article-site .aside > .goAdverticum' ).first();
            if( !ad_div.length ) {
                ad_div = $( '.szelsojobb > .goAdverticum' ).first(); // mindeközben
                if( !ad_div.length ) {
                    return;
                }
            }
            ad_div.css( 'min-height', ad_div.height() );
            ad_div.html( '' );
            var zone_id = ad_div.data( 'zone' );
            if( !ad_div.attr( 'id' ) ) {
                ad_div.attr( 'id', 'zone' + zone_id );
            }
            var banners = [];
            banners.push( {
                node: ad_div,
                id: zone_id
            } );
            if( typeof window.goAdverticum3 !== 'undefined' ) {
                window.goAdverticum3.reInit();
                window.goAdverticum3.invocation(banners, function () {
                    Common.handleAdTexts();
                    Common.handleDelayedAds();
                    ad_div.css('min-height', 0);
                });
            }
        },
        loadPPtrigger: function( e ) {
            clearTimeout( PP.check_timeout );
            clearTimeout( PP.refreshtime_timeout );
            if( Common.ga_secondary ) {
                Analytics.add( 'send', {
                    hitType: 'event',
                    eventCategory: PP.ga_category,
                    eventAction: 'uj_posztok',
                    eventLabel: 'click'
                }, 'secondary' );
            }
            PP.fresh_posts.toggleClass( 'loading', true );
            PP.loadPP();
        },
        newPostsPP: function() {
            if( this.fresh_posts.css( 'display' ) == 'none' ) {
                $( '#pp_navi' ).addClass( 'open' );
                if( Common.ga_secondary ) {
                    Analytics.add( 'send', {
                        hitType: 'event',
                        eventCategory: this.ga_category,
                        eventAction: 'uj_posztok',
                        eventLabel: 'alert'
                    }, 'secondary' );
                }
                this.fresh_post_counter.text( this.new_posts.length );
                if( document.domain !== 'index.hu' ) {
                    this.fresh_posts.css( { color: '#f60' } ).fadeIn( 384, function() {
                        if( ('velvet.hu' ).indexOf( document.domain ) !== -1 ) {
                            $( this ).animate( { color: '#FFFFFF' }, 1536, 'linear' );
                        } else {
                            $( this ).animate( { color: '#24468a' }, 1536, 'linear' );
                        }
                    } );
                }
                else {
                    this.fresh_posts.fadeIn( 384 );
                }
            }
            else if( this.fresh_post_counter.text() != this.new_posts.length ) {
                if( document.domain !== 'index.hu' ) {
                    this.fresh_posts.animate( { color: '#f60' }, 384, 'linear', function() {
                        PP.fresh_post_counter.text( PP.new_posts.length );
                        $( this ).animate( { color: '#24468a' }, 1536, 'linear' );
                    } );
                }
                else {
                    this.fresh_post_counter.text( this.new_posts.length );
                }
            }
            if( !Common.dom.body.hasClass( 'cimlap' ) ) {
                Tinycon.setBubble( this.new_posts.length );
            }
            this.checkPP();
        },
        refreshTime: function() {
            var list = $( '.container .main .pp_post' );
            for( i = 0; i < list.length; i++ ) {
                Mindekozben.convertDate( list.eq( i ) );
            }
            PP.refreshtime_timeout = setTimeout( PP.refreshTime, 60000 );
        },
        scrollAvatar: function( dir ) {
            if( !PP.current_avatar_pos ) {
                PP.current_avatar_pos = 0;
            }
            var $pp_avatarlist = $( '.pp_avatarlist' );
            var ul = $pp_avatarlist.find( 'ul' );
            PP.current_avatar_pos = Math.max( Math.min( PP.current_avatar_pos + dir * PP.scroll_step, 0 ), - ul.outerWidth() + $pp_avatarlist.width() );
            ul.css( 'margin-left', PP.current_avatar_pos + 'px' );
            PP.avatar_scroll_timeout = setTimeout( function() {
                PP.scrollAvatar( dir );
            }, 40 );
        },
        scrollToTop: function( current, step, target ) {
            if( typeof current === 'undefined' ) {
                var first_post = $( '.pp_post' ).first();
                if ( first_post.length ) {
                    var top = first_post.offset().top;
                } else {
                    var top = $( '.pp-list .main' ).offset().top;
                }
                var scrollTop = Common.dom.document.scrollTop();
                if( top > scrollTop ) {
                    top -= PP.fresh_posts.outerHeight();
                }
                step = ( top - scrollTop ) / 10 ;
                target = top;
                current = 1;
            }
            else {
                current += 1;
            }
            var pos = target - ( step * ( 10 - current ) ) - $( '.m-cf-fejlec' ).height() * 1;
            Common.dom.document.scrollTop( pos );
            if( current == 10 ) {
                return;
            }
            setTimeout( function() {
                PP.scrollToTop( current, step, target );
            }, 25 );
        },
        setStatus: function( name, value ) {
            this.status[ name ] = value;
            Common.cookie.set( this.cookie_name, JSON.stringify( this.status ) );
        },
        stopScrollAvatar: function() {
            clearTimeout( PP.avatar_scroll_timeout );
        },
        updateImportant: function() {
            this.important_list.empty();
            for( var i = 0; i < this.stored_important_list.length; i++ ) {
                this.important_list.append( $( '<li></li>' ).html( this.stored_important_list[ i ] ) );
            }
            $( '.main .pp_navi.important .notif' ).remove();
            this.notified = false;
        },
        loadMorePosts: function() {
                // elorebb vettem a gyorsabban kiertekelheto feltetelt
                var ul = $( '.pp-list ul' );
                if ( !PP.pageLoading && ul.length && $( window ).scrollTop() + $( window ).height() > ul.offset().top + ul.height() ) {

                    PP.pageLoading = true;
                    PP.lastLoadedId = $('.pp-list .pp-post').last().attr('id');
                    if (PP.lastLoadedId) {
                        PP.lastLoadedId = PP.lastLoadedId.replace('p','');
                    }
                    var loadBaseUrl = Common.parsed_url.full_path;
                    var  $ajaxpostloadbaseurl = $('#ajaxpostloadbaseurl');
                    if ( $ajaxpostloadbaseurl.length > 0 && $ajaxpostloadbaseurl.val().length > 0) {
                        loadBaseUrl =  Common.parsed_url.user + $ajaxpostloadbaseurl.val();
                    }
                    $('.loader').show();
                    if( typeof PP.lastLoadedId != 'undefined' ) {
                        $.ajax( {
                            type: 'POST',
                            dataType: 'html',
                            url: '/' + loadBaseUrl + 'last/' + PP.lastLoadedId + window.location.search,
                            success: function( response_data ) {
                                $( '.loader' ).hide();
                                if( response_data.length ) {
                                    $( '.pp-list .pp_post' ).last().after( response_data );
                                    if( !$( 'body' ).hasClass( 'device_tablet' ) ) {
                                        $( 'img.lazy' ).filter( '[data-original]:visible' ).lazy( {
                                            threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'beforelazy', removeClassOnLoad: true
                                        } );
                                        $( 'iframe.lazy' ).filter( '[data-original]:visible' ).lazy( {
                                            threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'iframe-lazy-placeholder icon-embed', removeClassOnLoad: true
                                        } );
                                    } else {
                                        $( '.lazy' ).quickEach( function() {
                                            if( this.is(':visible') ) {
                                                this.attr( 'src', this.data( 'original' ) ).removeClass( 'beforelazy iframe-lazy-placeholder icon-embed' );
                                            }
                                        } );
                                    }
                                    if( window.FB && FB.XFBML && window.fb_initialized ) {
                                        FB.XFBML.parse();
                                    }
                                    PP.pageLoading = false;
                                } else {
                                    if (PP.showPrevDay) {
                                        $( '.pager.day .btn.prev' ).show();
                                    }
                                    if (PP.showNextDay) {
                                        $( '.pager.day .btn.next' ).show();
                                    }
                                }
                           }
                        } );
                    } else {
                        $( '.loader' ).hide();
                        if (PP.showPrevDay) {
                            $( '.pager.day .btn.prev' ).show();
                        }
                        if (PP.showNextDay) {
                            $( '.pager.day .btn.next' ).show();
                        }
                    }
                }
            }

    };
} )( jQuery );

var PopupImage = (function( $ ) {
    var scroll_top = 0;
    var containers;
    var page_offset =0;
    var base_url = null;
    var current = 0;
    var cikktorzs;
    var dim = {};
    var cache = {
        0: {
            width: 32,
            height: 32,
            url: 'http://galeria.index.hu/static/images/loading.gif'
        }
    };
    var layer = {};
    var sizes = {};
    var pic_stack = [];
    var oldheight;
    var scrolling_keys = [37,38,32,33,34,35,36];
    var layout;
    var clickTimer = null;
    var bind = function() {
        pic_stack = [];
        $( '.szerkfotoimage .kep.popup' ).quickEach( function() {
            var div = this,
                img = div.find( 'img' ),
                id = img.attr( 'src' ).split( '_' )[ 0 ].split( '/' ).pop();

            cache[ id ] = {};
            pic_stack.push( id );
            if( !div.find( 'a' ).length ) {
                img.hover( function() {
                    $( this ).next().toggleClass( 'hover' );
                }, function() {
                    $( this ).next().toggleClass( 'hover' );
                } );
            }
        } );
    };
    var build = function() {
        layer.image = crel( 'img', {
            id: 'popup_image',
            alt: 'Nagy méretű kép',
            'class': 'popup_image',
            src: cache[ current ].url
        } );
        layer.main.empty().append( layer.image ).fadeIn();
        layer.image = $( layer.image );
        layer.over.show();
        layer.close.fadeIn();
    };
    var checkKey = function( e ) {
        var key = e.keyCode || e.charCode;
        if( key == 27 ) {
            close( e );
        }
    };
    var touchClose = function( e ) {
        fingers = e.originalEvent.touches.length;

        if( !$( e.target ).hasClass( 'popup_image' ) && fingers == 1 ) {
            close( e );
            return false;
        }

        if( fingers == 1 ) {
            clearTimeout( clickTimer );
        }

        var time = ( new Date() ).getTime();
        if( clickTimer == null ) {
            clickTimer = setTimeout( function() {
                clickTimer = null;
            }, 300 );
        } else {
            clearTimeout( clickTimer );
            clickTimer = null;
        }
    };
    var close = function( event ) {
        event.stopPropagation();

        if( event.type == 'click' && isPinchZoomEnabled() && !$( event.target ).hasClass( 'icon-close' ) ) {
            return false;
        }

        if( typeof Overlay !== 'undefined' ) {
            Overlay.key_navi_disabled = false;
        }
        Common.dom.body.css( { height: oldheight, margin: '', position: '' } );
        $( '#passportHeader, .goAdverticum, #fixed-header' ).removeClass( 'hidden' );
        containers.css( {
            position: '',
            top: '',
            left: '',
            top: '',
            overflow: ''
        } );

        var $window = $( window );
        var $document = $( document );
        $window.scrollTop( scroll_top );
        current = 0;
        layer.main.fadeOut();
        layer.over.hide();
        layer.close.fadeOut();
        $document.trigger( 'close_popup' );
        //_gaq.push( [ '_trackEvent', 'kep_popup', 'zar', pic_stack.length.toString(), pic_stack.indexOf( current ) ] );
        $document.unbind( 'keydown', checkKey );
        $window.unbind( 'resize', resize );
    };
    var popuplog = function( log ) {
        var $popuplog = $( '#popup-log' );
        var html = $popuplog.html();
        if ( html.split( '-' ).length > 10 ) {
            html = '';
        }

        var hyphen = ' - ';
        if( html == '' ) {
            hyphen = '';
        }

        $popuplog.html( html + hyphen + log ).css({
            'position': 'fixed',
            'left': '10px',
            'top': '10px',
            'z-index': 9991,
            'color': '#fff'
        });
    };
    var disableScroll = function( e ) {
        e.preventDefault();
    };
    var get = function( id ) {
        if( !sizes[ id ] ) return false;
        var width = dim.x - ( false && pic_stack.length > 1 ? 140 : 0 ),
            height = dim.y, r;
        layout = typeof Page != 'undefined' ? Page.getLayout() : 'desktop';
        current = id;
        r = {
            original: true,
            width: 100,
            height: 100
        };

        var maxWidth = 0;
        for( var i in sizes[ id ] ) {
            if( isPinchZoomEnabled() ) {
                if( maxWidth < sizes[ id ][ i ].width ) {
                    r = sizes[ id ][ i ];
                    maxWidth = sizes[ id ][ i ].width;
                }
            } else {
                if( sizes[ id ][ i ].width + 20 < width &&
                    sizes[ id ][ i ].width + 20 > r.width
                ) {
                    r = sizes[ id ][ i ];
                }
            }
        }

        if( r.original ) return false;
        cache[ current ] = r;
        var img = $( '#szerkfoto_image_' + id );
        cache[ current ][ 'embedWidth' ] = img.width();
        cache[ current ][ 'embedHeight' ] = img.height();
        return true;
    };
    var isPinchZoomEnabled = function() {
        return ( layout == 'phone' || layout == 'portrait-tablet' );
    };
    var __get = function( id, op ) {
        $.ajax( {
            url: base_url + 'gproxy.php',
            data: {
                q: 'index.hu/imagesize.php',
                width: dim.x - ( false && pic_stack.length > 1 ? 140 : 0 ),
                height: dim.y,
                id: id
            },
            dataType: 'json',
            success: function( r ) {
                current = id;
                cache[ current ] = r;
                show( current, op );
            }
        } );
    };
    var resize = function() {
        var $window = $( window );
        dim = {
            x: $window.width(),
            y: $window.height()
        };
        if( layer.image && layer.image.length ) {
            get( current );
            layer.image.attr( 'src', cache[ current ].url );
            var width = cache[ current ].width;
            var height = cache[ current ].height;
            var ratio = height / width;
            var layerHeight = height + 100;

            //Ha mobil, akkor PinchZoom
            if( isPinchZoomEnabled() ) {
                width = dim.x;
                layerHeight = height = width * ratio;
            }

            var x = Math.round( ( dim.x - width ) / 2 ),
                y = Math.max( 50, Math.round( ( dim.y - height ) / 2 ) );

            if( ratio < 1 && layout != 'phone' ) { // fekvő képek kezelése
                if ( ( dim.y < height || dim.x < width ) && cache[ current ].embedHeight < dim.y ) {
                    height = dim.y;
                    width = height / ratio;
                    x = Math.round( ( dim.x - width ) / 2 );
                    y = Math.round( ( dim.y - height ) / 2 );
                    layerHeight = height;
                }
            }

            layer.image.css( {
                top: y + 'px',
                left: x + 'px',
                width: width + 'px',
                height: height + 'px'
            } );
        }
        // ha megnyitott popup kozben zajlik a resize, akkor a popup layert is ujrameretezzuk
        if( current !== 0 ) {
            Common.dom.body.height( Math.max( layerHeight, dim.y ) );
        }
    };
    var show = function( id, op ) {
        current = 0;
        //build();
        if( ( typeof cache[ id ] == 'undefined' || !cache[ id ].url ) && ! get( id ) ) return false;
        if( typeof Overlay !== 'undefined' ) {
            Overlay.key_navi_disabled = true;
        }
        current = id;
        var new_pos = pic_stack.indexOf( current );
        //_gaq.push( [ '_trackEvent', 'kep_popup', op, pic_stack.length.toString(), new_pos ] );
        build();
        if( op === 'nyit' ) {
            $( '#passportHeader, .goAdverticum, #fixed-header' ).addClass( 'hidden' );
            page_offset = start_scroll = scroll_top = $( document ).scrollTop();

            oldheight = $( 'body' )[0].style.height || '';
            resize();
            var hidden_elements = $( '.flash-fullscreen-wrapper' );
            for( var i = hidden_elements.length - 1; i >= 0; i-- ) {
                $( hidden_elements[ i ] ).hide();
            }
            Common.dom.body.css( { margin: '0', position: 'relative' } ).height( Math.max( cache[ current ].height + 100, dim.y ) );
            var left = containers.offset().left;
            for( var i = containers.length - 1; i >= 0; i-- ) {
                var t = $( containers[ i ] );
                t.css( {
                    position: 'fixed',
                    overflow: 'hidden',
                    left: left + 'px',
                    top: '-' + Math.abs( t.offset().top - page_offset ) + 'px'
                } );
            }
            $( document ).bind( 'keydown', checkKey );
            $( window ).bind( 'resize', resize ).scrollTop( 0 );

            if( isPinchZoomEnabled() ) {
                if( typeof RTP == 'undefined' ) {
                    $.getScript( 'http:' + base_url + 'assets/js/pinchzoom.min.js' , createPinchZoom );
                } else {
                    createPinchZoom();
                }
            }
        }
    };
    var createPinchZoom = function() {
        var $window = $( window );
        $( "#popup_image" ).wrap('<div id="pinchzoom-wrapper">');
        var $wrapper = $( '#pinchzoom-wrapper' );
        $wrapper.css({
            'width': $window.width() + 'px',
            'height': $window.height() + 'px'
        });
        var pZ = new RTP.PinchZoom( $wrapper, {} );
    };
    return {
        __init: function() {
            cikktorzs = $( '.cikk-torzs, .pp-list, .current-post' );
            if( cikktorzs.length == 0 ) {
                cikktorzs = $( '#szoveg' );
            }
            if( cikktorzs.length == 0 ) {
                cikktorzs = $( '#content' );
            }
            containers = $( '#page_wrapper, #body_wrapper, body > .container' );
            layer.main = crel( 'div', { id: 'popup_holder' } );
            layer.over = crel( 'div', { id: 'popup_holder_over' } );
            layer.close = crel( 'div', { 'id': 'popup_close', 'class': 'glyph close icon-close' } );
            layer.popuplog = crel( 'div', { 'id': 'popup-log' } );

            /*
            layer.nextPic = crel( 'div', { 'id': 'next_popup', 'class': 'next controll' },
                                       crel( 'div', { 'class': 'background' },
                                             crel( 'div', crel( 'span' ) ) ) );
            layer.prevPic = crel( 'div', { 'id': 'prev_popup', 'class': 'prev controll disabled' },
                                       crel( 'div', { 'class': 'background' }, crel( 'div', crel( 'span' ) ) ) );
            */
            Common.dom.body.append( layer.main, layer.over, layer.close, layer.popuplog );
            layer.main = $( layer.main ).click( close );
            layer.main.on( 'touchstart', touchClose );
            layer.over = $( layer.over ).click( close );
            layer.close = $( layer.close ).click( close );
            layer.popuplog = $( layer.popuplog );

            /*
            layer.nextPic = $( layer.nextPic ).click( function(e) {
                e.preventDefault();
                if($(this).hasClass('disabled'))
                    return; switchTo( 'next' );
            } );
            layer.prevPic = $( layer.prevPic ).click( function(e) {
                e.preventDefault();
                if( $( this ).hasClass( 'disabled' ) )
                    return;
                switchTo( 'next' );
            } );
            */
            bind();
            resize();
            base_url = '//' + document.location.hostname + '/';
            if( document.location.pathname.indexOf( '~' ) === 1 ) base_url += document.location.pathname.split( '/' )[ 1 ] + '/';
            if ( cikktorzs.length ) {
                cikktorzs.on( 'click', '.szerkfotoimage .kep.popup img', function(e) {
                    e.stopPropagation();
                    e.preventDefault();
                    var $this = $( this );
                    if( $this.parent().parent().hasClass( 'infographic' ) ) {
                        return;
                    }
                    show( $this.parents( '.szerkfotoimage' ).find('img').attr( 'id' ).split( '_' ).pop(), 'nyit' );
                } ).on( 'click', '.szerkfotoimage .kep.popup .open_popup', function() {
                    var $this = $( this );
                    if( $this.parent().parent().hasClass( 'infographic' ) ) {
                        return;
                    }
                    show( $this.parents( '.szerkfotoimage' ).find('img').attr( 'id' ).split( '_' ).pop(), 'nyit' );
                } );
            }

        },
        register: function( id, register_sizes ) {
            if (typeof id.id !== 'undefined')
            {
                var split = id.id.split( '_' );
                sizes[ split[ split.length-1 ] ] = register_sizes;
            } else if(!isNaN(id))
            {
                sizes[ id ] = register_sizes;
            }
            if( typeof id === 'string' ) {
                var _id = id.split( '_' ).pop();
                if( !isNaN( _id ) ) {
                    sizes[ _id ] = register_sizes;
                }
            }
        }
    };
} )( window.jQuery );

/**
 * Tinycon - A small library for manipulating the Favicon
 * Tom Moor, http://tommoor.com
 * Copyright (c) 2012 Tom Moor
 * MIT Licensed
 * @version 0.3
*/
(function(){
    var Tinycon = {};
    var currentFavicon = null;
    var originalFavicon = null;
    var originalTitle = document.title;
    var faviconImage = null;
    var canvas = null;
    var options = {};
    var defaults = {
        width: 7,
        height: 9,
        font: '8px arial',
        colour: '#000000',
        //background: '#',
        fallback: true,
        abbreviate: true
    };

    var ua = (function () {
        var agent = navigator.userAgent.toLowerCase();
        // New function has access to 'agent' via closure
        return function (browser) {
            return agent.indexOf(browser) !== -1;
        };
    }());

    var browser = {
        ie: ua('msie'),
        chrome: ua('chrome'),
        webkit: ua('chrome') || ua('safari'),
        safari: ua('safari') && !ua('chrome'),
        mozilla: ua('mozilla') && !ua('chrome') && !ua('safari')
    };

    // private methods
    var getFaviconTag = function(){

        var links = document.getElementsByTagName('link');

        for(var i=0, len=links.length; i < len; i++) {
            if ((links[i].getAttribute('rel') || '').match(/\bicon\b/)) {
                return links[i];
            }
        }

        return false;
    };

    var removeFaviconTag = function(){

        var links = document.getElementsByTagName('link');
        var head = document.getElementsByTagName('head')[0];

        for(var i=0, len=links.length; i < len; i++) {
            var exists = (typeof(links[i]) !== 'undefined');
            if (exists && links[i].getAttribute('rel') === 'icon') {
                head.removeChild(links[i]);
            }
        }
    };

    var getCurrentFavicon = function(){

        if (!originalFavicon || !currentFavicon) {
            var tag = getFaviconTag();
            originalFavicon = currentFavicon = tag ? tag.getAttribute('href') : '/favicon.ico';
        }

        return currentFavicon;
    };

    var getCanvas = function (){

        if (!canvas) {
            canvas = document.createElement("canvas");
            canvas.width = 16;
            canvas.height = 16;
        }

        return canvas;
    };

    var setFaviconTag = function(url){
        removeFaviconTag();

        var link = document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'icon';
        link.href = url;
        document.getElementsByTagName('head')[0].appendChild(link);
    };

    var log = function(message){
    };

    var drawFavicon = function(label, colour) {

        // fallback to updating the browser title if unsupported
        if (!getCanvas().getContext || browser.ie || browser.safari || options.fallback === 'force') {
            return updateTitle(label);
        }

        var context = getCanvas().getContext("2d");
        colour = colour || '#000000';
        var src = getCurrentFavicon();

        faviconImage = new Image();
        faviconImage.onload = function() {

            // clear canvas
            context.clearRect(0, 0, 16, 16);

            // draw original favicon
            context.drawImage(faviconImage, 0, 0, faviconImage.width, faviconImage.height, 0, 0, 16, 16);

            // draw bubble over the top
            if ((label + '').length > 0) drawBubble(context, label, colour);

            // refresh tag in page
            refreshFavicon();
        };

        // allow cross origin resource requests if the image is not a data:uri
        // as detailed here: https://github.com/mrdoob/three.js/issues/1305
        if (!src.match(/^data/)) {
            faviconImage.crossOrigin = 'anonymous';
        }

        faviconImage.src = src;
    };

    var updateTitle = function(label) {

        if (options.fallback) {
            if ((label + '').length > 0) {
                document.title = '(' + label + ') ' + originalTitle;
            } else {
                document.title = originalTitle;
            }
        }
    };

    var drawBubble = function(context, label, colour) {

        // automatic abbreviation for long (>2 digits) numbers
        if (typeof label == 'number' && label > 99 && options.abbreviate) {
            label = abbreviateNumber(label);
        }

        // bubble needs to be larger for double digits
        var len = (label + '').length-1;
        var width = options.width + (6*len);
        var w = 16-width;
        var h = 16-options.height;

        // webkit seems to render fonts lighter than firefox
        context.font = ( browser.webkit ? 'bold ' : '' ) +  options.font;

        // label
        context.fillStyle = options.colour;
        context.textAlign = "right";
        context.textBaseline = "top";
        context.lineWidth   = 4;
        context.strokeStyle = "#fff";

        // unfortunately webkit/mozilla are a pixel different in text positioning
        context.clearRect( 14 - context.measureText( label ).width, browser.mozilla ? 9 : 8, 16, 16 );
        context.fillText(label, 15, browser.mozilla ? 10 : 7 );
    };

    var refreshFavicon = function(){
        // check support
        if (!getCanvas().getContext) return;

        setFaviconTag(getCanvas().toDataURL());
    };

    var abbreviateNumber = function(label) {
        var metricPrefixes = [
            ['G', 1000000000],
            ['M',    1000000],
            ['k',       1000]
        ];

        for(var i = 0; i < metricPrefixes.length; ++i) {
            if (label >= metricPrefixes[i][1]) {
                label = round(label / metricPrefixes[i][1]) + metricPrefixes[i][0];
                break;
            }
        }

        return label;
    };

    var round = function (value, precision) {
        return value.toFixed(precision);
    };

    // public methods
    Tinycon.setOptions = function(custom){
        options = {};

        for(var key in defaults){
            options[key] = custom.hasOwnProperty(key) ? custom[key] : defaults[key];
        }
        return this;
    };

    Tinycon.setImage = function(url){
        currentFavicon = url;
        refreshFavicon();
        return this;
    };

    Tinycon.setBubble = function(label, colour) {
        label = label || '';
        drawFavicon(label, colour);
        return this;
    };

    Tinycon.reset = function(){
        Tinycon.setImage(originalFavicon);
    };

    Tinycon.setOptions(defaults);
    window.Tinycon = Tinycon;
})();

( function( $ ) {
    window.ScrollTracker = {
        index: [
            { selector: '.hajtas-felett.ad-container', inscreen: true, name: 'hajtas', tracked: false, value: 100 },
            { selector: '#pp-posts-container .pp-post:nth-child(3)', inscreen: true, name: 'mindekozben', tracked: false, value: 100 },
            { selector: '.index2-vezeto-blokk', inscreen: true, name: 'index2', tracked: false, value: 50 },
            { selector: '.divany-doboz.normal-vezeto-blokk', inscreen: true, name: 'divany', tracked: false, value: 50 },
            { selector: '.totalcar-doboz.normal-vezeto-blokk', inscreen: true, name: 'totalcar', tracked: false, value: 50 },
            { selector: '.napi-doboz.normal-blokk', inscreen: true, name: 'napi', tracked: false, value: 25 },
            { selector: '.portfolio-doboz.normal-blokk', inscreen: true, name: 'portfolio', tracked: false, value: 25 },
            { selector: '.velvet-doboz.normal-vezeto-blokk', inscreen: true, name: 'velvet', tracked: false, value: 50 },
            { selector: '.inforadio-doboz.normal-blokk', inscreen: true, name: 'inforadio', tracked: false, value: 25 },
            { selector: '.travelo-doboz.normal-blokk', inscreen: true, name: 'travelo', tracked: false, value: 25 },
            { id: 'shopline', inscreen: true, name: 'shopline', tracked: false, value: 25 },
            { id: 'porthu', inscreen: true, name: 'port.hu', tracked: false, value: 25 }
        ],
        index2: [
            { id: 'social_footer', inscreen: true, name: 'lap alja', tracked: false }
        ],
        index_cikk: [
            { selector: '.cikk-torzs', inscreen: true, halfcontentheight: true, name: 'content_fel', tracked: false, value: 100 },
            { selector: '.cikk-torzs', inscreen: true, name: 'content_vege', tracked: false, value: 50 },
            { selector: '#comment_list li:nth-child(3)', inscreen: true, name: 'komment', tracked: false, value: 25 },

            { selector: '[data-js-tracking-content-container]', inscreen: true, halfcontentheight: true, name: 'content_fel', tracked: false, value: 100 },
            { selector: '[data-js-tracking-content-end]', inscreen: true, name: 'content_vege', tracked: false, value: 50 }
        ],
        index_pepe: [
            { selector: '.current-post', name: 'content_vege', inscreen: true, tracked: false, value: 100 },
            { selector: '.pp-list .pp-post:nth-child(3)', name: 'poszt_1', inscreen: true, tracked: false, value: 25 },
            { selector: '.pp-list .pp-post:nth-child(6)', name: 'poszt_2', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(9)', name: 'poszt_3', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(12)', name: 'poszt_4', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(15)', name: 'poszt_5', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(18)', name: 'poszt_6', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(21)', name: 'poszt_7', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(24)', name: 'poszt_8', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(27)', name: 'poszt_9', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(30)', name: 'poszt_10', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(33)', name: 'poszt_11', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(36)', name: 'poszt_12', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(39)', name: 'poszt_13', inscreen: true, tracked: false, value: 5 },
            { selector: '.pp-list .pp-post:nth-child(42)', name: 'poszt_14', inscreen: true, tracked: false, value: 5 },
            { selector: 'body > footer', name: 'lap_alja', inscreen: true, tracked: false, value: 5 }
        ],

        ajanlobox_reached: false,
        beginning: null,
        callBackTime: 100,
        domain: null,
        didComplete: false,
        endContent: false,
        readerLocation: 0,
        scroller: false,
        startTime: null,
        timer: 0,
        timeToScroll: null,
        totalTime: 0,
        trackables: null,
        type: '',

        __init: function() {

            if( !window.scrollTrackerEnabled ) {
                return;
            }
            this.startTime = new Date();
            this.beginning = this.startTime.getTime();
            this.domain = document.domain.split( '.' )[ 0 ];
            this.dom = {
                body: jQuery( 'body' )
            };
            this.calcType();
            if( Common.ga_secondary ) {
                Analytics.add( 'send', {
                    hitType: 'event',
                    eventCategory: this.type,
                    eventAction: 'loaded',
                    nonInteraction: true,
                    eventValue: 0
                }, 'secondary' );
            }
            jQuery( document ).scroll( function() {
                if( ScrollTracker.timer ) {
                    clearTimeout( ScrollTracker.timer );
                }
                ScrollTracker.timer = setTimeout( function() {
                    ScrollTracker.trackLocation();
                }, ScrollTracker.callBackTime );
            } ).on( 'updatelayout', function() {
                ScrollTracker.calcType();
            } );
        },
        calcType: function() {
            if( this.dom.body.hasClass( 'cimlap' ) ) {
                this.trackables = this[ this.domain ];
                this.type = 'cimlap_scroll';
                if( this.domain == 'index' && jQuery( 'body' ).hasClass( 'social' ) ) {
                    this.trackables = this[ 'index2' ];
                    this.type = 'index2_scroll';
                }
            }
            if( this.dom.body.hasClass( 'cikk' ) ) {
                this.trackables = this[ this.domain + '_cikk' ];
                this.type = 'cikk_scroll';
            }
            if( this.dom.body.hasClass( 'pepe' ) ) {
                this.trackables = this[ this.domain + '_pepe' ];
                this.type = 'pepe_scroll';
                if( Common.topfolder === 'mindekozben' ) {
                    this.type = 'mindekozben_scroll';
                }
            }
            /*if( this.dom.body.hasClass( 'rovat' ) ) {
                this.trackables = this[ this.domain + '_rovat' ];
                this.type = 'rovat_scroll';
            }*/

        },
        trackLocation: function() {
            var $window = jQuery( window ),
                top = $window.scrollTop(),
                bottom = $window.height() + top,
                height = jQuery( document ).height(),
                currentTime = new Date();

            //this.calcType();
            if( !this.trackables ) {
                return;
            }
            if( !this.scroller ) {
                this.scrollStart = currentTime.getTime();
                this.timeToScroll = Math.round( ( this.scrollStart - this.beginning ) / 1000 );
                if( Common.ga_secondary ) {
                    Analytics.add( 'send', {
                        hitType: 'event',
                        eventCategory: this.type,
                        eventAction: 'start',
                        eventValue: 100
                    }, 'secondary' );
                }
                this.scroller = true;
            }

            for( var i = 0; i < this.trackables.length; i++ ) {
                if (this.trackables[ i ].selector == '#comment_list li:nth-child(3)' && !jQuery('#comment_list li:nth-child(3)').length ) {
                    this.trackables[ i ].selector = '#comment_list li:last';
                }
                var target = jQuery( this.trackables[ i ].id ? '#' + this.trackables[ i ].id : ( this.trackables[ i ].selector ? this.trackables[ i ].selector : '.' + this.trackables[ i ].cssclass ) );
                var value = this.trackables[ i ].inscreen ? bottom : top;
                var target_height = target.innerHeight();

                target_height = this.trackables[ i ].halfcontentheight ? target_height / 2 : target_height;
                if( target_height < 50 && target.next().hasClass( 'hasab' ) ) target_height += target.next().innerHeight();
                if( target.length && value > target.offset().top + target_height && !this.trackables[ i ].tracked ) {

                    if( Common.ga_secondary ) {
                        Analytics.add( 'send', {
                            hitType: 'event',
                            eventCategory: this.type,
                            eventAction: this.trackables[ i ].name,
                            eventValue: this.trackables[ i ].value * 1
                        }, 'secondary' );
                    }
                    this.trackables[ i ].tracked = true;
                }
            }

            if( bottom >= height && !this.didComplete ) {
                end = currentTime.getTime();
                totalTime = Math.round( ( end - this.beginning ) / 1000 );
                this.didComplete = true;
            }
        }
    };
    jQuery( window ).on( 'load', function() {
        ScrollTracker.__init();
    } );
} )( jQuery );

(function( $ ) {
    $.fn.boxScroller = function() {
        var $this = jQuery( this );
        if( !$this.length ) {
            return;
        }
        $this.quickEach( function() {
            var currentMarginTop = 0,
                currentMarginLeft = 0,
                forth = true,
                o = this,
                scrolling = true,
                slider = o.find( 'ul' ),
                stepX = 0,
                stepY = 230,
                multiplierX = 1,
                multiplierY = 2,

                scrollCallback = function() {
                    currentMarginTop  = parseInt( slider.css( 'margin-top' ) );
                    currentMarginLeft = parseInt( slider.css( 'margin-left' ) );
                    o.find( '.up' ).toggleClass( 'active', currentMarginTop !== 0 || currentMarginLeft !== 0 );
                    o.find( '.down' ).toggleClass( 'active' );
                    scrolling = true;
                },
                scrollCallbackEven = function() {
                    currentMarginTop  = parseInt( slider.css( 'margin-top' ) );
                    currentMarginLeft = parseInt( slider.css( 'margin-left' ) );
                    o.find( '.up' ).toggleClass( 'active', currentMarginTop !== 0 || currentMarginLeft !== 0 );
                    o.find( '.down' ).toggleClass( 'active',
                        currentMarginTop  != ( slider.find( 'li' ).length - 2 ) * -1 * stepY ||
                        currentMarginLeft != ( slider.find( 'li' ).length - 2 ) * -1 * stepX
                    );
                    scrolling = true;
                },

                scroll = function( dir ) {
                    if ( scrolling ) {
                        scrolling = false;
                        currentMarginTop  = parseInt( slider.css( 'margin-top' ) );
                        currentMarginLeft = parseInt( slider.css( 'margin-left' ) );
                        if( slider.find( 'li' ).length % 2 !== 0 && dir == -1 &&
                            currentMarginTop  == ( slider.find( 'li' ).length - 3 ) * -1 * stepY &&
                            currentMarginLeft == ( slider.find( 'li' ).length - 3 ) * -1 * stepX
                            ) {
                            slider.animate( {
                                    marginTop: ( parseInt( slider.css( 'margin-top' ) ) + dir * stepY ) + 'px',
                                    marginLeft: ( parseInt( slider.css( 'margin-left' ) ) + dir * stepX ) + 'px'
                                }, 300, scrollCallback );
                        }
                        else if( slider.find( 'li' ).length % 2 !== 0 && dir == 1 &&
                            currentMarginTop  == ( slider.find( 'li' ).length - 2 ) * -1 * stepY &&
                            currentMarginLeft == ( slider.find( 'li' ).length - 2 ) * -1 * stepX
                            ) {
                            slider.animate( {
                                    marginTop: ( parseInt( slider.css( 'margin-top' ) ) + dir * stepY ) + 'px',
                                    marginLeft: ( parseInt( slider.css( 'margin-left' ) ) + dir * stepX ) + 'px'
                                }, 300, scrollCallback );
                        }
                        else {
                            slider.animate( {
                                    marginTop: ( parseInt( slider.css( 'margin-top' ) ) + dir * stepY * multiplierY ) + 'px',
                                    marginLeft: ( parseInt( slider.css( 'margin-left' ) ) + dir * stepX * multiplierX ) + 'px'
                                }, 300, scrollCallbackEven );
                        }
                    }
                },
                scrollBack = function( e ) {
                    e.preventDefault();
                    if( jQuery( this ).hasClass( 'active' ) ) {
                        scroll( 1 );
                    }
                },
                scrollForth = function( e ) {
                    e.preventDefault();
                    if( jQuery( this ).hasClass( 'active' ) ) {
                        scroll( -1 );
                    }
                };

            if( slider.find( 'li' ).length == 2  ) {
                o.find( '.down' ).removeClass( 'active' );
            }

            o.find( '.up' ).click( scrollBack );
            o.find( '.down' ).click( scrollForth );
            /* note: a magassagot-szelesseget minden boxhoz kulon vezerelni kell cssbol,
             * mert a js elobb lefut, mint ahogy a kepek betoltodnek, es nem tudja, mekkora
             * az outerheightjuk/widthjuk
             */
            stepX = o.hasClass( 'scroll-left' ) ? slider.find( 'li' ).outerWidth() : 0;
            stepY = o.hasClass( 'scroll-left' ) ? 0 : slider.find( 'li' ).outerHeight();
            /* az 1.1 az egy rahagyas, mert neha valamiert megse fertek bele a lik az ulba */
            multiplierX = parseInt( o.find( '.wrapper' ).width() / slider.find( 'li' ).outerWidth() );
            multiplierY = parseInt( o.find( '.wrapper' ).height() / slider.find( 'li' ).outerHeight() );
            if( stepX ) {
                slider.width( parseInt( slider.find( 'li' ).outerWidth() * slider.find( 'li' ).length ) );
            }
            if( stepY ) {
                slider.height( parseInt( slider.find( 'li' ).outerHeight() * slider.find( 'li' ).length ) );
            }
        } );
    };
} )( jQuery );

jQuery( document ).ready( function() {
    // ha iframe-ben vagyunk, és az iframe behúzás nem engedélyezett az adott oldalon
    // akkor átirányítjuk a parent-et az iframe url-jére
    if (window.top != window.self && $('body').hasClass('iframe_disallowed') ) {
        window.top.location.href=window.location.href;
    }

    Common.__init();
    if( [ 'femina.hu', 'inforadio.hu' ].indexOf( document.domain ) === -1 && $.smartbanner ) {
        $.smartbanner({
            title: 'Index app',
            author: 'Index.hu Zrt.',
            daysHidden: 30, // Duration to hide the banner after being closed (0 = always show banner)
            daysReminder: 30, // Duration to hide the banner after "VIEW" is clicked (0 = always show banner)
            appendToSelector: '#smartapp-container',
            button: 'Letöltés',
            price: 'Ingyenes',
            inAppStore: '', // Text of price for iOS
            inGooglePlay: '', // Text of price for Android
            inAmazonAppStore: '',
            inWindowsStore: '', //Text of price for Windows
        });
    }

    if( jQuery('#iplogin-resp').length > 0 ) {
        jQuery('#fbcheck').next().click(function() {
            var $this = jQuery(this);
            var fbcheck = jQuery('#fbcheck');
            if( fbcheck.is(':checked') ) {
                $this.attr('data-title', 'Nem küldi be hozzólását a Facebookra');
                if( jQuery.browser.msie && parseInt(jQuery.browser.version, 10) <= 8 )
                    fbcheck.next().css('backgroundPosition', '-96px 0');
            } else {
                $this.attr('data-title', 'Hozzászólását beküldi Facebook Timeline-ra');
                if( jQuery.browser.msie && parseInt(jQuery.browser.version, 10) <= 8 )
                    fbcheck.next().css('backgroundPosition', '-96px -32px');
            }
        });
    }
} );


/* Push Header csík */
jQuery(window).load(function() {
    (function() {
        // Amig van travelo addig ne jelenjen meg rajta push noti at all.
        if( document.domain === 'travelo.hu' ) {
            return false;
        }
        var d = new Date();
        var url = Common.parsed_url.host+Common.parsed_url.user+"assets/static/headerPush.json?"+(new Date().getTime());
        jQuery.getJSON( url, {
        }).done(function( data ) {
            if ( ( typeof(data) !== "undefined" && data !== null) && ( typeof(passportHeader) !== "undefined" && passportHeader !== null)) {
              if (data.hasOwnProperty('pushData')) {
                $.each( data.pushData, function( i, val ) {
                    data.pushData[i].partner = __passportHeader_config.partner_id;
                });
                passportHeader.setBreaking(data.pushData);
              }
            }
        });

        document.addEventListener("breakingInitialized", function(e){
            if( !e || !e.detail.config ) {
                return false;
            }

            var breakKey = '';

            if( $('body').hasClass('device_desktop') ) {
                breakKey = 'desktop';
            } else {
                breakKey = 'tablet';
            }

            $.each(e.detail.config, function( i, val ) {
                // Létezik az eszközhez (desktop,tablet) mérőkód configba.
                if( e.detail.config[ i ][ breakKey ] ) {
                    $(e.detail.dom).find('._iph_brk_itm').eq(i).find('._brk_msg').append( e.detail.config[ i ][ breakKey ] );
                }
            });


        });

    })();
});

/*
 * Változtatásokat hajt végre a DOM-ban lévő url sztingeken.
*/
function urlFix (href) {
    return clearCtFromUrl(fixRelativeUrl(href));
}

function fixRelativeUrl(href) {
     if (href.substr(0,3) == '../') { //relativ url on-the-fly abszolutosito
        var twoDots = href.match(/\.\.\//g);
        href = href.replace(/\.\.\//g, '');
        var clearUrl = document.URL.split('#')[0];
        clearUrl = clearUrl.split('?')[0];
        clearUrlParts = clearUrl.split('/');
        if ( clearUrlParts[ clearUrlParts.length - 1 ].length == 0 ) {
            clearUrlParts.pop();
        }
        for ( var i=0 ; i < twoDots.length; i++ ) {
            clearUrlParts.pop();
        }
        href = clearUrlParts.join('/') + '/' + href;
    }

    if (href.charAt(0) == '/') { // perrel kezdodo url kezelese
        href = Common.parsed_url.host + Common.parsed_url.user + href.substr( 1 );
    }

    return href;
}

function clearCtFromUrl(href) {
    while(href.indexOf('/x.php?') !== -1 && href.match(/[\?\&]url=/)) {
        var realHref = href.split(/[\?\&]url=/).pop().split('&').shift();
        if(!realHref) { // ha valami megse sikerulne, inkabb nem probalkozunk tovabb, mert meg benne ragadunk valamilyen loopban
            break;
        } else {
            href = decodeURIComponent(realHref);
        }
    }

    return href;
}

function Relation( cfg ) {
    this.config = cfg;
    this.config.innerSize = 3.3;
    this.config.bgOpacity = 0.7;
    this.config.chart = {
        chart: {
            defaultSeriesType: "pie",
            marginTop: 0,
            marginRight: 0,
            marginBottom: 0,
            marginLeft: 0,
            renderTo: this.config.renderTo,
            height: this.config.height,
            width: this.config.width
        },
        title: {
            text: ""
        },
        tooltip: {
            enabled: false
        },
        plotOptions: {
            pie: {
                borderWidth: 0,
                cursor: "pointer",
                dataLabels: {
                    distance: 10,
                    enabled: true,
                    formatter: function() {
                        return this.point.name + ' - ' + this.point.y + ' %';
                    }
                },
                events: {
                    click: function( event ) {
                        this.chart.relation.setCenter( event.point.series.name );
                        event.preventDefault();
                    }
                },
                showInLegend: true
            }
        },
        legend: {
            align: 'left',
            enabled: true,
            layout: 'vertical'
        }
    };
    this.datacount = -1;
    for( var i in this.config.data ) {
        this.datacount++;
    }
    this.rad_base = 360 / this.datacount * ( Math.PI / 180 );
    this.current_center = '';
    this.center_position = {
        x: this.config.width / 2,
        y: this.config.height / 2
    };
    this.calcSize = function( size ) {
        return Math.pow( size, 0.5 ) * 16; //( Math.log( size * 10 ) / 0.6931471805599453 ) * 10;
    };
    this.setCenter = function( index ) {
        if( this.current_center === index ) {
            return false;
        }
        else {
            this.current_center = index;
        }
        if( this.chart ) {
            this.chart.destroy();
        }
        jQuery( '.relation.description' ).toggle( false );
        jQuery( '.relation.description.' + index.match( /[a-zA-Z]+/g )[ 0 ].toLowerCase() ).toggle( true );
        this.config.chart.title.text = index;
        this.chart = new Highcharts.Chart( this.config.chart );
        this.chart.relation = this;
        var centered = this.config.data[ index ],
            cnt = 0;
        this.chart.addSeries( {
            data: [ {
                color: centered.__data.color,
                name: index,
                y: centered.__data.size
            } ],
            innerSize: this.calcSize( centered.__data.size ) / this.config.innerSize,
            name: index,
            size: this.calcSize( centered.__data.size )
        } );
        for( var i in this.config.data ) {
            if( i === index ) {
                continue;
            }
            var rad = cnt * this.rad_base,
                distance_x = this.center_position.x + Math.cos( rad ) * ( 9 - centered[ i ] ) * ( this.center_position.y / 10 ),
                distance_y = this.center_position.y + Math.sin( rad ) * ( 9 - centered[ i ] ) * ( this.center_position.y / 10 ),
                strength = ( Math.abs( centered[ i ] - 3 ) ) * 10,
                color = centered[ i ] - 3 < 0 ? '#ecc' : '#cec';
            this.chart.renderer.path( [ 'M', this.center_position.x, this.center_position.y, 'L', distance_x, distance_y ] ).attr( {
                opacity: this.config.bgOpacity,
                'stroke-width': strength + 'px',
                stroke: color
            } ).add();
            this.chart.renderer.arc( this.center_position.x, this.center_position.y, strength / 2, 0, this.rad_base * ( cnt - 4.5 ), this.rad_base * ( cnt - 1.5 ) ).attr( {
                fill: color,
                opacity: this.config.bgOpacity
            } ).add();
            this.chart.renderer.arc( distance_x, distance_y, strength / 2, 0, this.rad_base * ( cnt - 1.5 ), this.rad_base * ( cnt + 1.5 ) ).attr( {
                fill: color,
                opacity: this.config.bgOpacity
            } ).add();
            this.chart.addSeries( {
                center: [ distance_x, distance_y ],
                data: [ {
                    color: this.config.data[ i ].__data.color,
                    name: i,
                    y: this.config.data[ i ].__data.size
                } ],
                innerSize: this.calcSize( this.config.data[ i ].__data.size ) / this.config.innerSize,
                name: i,
                size: this.calcSize( this.config.data[ i ].__data.size )
            } );
            cnt++;
        }
        this.chart.renderer.circle( this.center_position.x, this.center_position.y, 6 * this.center_position.y / 10 ).attr( {
            'fill-opacity': 0,
            stroke: '#f1f1f1',
            'stroke-width': 10
        } ).add();
    };
    this.setCenter( this.config.init_value );
}

/**
 * Placeholder plugin for jQuery
 * ---
 * Copyright 2010, Daniel Stocks (http://webcloud.se)
 * Released under the MIT, BSD, and GPL Licenses.
 */
(function(jQuery) {
    function Placeholder(input) {
        this.input = input;
        if(input.attr('type') == 'password') {
            this.handlePassword();
        }
        // Prevent placeholder values from submitting
        jQuery(input[0].form).submit(function() {
            if(input.hasClass('placeholder') && input[0].value == input.attr('placeholder')) {
                input[0].value = '';
            }
        });
    }
    Placeholder.prototype = {
        show: function(loading) {
            // FF and IE saves values when you refresh the page. If the user refreshes the page with
            // the placeholders showing they will be the default values and the input fields won't be empty.
            if(this.input[0].value === '' || (loading && this.valueIsPlaceholder())) {
                if(this.isPassword) {
                    try {
                        this.input[0].setAttribute('type', 'text');
                    } catch (e) {
                        this.input.before(this.fakePassword.show()).hide();
                    }
                }
                this.input.addClass('placeholder');
                this.input[0].value = this.input.attr('placeholder');
            }
        },
        hide: function() {
            if(this.valueIsPlaceholder() && this.input.hasClass('placeholder')) {
                this.input.removeClass('placeholder');
                this.input[0].value = '';
                if(this.isPassword) {
                    try {
                        this.input[0].setAttribute('type', 'password');
                    } catch (e) { }
                    // Restore focus for Opera and IE
                    this.input.show();
                    this.input[0].focus();
                }
            }
        },
        valueIsPlaceholder: function() {
            return this.input[0].value == this.input.attr('placeholder');
        },
        handlePassword: function() {
            var input = this.input;
            input.attr('realType', 'password');
            this.isPassword = true;
            // IE < 9 doesn't allow changing the type of password inputs
            if(jQuery.browser.msie && input[0].outerHTML) {
                var fakeHTML = jQuery(input[0].outerHTML.replace(/type=(['"])?password\1/gi, 'type=$1text$1'));
                this.fakePassword = fakeHTML.val(input.attr('placeholder')).addClass('placeholder').focus(function() {
                    input.trigger('focus');
                    jQuery(this).hide();
                });
                jQuery(input[0].form).submit(function() {
                    fakeHTML.remove();
                    input.show();
                });
            }
        }
    };
    var NATIVE_SUPPORT = !!("placeholder" in document.createElement( "input" ));
    jQuery.fn.placeholder = function() {
        return NATIVE_SUPPORT ? this : this.quickEach(function() {
            var input = this;
            var placeholder = new Placeholder(input);
            placeholder.show(true);
            input.focus(function() {
                placeholder.hide();
            });
            input.blur(function() {
                placeholder.show(false);
            });

            // On page refresh, IE doesn't re-populate user input
            // until the window.onload event is fired.
            if(jQuery.browser.msie) {
                jQuery(window).load(function() {
                    if(input.val()) {
                        input.removeClass("placeholder");
                    }
                    placeholder.show(true);
                });
                // What's even worse, the text cursor disappears
                // when tabbing between text inputs, here's a fix
                input.focus(function() {
                    if(this.value === "") {
                        var range = this.createTextRange();
                        range.collapse(true);
                        range.moveStart('character', 0);
                        range.select();
                    }
                });
            }
        });
    };
    jQuery('input[placeholder], textarea').placeholder();
})(jQuery);

function mktime() {
    var d = new Date(),
        r = arguments,
        i = 0,
        e = ['Hours', 'Minutes', 'Seconds', 'Month', 'Date', 'FullYear'];

    for (i = 0; i < e.length; i++) {
        if(typeof r[i] === 'undefined') {
            r[i] = d['get' + e[i]]();
            r[i] += (i === 3);
        } else {
            r[i] = parseInt(r[i], 10);
            if(isNaN(r[i])) {
                return false;
            }
        }
    }
    r[5] += (r[5] >= 0 ? (r[5] <= 69 ? 2e3 : (r[5] <= 100 ? 1900 : 0)) : 0);
    d.setFullYear(r[5], r[3] - 1, r[4]);
    d.setHours(r[0], r[1], r[2]);
    return (d.getTime() / 1e3 >> 0) - (d.getTime() < 0);
}
function startBoxrenderer(no_eventbind) {
    no_eventbind = typeof no_eventbind !== 'undefined' ? no_eventbind : false;
    rotaters = rotaterPool.rotaters;
    var length = rotaters.length;
    var loadingAlsoAjanlo = false;
    rotaterPool.autoRenderNr = 0;

    for (var i = 0; i < length; i++) {
        new RotatedContentRenderer( rotaters[ i ] ).run();
    }

    rotaterPool.timer = setTimeout(function () {rotaterPool.startUpdater();}, 1000);
    if (!no_eventbind) {
        jQuery( document ).on( 'mouseover', '.cimlapi_doboz li', function( e ) {
            var t = jQuery( this ),
                box = jQuery( e.target ).parents( '.cimlapi_doboz' ),
                actajanlo = box.find( '.actajanlo' ),
                target = actajanlo.find( '.cimlapi_kep' ).eq( t.index() );
            jQuery( '.cimlapi_doboz li' ).removeClass( 'active' );
            t.addClass( 'active' );
            actajanlo.children().hide();
            target.show();
            actajanlo.toggleClass( 'text_only', !target.find( 'img' ).length );

        } ).on( 'mouseover', '.rovatajanlo li', function( e ) {
            var t = jQuery( this ),
                box = jQuery( e.target ).parents( '.hasab' ),
                actajanlo = box.find( '.actajanlo' ),
                target = actajanlo.find( '.cimlapi_kep').not( '.ajanlodoboz_banner_image_div' ).eq( t.index() );
            box.find( 'li' ).removeClass( 'active' );
            t.addClass( 'active' );
            actajanlo.children().hide();
            target.show();
            actajanlo.toggleClass( 'text_only', !target.find( 'img' ).length );
        } ).on( 'mouseover', '.jsonrotater', function( e ) {
            // databan tarolunk css class helyett, icipicivel gyorsabb
            jQuery( this ).data( 'hover', true );
        } ).on( 'mouseout', '.jsonrotater', function( e ) {
            // databan tarolunk css class helyett, icipicivel gyorsabb
            jQuery( this ).data( 'hover', false );
        } ).on( 'click', 'body > .jsonrotater a', function() {
            Analytics.add( 'send', {
                hitType: 'event',
                eventCategory: 'cross_site',
                eventAction: Common.parsed_url.params.rovat,
                eventLabel: Common.parsed_url.params.offset
            } );
        } ).one( 'click', '.comments-button', function( e ) {
            var ajanlunkmegGomb = jQuery( '<a />' ).on( 'click', function( e ) {
                               e.preventDefault();
                           })
                           .attr( 'href', '#' )
                           .addClass( 'nubutton' )
                           .html( 'Kérek még!' );
            jQuery( '.jsonrotater .ajanlunkmeg' ).append( ajanlunkmegGomb );
            rotaterPool.autoRenderOff = true;
        } ).on( 'scroll keydown', _.throttle(function(e) {
            if (jQuery('#korhatar_message').length > 0 && !jQuery('body').hasClass('korhataros')) {
                if (!rotaterPool.imagesScanned) {
                    if (jQuery().lazy) {
                        jQuery('.jsonrotater img.lazy').filter('[data-original]:visible').lazy({
                            threshold: 500,
                            attribute: 'data-original',
                            bind: 'event'
                        });
                    }
                    rotaterPool.imagesScanned = true;
                }
            }
            var $cikk_also_ajanlo = jQuery('.jsonrotater .cikk_also_ajanlo');
            var $window = jQuery(window);
            if ($cikk_also_ajanlo.length > 0) {
                    if (rotaterPool.autoRenderNr < Common.maxFeedAjanloLoadCount &&
                        loadingAlsoAjanlo === false &&
                        (
                            parseInt($window.scrollTop() + $window.height()) >
                            parseInt($cikk_also_ajanlo.filter('.visible').last().offset().top +
                                $cikk_also_ajanlo.filter('.visible').height()) &&
                            $cikk_also_ajanlo.not('.visible').length > 0
                        ) && !rotaterPool.autoRenderOff
                    ) {
                        loadingAlsoAjanlo = true;
                        rotaterPool.autoRenderNr++;
                        feed_ajanlo(rotaterPool.autoRenderNr, Common.feedAjanloLoadCount, function () {
                            loadingAlsoAjanlo = false;
                        });
                    }
                }
        }, 500) ).on( 'click', '.ajanlunkmeg .nubutton', function() {
            loadingAlsoAjanlo = true;
            rotaterPool.autoRenderNr++;
            feed_ajanlo(rotaterPool.autoRenderNr, 15, function() {loadingAlsoAjanlo = false;});
        } );

        jQuery( '.cimlapi_doboz li' ).first().trigger( 'mouseover' );
        jQuery( jQuery( '.rovatajanlo ul' ).get().reverse() ).quickEach(function(){
            this.children( 'li' ).last().trigger( 'mouseover' );
        });
    }
}
//number of loading element = nole
function feed_ajanlo(loadingCount, nole, callback) {
    if( nole == 6 ) {
        Common.sendCt('okos_scroll_' + Common.topfolder, Common.parsed_url.full_path);
    }
    setTimeout(function() {
        switch (Common.parsed_url.domain) {
            case 'index.hu':
                var closestContentWrapperDiv = '.hasab-1';
                break;
            case 'inforadio.hu':
                var closestContentWrapperDiv = '.hasab-1';
                break;
            default:
                var closestContentWrapperDiv = '#content';
                break;
        }
        if (jQuery( '#rovatajanlo' ).length == 1) {
            var ajanloWrapper = '#rovatajanlo';
        } else if (jQuery( '#cimlapi_ajanlo' ).length == 1) {
            var ajanloWrapper = '#cimlapi_ajanlo';
        }
        var $ajanloWrapper = jQuery( ajanloWrapper );
        if( $ajanloWrapper.siblings( '.hirdetes_container_bottom' ).length > 0 ) {
            if( !$ajanloWrapper.siblings( '.hirdetes_container_bottom' ).next( '.jsonrotater' ).length ) {
                // ha nincs a hirdetés után jsonrotater
                jQuery( '.jsonrotater .cikk_also_ajanlo').not('.visible' ).wrapAll(jQuery( '<div />' )
                                                                        .addClass( 'jsonrotater h_bottom_jsonrotater' )).parent()
                                                                        .insertAfter( jQuery( '.jsonrotater .cikk_also_ajanlo.visible' )
                                                                            .closest( closestContentWrapperDiv )
                                                                            .find( '.hirdetes_container_bottom' ));
            }
            jQuery( '.jsonrotater .ajanlunkmeg' ).appendTo( jQuery( closestContentWrapperDiv ).find( '.hirdetes_container_bottom' ).next( '.jsonrotater' ));
        } else {
            jQuery( '.jsonrotater .ajanlunkmeg' ).appendTo( jQuery( '.jsonrotater .ajanlunkmeg' ).parent());
        }

        jQuery( '.jsonrotater .ajanlunkmeg .loader' ).show();
        jQuery( '.jsonrotater .ajanlunkmeg .nubutton' ).hide();
        setTimeout(function() {
            jQuery( '.jsonrotater .ajanlunkmeg .loader' ).hide();
            setTimeout(function() {
                jQuery( '.cikk_also_ajanlo').not('.visible' )
                .slice(0,nole)
                .addClass('visible new')
                .wrapAll(jQuery('<div />')
                    .addClass('newElementWrap'));

                if(jQuery().lazy) {
                    jQuery( '.jsonrotater img.lazy' ).filter( ':visible' ).lazy( { threshold:500, attribute: 'data-original', bind: 'event' } );
                }

                if (typeof Common.preview === 'undefined' && !Common.fbStatic ) {
                    jQuery('.newElementWrap .cikk_also_ajanlo').quickEach(function() {
                        this.find('.likegomb').append(
                        '<fb:like action="recommend" layout="standard" share="false" colorscheme="'+Common.fbskin+'" show_faces="true" data-width="393" href="'+
                        this.find('a').first().attr('href')+
                        '"></fb:like>'
                        );
                    });
                }

                setTimeout(function() {
                    jQuery( '.newElementWrap' ).addClass( 'show' );
                    if (typeof Common.preview === 'undefined' && !Common.fbStatic ) {
                         jQuery( '.jsonrotater .newElementWrap .cikk_also_ajanlo .likegomb' ).each(function() {
                             if( window.FB && window.FB.XFBML ) {
                                 window.FB.XFBML.parse(this);
                             }
                         });
                    }
                    setTimeout(function() {
                        jQuery( '.newElementWrap' ).children().unwrap();
                        jQuery( '.jsonrotater .ajanlunkmeg .nubutton' ).show();
                        jQuery( document ).trigger( 'updatelayout' );
                    },1000);
                },100);
                if ( loadingCount >= Common.maxFeedAjanloLoadCount && Common.feedAjanloMoreButton === 1 ) {
                    var ajanlunkmegGomb = jQuery( '<a />' ).on( 'click', function( e ) {
                                                               e.preventDefault();
                                                           })
                                                           .attr( 'href', '#' )
                                                           .addClass( 'nubutton' )
                                                           .html( 'Kérek még!' );
                    if( !jQuery( '.ajanlunkmeg .nubutton' ).length ) {
                        setTimeout(function() {
                            jQuery( '.ajanlunkmeg' ).append(ajanlunkmegGomb);
                        },400);
                    }
                }
                if( !jQuery( '.jsonrotater .cikk_also_ajanlo').not('.visible' ).length ) {
                    jQuery( '.ajanlunkmeg' ).hide();
                }
                if( Common.ga_secondary ) {
                    Analytics.add( 'send', {
                        hitType: 'event',
                        eventCategory: 'cikk_scroll',
                        eventAction: 'ajanlo_' + loadingCount,
                        eventValue: loadingCount == 1 ? 25 : 5
                    }, 'secondary' );
                }
                callback();
            },600);
        },1000);
    },100);

    return false;
}

function set_jsonrotater(no_eventbind) {
    no_eventbind = typeof no_eventbind !== 'undefined' ? no_eventbind : false;

    var rotaters_divs = jQuery( '.jsonrotater' );
    if( rotaters_divs.length ) {
        var hasNewBox = false;
        var rotaters = [],
            rotater = null;
        contentRotater.__init('push_init');
        rotaters_divs.quickEach(function(){
            if ( this.data( 'extra' )) { // datasource for extra rotaters
                jQuery.each( this.data( 'extra' ).split(','), function( key, value ) {
                    if ( value.length > 0 ) {
                        rotaters.push( {
                            'id':           value,
                            'limit':        20,
                            'norender': true
                        } );
                    }
                });
            }
            if( this.attr( 'id' ) != 'rovatundefined' ) {
                var $this = jQuery( this );
                rotaters.push( {
                    'id':           $this.attr( 'id' ),
                    'limit':        $this.data( 'limit' ),
                    'offset':       $this.data( 'offset' ),
                    'priority':     $this.data( 'priority' ),
                    'renderer':     $this.data( 'renderer' ),
                    'rowRenderer':  $this.data( 'rowrenderer' ),
                    'diffRenderer': $this.data( 'diffrenderer' ),
                    'filter':       $this.data( 'filter' ),
                    'sorter':       $this.data( 'sorter' ),
                    'slicer':       $this.data( 'slicer' ),
                    'cache':        $this.data( 'cache' )
                } );
            }
        });
        rotaters.sort(function(a,b) {
            return a.priority - b.priority;
        });
        var length = rotaters.length;

        rotaterPool.rotaters = rotaters;

        for (var i = 0; i < length; i++) {
            if ( rotaterPool.boxidArr.indexOf(rotaters[ i ].id) == -1 ) {
                hasNewBox = true;
                rotaterPool.boxidArr.push( rotaters[ i ].id );
            }
        }

        if (hasNewBox) {
            rotaterPool.initJsonLoad(no_eventbind);
        } else {
            startBoxrenderer(no_eventbind);
        }
    }
}
function microtime(get_as_float) {
    var now = new Date().getTime() / 1000,
        s = parseInt(now, 10);
    return (get_as_float) ? now : (Math.round((now - s) * 1000) / 1000) + ' ' + s;
}
function randomizeArray( input ) {
    var n = input.length,
        returnValue = [];
    for ( var i = 0; i < n-1; i++ ) {
        returnValue.push( input.splice( Math.floor( Math.random() * input.length ), 1 )[ 0 ]);
    }
    returnValue.push( input[ 0 ] );
    return returnValue;
}
function randomizeArrayByZone( input, zone_num ) {
    // Sávosan randomizál
    var returnValue = [];
    if( typeof zone_num == 'undefined' ) {
        zone_num = 10;
    }
    do {
        slice_from = returnValue.length;
        slice_to = slice_from + 10;
        var t = input.slice( slice_from, slice_to );
        returnValue = returnValue.concat( randomizeArray( t ) );
    } while ( returnValue.length < input.length );
    return returnValue;
}
function arraySegment( input1, input2 ) {
    // két tömb metszetét adja vissza
    var returnValue = [];
    jQuery.each( input1, function( key, value ) {
        if( typeof value != 'undefined' && input2.indexOf( value ) != -1 ) {
            returnValue.push( value );
        }
    });
    return returnValue;
}
function RotatedContentRenderer( setting ) {
    this.dataId = setting.id;
    this.listIds = [];
    this.showIdsPrev = [];
    this.showIds = [];
    this.showIdSources = [];
    this.diffIndexArr = [];
    this.diffSizeFlag = false;

    this.randomIds = [];
    this.verArr = [];
    this.jsonData =  {};

    this.additonalContentArr = [];

    this.showLimit = 5;
    this.showOffset = 0;
    this.renderer = 'def';
    this.rowRenderer = 'li';
    this.diffRenderer = 'def';
    this.filter = 'def';
    this.sorter = 'def';
    this.slicer = 'def';
    this.norender = false;

    this.cacheTime = 300; // 5 min 300
    this.useJsonCache = false;
    if ( Common.hasLocalStorage() ) {
        this.useJsonCache = true;
    }
    if( setting.renderer &&  setting.renderer.length ) {
        this.renderer = setting.renderer;
    }
    if( setting.diffRenderer &&  setting.diffRenderer.length ) {
        this.diffRenderer = setting.diffRenderer;
    }
    if( setting.rowRenderer && setting.rowRenderer.length ) {
        this.rowRenderer = setting.rowRenderer;
    }
    if( setting.filter && setting.filter.length ) {
        this.filter = setting.filter;
    }
    if( setting.sorter && setting.sorter.length ) {
        this.sorter = setting.sorter;
    }
    if( setting.slicer && setting.slicer.length ) {
        this.slicer = setting.slicer;
    }
    if( setting.limit && !isNaN( setting.limit ) ) {
        this.showLimit = parseInt( setting.limit );
    }
    if( setting.offset !== null && !isNaN( setting.offset ) && setting.offset > 0 ) {
        this.showOffset = parseInt( setting.offset );
    }
    if( setting.norender) {
        this.norender = setting.norender;
    }
    this.unserializeData  = function( data ) {
        this.jsonData = data;
        this.processData();
    };
    // a betöltött adatokat szűr és meghívja a renderert
    this.processData  = function() {
         this.buildListIds();
        if (!this.norender) {
            this.filterData();
        }
    };
    this.renderData  = function() {
        if (!this.norender) {
            this.rendererFunctions[ this.renderer ]( this );
        }
    };
    this.rendererDiffFunctions = {
        def: function(rcr) {
            var t = rcr;
            jQuery.each(t.diffIndexArr, function( key, val ) {
                if (typeof val.n  !== 'undefined') {
                    var contentId = val.n;
                    var contentData = t.getJsonDataByContentId( contentId,t.showIdSources[key] );
                    jQuery('#r_'+t.dataId+'_'+val.o).replaceWith(t.rowRenderers[ t.rowRenderer ]( key, contentId, contentData,false,1,t )).attr('id','r_'+t.dataId+'_'+val.n);
                } else {
                    jQuery('#r_'+t.dataId+'_'+val.o).attr('id','r_'+t.dataId+'_'+val.n).hide();
                }
                this.rendererFunctions[ this.renderer ]( this );
            });
        },
        rovatbol_feed: function(rcr)
        {
            rcr.rendererDiffFunctions.def(rcr);

            if( !Common.fbStatic ) {
                jQuery('#'+rcr.dataId +' .cikk_also_ajanlo.visible').each(function() {
                    if( window.FB && window.FB.XFBML ) {
                        window.FB.XFBML.parse(this);
                    }
                });
            }

            if(jQuery().lazy) {
                jQuery( '.jsonrotater img.lazy' ).filter( '[data-original]:visible' ).lazy( {
                    threshold: 500, attribute: 'data-original', bind: 'event'
                } );
            }
        }
     };
    this.buildListIds  = function() {
        var t = this;
        jQuery.each(this.jsonData, function( key, val ) {
            if( val.id > 0 ) {
                t.listIds.push({ id: val.id, ver: val.verzio });
            }
        });
    };
    this.compareArr = function ( newArr, oldArr ) {
        var diffObj;
        this.diffIndexArr = [];

        for (var i=0;i<newArr.length;i++) {
            diffObj = {};
            diffObj.n = null;
            diffObj.o = null;
            if (newArr[i] != oldArr[i]) {
                diffObj.n = newArr[i];
                diffObj.o = oldArr[i];
                this.diffIndexArr.push(diffObj);
                //return false;
            }
        }
        return (this.diffIndexArr.length==0);
    };
    this.actualizeList = function() {
        //this.buildListIds();
        this.filterData();
        if (this.showIds.length>0) {
            if( !this.showIdsPrev.length ) {
                return;
            }
            if ( this.compareArr(this.showIds,this.showIdsPrev) ) {
                return;
            }
        }
        if ( this.diffIndexArr.length ) {
            this.renderData();
        }
        this.showIdsPrev = this.showIds;
    };
    // kiszűri a duplikátumokat, a látott anyagokat, és berakja a már látott, de verzió frissült anyagokat az showIds tömbbe
    this.filterData  = function() {
        var maxCounter = this.showLimit;
        var rowVersion = -1;
        var t = this;

        this.showIds = [];

        this.showIds = this.filters[ this.filter ]( this );
        this.showIds = this.sorters[ this.sorter ]( this );
        this.showIds = this.slicers[ this.slicer ]( this );
    };
    this.run = function() {
        var found = false;

        var data = rotaterPool.getMainJsonById(this.dataId);

        if (!this.norender) {
            this.unserializeData(data);
            this.renderData();
        } else {
            this.jsonData = data;
            rotaterPool.showIdsByBoxId[this.dataId] = [];
        }

        for (var i=0;i<rotaterPool.objArr.length;i++)
        {
            if (rotaterPool.objArr[i].dataId == this.dataId)
                found = true;
        }
        if (!found)
        {
            rotaterPool.objArr.push(this);
        }
        return this;
    };
    this.getJsonDataByContentId = function(id, boxId) {
        var retval = [];
        if (typeof boxId == 'undefined') {
            var data = rotaterPool.getMainJsonById(this.dataId);
            if(data.length > 0) {
                jQuery.each(data, function(key, val) {
                    if(id == val.id) {
                        retval = val;
                        return false;
                    }
                });
            }
        } else {
            var data = rotaterPool.getMainJsonById(boxId);
            if(data.length > 0) {
                jQuery.each(data, function(key, val) {
                    if(id == val.id) {
                        retval = val;
                        return false;
                    }
                });
            }
         }
         return retval;
    };
    this.rendererFunctions = {
        def: function(rcr) {
            var $dataIdDiv = jQuery( '#' + rcr.dataId );
            if( $dataIdDiv.data( 'hover' ) ) {
                return;
            }
            if( !rcr.showIds.length || typeof rcr.showIds[0] == 'undefined' ) {
                jQuery( '#'+rcr.dataId + 'Fallback' ).show();
                $dataIdDiv.hide();
                return false;
            } else {
                jQuery( '#' + rcr.dataId + 'Fallback' ).hide();
            }

            var t = this,
                items = [];
            jQuery.each( rcr.showIds, function( key, value ) {
                var contentData = rcr.getJsonDataByContentId( value );
                if (rotaterPool.showIds.indexOf(value) == -1)
                    rotaterPool.showIds.push( value );
                items.push( rcr.rowRenderers[ rcr.rowRenderer ]( key, value, contentData, rcr ) );
            });

            $dataIdDiv.html( '' );

            jQuery( '<ul/>', {
                html: items.join( '' )
            }).appendTo( '#' + rcr.dataId );
            $dataIdDiv.show();
        },
        cross_site: function(rcr) {
            var $dataIdDiv = jQuery( '#' + rcr.dataId );
            if( $dataIdDiv.data( 'hover' ) ) {
                return;
            }
            if( !rcr.showIds.length || typeof rcr.showIds[0] == 'undefined' ) {
                jQuery( '#' + rcr.dataId + 'Fallback' ).show();
                $dataIdDiv.hide();
                return false;
            } else {
                jQuery( '#' + rcr.dataId + 'Fallback' ).hide();
            }
            var t = this,
                items = [];
            jQuery.each( rcr.showIds, function( key, value ) {
                var contentData = rcr.getJsonDataByContentId( value );
                if (rotaterPool.showIds.indexOf(value) == -1)
                    rotaterPool.showIds.push( value );
                items.push( rcr.rowRenderers[ rcr.rowRenderer ]( key, value, contentData, true, rcr ).replace( /href="/g, 'href="http://dex.hu/x.php?id=cs_' + Common.parsed_url.params.rovat + '&url=' ) );
            });
            $dataIdDiv.html( items.join( '' ) );
            $dataIdDiv.show();
        },
        cimlaprol: function(rcr) {
            var $dataIdDiv = jQuery( '#' + rcr.dataId );
            if( $dataIdDiv.data( 'hover' ) ) {
                return;
            }
            if( !rcr.showIds.length || typeof rcr.showIds[0] == 'undefined' ) {
                jQuery( '#' + rcr.dataId + 'Fallback' ).show();
                $dataIdDiv.find( 'actajanlo').hide();
                $dataIdDiv.find( 'ul').hide();
                if( !Common.dobozFlags.cimlapajanlo_ures ) {
                    Common.dobozFlags.cimlapajanlo_ures = true;
                }
                return false;
            } else {
                jQuery( '#' + rcr.dataId + 'Fallback' ).hide();
            }
            var t = this,
                items,
                ajanlodiv,
                fallback = $dataIdDiv.find( '.fallback' );
            $dataIdDiv.html( '' ).append( fallback );

            items = [];
            ajanlodiv = jQuery( '<div />' ).addClass( 'actajanlo' );
            jQuery.each( rcr.showIds, function( key, value ) {
                var contentData = rcr.getJsonDataByContentId( value );
                if (rotaterPool.showIds.indexOf(value) == -1)
                    rotaterPool.showIds.push( value );
                items.push( rcr.rowRenderers[ rcr.rowRenderer ]( key, value, contentData, rcr ) );
                ajanlodiv.append( rcr.imageRenderers.def( value,contentData ) );
            });
            ajanlodiv.appendTo( '#' + rcr.dataId );
            jQuery( '<ul />' ).html( items.join('') ).appendTo( '#' + rcr.dataId );
            jQuery( '#' + rcr.dataId + '_header' ).show();
            $dataIdDiv.show();

            jQuery( document ).trigger( 'jsonrotater_loaded', jQuery( '.cimlapi_doboz' ) );

            $dataIdDiv.find( 'li' ).first().trigger( 'mouseover' );
        },
        rovatbol: function (rcr) {
            var $dataIdDiv = jQuery( '#' + rcr.dataId );
            if( $dataIdDiv.data( 'hover' ) ) {
                return;
            }
            if( !rcr.showIds.length || typeof rcr.showIds[0] == 'undefined' ) {
                jQuery('#'+rcr.dataId+'Fallback').show();
                $dataIdDiv.hide();
                if( !Common.dobozFlags.rovatajanlo_ures ) {
                    Common.dobozFlags.rovatajanlo_ures = true;
                }
                return false;
            } else {
                jQuery( '#' + rcr.dataId + 'Fallback' ).hide();
            }

            // 2 hasáb
            var t = this,
                items = [],
                items_2 = [],
                ajanlodiv = [],
                ajanlodiv_2 = [],
                fallback = $dataIdDiv.find( '.fallback' );
            $dataIdDiv.html('').append( fallback );
            jQuery.each(rcr.showIds, function(key, value) {
                var contentData = rcr.getJsonDataByContentId(value);
                if (rotaterPool.showIds.indexOf(value) == -1) {
                    rotaterPool.showIds.push( value );
                }
                if( key <= ( ( rcr.showLimit / 2 ) - 1 ) ) {
                    items.push( rcr.rowRenderers.li(key, value, contentData, rcr) );
                    ajanlodiv.push( rcr.imageRenderers.def( value,contentData ) );
                } else {
                    items_2.push( rcr.rowRenderers.li(key, value, contentData, rcr) );
                    ajanlodiv_2.push( rcr.imageRenderers.def( value,contentData ) );
                }
            });
            // Ezzekkel rakjuk a sor végére az elsőket
            var tmp = items.shift();
            items.push( tmp );
            tmp = ajanlodiv.shift();
            ajanlodiv.push( tmp );
            tmp = items_2.shift();
            items_2.push( tmp );
            tmp = ajanlodiv_2.shift();
            ajanlodiv_2.push( tmp );
            if( $dataIdDiv.parents( '#features' ).length ) {
                $dataIdDiv.append(
                    jQuery( '<div/>' ).addClass( 'hasab' ).append(
                        jQuery( '<div />' ).addClass( 'actajanlo' ).html(
                            ajanlodiv.join( '' ) + ajanlodiv_2.join( '' )
                        ),
                        jQuery( '<ul/>' ).html(
                            items.join( '' ) + items_2.join( '' )
                        )
                    ),
                    jQuery( '<div/>' ).addClass( 'clear' )
                ).show();
            }
            else {
                $dataIdDiv.append(
                    jQuery('<div/>').addClass( 'hasab' ).append(
                        jQuery('<ul/>').html(
                            items.join('')
                        ),
                        jQuery( '<div />' ).addClass( 'actajanlo' ).html(
                            ajanlodiv.join('')
                        )
                    ),
                    jQuery('<div/>').addClass( 'hasab' ).append(
                        jQuery('<ul/>').html(
                            items_2.join('')
                        ),
                        jQuery( '<div />' ).addClass( 'actajanlo' ).html(
                            ajanlodiv_2.join('')
                        )
                    ),
                    jQuery('<div/>').addClass( 'clear' )
                ).show();
            }
            jQuery( '#' + rcr.dataId + '_header' ).show();

            var $document = jQuery( document );
            $document.trigger( 'jsonrotater_loaded', jQuery( '.rovatajanlo' ) );
            jQuery( $dataIdDiv.find( 'ul' ).get().reverse() ).quickEach(function(){
                this.children( 'li' ).last().trigger( 'mouseover' );
            });
            $document.trigger( 'updatelayout' );
        },
        rovatbol_feed: function (rcr) {
            var $dataIdDiv = jQuery( '#' + rcr.dataId );
            var ajanlunk_meg_div = '';
            var rebuild = false;
            var kirenderelt_ajanlok_szama = $dataIdDiv.find('.cikk_also_ajanlo.visible').length;
            var $h_bottom_jsonrotater = jQuery('.h_bottom_jsonrotater');
            if ( $h_bottom_jsonrotater.length > 0) {
                kirenderelt_ajanlok_szama += $h_bottom_jsonrotater.find('.cikk_also_ajanlo.visible').length;
            }
            if ( kirenderelt_ajanlok_szama > 0 ) {
                rebuild = true;
                if( !$h_bottom_jsonrotater.length ) {
                    ajanlunk_meg_div = $dataIdDiv.find('.ajanlunkmeg').wrap(jQuery('<div />')).parent().html();
                }
            }
            if( !rcr.showIds.length || typeof rcr.showIds[0] == 'undefined' ) {
                jQuery('#'+rcr.dataId+'Fallback').show();
                //jQuery( '#' + rcr.dataId ).hide();
                if( !Common.dobozFlags.rovatajanlo_ures ) {
                    Common.dobozFlags.rovatajanlo_ures = true;
                }
                return false;
            } else {
                jQuery( '#' + rcr.dataId + 'Fallback' ).hide();
            }

            // 2 hasáb
            var t = this,
                items = [],
                ajanlodiv = [],
                fallback = $dataIdDiv.find( '.fallback' );
            $dataIdDiv.html('').append( fallback );
            var cv = 0, cvextra = 0;
            var visibleCount = 3;
            if (rebuild) {
                visibleCount = kirenderelt_ajanlok_szama;
            }

            var contentData = null;

            jQuery.each(rcr.showIds, function(key, value) {
                contentData = rcr.getJsonDataByContentId(value, rcr.showIdSources[key]);
                items.push( rcr.rowRenderers[ rcr.rowRenderer ](key, value, contentData, rcr, cv < visibleCount ? 1 : 0 ) );

                if (cv == 5 && !rebuild) {
                    items.push(
                        jQuery('<div />')
                            .addClass('ajanlunkmeg')
                            .append(
                                jQuery('<div />')
                                    .addClass('loader')
                                    .append(
                                        jQuery('<div />').addClass('dot dot1'),
                                        jQuery('<div />').addClass('dot dot2'),
                                        jQuery('<div />').addClass('dot dot3'),
                                        jQuery('<div />').addClass('dot dot4')
                                    )
                                )
                            .wrap('<div />')
                            .parent()
                            .html()
                    );
                }
                cv++;
            });
            if (rebuild && $h_bottom_jsonrotater.length > 0) {
                ajanlunk_meg_div = $h_bottom_jsonrotater.find('.ajanlunkmeg').wrap(jQuery('<div />')).parent().html();
                $h_bottom_jsonrotater.html('');
                jQuery.each(items, function(key, value) {
                    if (key < 3) {
                         div.append(value);
                    } else {
                        $h_bottom_jsonrotater.append(value);
                    }
                });
                $h_bottom_jsonrotater.append(ajanlunk_meg_div);
            } else {

                $dataIdDiv.append(
                    items.join(''),
                    rebuild ? ajanlunk_meg_div : '',
                    jQuery('<div/>').addClass( 'clear' )
                ).show();
            }
            jQuery('.jsonrotater .cikk_also_ajanlo.visible').each(function() {
                if( window.FB && window.FB.XFBML && window.fb_initialized ) {
                    window.FB.XFBML.parse(this);
                }
            });
            if(jQuery().lazy) {
                jQuery( '.jsonrotater img.lazy' ).filter( '[data-original]:visible' ).lazy( {
                    threshold: 500, attribute: 'data-original', bind: 'event'
                } );
            }

            jQuery( '#' + rcr.dataId + '_header' ).show();
            var $document = jQuery( document );
            $document.trigger( 'jsonrotater_loaded', jQuery( '.rovatajanlo' ) );
            jQuery( $dataIdDiv.find( 'ul' ).get().reverse() ).each(function(){
                jQuery( this ).children( 'li' ).last().trigger( 'mouseover' );
            });
            $document.trigger( 'updatelayout' );
        }
    };
    this.rowRenderers = {
        li: function( key, contentId, contentData, rcr ) {
            var retval = jQuery( '<li />' ).append(
                jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
                } ).html( contentData.cim )
            );
            if ( parseInt( contentData.korhatar ) > 0 ) {
                retval.addClass( 'korhataros' ).children( 'a' ).first().prepend(
                    jQuery( '<span />' ).addClass( 'korhatar' ).text( ( parseInt( contentData.korhatar ) == 1 ? 16 : 18 ) + '+' )
                );
            }
            return retval.clone().wrap('<div>').parent().html();
        },
        kepes_leades_ajanlo: function( key, contentId, contentData, rcr, visible) {
            var onepixelimg = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
            var kep_url = contentData.kep;
            var nk_class = '';

            if (typeof contentData.kep == 'undefined') {
                kep_url = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
                nk_class = 'nk';
            }
            //var formattedDate = Highcharts.dateFormat( "%Y. %B %e. %A %H:%M", parseInt( contentData.datum_timestamp ) * 1000 ).toLowerCase();
            var formattedDate = contentData.relativ_datum;
            var rovat = typeof contentData.source !== 'undefined' ? contentData.source : Common.topfolderName;

            var ajanloLikegomb = '';

            if(typeof Common.preview === 'undefined' && !Common.fbStatic ) {
                ajanloLikegomb = jQuery( '<div />' ).addClass( 'likegomb' ).append( visible ? '<fb:like action="recommend" share="false" layout="standard" data-width="393" colorscheme="'+Common.fbskin+'" show_faces="true" href="' + contentData.url + '"></fb:like>' : '');
            }
            if( Common.fbStatic ) {
                ajanloLikegomb = jQuery( '<div />' ).addClass( 'likegomb' ).append( '<div class="fb-share" data-action="recommend" data-href="' + contentData.url + '"> ' + contentData.actual_fb_like + ' </div>' );
            }

            var ajanloHtml = jQuery( '<div />' ).addClass( 'cikk_also_ajanlo' )
                                                .attr( 'data-order', (key + 1) )
                                                .attr( 'id', 'r_' + rcr.dataId + '_' + contentId ).append(
                jQuery( '<ul />' ).addClass( 'cimkek' ).append(
                    jQuery( '<li />' ).addClass( 'cimke cimke-' + Common.generateSlug( rovat ) )
                                      .html( rovat )
                ),
                jQuery( '<div />' ).addClass( 'img-container' ) .append(
                    jQuery( '<a />' ).attr( {
                        href: contentData.url
                    } ).addClass( 'kep' ).append(
                        jQuery( '<img />' ).attr( {
                            src: ( jQuery().lazy ? onepixelimg : kep_url ),
                            alt: contentData.cim,
                            'data-original': ( jQuery().lazy ? kep_url : '' )
                        } ).addClass( 'lazy ' + nk_class )
                    )
                ),
                jQuery( '<a />' ).addClass( 'cim' )
                                 .attr( {href: contentData.url } )
                                 .html( contentData.cim ),
                jQuery( '<p />' ).addClass( 'ajanlo' )
                                 .html( contentData.rovidajanlo ),
                jQuery( '<p />' ).addClass( 'cikkdatum' )
                                 .html( formattedDate ),
                                 ajanloLikegomb
            );
            if( visible ) {
                ajanloHtml.first().addClass('visible');
            }

            return ajanloHtml.wrap('<div />').parent().html();
        },
        feminas_ajanlo: function( key, contentId, contentData, rcr, visible) {
            var onepixelimg = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
            var kep_url = contentData.kep;
            var nk_class = '';

            if (typeof contentData.kep == 'undefined') {
                kep_url = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
                nk_class = 'nk';
            }
            //var formattedDate = Highcharts.dateFormat( "%Y. %B %e. %A %H:%M", parseInt( contentData.datum_timestamp ) * 1000 ).toLowerCase();
            var formattedDate = contentData.relativ_datum;
            var rovat = typeof contentData.source !== 'undefined' ? contentData.source : Common.topfolderName;

            var ajanloLikegomb = '';

            if(typeof Common.preview === 'undefined' && !Common.fbStatic ) {
                ajanloLikegomb = jQuery( '<div />' ).addClass( 'fb-button' ).append( visible ? '<fb:like id="fb_like_bottom" action="recommend" layout="button_count" show_faces="false" href="h' + contentData.url + '" class=""></fb:like>' : '');
            }
            if( Common.fbStatic ) {
                ajanloLikegomb = jQuery( '<div />' ).addClass( 'fb-button' ).append( '<div class="fb-share" data-action="recommend" data-href="' + contentData.url + '"> ' + contentData.actual_fb_like + ' </div>' );
            }
            //  <div class="item">
            //      <a href="http://femina.hu/karacsony/tesztcikk-muveltsegi-teszt-adventi-kerdesek/" >
            //          <img class="kep" alt='leonardo01b' src="http://kep.index.hu/1/0/1505/15059/150597/15059741_841755_95939d6cd149fcc4530a0a267c11bd66_wm.jpg" />
            //      </a>
            //      <div class="leiras">
            //          <ul class="cikk-cimkek-list">
            //              <li class="cikk-cimkek-item"><span class="cimke cimke-rovat cimke-rovat-hirhatter">karácsony</span></li>
            //              <li class="cikk-cimkek-item"><span class="cimke cimke-rovat cimke-rovat-hirhatter">advent</span></li>
            //          </ul>
            //          <a href="http://femina.hu/karacsony/tesztcikk-muveltsegi-teszt-adventi-kerdesek/" >
            //              <p class="cikk-cim"> Mennyire vagy művelt? Teszteld tudásod! - Adventi kvízkérdések</p>
            //          </a>
            //          <div class="fb-button">
            //              <fb:like id="fb_like_bottom" action="recommend" layout="button_count" show_faces="false" href="http://femina.hu/karacsony/tesztcikk-muveltsegi-teszt-adventi-kerdesek/" class=""></fb:like>
            //          </div>
            //      </div>
            //  </div>
            var ajanloHtml = jQuery( '<div />' ).addClass( 'cikk_also_ajanlo' ).addClass( 'item' )
                .attr( 'data-order', (key + 1) )
                .attr( 'id', 'r_' + rcr.dataId + '_' + contentId ).append(
                    jQuery( '<a />' ).attr( {
                        href: contentData.url
                    } ).append(
                        jQuery( '<img />' ).attr( {
                            src: ( jQuery().lazy ? onepixelimg : kep_url ),
                            alt: contentData.cim,
                            'data-original': ( jQuery().lazy ? kep_url : '' )
                        } ).addClass( 'lazy ' + nk_class ).addClass('kep')
                    ),
                    jQuery( '<div />' ).addClass('leiras').append(
                        jQuery( '<ul />' ).addClass( 'cikk-cimkek-list' ).append(
                            jQuery( '<li />' ).addClass( 'cikk-cimkek-item' ).append(
                                jQuery( '<span />' ).addClass( 'cimke cimke-rovat cimke-rovat-hirhatter' )
                                    .html( rovat )
                            )
                        ),
                        jQuery( '<a />' ).attr( {
                            href: contentData.url
                        } ).append(
                            jQuery( '<p />' ).addClass('cikk-cim').html(contentData.cim)
                        ),
                        ajanloLikegomb
                    )
                );
            if( visible ) {
                ajanloHtml.first().addClass('visible');
            }

            return ajanloHtml.wrap('<div />').parent().html();
        },
        nagykep: function( key, contentId, contentData, rcr ) {
            var clss = "";
            var mod = (key) % 3;

            if( !mod ) {
                clss = "first";
            } else if(mod == 1) {
                clss = "second";
            } else if(mod == 2) {
                clss = "third";
            }

            var retval = jQuery( '<li />' ).addClass(clss);
            if ( parseInt( contentData.korhatar ) > 0 ) {
                retval.addClass( 'korhataros' ).children( 'a' ).first().prepend(
                    jQuery( '<span />' ).addClass( 'korhatar' ).text( ( parseInt( contentData.korhatar ) == 1 ? 16 : 18 ) + '+' )
                );
            }
            if( typeof contentData.kep !== 'undefined' ) {
                retval.append(
                    jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
                    } ).addClass( 'kep' ).html( jQuery( '<img />' ).attr( {
                        src: contentData.kep,
                        alt: contentData.cim
                    }) )
                    ). append(
                    jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
                    } ).html( contentData.cim ).addClass( 'ajanloboxcim' )
                );
            } else {
                retval.append(
                    jQuery( '<div></div>' ).addClass( 'middle' ).html( contentData.rovidajanlo )
                ).addClass( 'text_only' );
            }
            return retval.clone().wrap('<div>').parent().html();
        },
        szoveggel: function( key, contentId, contentData, rcr ) {
            var retval = jQuery( '<div />' ).append(
                jQuery( '<a />' ).addClass( 'first' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
                }).html( contentData.cim ),
                jQuery( '<p />' ).html( contentData.rovidajanlo )
            );
            if ( parseInt( contentData.korhatar ) > 0 ) {
                retval.children( 'a' ).prepend(
                    jQuery( '<span />' ).addClass( 'korhatar' ).text( ( parseInt( contentData.korhatar ) == 1 ? 16 : 18 ) + '+' )
                );
            }
            return retval.html();
        },
        li_kep: function ( key, contentId, contentData, rcr ) {
            var retval = jQuery( '<li />' ).append(
                jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
                }).html( contentData.cim )
            );
            if ( parseInt( contentData.korhatar ) > 0 ) {
                retval.addClass( 'korhataros' ).children( 'a' ).prepend(
                    jQuery( '<span />' ).addClass( 'korhatar' ).text( ( parseInt( contentData.korhatar ) == 1 ? 16 : 18 ) + '+' )
                );
            }
            var doboz = jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
            }).addClass( 'actajanlo' );
            if( typeof contentData.kep !== 'undefined' ) {
                doboz.append(
                    jQuery( '<img />' ).attr( {
                        src: contentData.kep,
                        alt: contentData.cim
                    })
                );
            } else {
                doboz.append(
                    jQuery( '<div></div>' ).addClass( 'middle' ).html( contentData.rovidajanlo )
                ).addClass( 'text_only' );
            }
            retval.append( doboz );
            return retval.clone().wrap('<div>').parent().html();
        },
        cross_site: function ( key, contentId, contentData, rcr ) {
            var domain = Common.parsed_url.top_domain;
            var siteName = {
                'velvet.hu': 'Velvet',
                'totalcar.hu': 'Totalcar',
                'divany.hu': 'Dívány',
                'index.hu': 'Index'
            };
            var imageURL = typeof contentData.kep === 'undefined' ? "http://"+domain+"/assets/images/cross-site-ajanlo-logo.png" : contentData.kep;
            var retval = jQuery( '<div />' );
            retval.attr('id','r_'+rcr.dataId+'_'+contentId);
            retval.append(
                jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.cim,
                    'class': 'image',
                    target: '_blank'
                }).append(
                    jQuery( '<img />' ).attr( {
                        src: imageURL,
                        alt: contentData.cim
                    })
                )
            );

            var tmpKorhatar = jQuery( '<li>' ).append(
                jQuery( '<a />' ).attr(
                    {
                        href: contentData.url,
                        title: contentData.cim,
                        target: '_blank'
                    }
                ).html( ( parseInt( contentData.korhatar ) == 1 ? 16 : 18)+'+')
                ).attr(
                {
                    'class': 'cimke cimke-18'
                }
                );
            retval.append(
                jQuery( '<div>' ).append(
                    jQuery( '<ul>' ).append(
                        jQuery( '<li>' ).append(
                            jQuery( '<a />' ).attr(
                                {
                                    href: contentData.url,
                                    title: contentData.cim,
                                    target: '_blank'
                                }
                            ).html( siteName[domain] )
                            ).attr(
                            {
                                'class': 'cimke'
                            }
                            )
                    ).append(
                        jQuery( parseInt( contentData.korhatar ) > 0  ? tmpKorhatar : '')
                    )
                ).append(
                    jQuery( '<h3>' ).append(
                        jQuery( '<a />' ).attr(
                            {
                                href: contentData.url,
                                title: contentData.cim,
                                'class' :  'cimke',
                                target: '_blank'
                            }
                        ).html( contentData.cim )
                    ).attr(
                        {
                            'class': 'cim'
                        }
                    )
                ).attr(
                        {
                            'class': 'cim-cimke-container'
                } )
            );
            return retval.html();
        },
        bcs_ajanlo: function ( key, contentId, contentData, rcr ) {
            var ct_id = Common.parsed_url.domain.substr(0,2); // "in", "to", "ve" ...
            ct_id += 'na'; // na mint nativ
            var layout = Page.getLayout();
            switch (layout) {
                case 'desktop':
                    ct_id = ct_id + 'd';
                    break;
                case 'phone':
                    ct_id = ct_id + 'm';
                    break;
                case 'tablet':
                    ct_id = ct_id + 't';
                    break;
            }
            var av_id = ct_id + 'v'; // v mint view
            ct_id = ct_id + 'c'; // c mint cross site
            var ct_url = 'http://dex.hu/x.php?id=' + ct_id + '&url=' + encodeURIComponent(contentData.url);
            var av_url = 'http://dex.hu/x.php?id=' + av_id + '&url=' + encodeURIComponent(contentData.url) + '&noredirect';
            var logo = '';
            var kep = '';
            var divclass = '';
            if( contentData.nativead_logo_url && contentData.nativead_image_url ) {
                divclass = 'bcs-logo-kepes';
            } else if( contentData.nativead_image_url ) {
                divclass = 'bcs-kepes';
            } else if( contentData.nativead_logo_url ) {
                divclass = 'bcs-logos'; // mondjuk ilyen elvileg nem lehet, de lattunk mar karon varjut
            }
            if( contentData.nativead_logo_url) {
                logo = '    <div class="bcs-logo-container" style="background-color: #' + contentData.nativead_logo_bg_color + '"> \
                                <a href="' + ct_url + '" class="bcs-logo" style="background-image: url(' + contentData.nativead_logo_url + ')"> \
                                </a> \
                            </div>';
            }
            if( contentData.nativead_image_url ) {
                kep = '    <div class="bcs-kep-container"> \
                                <a href="' + ct_url + '"> \
                                    <img src="' + contentData.nativead_image_url + '" alt="" class="bcs-kep"> \
                                </a> \
                           </div>';
            }
            var retval = '<div class="bcs-black-container bcs-position-cimlap_mindekozben">\
                <article class="bcs bcs-mindekozbenben '+divclass+'"> \
                    <div class="bcs-main-container"> \
                        <div class="bcs-media-container"> \
                    '+logo+' \
                    '+kep+' \
                        </div> \
                        <div class="bcs-content-container"> \
                            <h1 class="bcs-cim-container"> \
                                <a href="' + ct_url + '" class="bcs-cim" style="color: #' + contentData.nativead_title_color +  ';background-color:' + contentData.nativead_title_bg_color +  '; box-shadow: 10px 0 0 ' + contentData.nativead_title_bg_color +  ', -10px 0 0 ' + contentData.nativead_title_bg_color +  '">' + contentData.nativead_title + '</a> \
                            </h1> \
                            <p class="bcs-ajanlo">' + contentData.nativead_lead + '</p> \
                            <span class="bcs-tamogatoi-tartalom-container"> \
                                <span class="bcs-tamogatoi-tartalom">támogatói tartalom</span> \
                            </span> \
                        </div> \
                    </div> \
                </article>\
            </div> \
            <iframe src="' + av_url + '" style="display:none"></iframe>';

            return retval;
        },
        cimlaprol: function ( key, contentId, contentData, rcr ) {
            var retval = jQuery( '<li />' ).append(
                jQuery( '<a />' ).attr( {
                    href: contentData.url,
                    title: contentData.rovidajanlo
                }).html( contentData.cim )
            );
            if ( parseInt( contentData.korhatar ) > 0 ) {
                retval.addClass( 'korhataros' ).children( 'a' ).prepend(
                    jQuery( '<span />' ).addClass( 'korhatar' ).text( ( parseInt( contentData.korhatar ) == 1 ? 16 : 18 ) + '+' )
                );
            }
            return retval.clone().wrap('<div>').parent().html();
        },
        tc_cikk_lista: function( key, contentId, contentData, rcr, visible) {
            var onepixelimg = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
            var kep_url = contentData.kep;
            var nk_class = '';

            if (typeof contentData.kep == 'undefined') {
                kep_url = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
                nk_class = 'nk';
            }
            //var formattedDate = Highcharts.dateFormat( "%Y. %B %e. %A %H:%M", parseInt( contentData.datum_timestamp ) * 1000 ).toLowerCase();
            var formattedDate = contentData.relativ_datum;
            var rovat = typeof contentData.source !== 'undefined' ? contentData.source : Common.topfolderName;

            var ajanloLikegomb = '';
            if(typeof Common.preview === 'undefined' && !Common.fbStatic ) {
                ajanloLikegomb = jQuery( '<div />' ).addClass( 'likegomb' ).append( visible ? '<fb:like action="recommend" share="false" layout="standard" data-width="393" colorscheme="'+Common.fbskin+'" show_faces="true" href="' + contentData.url + '"></fb:like>' : '');
            }
            if( Common.fbStatic ) {
                ajanloLikegomb = jQuery( '<div class="fb-share" data-action="recommend" data-href="' + contentData.url + '"> ' + contentData.actual_fb_like + ' </div>' );
            }

            var alcim = contentData.alcim == "" ?  "" : '<span class="alcim">'+ contentData.alcim + '</span>';
            var ajanloHtml = jQuery( '<div />' ).addClass( 'cikk_also_ajanlo anyag cikk-lista' )
                                                .attr( 'data-order', (key + 1) )
                                                .attr( 'id', 'r_' + rcr.dataId + '_' + contentId ).append(
                jQuery( '<div />' ).addClass( 'img_wrapper' ) .append(
                    jQuery( '<a />' ).attr( {
                        href: contentData.url
                    } ).addClass( 'kep' ).append(
                        jQuery( '<img />' ).attr( {
                            src: ( jQuery().lazy ? onepixelimg : kep_url ),
                            alt: contentData.cim,
                            'data-original': ( jQuery().lazy ? kep_url : '' )
                        } ).addClass( 'lazy ' + nk_class )
                    )
                ),
                jQuery('<div />').addClass( 'tartalom-container' ).append(
                    jQuery( '<ul />' ).addClass( 'cimkek' ).append(
                        jQuery( '<li />' ).addClass( 'cimke cimke-' + Common.generateSlug( rovat ) ).append( jQuery('<span />').html( rovat ) )
                    ),
                    jQuery( '<h4 />' ).addClass( 'cim' ).append( jQuery( '<a />' )
                                     .attr( {href: contentData.url } )
                                     .html( contentData.cim + alcim )),
                    jQuery( '<p />' ).addClass( 'ajanlo' )
                                     .html( contentData.rovidajanlo ),
                    jQuery( '<div />' ).addClass( 'datum-megosztas' )
                                     .append( ajanloLikegomb )
                                     .append( formattedDate )

                )
            );
            if( visible ) {
                ajanloHtml.first().addClass('visible');
            }

            return ajanloHtml.wrap('<div />').parent().html();
        }
    };
    this.filters = {
        def: function ( rcr ) {
            // Olvasottak vagy már máshol megjelenítettek kiszűrése
            var returnValue = [];
            var t = this, cnt =  skipCount = 0, contentId = null;
            rotaterPool.showIdsByBoxId[rcr.dataId] = [];
            jQuery.each(rcr.listIds, function(key, value) {
                if( !value.id ||
                    contentRotater.inStatArray( value.id,value.ver, false ) ||
                    rotaterPool.showIds.length > 0 && rotaterPool.inShowArray( value.id,10,36 ) ) {
                    return true;
                }
                returnValue.push(value.id);
            });
            return returnValue;
        },
        bcs: function ( rcr ) {
            // Olvasottak vagy már máshol megjelenítettek kiszűrése
            var returnValue = [];
            var t = this, cnt =  skipCount = 0, contentId = null;
            rotaterPool.showIdsByBoxId[rcr.dataId] = [];
            jQuery.each(rcr.listIds, function(key, value) {
                var contentData = rcr.getJsonDataByContentId(value.id);
                if( !value.id ||
                    contentRotater.inStatArray( value.id,value.ver, false ) ||
                    rotaterPool.showIds.length > 0 && rotaterPool.inShowArray( value.id,10,36 ) ||
                    ( contentData.folder_id == 9155 && typeof contentData.nativead_title == 'undefined' )
                ) {
                    return true;
                }
                returnValue.push(value.id);
            });
            return returnValue;
        },
        rovatcimlap_fix: function ( rcr ) {
            // Olvasottak vagy már máshol megjelenítettek kiszűrése, kivéve, ha nem adminból rakták be
            var returnValue = [];
            jQuery.each(rcr.listIds, function(key, value) {
                var contentData = rcr.getJsonDataByContentId( value.id );
                if( !value.id ||
                    contentRotater.inStatArray( value.id,value.ver, false ) && contentData.admin != 1 ||
                    rotaterPool.showIds.length > 0 && rotaterPool.inShowArray( value.id,10,36 ) ) {
                    return true;
                }
                returnValue.push(value.id);
            });
            return returnValue;
        }
    };
    this.slicers = {
        def: function ( rcr ) {
            // Egyszerűen limit és offset alapján
            var returnValue = [];
            if( rcr.showIds.length > rcr.showLimit || rcr.showOffset > 0 ) {
                returnValue = rcr.showIds.slice( rcr.showOffset, rcr.showLimit + rcr.showOffset );
            } else {
                returnValue = rcr.showIds;
            }
            return returnValue;
        },
        image1stAnd5thPlace: function ( rcr ) {
            // Kép az 1. és 5. helyre.
            var withImage = [],
                returnValue = [];
            jQuery.each( rcr.showIds, function( key, value ) {
                var contentData = rcr.getJsonDataByContentId( value );
                if( typeof contentData.kep != 'undefined' &&  ( withImage.length != 1 || contentData.admin != 1 ) ) {
                    withImage.push( value );
                    if( withImage.length == 2 ) {
                        return false;
                    }
                }
            });
            jQuery.each( rcr.showIds, function( key, value ) {
                if( withImage.length && ( !returnValue.length || returnValue.length == ( rcr.showLimit / 2 ) ) ) {
                    t = withImage.shift();
                    returnValue.push( t );
                }
                if( returnValue.indexOf( value ) == -1 && withImage.indexOf( value ) == -1 ) {
                    returnValue.push( value );
                }
            });
            rcr.showIds = returnValue;
            return rcr.slicers.def( rcr );
        },
        image1stPlace: function ( rcr ) {
            // Kép az 1. helyre.
            var returnValue = [];
            jQuery.each( rcr.showIds, function( key, value ) {
                var contentData = rcr.getJsonDataByContentId( value );
                if( typeof contentData.kep != 'undefined' ) {
                    returnValue.push( value );
                    return false;
                }
            });
            jQuery.each( rcr.showIds, function( key, value ) {
                if( returnValue.indexOf( value ) == -1 ) {
                    returnValue.push( value );
                }
            });
            rcr.showIds = returnValue;
            return rcr.slicers.def( rcr );
        },
        imagesFrontMixer: function ( rcr ) {
             // Képek az elejére.
             var withImage = [],
                 returnValue = [];
            var tmpShowIds = [];
            var cnt = 0;
            rcr.showIds = rcr.slicers.imagesFront( rcr );
            var tmpArr = [];
            jQuery.each( rcr.showIds, function( key, value ) {
                if (cnt <= rcr.showLimit) {
                        if ( cnt < 5 ) {
                            if ( cnt == 3 || cnt == 4)
                            {
                                if (typeof rcr.showIdSources[cnt] !== 'undefined')
                                {
                                    contentId = rotaterPool.getFirstUnreadContent(rcr.showIdSources[cnt], rcr.dataId);
                                } else {
                                    contentId = rotaterPool.getFirstUnreadContent('mindekozben_besztof', rcr.dataId);
                                }

                                returnValue.push( contentId );
                                rotaterPool.showIds.push( contentId );
                                rcr.showIdSources.push('mindekozben_besztof');
                                tmpArr.push(value);
                            } else {
                                if (tmpArr.length > 0)
                                {
                                    for (var i = 0; i < tmpArr.length; i++) {
                                        if (rotaterPool.showIdsByBoxId[rcr.dataId].indexOf(tmpArr[i]) == -1)
                                        {
                                            returnValue.push( tmpArr[i] );
                                            rotaterPool.showIdsByBoxId[rcr.dataId].push(tmpArr[i]);
                                            rcr.showIdSources.push(rcr.dataId);
                                            cnt++;
                                        }
                                        if (rotaterPool.showIds.indexOf(tmpArr[i]) == -1) {
                                            rotaterPool.showIds.push( tmpArr[i] );
                                        }
                                    };
                                }
                                tmpArr = [];
                                if (rotaterPool.showIdsByBoxId[rcr.dataId].indexOf(value) == -1)
                                {
                                    returnValue.push( value );
                                    rotaterPool.showIdsByBoxId[rcr.dataId].push(value);
                                    rcr.showIdSources.push(rcr.dataId);
                                }
                                if (rotaterPool.showIds.indexOf(value) == -1) {
                                    rotaterPool.showIds.push( value );
                                }
                            }
                        } else {
                            var check = 1;
                            if (typeof rcr.showIdSources[cnt] !== 'undefined')
                            {
                                if (rcr.showIdSources[cnt] == rcr.dataId)
                                {
                                    check = 2;
                                } else if (rcr.showIdSources[cnt] == 'mindekozben_besztof') {
                                    check = 5;
                                } else {
                                    check = 8;
                                }
                            } else {
                                check = Math.floor((Math.random() * 10) + 1);
                            }
                            if (check >= 1 && check <=4)
                            {
                                if (tmpArr.length > 0)
                                {
                                    for (var i = 0; i < tmpArr.length; i++) {
                                        if (rotaterPool.showIdsByBoxId[rcr.dataId].indexOf(tmpArr[i]) == -1)
                                        {
                                            returnValue.push( tmpArr[i] );
                                            rotaterPool.showIdsByBoxId[rcr.dataId].push(tmpArr[i]);
                                            rcr.showIdSources.push(rcr.dataId);
                                            cnt++;
                                        }
                                        if (rotaterPool.showIds.indexOf(tmpArr[i]) == -1) {
                                            rotaterPool.showIds.push( tmpArr[i] );
                                        }
                                    };
                                }
                                tmpArr = [];
                                if (rotaterPool.showIdsByBoxId[rcr.dataId].indexOf(value) == -1)
                                {
                                    returnValue.push( value );
                                    rotaterPool.showIdsByBoxId[rcr.dataId].push(value);
                                    rcr.showIdSources.push(rcr.dataId);
                                }
                                if (rotaterPool.showIds.indexOf(value) == -1) {
                                    rotaterPool.showIds.push( value );
                                }
                            } else if (check > 4 && check <= 7) {
                                contentId = rotaterPool.getFirstUnreadContent('mindekozben_besztof', rcr.dataId);

                                returnValue.push( contentId );
                                rotaterPool.showIds.push( contentId );
                                rcr.showIdSources.push('mindekozben_besztof');
                                tmpArr.push(value);
                            } else {
                                contentId = rotaterPool.getFirstUnreadContent('cimlap5', rcr.dataId);

                                returnValue.push( contentId );
                                rotaterPool.showIds.push( contentId );
                                rcr.showIdSources.push('cimlap5');
                            }
                        }
                        cnt++;
                } else {
                    return false;
                }
            });
            rcr.showIds = returnValue;
            return rcr.showIds;
        },
        imagesFront: function ( rcr ) {
            // Képek az elejére.
            var withImage = [],
                returnValue = [];

            jQuery.each( rcr.showIds, function( key, value ) {
                var contentData = rcr.getJsonDataByContentId( value );
                if (key < rcr.showLimit) {
                    if( typeof contentData.kep != 'undefined' && ( contentData.admin != 1 ) ) {

                        returnValue.push( value );
                    }
                } else {
                    returnValue.push( value );
                }
            });


            jQuery.each( rcr.showIds, function( key, value ) {
                 if( returnValue.indexOf( value ) == -1 && returnValue.length < rcr.showLimit) {
                    returnValue.push( value );
                 }
            });

            rcr.showIds = returnValue;
            return rcr.showIds;
        }

    };
    this.sorters = {
        def: function ( rcr ) {
            // Alap
            return rcr.showIds;
        },
        random: function ( rcr ) {
            var t, slice_from, slice_to;
            if( !rcr.randomIds.length ) {
                // 10-es tömbökben randomizálunk
                rcr.randomIds = randomizeArrayByZone( rcr.showIds );
            } else {
                rcr.randomIds = arraySegment( rcr.randomIds, rcr.showIds );
            }
            return rcr.randomIds;
        },
        randomAdminPrio: function ( rcr ) {
            // Az adminból beállított contenteket előltartjuk, a prioritásuk sorrendjében
            var returnValue = [];
            if( !rcr.randomIds.length ) {
                // csak oldalbetöltődésenként egyszer
                // Kiszedjük az adminos anyagokat
                jQuery.each( rcr.showIds, function( key, value ) {
                    if( typeof value != 'undefined') {
                        var contentData = rcr.getJsonDataByContentId( value );
                        if( contentData.admin == 1 ) {
                            returnValue.push( value );
                        } else {
                            return false;
                        }
                    }
                });
                // a normál anyagokat randomizáljuk
                rcr.randomIds = rcr.sorters.random( rcr );
                // egyberakjuk az adminos és a kevert sorrendű normál anyagokat
                jQuery.each( rcr.randomIds, function( key, value ) {
                    if( returnValue.indexOf( value ) == -1 ) {
                        returnValue.push( value );
                    }
                });
                rcr.randomIds = returnValue;
            } else {
                rcr.randomIds = arraySegment( rcr.randomIds, rcr.showIds );
            }
            return rcr.randomIds;
        }
    };
    this.imageRenderers = {
        def: function( contentId, contentData ) {
            var doboz = jQuery( '<div />' ).addClass( 'cimlapi_kep' ).hide();
            var doboz_a = jQuery( '<a />' ).attr({
                href: contentData.url,
                title: contentData.cim
            });
            if( typeof contentData.kep !== 'undefined' ) {
                doboz_a.append(
                    jQuery( '<img />' ).attr({
                        src: contentData.kep,
                        alt: contentData.cim
                    })
                );
            } else {
                doboz_a.html( contentData.rovidajanlo );
            }
            doboz.append( doboz_a );
            return doboz.clone().wrap('<div>').parent().html();
        }
    };
    return this;
}
var rotaterPool = {
    timer:null,
    initTimer:null,
    showIds: [],
    showIdsByBoxId: {},
    timerArr: [],
    objArr: [],
    boxidArr:[],
    rotaters:[],
    jsonArr:[],
    allLoaded: false,
    imagesScanned: false,
    numLoaded: 0,
    storageName: 'jsonSave',
    storageSaveTimeName: 'jsonSaveTime',
    autoRenderNr : 0,
    autoRenderOff : false,
    inShowArray: function (id) {
        return rotaterPool.showIds.indexOf(id.toString()) >= 0;
    },
    updateShowIds:function ()
    {
        rotaterPool.showIds = [];
        jQuery.each(rotaterPool.showIdsByBoxId, function(boxId, showIdArr) {
            for (var i = 0; i < showIdArr.length; i++) {
                rotaterPool.showIds.push(showIdArr[i]);
           };
        });
    },
    initJsonLoad: function(no_eventbind) {
        jQuery.each(rotaterPool.boxidArr, function(key, val) {
            if (!rotaterPool.getMainJsonById(val).length)
            {
                var base_url = Common.parsed_url.host + Common.parsed_url.user + 'assets/static/ajanlok/' + val + '.json?' + microtime();
                jQuery.getJSON( base_url, function( data ) {
                    var pushed = false;
                    var tmp = {};
                    tmp.id = val;
                    tmp.data = data;
                    for (var i=0;i<rotaterPool.jsonArr.length;i++)
                    {
                        if (rotaterPool.jsonArr[i].id == val)
                            pushed = true;
                    }
                    if (!pushed)
                    {
                        rotaterPool.jsonArr.push(tmp);
                        rotaterPool.numLoaded++;
                    }
                    if (rotaterPool.numLoaded == rotaterPool.boxidArr.length) {
                        rotaterPool.allLoaded = true;
                    }
                    //rotaterPool.startUpdater();
                });
            }
        });
        rotaterPool.initTimer = setTimeout(function () {rotaterPool.initCheck(no_eventbind);}, 500);
    },
    getFirstUnreadContent:function(dataId, targetDataId) {
        var returnData = 0;
        var jsonData = rotaterPool.getMainJsonById(dataId);
        jQuery.each(jsonData, function(key, value) {
            if(!value.id || contentRotater.inStatArray( value.id,value.verzio, false)  || rotaterPool.showIdsByBoxId[targetDataId].indexOf(value.id) !== -1 ) { // folytassuk a keresést
                return true;
            } else {
                returnData = value.id;
                return false;
            }
        });
        rotaterPool.showIdsByBoxId[targetDataId].push(returnData);
        return returnData;
    },
    getMainJsonById:function(dataId) {
        var retArr = [];

        jQuery.each(rotaterPool.jsonArr, function(key, value) {
            if (dataId == value.id) {
                retArr = value.data;
                return false;
            }
        });
        return retArr;
    },
    startUpdater: function () {
        clearTimeout(rotaterPool.timer);
        contentRotater.data = '';
        contentRotater.__init('updater_init');
        //rotaterPool.showIds = [];

        jQuery.each(this.objArr, function(key, value) {
            if (!value.norender) {
                value.actualizeList();
            }
        });

        rotaterPool.timer = setTimeout(function () {rotaterPool.startUpdater();}, 2000);
    },
    initCheck:function (no_eventbind) {

        if( this.allLoaded ) {
            clearTimeout(this.initTimer);
            startBoxrenderer(no_eventbind);
        } else {
            rotaterPool.initTimer = setTimeout(function () {rotaterPool.initCheck(no_eventbind);}, 500);
        }
    }
};
var contentRotater = {
    mode: 'local', // local, session, cookie (storage mode)
    tmpPushArr:[],
    data: '',
    parsedArr:[],
    parsedIds:[],
    storageName : 'visitedContent',
    maxLifeTime : 432000, // 5 day // default

    __init: function (mode) {
        if( !mode ) {
            mode = 'garbageCollect';
        }
        if ( this.data === '' ) {
            if ( Common.hasLocalStorage() && this.mode != 'cookie') { // storage mode
                if (this.mode == 'local') {
                    this.maxLifeTime = 2592000; // 30d
                    this.data = localStorage.getItem(this.storageName);
                } else { // session
                    this.data = sessionStorage.getItem(this.storageName);
                }
            } else {
                this.maxLifeTime = 612000;// 7d, 2h
                this.mode = 'cookie';
                this.data = this.getCookieStorage(this.storageName);
            }
            if( !this.data ) {
                this.data = '';
            }
        }

        if ( mode == 'garbageCollect' ) {
            this.garbageCollector();
        }
        if ( mode == 'updater_init' ) {
            Common.cookie.__init();
        }
        this.parseData();
        this.pushTmpData();
        this.pushCookieTmpData();
    },
    base_convert: function(number, from_base, to_base) {
            return parseInt(number, from_base || 10).toString(to_base || 10);
    },
    pushTmpData: function () {
        if (this.tmpPushArr.length>0) {
            for (var i=0;i<this.tmpPushArr.length;i++) {
                if (this.tmpPushArr[i].p != '1') {
                    this.pushData(this.tmpPushArr[i].id, this.tmpPushArr[i].ver);
                }
            }
            this.tmpPushArr = [];
        }
    },
    pushCookieTmpData: function () {
        var temp_cookie = Common.cookie.get( 'rotater_import' );
        if( typeof temp_cookie != 'undefined' ) {
            temp_cookie = temp_cookie.split( ';' );
            for ( var i=0; i < temp_cookie.length; i++ ) {
                var t = temp_cookie[i].split( '_' );
                if( t.length == 2 ) {
                    this.pushData( parseInt( t[ 0 ] ), parseInt( t[ 1 ] ) );
                }
            }
            Common.cookie.set( 'rotater_import', '', -1 );
        }
    },
    parseData: function () {
        this.parsedIds = [];
        this.parsedArr = [];
        if (this.data.length>0) {
            var arr = this.data.split(",");
            for (var i=0;i<arr.length;i++) {
                var row = this.extractRowData(arr[i]);
                this.parsedIds.push(this.base_convert(row[1],36,10)  );
                this.parsedArr.push({date:this.base_convert(row[2],36,10),ver:row[3]});
            }
            return;
        } else {
            return [];
        }
    },
    clear: function () {
        this.data = [];
        if (this.mode == 'local') {
            localStorage.setItem(this.storageName, [] );
        } else if (this.mode == 'session'){
            sessionStorage.setItem(this.storageName, [] );
        } else {
            document.cookie = this.storageName + '=; expires=Thu, 01-Jan-70 00:00:01 GMT;';
        }
    },
    getTimestamp: function (str) {
        var d = str.match(/\d+/g);
        return +new Date(d[0], d[1] - 1, d[2], d[3], d[4], d[5]);
    },
    garbageCollector: function(){
        var key = '', rowArr = [], tmpArr = [];
        arr = this.getVisitedArr();
        if (arr.length > 0) {
            for (key in arr) {
                rowArr = this.extractRowData(arr[key]);
                if (rowArr.length == 4) {
                    if ((mktime()-this.base_convert(rowArr[2],36,10)) < this.maxLifeTime) {
                        tmpArr.push(arr[key]);
                    }
                }
            }
            this.setVisitedArr(tmpArr);
        }
    },
    getCookieStorage: function () {
        var i,x,y,cookieArr=document.cookie.split(";");
        for (i=0;i<cookieArr.length;i++) {
            x=cookieArr[i].substr(0,cookieArr[i].indexOf("="));
            y=cookieArr[i].substr(cookieArr[i].indexOf("=")+1);
            x=x.replace(/^\s+|\s+$/g,"");
            if (x == this.storageName) {
                return unescape(y);
            }
        }
        return null;
    },
    setrawcookie: function (name, value, expires, path, domain, secure) {
        if (typeof expires === 'string' && (/^\d+$/).test(expires)) {
            expires = parseInt(expires, 10);
        }

        if (expires instanceof Date) {
            expires = expires.toGMTString();
        } else if (typeof(expires) === 'number') {
            expires = (new Date(expires * 1e3)).toGMTString();
        }

        var r = [name + '=' + value],
            s = {},
            i = '';
        s = {
            expires: expires,
            path: path,
            domain: domain
        };
        for (i in s) {
            if( s.hasOwnProperty( i ) && s[ i ] ) {
                r.push( i + '=' + s[ i ] );
            }
        }
        return secure && r.push('secure'), document.cookie = r.join(";"), true;
    },
    setCookie: function (value) {
        var exdate=new Date();
        exdate.setDate(exdate.getDate() + 1);
        return this.setrawcookie(this.storageName, encodeURIComponent(value), exdate, '/');
    },
    saveLocalStorage: function () {
        localStorage.setItem(this.storageName, this.data );
    },
    saveSessionStorage: function () {
        sessionStorage.setItem(this.storageName, this.data );
    },
    saveCookieStorage: function () {
        this.setCookie(this.data );
    },
    inStatArray: function (id, ver, versionCheck) {
        var key = '', tmp = [];
        if( typeof ver === 'undefined' ) {
            ver = 0;
        }
        if( typeof versionCheck === 'undefined' ) {
            versionCheck = true;
        }

        if (this.parsedIds.length>0) {
            var contentIndex = this.parsedIds.indexOf(id.toString());
            if (contentIndex >= 0) {
                var version = this.parsedArr[contentIndex].ver;
                if (versionCheck) {
                    if (ver>version) {
                        return false;
                    } else {
                        return true;
                    }
                } else {
                    return version;
                }
            }
        }
        return 0;
    },
    extractRowData: function (rowString){
        if (rowString.length>0 && typeof(rowString)=='string') {
            return rowString.split("_");
        } else {
            return [];
        }
    },
    pushData: function(content_id, version) {
        rId = this.base_convert(content_id,10,36);

        tmp = [];
        tmp = this.getVisitedArr();
        oldVersion = this.inStatArray(this.base_convert(rId,36,10),version,false);
        if( oldVersion ) {
            if (oldVersion != version) {
                tmp = this.updateVersion(tmp,rId,version);
            }
        } else {
            tmp.push("c_"+rId+"_"+this.base_convert(mktime (),10,36) +"_"+ parseInt(version));
        }
        this.setVisitedArr(tmp);
        this.saveVisitedString();
    },
    updateVersion: function (arr, content_id, version) {
        if (arr.length > 0) {
            for( var key in arr ) {
                tmp = this.extractRowData(arr[key]);
                if (tmp[1] == content_id) {
                    arr[key] = "c_"+content_id+"_"+this.base_convert(mktime (),10,36) +"_"+ parseInt(version);
                }
            }
        }
        return arr;
    },
    getVisitedArr: function () {
        if ( this.data.length > 0 ) {
            return this.data.split(",");
        } else {
            return [];
        }
    },
    setVisitedArr: function (arr) {
        this.data = arr.join(",");
    },
    saveVisitedString: function() {
        if (this.mode == 'local') {
            this.saveLocalStorage();
        } else if (this.mode == 'session'){
            this.saveSessionStorage();
        } else {
            this.saveCookieStorage();
        }
    }
};

/**
 * TIMEQUIZ
 */
var seconds = 0,
    quizObjects = {},
    quizTimers = {},
    quizSubmit = function( e ) {
        e.preventDefault();
        var data = {};
        jQuery( '#kvizjatek input:checked, #kvizjatek input[type=hidden]' ).each( function() {
            data[ this.name ] = this.value;
        } );
        jQuery( '#kvizjatek #adatok input' ).each( function() {
            data[ this.name ] = this.value;
        } );
        var $form_indapass_id = jQuery( '#kvizjatek #form_indapass_id' );
        data.indapass_id = $form_indapass_id.length && $form_indapass_id.val();
        jQuery.ajax( {
            data: data,
            error: function( e ) {
                jQuery( '#kvizjatek .errorMsg' ).html( e.responseText ).slideDown();
            },
            type: 'POST',
            url: jQuery( '#kvizjatek form' ).attr( 'action' ),
            success: function( r ) {
                if( r.indexOf( '__sessionLost__' ) != -1 ) {
                    if( quizObject.prototype.retries++ > 20 ) {
                        window.location.reload();
                    }
                    setTimeout( window.quizSubmit, 100 );
                    return;
                }
                quizObject.prototype.retries=0;

                if(typeof $('#kvizjatek').data('result-target_id') !== 'undefined') {
                    $('#' + $('#kvizjatek').data('result-target_id')).html(r);
                } else {
                    jQuery( '#kerdoiv, #kvizjatek' ).first().html( r );
                }

                var images = jQuery( r ).find( 'img' ),
                    img_counter = images.length;
                if( !img_counter ) {
                    jQuery( document ).trigger( 'updatelayout' );
                }
                else {
                    images.each( function( k, i ) {
                        if (!this.complete) {
                            jQuery( this ).on( 'load', function() {
                                if( !--img_counter ) {
                                    jQuery( document ).trigger( 'updatelayout' );
                                }
                            } );
                        } else {
                            if( !--img_counter ) {
                                jQuery( document ).trigger( 'updatelayout' );
                            }
                        }
                    } );
                }
                // quick & dirty
                setTimeout( function() {
                    jQuery( window ).scrollTop( jQuery( '#kerdoiv, #kvizjatek' ).offset().top - jQuery( '.m-cf-fejlec' ).outerHeight() );
                }, 10 );
//                jQuery( '#kerdoiv, #kvizjatek' ).first()[0].scrollIntoView();
            }
        } );
    };

jQuery( function() {
    /**
     * Egyes kvizjatekokban a form submit esemenyere van kotve a form ajaxos
     * elkuldese, masokban meg egy button click esemenyere. Itt kezeljuk
     * mindkettot. Mivel a submit nem bubbling esemeny, ezert az updatelayout
     * eventben ujrabindeljuk, ezzel biztositva, hogy overlayben egyszer es
     * csakis egyszer lefut a fuggveny.
     *
     * TODO: jo lenne objektumorientaltabban megirni ezt az egeszet.
     */
    jQuery( '#kvizjatek' ).on( 'submit', quizSubmit );
    jQuery( document ).on( 'updatelayout', function() {
        jQuery( '#kvizjatek' ).off().on( 'submit', quizSubmit );
    } );

    jQuery( document ).on( 'click', '.kviz_container #timekviz_vakterkep', function(e) {
        var $vakterkep = jQuery( '.kviz_container #timekviz_vakterkep' );
        $vakterkep.find('#circle').hide();

        var img_left = $vakterkep.offset().left;
        var x = Math.round( e.pageX - img_left );
        var img_top = $vakterkep.offset().top;
        var y = Math.round( e.pageY - img_top );

        var radius = jQuery("#timekviz_vakterkep_radius").val() / ( jQuery.browser.msie && parseInt( jQuery.browser.version ) === 8 ? 2 : 1  );

        $vakterkep.find('#circle').css('width',radius*2)
                                  .css('height',radius*2)
                                  .css('border-radius',radius+"px")
                                  .css({'left': (x - radius), 'top':(y - radius)})
                                  .show();

        $("<img/>").attr("src", $('#timekviz_vakterkep img').attr("src")).load(function() {
            var pic_real_width = this.width;
            var pic_real_height = this.height;
            var ratio = pic_real_width / $('#timekviz_vakterkep img').width();
            jQuery( '#timekviz_vakterkep_imageX' ).val( x * ratio );
            jQuery( '#timekviz_vakterkep_imageY' ).val( y * ratio );
        });

    });

    jQuery( document ).on( 'click', '#kvizjatek #submit input[type=button]', quizSubmit
    ).on( 'click', '.timekviz_tovabb', function( e ) {
        e.preventDefault();
        var id = this.id.split( '_' ).pop();
        var $this = jQuery( this );
        if( $this.hasClass( 'first' ) ) {
            var container = $this.parents( '.kviz_container.timekviz_container' );
            id = container.data( 'id' );
            var sec = container.data( 'sec' );
            if( id && !( id in quizObjects ) ) { // id in quizObjects vizsgalat gondoskodik arrol, hogy egy kviz ne indulhasson el ketszer, ha az olvaso klikkszpemeli az indit gombot
                quizObjects[ id ] = new quizObject( id );
                quizTimers[ id ] = sec;
                quizObjects[ id ].start( id );
            }
        }
        else {
            quizObjects[ id ].submitQuestion();
        }
    } ).on( 'click', '.timekviz_showhidden', function( e ) {
        e.preventDefault();
        showHiddenQuizQuestions();
    } ).on( 'click', '.errorMsg a', function( e ) {
        e.preventDefault();
        document.location.href = Common.url;
    } ).on( 'click', '#submit.megyekviz input[type=submit]', function( e ) {
        var errorMsg = [];
        var $adatok = jQuery( '#adatok' );
        $adatok.find( 'select' ).each( function() {
            if( !this.value ) {
                errorMsg.push( element.data( 'error' ) );
            }
        } );
        if( errorMsg.length ) {
            $adatok.find( '.errorMsg' ).html( errorMsg.join( '<br />' ) ).slideDown( function() {
                jQuery( document ).trigger( 'updatelayout' );
            } );
            e.preventDefault();
        }
    } );
} );

function quizObject( id ) {
    this.qid = id;
}
quizObject.prototype = {
    processing: {},
    noAutostart: false,
    qid: null,
    retries: 0,
    runner: 0,
    sumTime: 0,
    start: function( id ) {
        this.qid = id;
        var t = this;
        if( !( t.qid in quizTimers ) ) {
            return;
        }
        var data = {};
        jQuery( '#timeQuizContainer_' + this.qid ).find( 'input[type=hidden],input:checked' ).each( function() {
            data[ this.name ] = this.value;
        } );
        jQuery.ajax( {
            data: data,
            error: function( e ) {
                jQuery( '#timeQuizContainer_' + t.qid ).find( '.errorMsg' ).html( e.responseText ).slideDown( function() {
                    jQuery( document ).trigger( 'updatelayout' );
                } );
            },
            method: 'POST',
            success: function( r ) {
                if( r.indexOf( '__sessionLost__' ) != -1 ) {
                    if( quizObject.prototype.retries++ > 20 ) {
                        window.location.reload();
                    }
                    quizObject.prototype.start( t.qid );
                    return;
                }
                quizObject.prototype.retries = 0;
                jQuery( '#kvizjatek_zarthelyi-' + t.qid ).html( r );
                jQuery( document ).trigger( 'updatelayout' );
                var container = jQuery( '#timeQuizContainer_' + t.qid ),
                    id = container.data( 'id' ),
                    sec = parseInt( container.data( 'sec' ) );
                    quizObject.prototype.sumTime = new Date().getTime();
                if( id ) {
                    quizObjects[ id ] = new quizObject( id );
                    quizTimers[ id ] = sec;
                    t.initTimer();

                }
            },
            url: jQuery( '#timeQuizContainer_' + t.qid ).find( 'form' ).attr( 'action' )
        } );
    },
    stopTask: function () {
        quizObject.prototype.runner = clearInterval( quizObject.prototype.runner );
    },
    initTimer: function() {
        var obj = this;
        if( quizObject.prototype.runner ) {
            return;
        }
        quizObject.prototype.sumTime = new Date().getTime();

        quizObject.prototype.runner = setInterval( function() {
            var $timeQuizContainer_ = jQuery( '#timeQuizContainer_' + obj.qid );
            var kerdestipus = $timeQuizContainer_.data( 'kerdestipus' );
            if (quizObject.prototype.noAutostart === true) {
                if ( kerdestipus == 2 || kerdestipus == 5 ) {
                    jQuery('#question').hide();
                }
                return;
            }
            var id = obj.qid;
            if( obj.processing[ id ] ) {
                quizObject.prototype.stopTask();
                return false;
            }
            var span = $timeQuizContainer_.find( 'span.num' );
            if( !span.length ) {
                quizObject.prototype.stopTask();
                return;
            }
            //obj.initTimer();
            var newValue = quizTimers[ obj.qid ];
            newValue = parseFloat(newValue) - 0.1;
            newValueFloat = newValue.toFixed(1);
            newValue = newValue.toFixed(0);
            quizTimers[ obj.qid ] = newValueFloat;
            span.text( newValue );
            if( newValueFloat <= 5 ) {
                if( !span.hasClass( 'alert' ) ) {
                    span.addClass( 'alert' );
                }
                span.fadeOut( 500, function() {
                    span.show();
                    span.fadeOut( 500, function() {
                        span.show();
                    } );
                } );
            }
            jQuery( document ).trigger( 'updatelayout' );
            if( newValueFloat <= 0 ) {
                obj.stopTask();
                obj.submitQuestion();
            }
        }, 100 );
    },
    resetBlinkMapPositions: function() {

        jQuery('.kviz_container .imageholder').quickEach( function() {
            if ( this.siblings( '.unselectable' ).length ) {

                var actPic = this.find( 'img' );
                var actPicWrapper =  this;
                var $actPicWrapper =  jQuery( actPicWrapper );
                $actPicWrapper.closest( '.kep' ).css( 'position', 'relative' );
                $("<img/>").attr("src", actPic.attr("src")).load(function() {
                    var pic_real_width = this.width;
                    var ratio = pic_real_width / actPic.width();

                    var negyzet = $actPicWrapper.next();
                    if ( !negyzet.attr( 'data-orig-top' )) {
                        negyzet.attr( 'data-orig-top', parseInt( negyzet.css( 'top' ) ) );
                        negyzet.attr( 'data-orig-left', parseInt( negyzet.css( 'left' ) ) );
                        negyzet.attr( 'data-orig-width', parseInt( negyzet.css( 'width' ) ) );
                        negyzet.attr( 'data-orig-height', parseInt( negyzet.css( 'height' ) ) );
                    }
                    negyzet.css('top', negyzet.attr('data-orig-top') / ratio );
                    negyzet.css('left', negyzet.attr('data-orig-left') / ratio );
                    negyzet.css('width', negyzet.attr('data-orig-width') / ratio );
                    negyzet.css('height', negyzet.attr('data-orig-height') / ratio );

                    var iksz = $actPicWrapper.next().next();
                    if ( !iksz.attr( 'data-orig-top' )) {
                        iksz.attr( 'data-orig-top', parseInt( iksz.css( 'top' ) )+30 );
                        iksz.attr( 'data-orig-left', parseInt( iksz.css( 'left' ) )+30 );
                    }
                    iksz.css('top', (iksz.attr('data-orig-top') / ratio)-30 );
                    iksz.css('left', (iksz.attr('data-orig-left') / ratio)-30 );


                });

            }
        });
    },
    submitQuestion: function() {
        var t = this;
        if( this[ t.qid ]  ) {
            return false;
        }
        var $timeQuizContainer = jQuery( '#timeQuizContainer_' + this.qid );
        $timeQuizContainer.find( '.timekviz_tovabb' ).addClass( 'disabled' ).find( 'span' ).text( 'Küldés...' );
        this.processing[ t.qid ] = true;
        quizObject.prototype.stopTask();

        var data = {};
        var question_time = new Date().getTime();

        data.question_time = parseFloat((question_time - t.sumTime) / 1000).toFixed(2);

        $timeQuizContainer.filter('.timekviz_container' ).find( 'input[type=hidden],input:checked' ).each( function() {
            data[ this.name ] = this.value;
        } );
        jQuery.ajax( {
            data: data,
            error: function( e ) {
                jQuery( '#timeQuizContainer_' + t.qid ).find( '.errorMsg' ).html( e.responseText ).show();
                jQuery( document ).trigger( 'updatelayout' );
            },
            method: 'POST',
            success: function( r ) {
                if( r.indexOf( '__sessionLost__' ) !== -1 ) {
                    if( quizObject.prototype.retries++ > 20 ) {
                        window.location.reload();
                    }
                    setTimeout( quizObject.prototype.submitQuestion, 100 );
                    return;
                }
                quizObject.prototype.retries = 0;
                jQuery( '#kvizjatek_zarthelyi-' + t.qid ).html( r );

                if ( jQuery('.kviz_container .eredmeny').length ) {

                    t.resetBlinkMapPositions();
                    jQuery(window).resize(function() {
                        t.resetBlinkMapPositions();
                    });
                }

                jQuery( document ).trigger( 'updatelayout' );

                var top = jQuery( '#timeQuizContainer_' + t.qid ).offset().top;
                if( jQuery( '.fixed-header' ).length ) {
                    top -= jQuery( '.fixed-header' ).outerHeight( true );
                }
                jQuery( 'html,body' ).animate( { scrollTop: top }, 300 );

                t.processing[ t.qid ] = false;
                quizTimers[ t.qid ] = parseInt( jQuery( '#timeQuizContainer_' + t.qid ).data( 'sec' ) );
                t.initTimer();
            },
            url: $timeQuizContainer.find( 'form' ).attr( 'action' )
        } );
    }
};
function startQuiz( id ) {
    quizObjects[ id ].start( id );
}

function showHiddenQuizQuestions()
{
    if( typeof quizObject.prototype.kvizMedia !== 'undefined' ) quizObject.prototype.kvizMedia.reembed();
    jQuery('#hint_container').hide();
    jQuery('#showanswers').hide();
    jQuery('#question').show();
    jQuery('#timekviz_answers_hidden').show();
    jQuery('.timekviz_tovabb').show();
    jQuery('.media_hint').hide();
    quizObject.prototype.noAutostart = false;

}
/**
 * BeforeAfter plugin
 * @author frivalszkyp@mail.index.hu
 */
( function( $ ) {
    var currentTarget;
    var currentTargetBefore;
    var currentTargetHandle;
    var pressed = false;
    var container_x = 0;
    var width = 0;
    var before_width = 0;
    var handle_x = 0;
    var handle_start_pos = 0;
    var start_x = 0;
    var bound = false;
    var rAFid = 0;
    var duration = 300;
    var started = 0;
    var debounce = 0;
    /**
     * Kiszamolja az elmozdulas celpoziciojat
     * Kiszamolja, mekkoranak kell lennie a before kepnek ill. hol kell lennie
     * a handlernek. Minden koordinatat meg a mousedown kiszamol, hogy itt mar
     * csak matekozni kelljen, es ne kelljen a DOM-ot pollozni meg repaintelni.
     * Igy a mousemove event handler kelloen gyorsan le tud futni.
     * @param  {Object} e event via jQuery
     */
    function calcPos( e ) {
        before_width = Math.max( Math.min(
                ( e.pageX ? e.pageX :
                 ( e.changedTouches ? e.changedTouches[ 0 ].pageX :
                   e.originalEvent.touches[0].pageX ) ) - container_x,
                width ),
            0 );
        handle_x = Math.round( before_width - handle_start_pos );
    }
    /**
     * Beallitja a koordinataszamolgatashoz szukseges valtozokat. Elinditja az
     * animacios folyamatot.
     * @param  {Object} e event via jQuery
     */
    function handleMoveStart( e ) {
        if( jQuery( e.target ).hasClass( 'beforeafter_zoom' ) ) {
            return;
        }
        cAF( rAFid );
        e.preventDefault();
        var $this = jQuery( this );
        currentTarget = $this;
        currentTarget.addClass( 'active' );
        currentTargetBefore = currentTarget.find( '.before' );
        currentTargetHandle = currentTarget.find( '.drag-wrapper' );
        container_x = currentTarget.offset().left;
        width = currentTarget.find( '.after' ).width();
        handle_start_pos = width / 2;
        if( $this.hasClass( 'startbefore' ) ) {
            handle_start_pos = width;
        } else if( $this.hasClass( 'startafter' ) ) {
            handle_start_pos = 0;
        }
        start_x = currentTargetBefore.width();
        started = Date.now();
        pressed = true;
        calcPos( e );
        rAFid = rAF( update );
    }
    function resize() {
        $( '.before-after' ).quickEach( function() {
            var t = this;
            t.find( 'img' ).attr('style', '').width( t.parent().width() );
        } );
    }
    /**
     * Kiszamolja a mozgas koordinatait
     * @param  {Object} e event via jQuery
     */
    function handleMove( e ) {
        if( pressed ) {
            e.preventDefault();
            calcPos( e );
        }
    }
    /**
     * Befejezi a mozgatas muveletet
     * @param  {Object} e event via jQuery
     */
    function handleMoveEnd( e ) {
        if( pressed ) {
            e.preventDefault();
            pressed = false;
        }
    }
    /**
     * Animationframe muveletek
     *
     * Rekurzivan hivogatjuk a requestAnimationFrame-et, fuggetlenitve a touch/mouse
     * eventtol, igy a move event feldolgozasa gyorsabb, valamint a frame-ek
     * timeline-ja is onallo. A touchmove-nak 200ms alatt kell lezajlania,
     * kulonben androidon cancelezodik. Az animationframe-ben az elmozdulast ugy
     * szamoljuk ki, hogy a kiindulopontbol a vegpontba a duration valtozo
     * erteke (300ms) alatt jusson el az animacio, igy az sokkal szebben nez ki.
     *
     * ld. http://www.html5rocks.com/en/tutorials/speed/animations/
     * ld. http://coding.smashingmagazine.com/2013/03/04/animating-web-gonna-need-bigger-api/
     *
     * @param  {float} time  az animationframe idopontja
     */
    function update( time ) {
        var animTime = time - started;
        // ha meghaladtuk az animacio idejet, akkor odaugrunk a mozgatast is befejezzuk
        if( animTime >= duration ) {
            currentTargetBefore.css( 'width', before_width + 'px' );
            currentTargetHandle.css( props.transform, 'translateX(' + handle_x + 'px)' );
            // ha meg mindig tart a touch, akkor folytatjuk az animacios frame-ek hivasat,
            // hogy ha ismet megmozditja az ujjat a user, akkor folytatodjon az animacio
            if( pressed ) {
                rAFid = rAF( update );
            } else {
                finish();
            }
        } else {
            // ezzel a keplettel biztositjuk, hogy a duration ido alatt fusson le az animacio
            var position = start_x + ( animTime / duration * ( before_width - start_x ) );
            // kiprobaltam, hogy width helyett itt is translateX-szel toljuk el a
            // divet, es negativ iranyba benne a kepet (mintha allna), de kisebb lett a frame rate
            currentTargetBefore.css( 'width', position + 'px' );
            currentTargetHandle.css( props.transform, 'translateX(' + ( position - handle_start_pos ) + 'px)' );
            // mindaddig ujra kell kerni a frame-et, amig van touch event, es amig nem zajlott le az animacio
            if( position != before_width || pressed ) {
                rAFid = rAF( update );
            } else {
                finish();
            }
        }
    }
    /**
     * Animacio befejezese
     *
     * Ha mar egy ujj sem er a kepernyohoz, es az animacio is befejezodott,
     * ez lefut.
     */
    function finish() {
        currentTarget.removeClass( 'active' );
        currentTarget = currentTargetBefore = currentTargetHandle = null;
        started = rAFid = start_x = handle_x = before_width = width = container_x = 0;
    }
    function build_overlay( e ) {
        e.preventDefault();
        var t = $( this );
        var cont = t.parents( '.before-after' );
        var extra_class = cont.hasClass( 'startbefore' ) ? ' startbefore' : ( cont.hasClass( 'startafter' ) ? ' startafter' : '' );
        var data = {
                after: t.data( 'after' ),
                before: t.data( 'before' )
            };
        var overlay;
        var overlay_after;
        var aligner;
        if( data.after && data.before ) {
            var overlay = crel( 'div', { 'id': 'beforeafter_overlay', 'class': 'transition' },
                crel( 'div', { 'class': 'close' } ),
                aligner = crel( 'div', { 'class': 'aligner' },
                    crel( 'div', { 'class': 'before-after' + extra_class },
                        crel( 'div', { 'class': 'dragbar' },
                            crel( 'div', { 'class': 'beforebar transition medium' } ),
                            crel( 'div', { 'class': 'indicator transition medium' },
                                 crel( 'div', { 'class': 'pin' } )
                            )
                        ),
                        crel( 'div', { 'class': 'before' },
                            crel( 'img', { 'alt': '', 'src': data-before } )
                        ),
                        overlay_after = crel( 'div', { 'class': 'after' },
                            crel( 'img', { 'alt': '', 'src': data-before } )
                        )
                    )
                )
            );
            $( overlay_after ).on( 'load', function() {
                $( '#beforeafter_overlay .aligner' ).css( 'margin-top', ( -jQuery( this ).outerHeight() / 2 ) + 'px' );
            } );
            $( aligner ).on( 'click', function( e ) {
                var t = jQuery( e.target );
                if( t.hasClass( 'aligner' ) ) {
                    jQuery( '#beforeafter_overlay .close' ).trigger( 'click' );
                }
            } );
            var $body = $( 'body' );
            $body.prepend( overlay );
            data = eval( data );
            $body.addClass( 'beforeafter_overlay' );
            setTimeout( function() {
                overlay.toggleClass( 'visible' );
            }, 1 );
        }
        else {
            $( '#beforeafter_overlay' ).toggleClass( 'visible' );
            $( 'body' ).removeClass( 'beforeafter_overlay' );
            setTimeout( function() {
                $( '#beforeafter_overlay' ).remove();
            }, 201 );
        }
    }
    function bind() {
        if( bound ) {
            return;
        }
        var cikktorzs = '';
        // a leheto legbelso dom elemre bindoljuk a leheto legtobb eventet
        // fontos, hogy a touchend/mouseup es move muveletek lezajlodhatnak
        // ezeken a dom elemeken kivul is
        cikktorzs = $( '.cikk-torzs, .pp-list' );
        if( !cikktorzs.length ) {
            cikktorzs = $( '#szoveg' );
        }
        if( !cikktorzs.length ) {
            cikktorzs = $( '#content' );
        };
        if( !cikktorzs.length ) {
            cikktorzs = $( document );
        }
        cikktorzs.on( 'mousedown touchstart', '.before-after', handleMoveStart );
        $( document ).on( 'mousemove touchmove', handleMove )
                     .on( 'mouseup touchend', handleMoveEnd )
                     .on( 'touchcancel', handleMoveEnd )
                     .on( 'click', '.beforeafter_zoom, #beforeafter_overlay .close', build_overlay )
                     .on( 'keydown', 'body.beforeafter_overlay', function( e ) {
            var key = e.charCode || e.keyCode;
            if( key == 27 ) {
                e.preventDefault();
                $( '#beforeafter_overlay .close' ).trigger( 'click' );
            }
        } );
        $( window ).on( 'resize', function() {
            clearTimeout( debounce );
            debounce = setTimeout( resize, 200 );
        } );
        resize();
        bound = true;
    }
    function init() {
        var $beforeafter = $( '.before-after' );
        if( $beforeafter.length ) {
            bind();
            $beforeafter.each( function() {
                $( 'drag-wrapper' );
            } );
        }
    }

    $(document).on('korhatarremoved', function (){
        //setTimeout( resize, 100);
        resize();
        if ( jQuery().lazy && $( 'body' ).hasClass( 'pepe' ) ) {
            $( 'img.lazy' ).filter( '[data-original]:visible' ).lazy( {
                threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'beforelazy', removeClassOnLoad: true
            } );
            $( 'iframe.lazy' ).filter( '[data-original]:visible' ).lazy( {
                threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'iframe-lazy-placeholder icon-embed', removeClassOnLoad: true
            } );
            setTimeout( function() {
                $( window ).trigger( 'scroll' );
            }, 1024 );
        }
        Common.fixIndaIframes();
    });

    $( init );
} )( jQuery );

// infografika overlayes megjelenitese
( function( $ ) {
    window.infographic = {
        __init: function() {
            jQuery( document ).on( 'click',
                                   '.szerkfotoimage .kep.infographic a, .szerkfotoimage .kep.infographic img',
                                   function( e ) {
                e.preventDefault();
                var il_src;
                var grapic_style = 'max-width:95%';
                var $this = jQuery( this );
                if( $this.parents( '.szerkfotoimage' ).hasClass( 'realwidth' ) ) {
                    grapic_style = '';
                }
                if( $this.parent( 'a' ).length ) {
                    il_src = $this.parent( 'a' ).attr( 'href' );
                } else {
                    il_src = $this.attr( 'src' ).replace( '_wm.', '_o.' );
                }
                document.location.hash = $this.parents( '.miniapp' ).attr( 'id' );
                infographic.overlay = jQuery( '<div/>' ).attr( 'id', 'infographic_overlay' ).addClass( 'transition' ).on( 'click', function( e ) {
                    e.preventDefault();
                    jQuery( 'body' ).removeClass( 'infographic_overlay' );
                    setTimeout( function() {
                        document.location.hash = '';
                        jQuery( '#infographic_overlay' ).remove();
                        jQuery( document ).scrollTop( -parseInt( jQuery( 'body' ).css( 'top' ) ) );
                        jQuery( 'body' ).css( 'top', '0' );
                    }, 201 );
                } ).append(
                    jQuery( '<div/>' ).addClass( 'close' ),
                    infographic.grapic = jQuery( '<img />' ).attr( {
                        alt: '',
                        src: il_src,
                        style: grapic_style
                    } ).on( 'error', function() {
                        if( this.src.indexOf( '_o.' ) !== -1 ) {
                            this.src = this.src.replace( '_o.', '_wm.' );
                        }
                    } ).on( 'load', function() {
                        if( !grapic_style.length && infographic.overlay[ 0 ].offsetWidth > infographic.overlay[ 0 ].scrollWidth ) {
                            infographic.overlay.find( '.like' ).css( 'bottom', '0' );
                        }
                    } ),
                    jQuery( '<div/>' ).addClass( 'like' ).html( '<fb:like action="' + ( jQuery( '#fb_like' ).attr( 'action' ) == 'recommend' ? 'recommend' : 'like' ) + '" layout="button_count" show_faces="true" href="' + document.location.href + '"></fb:like>' )
                );
                jQuery( 'body' ).css( 'top', -jQuery( document ).scrollTop() + 'px' ).prepend( infographic.overlay ).addClass( 'infographic_overlay' );
                if( !grapic_style.length ) {
                    infographic.overlay.find( '.like' ).css( 'bottom', '16px' );
                }
                if( !e.isTrigger && typeof FB !== 'undefined') {
                    FB.XFBML.parse();
                }
            } ).on( 'keydown', 'body.infographic_overlay', function( e ) {
                var key = e.keyCode || e.charCode;
                if( key == 27 ) {
                    jQuery( '#infographic_overlay' ).trigger( 'click' );
                }
            } ).on( 'url_parsed', function() {
                if( Common.parsed_url.hash && Common.parsed_url.hash.indexOf( '#szerkfoto_image_' ) !== -1 ) {
                    jQuery( Common.parsed_url.hash + ' img' ).trigger( 'click' );
                }
            } );
        }
    };
    infographic.__init();
} )( jQuery );

var Sysnotif = (function( $ ) {

    jQuery( window ).on( 'load', init );
    var passportConfig;
    var notifs;
    var hasLocalStorage;
    var storageName = 'closedNotifs';
    var closedNotifs;
    var fixedNotif = false;

    function init() {
        notifs =  ( typeof sysnoti_json !== 'undefined' ) ? jQuery.parseJSON( sysnoti_json ) : false;
        passportConfig = ( typeof __passportHeader_config !== 'undefined' ) ? __passportHeader_config : false ;
        if ( notifs === false || passportConfig === false ) {
            return;
        }
        hasLocalStorage = Common.hasLocalStorage();
        if ( hasLocalStorage ) {
            var closed = localStorage.getItem( storageName );
            closedNotifs = ( closed !== null ) ? closed : '';
            hasLocalStorage = true;
        } else {
            closedNotifs = '';
            hasLocalStorage = false;
        }
        render();
    }

    function render() {
        for ( var i = 0; i < notifs.length; i++ ) {
            if ( closedNotifs.indexOf( 'sysnotif_' +  notifs[ i ].id ) > -1 ) {
                continue;
            }
            if ( notifs[ i ].checkPassportState == 0 ||
                 notifs[ i ].checkPassportState == 1 && passportConfig.loggedIn == true ||
                 notifs[ i ].checkPassportState == 2 && passportConfig.loggedIn == false )
            {
                jQuery( notifs[ i ].selector ).prepend( notifs[ i ].text );
                if ( notifs[ i ].template == 'tapado' ) {
                    fixedNotif = jQuery( '.rendszeruzenet-container.fixed' );
                }
            }
        }
        var $container = jQuery( '.rendszeruzenet-container' );
        $container.on( 'click', 'a[class="rendszeruzenet-close"]', function( e ) {
            var $this = jQuery( this );
            closedNotifs += $this.parents( '.rendszeruzenet-container' ).attr( 'id' ) + ";";
            $this.parents( '.rendszeruzenet-container' ).remove();
            localStorage.setItem( storageName, closedNotifs );
            Analytics.add( 'send', {
                hitType: 'event',
                eventCategory: 'rendszeruzenet',
                eventAction: 'close',
                eventLabel: $this.parents( '.rendszeruzenet-container' ).attr( 'id' )
            } );
            e.preventDefault();
        } );
        $container.on( 'click', 'a[class!="rendszeruzenet-close"]', function( e ) {
            Analytics.add( 'send', {
                hitType: 'event',
                eventCategory: 'rendszeruzenet',
                eventAction: 'link',
                eventLabel: jQuery( this ).attr('href')
            } );
        } );
    }

    return {
        hasFixedNotif : function() {
            return hasFixedNotif;
        },
        getNotifs : function() {
            return notifs;
        },
        repositionFixedNotif : function( event ) {
            if ( fixedNotif !== false ) {
                if ( event.data.visible && Common.dom.window.width() > 700 ) {
                    fixedNotif.css( 'top', 36 + jQuery( '.cikk-navigation.cloned.follow' ).outerHeight() + 'px' );
                } else {
                    fixedNotif.attr( 'style', '' );
                }
            }
        },
        reset : function() {
            localStorage.setItem( storageName, '' );
            jQuery( '.rendszeruzenet-container' ).show();
        }
    };

})( jQuery );

//18+-os cikkeknél iframe újratöltése
( function( $ ) {
 $( document ).on( 'korhatarremoved', function (){
        $.each( $( 'iframe' ), function( index , iframe ) {
            var $iframe = $( iframe );
            $iframe.attr( 'src', $iframe.attr( 'src' ) );
        });
    });
} )( jQuery );

var NotABannerEngine = (function($) {
    var pool = {};
    function create( not_a_banner, fakeId ) {
        return jQuery( '<div />' ).attr( {
            id: fakeId
        } ).css( 'text-align', 'center' ).append(
            jQuery( '<a />' ).append(
                jQuery( '<img />' ).attr( {
                    src: not_a_banner.src
                } ).on( 'load', imgshow )
            ).attr( {
                href: "#" + generateId()
            } ).on( 'click', function( e ) {
                e.preventDefault();
                Analytics.add( 'send', {
                    hitType: 'event',
                    eventCategory: 'adblock_banner',
                    eventAction: 'ct',
                    eventLabel: not_a_banner.type,
                    eventValue: not_a_banner.id,
                    nonInteraction: true
                } );
                window.open( not_a_banner.ct );
            } )
        );
    }
    function generateId() {
        var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
            text = possible.charAt(Math.floor(Math.random() * possible.length - 10));
        for( var i=0; i < 8; i++ )
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        return text;
    }
    function imgshow() {
        var $this = jQuery( this );
        if( $this.is( ':visible' ) ) {
            var zoneid = $this.parents( 'div' ).attr( 'id' );
            Analytics.add( 'send', {
                hitType: 'event',
                eventCategory: 'adblock_banner',
                eventAction: 'av',
                eventLabel: pool[ zoneid ].type,
                eventValue: pool[ zoneid ].id,
                nonInteraction: true
            } );
            if( typeof CimlapMindekozben !== 'undefined' ) {
                CimlapMindekozben.setHeight();
            }
        }
    }
    function init() {
        if( typeof window.goAdverticum3 !== 'object' ) {
            show();
        }
    }
    function show() {
        var definitely_not_a_banner,
            targetzone;
        for( var i in pool ) {
            definitely_not_a_banner = create( pool[ i ], i );
            targetzone = jQuery( '#zone' + pool[ i ].targetzone );
            if( targetzone.length ) {
                if( targetzone.parents( '.microsite,.microsite_dummy,.adblokk,.reklam' ).length ) {
                    targetzone = targetzone.parents( '.microsite,.microsite_dummy,.adblokk,.reklam' );
                }
                definitely_not_a_banner.replaceAll( targetzone );
            }
        }
    }
    jQuery( window ).on( 'load', init );
    return {
        register: function( targetzone, ct, src, type, id ) {
            pool[ generateId() ] = {
                targetzone: targetzone,
                ct: ct,
                src: src,
                type: type,
                id: id
            };
        }
    };
})( jQuery );

//Static FB
( function( $ ) {
    $( document ).on( 'click', '.fb-share:not(".fb-share-rendered")', function (){
        /* Ha preview akkor nem rendereljük ki kattintásra sem. */
        if(typeof Common.preview !== 'undefined') { return false; }
        var $this = $(this);
        var recommend = ( $this.data().action.length > 0 ) ? 'action="recommend"' : '';
        $this.html('<fb:like id="fb_like" '+ recommend +' layout="button_count" data-colorscheme="' + Common.fbskin + '" show_faces="false" data-href="' + $this.data().href + '" data-></fb:like>').addClass("fb-share-rendered");
        if( window.FB && window.FB.XFBML ) {
            window.FB.XFBML.parse();
        }
    });
} )( jQuery );

var mobileChangeConfirmText = function()
{
    var siteString, text = {}, lang = "hu", domain = window.location.hostname.split(".").slice(-2).join(".");

    switch (domain)
    {
        case "velvet.hu":
            siteString = "a Velvetet";
        break;
        case "sportgeza.hu":
            siteString = "a Sportgézát";
        break;
        case "totalcar.hu":
            siteString = "a Totalcart";
        break;
        case "totalbike.hu":
            siteString = "a Totalbike-ot";
        break;
        case "travelo.hu":
            siteString = "a Travelót";
        break;
        case "divany.hu":
            siteString = "a Díványt";
        break;
        case "totalcarmagazine.com":
            siteString = "Totalcar Magazine";
            lang = "en";
        break;
        default:
            siteString = "az Indexet";
    }

    text.hu =
        "Ezzel mobilnézetbe teszi " + siteString + ", ami telefonon nagyon jó," +
        " de tableten talán jobban jár a teljes változattal. Próbálja ki bátran," +
        " itt a lap legalján bármikor visszaválthat.";

    text.en =
        "With this button you change " + siteString + " into mobile view, which looks fine on a" +
        " mobile phone, but on tablets normal desktop view should be your preference." +
        " Give it a try, you can always switch back at the bottom of this page.";

    return text[lang];
};

/*
    Copyright (C) 2012 Kory Nunn

    Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

    This code is not formatted for readability, but rather run-speed and to assist compilers.

    However, the code's intention should be transparent.

    *** IE SUPPORT ***

    If you require this library to work in IE7, add the following after declaring crel.

    var testDiv = document.createElement('div'),
        testLabel = document.createElement('label');

    testDiv.setAttribute('class', 'a');
    testDiv['className'] !== 'a' ? crel.attrMap['class'] = 'className':undefined;
    testDiv.setAttribute('name','a');
    testDiv['name'] !== 'a' ? crel.attrMap['name'] = function(element, value){
        element.id = value;
    }:undefined;


    testLabel.setAttribute('for', 'a');
    testLabel['htmlFor'] !== 'a' ? crel.attrMap['for'] = 'htmlFor':undefined;
*/
(function (root, factory) {
    if (typeof exports === 'object') {
        module.exports = factory();
    } else if (typeof define === 'function' && define.amd) {
        define(factory);
    } else {
        root.crel = factory();
    }
}(this, function () {
    // based on http://stackoverflow.com/questions/384286/javascript-isdom-how-do-you-check-if-a-javascript-object-is-a-dom-object
    var isNode = typeof Node === 'function' ?
        function (object) {
            return object instanceof Node;
        } :
        function (object) {
            return object &&
                typeof object === 'object' &&
                typeof object.nodeType === 'number' &&
                typeof object.nodeName === 'string';
        };
    function crel(){
        var document = window.document,
            args = arguments, //Note: assigned to a variable to assist compilers. Saves about 40 bytes in closure compiler. Has negligable effect on performance.
            element = document.createElement(args[0]),
            child,
            settings = args[1],
            childIndex = 2,
            argumentsLength = args.length,
            attributeMap = crel.attrMap;

        // shortcut
        if(argumentsLength === 1){
            return element;
        }

        if(typeof settings !== 'object' || isNode(settings)) {
            --childIndex;
            settings = null;
        }

        // shortcut if there is only one child that is a string
        if((argumentsLength - childIndex) === 1 && typeof args[childIndex] === 'string' && element.textContent !== undefined){
            element.textContent = args[childIndex];
        }else{
            for(; childIndex < argumentsLength; ++childIndex){
                child = args[childIndex];

                if(child === null){
                    continue;
                }

                if(!isNode(child)){
                    child = document.createTextNode(child);
                }

                element.appendChild(child);
            }
        }

        for(var key in settings){
            if(!attributeMap[key]){
                element.setAttribute(key, settings[key]);
            }else{
                var attr = crel.attrMap[key];
                if(typeof attr === 'function'){
                    attr(element, settings[key]);
                }else{
                    element.setAttribute(attr, settings[key]);
                }
            }
        }

        return element;
    }

    // Used for mapping one kind of attribute to the supported version of that in bad browsers.
    // String referenced so that compilers maintain the property name.
    crel.attrMap = {};

    // String referenced so that compilers maintain the property name.
    crel.isNode = isNode;

    return crel;
}));

// crel IE compatibility
var testDiv = document.createElement('div'),
    testLabel = document.createElement('label');
testDiv.setAttribute('class', 'a');
if( testDiv.className !== 'a' ) {
    crel.attrMap[ 'class' ] = 'className';
}
testDiv.setAttribute('name','a');
if( testDiv.name !== 'a' ) {
    crel.attrMap.name = function(element, value){
        element.id = value;
    };
}
testLabel.setAttribute('for', 'a');
if( testLabel.htmlFor !== 'a' ) {
    crel.attrMap[ 'for' ] = 'htmlFor';
}

/********************
    SWIPER mobilon (Indexen: negyzetes, mozaik, kisero-medialepedo-blokk, medialepedo-blokk)
********************/
var SwiperBlock = function( config ) {
    this.id = config.id;
    this.$container = config.container;

    this.defaultHTML = this.$container.html();
    this.articles = this.$container.find('article');

    this.swiper = null;

    $( window ).on( 'load resize orientationchange' , $.proxy( this.setBlock, this ) );
};

SwiperBlock.prototype.setBlock = function( e ) {
    var windowWidth = $( window ).width();
    if( windowWidth <= 700 ) {

        if( this.swiper == null ) {
            this.buildSwiperHTML( windowWidth );

            this.swiper = new Swiper( '.' + this.id , {
                mode: 'horizontal',
                resizeReInit: true,
                autoResize: true,
                slidesPerView: 1.1,
                calculateHeight: true,
                pagination: '.'+this.id+'-pagination',
                roundLengths: true
            });
        }

    } else {
        this.swiper = null;
        this.$container.removeClass( 'slider-on' );
        this.$container.html( this.defaultHTML );
        this.$container.removeAttr( "style" );
    }
};

SwiperBlock.prototype.buildSwiperHTML = function( windowWidth ) {
    this.$container.addClass( 'slider-on' );
    this.articles.addClass( 'swiper-slide' );
    this.$container.html( this.articles );

    this.$container.find( 'article' ).wrapAll( '<div class="swiper-wrapper" />' );
    this.$container.find( '.swiper-wrapper' ).wrap( '<div class="'+ this.id + ' swiper-container" />' );
    this.$container.append( '<div class="' + this.id + '-pagination swiper-pagination" />' );
};

;(function ($) {
    var coverDebounce;
    $( window ).on( 'resize', function() {
        clearTimeout( coverDebounce );
        coverDebounce = setTimeout( setCoverPhotoScrollbar, 200 );
    });
    setCoverPhotoScrollbar();
    function setCoverPhotoScrollbar() {
        var cikkCoverSzoveg = $( ".cikk-cover-v1-szoveg" );
        if( cikkCoverSzoveg.length > 0 ) {
            var layout = typeof Page == 'undefined' ? '' : Page.getLayout();
            if( layout == 'phone' ) {
                cikkCoverSzoveg.customScrollbar("remove");
                var content = cikkCoverSzoveg.find( ".overview" ).html();
                if( content ) {
                    cikkCoverSzoveg.html( content );
                }
            } else {
                var szovegHeight = 0;
                // megallapitjuk a szoveg magassagat, mert attol fugg hogy kell-e scrollbar:
                if( cikkCoverSzoveg.data( 'scrollable' ) ) {
                    szovegHeight = cikkCoverSzoveg.data( 'scrollable' ).$viewPort.find( '.overview' ).height();
                } else {
                    szovegHeight = cikkCoverSzoveg.height();
                }
                if( szovegHeight > $( '.cikk-cover-v1' ).height() - 32 ) {
                    if( !cikkCoverSzoveg.data( 'scrollable' ) ) {
                        // nem szabad egynel tobbszor inicializalni:
                        cikkCoverSzoveg.customScrollbar({
                            skin: 'default-skin',
                            updateOnWindowResize: true,
                            hScroll: false
                        });
                    }
                } else {
                    // ha kifer a szoveg akkor nem kell a scrollbar:
                    cikkCoverSzoveg.customScrollbar( 'remove' );
                }
            }
        }
    }
})(jQuery);
/* rovat oldalon lenyíló menü */
( function( $ ) {
 $( document ).on( 'click','.alrovat-navi-dropdown',function (){
        if( $(this).hasClass('open') ) {
            $(this).removeClass('open');
        } else {
            $(this).addClass('open');
        }
    });
} )( jQuery );

/* Index.hu UI dropdown event listener. */
jQuery('[data-js-dropdown="toggle"]').on('click', function(e) {
    e.preventDefault();
    $(this).dropdown();
});
var newsletterSubscriber = {
     bindRequest: function( dataObj, onSuccessFunction) {
        $.ajax({
            type: 'POST',
            url: Common.parsed_url.host + Common.parsed_url.user + "?op=nlsubscribe",
            async: true,
            dataType: "json",
            data: dataObj,
            success: function(result){
                onSuccessFunction(result)
            }
        });
     }
};

if( !window.LazyGoa ) {
    window.LazyGoa  = (function() {

        var enterViewportEventHandler = function() {
            //Ez az if ideiglenes futás után hasznos lesz:
//            if ( !this.watchItem.dataset.lazy ) {
//                return;
//            }
            //Ezt a feltételt majd át kell majd írni az ideiglenes futás után, hogy figyelje, hogy a dataset.lazy === '1'-e.
            if ( this.watchItem.dataset.lazy !== "2" ) {
                this.watchItem.dataset.lazy = 2;
                this.watchItem.id = "zone" + this.watchItem.dataset.zone;
                var zoneId = this.watchItem.dataset.zone;
                var jQ = window.goAdverticum3.getjQuery();
                var zoneParent = this.watchItem.parentNode;
                jQ(this.watchItem).goa(zoneId, {}, function(d) {
                    if ( d[0] && d[0].zone ) {
                        var zoneElement = document.querySelector('#zone'+d[0].zone);
                        if ( zoneElement && zoneElement.childElementCount && zoneElement.parentNode ) {
                            var label = zoneElement.parentNode.classList.contains( 'medium-rectangle-anyag' ) ? 'ad-label-top' : 'ad-label';
                            zoneElement.parentNode.classList.add(label);
                        }
                    } else {
                        zoneParent.style.display = "none";
                    }

                });

            }
        };

        return {
            lazyZones : [],
            init: function() {
                if( !window.goAdverticum3 || !document.querySelectorAll || !window.scrollMonitor ) {
                    console.log( 'No goa3 or querySelectorAll or scrollMonitor' );
                    return;
                }
                lazyZones = document.querySelectorAll('div[data-zone="4127697"], div[data-zone="1898290"], .cross-site-programmatic-zones > div[data-zone]');
                for( var i = 0; i < lazyZones.length; i++ ) {
                    var elementWatcher = scrollMonitor.create( lazyZones[i], window.innerHeight );
                    lazyZones[i].classList.remove('goAdverticum');
                    elementWatcher.on( "enterViewport", enterViewportEventHandler );
                }
            }
        }
    })();

    $(document).ready(function() {
         LazyGoa.init();
    });
}
