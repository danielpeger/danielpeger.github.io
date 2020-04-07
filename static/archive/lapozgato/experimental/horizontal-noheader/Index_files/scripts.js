var Page = (function() {
    var dom = {
            body: $( 'body' ),
            document: $( document ),
            window: $( window )
        };
    var startWindowWidth = $( window ).width();
    this.__init = function() {
        dom.body = $( 'body' );
        this.bind.__general();
        var classes = dom.body[ 0 ].className.split( ' ' ),
            allowed = [ 'cimlap', 'rovat', 'cikk' ],
            document_type = '';
        for( var i = 0; i < classes.length; i++ ) {
            if( typeof this.bind[ classes[ i ] ] === 'function' ) {
                this.bind[ classes[ i ] ]();
            }
            if( allowed.indexOf( classes[ i ] ) !== -1 ) {
                document_type = classes[ i ];
                if( $( '.custom_navi' ).hasClass( 'blog' ) ) {
                    if( classes[ i ] == 'rovat' ) {
                        document_type = 'blogcimlap';
                    }
                    else if( classes[ i ] == 'cikk' ) {
                        document_type = 'blogpost';
                    }
                }
                this.document_type = document_type;
            }
        }

        if( dom.body.hasClass( 'h24ora' ) && typeof $().chosen === 'function' ) {
            $( '.chosen-select' ).chosen( {
                disable_search: true,
                width: "100%"
            } );
        }

        $( window ).load( function() {
            var body = $( 'body' );
            var isnagykep = body.hasClass( 'rovat_nagykep' );
            if ( body.hasClass( 'rovat' ) || body.hasClass( 'rovat_mindekozben' ) || body.hasClass( 'rovat_aktak' ) || isnagykep ) {
                jQuery( 'img.lazy' ).filter( '[data-original]:visible' ).lazy( {
                    threshold: ( isnagykep ? 1100 : 800 ), attribute: 'data-original', bind: 'event', removeClass: 'beforelazy', removeClassOnLoad: true
                } );
            }
            jQuery( 'iframe.lazy' ).filter( '[data-original]:visible' ).lazy( {
                threshold: 950, attribute: 'data-original', bind: 'event', removeClass: 'iframe-lazy-placeholder icon-embed', removeClassOnLoad: true
            } );
        } );

    };
    this.reloadAds = function() {
        $( ( dom.body.hasClass( 'cimlap' ) ? '.main ' : '' ) + '.goAdverticum' ).empty();
        window.goAdverticum3 && window.goAdverticum3.initZones();
    };
    this.doScrollToTag = function( tag ) {
        var i2link_wrapper = $( '.i2-' + tag ).closest( 'div[class^="sziget"]' );
        if( i2link_wrapper.length ) {
            var topest_highlighted_element = i2link_wrapper.offset().top - 10;
            $( '.hasab' ).each( function() {
                var all_highlight_element = $( this ).find( '.i2-' + tag );
                if( all_highlight_element.length ) {
                    var ahm_top_position = $( all_highlight_element ).first().closest( 'div[class^="sziget"]' ).offset().top - 10;
                    if( ahm_top_position < topest_highlighted_element ) {
                        topest_highlighted_element = ahm_top_position;
                    }
                }
            } );
            i2link_wrapper.addClass( 'rapid_highlighted_cards' );
            $( 'html, body' ).animate( { scrollTop: topest_highlighted_element }, 350, function() {
                setTimeout( function() {
                    i2link_wrapper.addClass( 'rapid_highlighted_cards_back_white' );
                }, 100 );
            } );
        }
    };
    this.social_image_count = 0;
    this.scrollToSalesTag = function( sales_tag ) {
        $( '#social_wrapper .kep img' ).each( function( key, index ) {
            if( !this.complete ) {
                ++Page.social_image_count;
                $( this ).on( 'load', function() {
                    if( !--Page.social_image_count ) {
                        Page.doScrollToTag( sales_tag );
                    }
                } );
            }
        } );
        if( !Page.social_image_count ) {
            Page.doScrollToTag( sales_tag );
        }
    };
    this.getLayout = function() {
        var watcher = $( '.layout_watcher').filter(':visible' );
        var layout = 'desktop';
        if( watcher.length ) {
            layout = watcher.attr( 'class' ).replace( 'layout_watcher', '' ).trim();
        }
        return layout;
    };
    this.triggerShare = function( gatype, gaevent, ctid, url, position ) {
        if( typeof url === 'undefined' ) {
            url = typeof Overlay !== 'undefined' ? document.location.href : Common.parsed_url.full_path;
        }
        var fieldsObject = {
            hitType: 'social',
            socialNetwork: gatype,
            socialAction: gaevent,
            socialTarget: url
        };
        if( position ) {
            fieldsObject['dimension7'] = position;
        }
        Analytics.add( 'send', fieldsObject );
    };
    this.renderFlipsideVersion = function() {
        $( '[class*=blokk][class*=hajtas-felett][class*=vezeto]' ).first().attr( 'id', 'hajtasfelett-container' );
        $('#hajtasfelett-container img.cikkep').quickEach( function() {
            this.attr('src',this.attr('data-original'));
            this.removeClass('lazy');
        } );
    };
    this.bind = {
        __general: function() {
            // adblock detektalas
            //ga( 'send', 'event', 'adblock', typeof window.goAdverticum3 !== 'undefined' ? 'nincs' : 'van', { nonInteraction: 1 } );

            $( '.index2.container .blokk a, .cimlap .rovat_mindekozben .hasab-1 a' ).each( function() {
                var url;
                var href = $( this ).attr( 'href' );
                var query_str = href.split( '?' )[ 1 ];
                if( !query_str || dom.document.width() < 1024 ) {
                    return;
                }
                var splittedQS = query_str.split( '&' );
                //ezt clickre
                $.each( splittedQS, function( key, vlu ) {
                    var parts = vlu.split( '=' );
                    if( parts[ 0 ] === 'url' ||
                        parts[ 0 ] === 'index_mindekozben_cikklink'
                       ) {
                        url = decodeURIComponent( parts[ 1 ] );
                    }
                } );
                if( url.match( /()\.blog\.hu\/.+/g ) ) {
                    if (typeof Common.cookie.get('olvasobarat') === 'undefined' || Common.cookie.get('olvasobarat') === 'true') {
                        $(this).attr('href', Common.parsed_url.host.replace('index.hu','dex.hu') + Common.parsed_url.user + 'x.php?id=inxinx2&url=' + encodeURIComponent( Common.parsed_url.host + Common.parsed_url.user + 'index2/#bloghu/' + url.replace( /http:\/\/|\.blog\.hu/g, '' )));
                    }
                }
            } );

            // ident cookie
            if( typeof cookieImageUrl !== 'undefined' ) {
                if( cookieImageUrl.length ) {
                    $.getScript( cookieImageUrl );
                }
            }

            // JSON-os ajánlók
            if( typeof Common.contentRotater_inited === 'undefined' ) {
                Common.contentRotater_inited = 1;
                contentRotater.__init();
            }
            set_jsonrotater();

            // fixed header index specifikus bindingjai
            dom.document.on( 'click', '#icon-hamburger', function() {
                if( $( this ).hasClass( 'active' ) ) {
                    var layout = Page.getLayout();
                    var target = '199';
                    if( layout === 'desktop' ) {
                        target = '196';
                    }
                    else {
                        if( layout === 'phone' ) {
                            target = '201';
                        }
                    }
                    $.ajax( {
                        url: 'http://ad.adverticum.net/t/?z=2766' + target + '&g=2761002&b=276100000&h=[LOCATION]&p=2',
                        dataType: 'jsonp'
                    } );
                }
            } ).on( 'click', '#icon-villam', function() {
                if( $( this ).hasClass( 'active' ) ) {
                    Mindekozben.load();
                }
            } ).on( 'mouseenter', 'a.email', function() {
                // emailek cserelese a botok miatt
                this.href = this.href.replace( /NEMSPA_M./g, "" );
                $( this ).attr( 'title', this.href.replace( 'mailto:', '' ) );
            } ).on( 'mouseleave', '.email[href*=mailto]', function() {
                this.href = this.href.replace( /@/g, "@NEMSPA_M." );
            } ).on('click', '.modositas-datuma-gomb', function() {
                var _this = $( this );
                _this.toggleClass('aktiv');
            }).on('click', '.vb2014-mobil-nyito-gomb', function() {
                var $this = $( this );
                var meccsek = $this.parent().find( '.meccsek' );
                var height = 0;
                if( !$this.hasClass('opened') ) {
                    currentHeight = meccsek.height();
                    height = meccsek.css('height', 'auto').height();
                    meccsek.height( currentHeight );
                } else {
                    height = currentHeight;
                }

                meccsek.animate({
                    'height': height
                });

                $this.toggleClass( 'opened' );
                //
            }).on( 'click', '.index-comment-box', function( e, params ) {
                if(typeof Comment != 'undefined') {
                    if( !$( 'body' ).hasClass( 'cikk' ) ) {
                        var url = $( this ).parents('.megoszt' ).find( '.fb-share' ).data( 'href' ) + '?cp=1#comments';
                        window.location.href = url;
                    } else {
                        $('html,body').animate({
                        scrollTop: $( '.comments-button' ).offset().top-20},
                        'fast');
                        Comment.setCurrentPage( null, true );
                    }

                }
            }).on( 'click', '.megosztas-gomb', function( e, params ) {
                e.preventDefault();
                var t = $( this );
                var trigger_list = $( '.megosztas-doboz' );
                var key = trigger_list.index( t.next( '.megosztas-doboz' ) );
                trigger_list.each( function( index ) {
                    var share = $( this );
                    if( index !== key && share.prev().is( ':visible' ) ) {
                        share.hide();
                    }
                } );
                t.next( '.megosztas-doboz' ).toggle();
            } ).on( 'click', '.index-social-box li a, .share-dropdown a', function( e ) {
                var t = $( this );
                var href = t.attr( 'href' );
                if( Common.dom.window.width() > 700 && href.indexOf( 'mailto:' ) !== 0 ) {
                    e.preventDefault();
                    window.open( href, '', 'width=500,height=475' );
                }
                // mérés analyticsba:
                var socialNetwork = t.parent().attr('class');
                if(socialNetwork) {
                    socialNetwork = socialNetwork.split(' ')[0];
                    var position;
                    if(t.parents('.cikk-top-box').length) {
                        position = 'top';
                    } else {
                        position = 'bottom';
                    }
                    Page.triggerShare(socialNetwork, 'share', undefined, undefined, position);
                }
            } ).on( 'click', '#hamburgermenu-dropdown .menu > li > a', function( e ) {
                if( ['portrait-tablet', 'landscape-tablet'].indexOf( Page.getLayout() ) !== -1 ) {
                    e.preventDefault();
                }
            } ).on( 'click', '#blogok-dropdown-btn', function( e ) {
                e.preventDefault();
                $( '#blogok-dropdown' ).toggleClass( 'active' );
            } ).on( 'click', '#social-dropdown-btn', function( e ) {
                e.preventDefault();
                $( '#social-dropdown' ).toggleClass( 'active' );
            } );

            //dom.window.on( 'load', function() { //IPAD-en nem futott le ios8-on
            if (jQuery().lazy) {
                $( '#icon-hamburger')
                    .off('click.lazyload')
                    .on('click.lazyload', function () {
                        var $this = $(this);
                        if ($this.hasClass('inactive') ||
                            (!$this.hasClass('active') && !$this.hasClass('inactive'))) {
                            //$('#hamburgermenu-dropdown ul.menu ul.navi_feed').scroll(); //IPAD-en nem futott le ios8-on
                            $( '.hamburgermenu-dropdown .menu > li' ).first().find('.navi_feed img').quickEach( function() {
                                this.attr( 'src', this.data( 'original' ) );
                            });
                            $this.off('click.lazyload');
                        }
                    });
                $( '.hamburgermenu-dropdown .menu > li' ).on('hover click touchstart', function(){
                    //$( this ).find('.navi_feed').scroll(); //IPAD-en nem futott le ios8-on
                    $( this ).find('.navi_feed img').quickEach( function() {
                        this.attr( 'src', this.data( 'original' ) );
                    });
                });
            }

            dom.window.on( 'orientationchange', function(){
                var layout = Page.getLayout();
                if( layout != 'desktop' ) {
                    $( '.meccsek' ).removeAttr('style');
                    $( '.vb2014-mobil-nyito-gomb' ).removeClass( 'opened' );
                }
            }).on( 'resize', function(){
                var layout = Page.getLayout();
                if( dom.window.width() > 700 && layout != 'desktop' ) {
                    $( '.meccsek' ).removeAttr('style');
                    $( '.vb2014-mobil-nyito-gomb' ).removeClass( 'opened' );
                }
            });

            //podcast reszponziv
            if ( $( '.miniapp.podcast object' ).length ) {
                $( window ).on( 'load resize orientationchange', function() {
                    $( '.miniapp.podcast object' ).each( function() {
                        var t = $( this );
                        t.attr( 'width', t.parent().width() );
                    })
                } );
            }

            // jCarousel bindeles
            $( 'ul.carousel' ).each( function() {
                var t = $( this );
                t.jcarousel( {
                    animation: 'fast',
                    buttonNextHTML: t.data( 'buttonnext' ) ? t.data( 'buttonnext' ) : '<div></div>',
                    buttonPrevHTML: t.data( 'buttonprev' ) ? t.data( 'buttonprev' ) : '<div></div>',
                    scroll: t.data( 'scroll' ),
                    wrap: t.data( 'wrap' )
                } );
            } );
        },
        dosszie: function() {
            this.rovat();
        },
        rovat: function() {
            dom.document.on( 'click', '.rovat .search-form-btn', function( e ) {
                e.preventDefault();
                var t = $( this );
                t.toggleClass( 'opened' );
                t.parent().next( '.dropdown-hir24-search' ).toggle();
            } );

            if( $( 'body' ).hasClass( 'rovat_mobil' ) ) {
                var nav = $('.rovat_mobil .nav-links');
                var navHTML = nav.html();
                var layout = Page.getLayout();

                if( layout == 'phone' ) {
                    setMobileActiveMenu();
                }

                dom.window.on( 'orientationchange', function(){
                    mobileResize();
                }).on( 'resize', function(){
                    mobileResize();
                });

                function setMobileActiveMenu() {
                    var current = nav.find('li a.active').parent();
                    current.remove();
                    current = nav.prepend( current ).find( 'li a' ).first();
                    current.off( 'click' );

                    current.on( 'click', function( e ) {
                        e.preventDefault();
                        nav.find('li a').not('.active').parent().toggle();
                    } );
                }

                function mobileResize() {
                    if( dom.window.width() > 700 ) {
                        nav.html( navHTML ).show();
                    } else {
                        setMobileActiveMenu();
                    }
                }
            }

        },
        cikk: function() {
            /**
             * feature #1987
             * Csokker template
             * ertekeles resz klikk mukodese
             */

            /* also td, csak input klikk */
            $('.szavazas .radio input[type="radio"]').on('click', function() {
                var self       = $(this);
                var index      = self.parent().index();
                var td_class   = 'szavazas-hatter';
                var ertekek_td = self.parent().parent().prev().children('td');
                // -------------
                ertekek_td.removeClass(td_class);
                ertekek_td.eq(index).addClass(td_class);
            });

            /* also td klikk, amiben input van, de nem inputra kattintottak */
            $('.szavazas .radio td').on('click', function() {
                var self       = $(this);
                var index      = self.index();
                var td_class   = 'szavazas-hatter';
                var ertekek_td = self.parent().prev().children('td');
                // -------------
                ertekek_td.removeClass(td_class);
                ertekek_td.eq(index).addClass(td_class);
                self.children('input[type="radio"]').attr('checked', 'checked');
            });

            /* also td hover megoldas */
            $(".szavazas .radio").on("mouseenter", "td", function() {
                var self        = $(this);
                var index       = self.index();
                var td_class    = 'szavazas-hatter';
                var radio_class = 'szavazas-radio-hatter';
                var ertekek_td  = self.parent().prev().children('td');
                // -------------
                self.addClass(radio_class);
                ertekek_td.eq(index).addClass(td_class);
            }).on("mouseleave", "td", function() {
                var self        = $(this);
                var index       = self.index();
                var td_class    = 'szavazas-hatter';
                var radio_class = 'szavazas-radio-hatter';
                var ertekek_td  = self.parent().prev().children('td');
                // -------------
                self.removeClass(radio_class);
                // ha be van pipalva mar, akkor rajta marad a felso szin
                if (self.children('input[type="radio"]').attr('checked') !== 'checked') {
                    ertekek_td.eq(index).removeClass(td_class);
                }
            });

            $( window ).on( 'load', function() {
                // Facebook like/unklike event kezelese
                if (typeof FB != "undefined") {
                    FB.Event.subscribe('edge.create', function (r, el) {
                        var position = $(el).parents('.cikk-top-box').length ? 'top' : 'bottom';
                        Page.triggerShare('facebook', $('.fb_like, #fb_like').attr('action') === 'recommend' ? 'recommend' : 'like', 'fblike', r, position);
                    });
                    FB.Event.subscribe('edge.remove', function (r, el) {
                        var position = $(el).parents('.cikk-top-box').length ? 'top' : 'bottom';
                        Page.triggerShare('facebook', 'unlike', 'fbunlike', r, position);
                    });
                }
            });
            // rendezheto tablazatok inicializalasa
            SortTable.__init();
            // event bind-olasok
            dom.document.off('click.cikk_tartalom_linkek').on( 'click.cikk_tartalom_linkek', 'a[id*="hyperlink_"], .cikk-cimkek a.cimke.cimke-rovat-light, .kapcsolodo-anyagok a, .elozmenyek, .elozmenyek a, .utozmanyok a', function() {
                var t = $( this );
                var action = 'link';
                var toggleThis = t.children( '.pre.multi, .fresh.multi' );
                if ( t.hasClass( 'elozmenyek' ) ) {
                    if ( toggleThis.css( 'height' ) == '20px' ) {
                        toggleThis.css( 'height', 'auto' );
                    } else {
                        toggleThis.css( 'height', '40px' );
                    }
                    return;
                }
                if( t.parents( '.elozmenyek' ).length ) {
                    action = 'elo';
                }
                else if( t.parents( '.utozmanyok' ).length ) {
                    action = 'uto';
                }
                else if( t.parents( '.kapcsolodo-anyagok' ).length ) {
                    action = 'kapcs';
                }
                else if( t.hasClass( 'cimke' ) ) {
                    action = 'cimke';
                }
                window.Common.sendCt( 'cikk_' + action + '_' + Common.topfolder, t.attr('href'));
            } ).on( 'click', '.lapozo a, .cikk-navigation div a', function() {
                var t = $( this );
                var label = 'fixed';
                if( t.parents( '.lapozo' ).length ) {
                    label = 'aside';
                }
                else {
                    if( t.parents( '.follow' ).length ) {
                        label = 'scrolled';
                    }
                }
                var cfg = {
                    hitType: 'event',
                    eventCategory: 'dupla_ajanlo',
                    eventAction: t.parents( '.prev-cikk' ).length || t.hasClass( 'lapozo-bal' ) ? 'bal' : 'jobb',
                    eventLabel: label
                };
                Analytics.add( 'send', cfg ).add( 'send', cfg, 'secondary' );
            } ).on( 'click', '.rovat_mindekozben .bom_container a', function() {
                var cfg = {
                    hitType: 'event',
                    eventCategory: 'mindekozben',
                    eventAction: 'bestof'
                };
                Analytics.add( 'send', cfg );
                if( Common.ga_secondary ) {
                    Analytics.add( 'send', cfg, 'secondary' );
                }
            } ).on( 'submit', '.vote_monster_form', function( e ) {
                // szavazogep kezelo
                e.preventDefault();
                var t = $( this ),
                    container = t.parents( '.miniapp.vote' ),
                    id = container.attr( 'id' ),
                    option = [],
                    checked = t.find( ':checked' );
                if( !checked.length ) {
                    return;
                }
                container.addClass( 'transition szavaz' );
                t.find( ':checked' ).each( function() {
                    option.push( $( this ).val() );
                } );
                $.ajax( {
                    data: {
                        noauth: t.find( '[name=noauth]' ).val(),
                        op: 'postmini',
                        IS_AJAX_REQUEST: 'true',
                        method: 'castvote',
                        mininame: id,
                        option: option.join( '|' ),
                        token: t.find( '[name=token]' ).val()
                    },
                    success: function( r ) {
                        var text = r;
                        if( t.hasClass( 'monster_hidden_form' ) ) {
                            text = 'Köszönjük, hogy szavazott!';
                        }
                        container.removeClass( 'szavaz' ).html( text );
                    },
                    url: t.attr( 'action' )
                } );
            } ).on( 'click', '.kapcsolodo-anyagok .tovabb', function( e ) {
                /*
                 * kapcsolodo anyagok, utozmanyok legorditese
                 */
                if( e.target.tagName === 'A' ) {
                    return;
                }
                var $this = $(this);
                if( $this.hasClass( 'kapcsolodo-anyag-lenyitva' ) ) {
                    $this.removeClass( 'kapcsolodo-anyag-lenyitva' );
                    var box = $( '.kapcsolodo-anyagok .second-box' );
                    box.height( box.height()-box.find( '.list' ).outerHeight() );
                } else {
                    $this.addClass( 'kapcsolodo-anyag-lenyitva' );
                    var box = $( '.kapcsolodo-anyagok .second-box' );
                    box.height( box.find( '.list' ).outerHeight() );
                }

            } );
            $( '.miniapp.szerkfotoimage .full-width' ).each( function() {
                var t = $( this ).parent();
                if( t.hasClass( 'szerkfotoimage' ) ) {
                    t.addClass( 'full-width' );
                }
            } );
            if( typeof OlxKerdoiv != "undefined" ) {
                OlxKerdoiv.__init();
            }
            $( '.szoveg_spec_container .szoveg_close a' ).addClass( 'nubutton' );
            $( window ).on( 'load', function() {
                if( typeof passportHeader != 'undefined' && typeof passportHeader.noti != 'undefined' ) {
                    passportHeader.noti.registerOnLoadHandler(function () {
                        passportHeader.noti.setNotificationStatusToReadByURL(Common.parsed_url.full_path);
                    });
                }
            } );
        },
        nagykep: function() {
        }
    };
    return this;
} )();
$( function() {
    Page.__init();
    //jqttooltips.__init();
    // rotater
    boxRotater.rotate();
} );

var same = Math.round( Math.random() * 10000000 ),
    scrolltimer = 0,
    indafoto_speed = 4,
    theTop = 255,
    sticky;
var boxRotater = {
    rotate: function() {
        $( 'div.box_rotate_container' ).each( function() {
            var rotateContainer = $( this );
            var id = rotateContainer.attr( 'id' );
            if( typeof boxRotater[ id ] === 'undefined' ) {
                return;
            }
            $( 'div[id=' + boxRotater[ id ][ boxRotater.array_rand( boxRotater[ id ], id ) ] + ']' ).css( 'display', 'block' );
        } );
    },
    array_rand : function (input, id) {
        if( typeof input === 'undefined' ) {
            return null;
        }
        if( id === 'rotate_ongo_ctravel_travelo' ) {
            return Math.round( Math.random() * 100 ) < 80 ? 0 : 1;
        } else {
            return Math.floor( Math.random() * input.length );
        }
    }
};
// headerben rovatnavi kezelo
var Navi = {
    loadFeed: function() {
        if( Page.getLayout() == 'phone' ) {
            return;
        }
        $.ajax( {
            url: Common.parsed_url.host + Common.parsed_url.user + 'assets/static/navi_feed.html?v=' + Math.round( ( new Date() ).getTime() / 300000 ) * 300,
            success: function( r ) {
                var items = r.split( '<next>' );
                $( '#hamburgermenu-dropdown ul.navi_feed' ).each( function( i ) {
                    if( i == 0 ) {
                        items[ i ] = items[ i ].replace( 'http://galeria.index.hu/static/images/lightyear/pixel.png', $( 'img', items[ i ] ).data( 'original' ) ) ;
                    }
                    $( this ).html( items[ i ] );
                } );
                setTimeout( Navi.loadFeed, 300000 );
            },
            error: function() {
                setTimeout( Navi.loadFeed, 30000 );
            }
        } );
    }
};
// sorbarendezheto tablazatok handlere
var SortTable = {
    __init: function() {
        this.dom.tables = $( 'table.itabla.sortable' );
        for( var i = 0; i < this.dom.tables.length; i++ ) {
            this.createSortLink( i );
            this.gatherData( i );
        }
    },
    cleanText: function( text ) {
        return text.trim().toLowerCase().replace( /á/g, 'a' ).replace( /é/g, 'e' ).replace( /í/g, 'i' ).replace( /ó|ö|ő/g, 'o' ).replace( /ú|ü|ű/g, 'u' );
    },
    createSortLink: function( id ) {
        var table = $( this.dom.tables[ id ] ),
            table_head = table.find( 'thead tr' );
        if( !table_head.length ) {
            table_head = table.find( 'tbody tr' ).first();
            if( !table_head.length ) {
                table_head = table.find( 'tr' ).first();
                table_head.remove();
                table.find( 'tr' ).wrapAll( $( '<tbody></tbody>' ) );
                table.prepend( $( '<thead></thead>' ).append( table_head ) );
            }
            else {
                table_head.remove();
                table.prepend( $( '<thead></thead>' ).append( table_head ) );
            }
            if( !table_head.length ) {
                return false;
            }
        }
        table_head.find( 'td' ).each( function( k, i ) {
            var cell = $( this ),
                text = cell.html().trim().replace( /&nbsp;/gi, '' );
            cell.empty();
            if( text !== '' ) {
                cell.append(
                    $( '<a></a>' ).attr( 'href', '#' ).css( { paddingLeft: '10px' } ).text( text ).click( function( e ) {
                        e.preventDefault();
                        var link = $( this ),
                            is_sorted = link.hasClass( 'sorted' );
                        SortTable.sortBy( k, id );
                        $( 'a.sorted' ).each( function( k, i ) {
                            $( this ).removeClass( 'sorted' );
                        } );
                        $( 'a.rsorted' ).each( function( k, i ) {
                            $( this ).removeClass( 'rsorted' );
                        } );
                        link.addClass( ( is_sorted ? 'r' : '' ) + 'sorted' );
                    } )
                );
            }
        } );
    },
    dataTypes: [],
    dom: {
        tables: []
    },
    gatherData: function( id ) {
        var table = [];
        $( this.dom.tables[ id ] ).find( 'tbody tr' ).each( function( k, i ) {
            var row = [],
                is_numeric = false;
            if( !SortTable.dataTypes[ id ] ) {
                SortTable.dataTypes[ id ] = [];
            }
            $( this ).find( 'td' ).each( function( k, i ) {
                var text = $( this ).html().trim();
                if( !SortTable.dataTypes[ id ][ k ] ) {
                    SortTable.dataTypes[ id ][ k ] = text.replace( /(\s|\.)/g, '' ).match( /^(-\d+|\d+)/gi ) !== null;
                }
                row.push( text );
                if( !SortTable.dataTypes[ id ][ k ] ) {
                    row.push( SortTable.cleanText( $( this ).text() ) );
                }
                else {
                    text = text.replace( /\s|\&nbsp;/g, '' ).match( /^-\d+\.\d+|\d+\.\d+|-\d+|\d+/gi );
                    row.push( text === null ? 0 : parseFloat( text[ 0 ] ) );
                }
            } );
            table.push( row );
        } );
        this.rawData.push( table );
    },
    rawData: [],
    replaceTable: function( id ) {
        var tbody = $( this.dom.tables[ id ] ).find( 'tbody' );
        tbody.empty();
        for( var i = 0; i < this.rawData[ id ].length; i++ ) {
            var tr = $( '<tr></tr>' );
            for( var j = 0; j < this.rawData[ id ][ i ].length / 2; j++ ) {
                tr.append(
                    $( '<td></td>' ).html( this.rawData[ id ][ i ][ j * 2 ] )
                );
            }
            tbody.append( tr );
        }
        $( this.dom.tables[ id ] ).fadeTo( 256, 1 );
    },
    sortBy: function( column_id, table_id ) {
        var thead = $( this.dom.tables[ table_id ] ).find( 'thead' );
        if( this.sortField == column_id * 2 + 1 ) {
            this.sortDirection = this.sortDirection == 'ASC' ? 'DESC' : 'ASC';
        }
        else {
            this.sortField = column_id * 2 + 1;
            this.sortDirection = 'ASC';
        }
        $( this.dom.tables[ table_id ] ).fadeTo( 256, 0.7, function() {
            SortTable.rawData[ table_id ].sort( SortTable.sortDirection == 'ASC' ? SortTable.__sortAsc : SortTable.__sortDesc );
            SortTable.replaceTable( table_id );
        } );
    },
    sortDirection: 'ASC',
    sortField: 0,
    __sortAsc: function( a, b ) {
        return a[ SortTable.sortField ] < b[ SortTable.sortField ] ? -1 : ( a[ SortTable.sortField ] > b[ SortTable.sortField ] ? 1 : 0 );
    },
    __sortDesc: function( a, b ) {
        return a[ SortTable.sortField ] > b[ SortTable.sortField ] ? -1 : ( a[ SortTable.sortField ] < b[ SortTable.sortField ] ? 1 : 0 );
    }
};
// ez regi galerianyito kod, at kene irni, csak nyomozni kell hozza es nem zavar senkit, laterz
function gallery( o ) {
    window.open( o.href + '&currpic=' + o.childNodes[0].src, 'IndexKepek', 'scrollbars=no,resizable=no,menu=no,width=610,height=560' );
    return false;
}

/**
 * Simple shuffling by James Padolsey
 *
 * Usage: $('div#id ul li').shuffle();
 *
 * @author http://james.padolsey.com/javascript/shuffling-the-dom/
 */
(function($){
    $.fn.shuffle = function() {
        var allElems = this.get(),
            getRandom = function(max) {
                return Math.floor(Math.random() * max);
            },
            shuffled = $.map(allElems, function(){
                var random = getRandom(allElems.length),
                    randEl = $(allElems[random]).clone(true)[0];
                allElems.splice(random, 1);
                return randEl;
           });
        this.each(function(i){
            $(this).replaceWith($(shuffled[i]));
        });
        return $(shuffled);
    };
})(jQuery);
var zh_obj = {
    __init:function() {
        if ($('#zh_visszaszamlalo').length > 0) {
            var countdown = document.getElementById("zh_visszaszamlalo");
            var days, hours, minutes, seconds;
            //hónapnál -1
            var target_date =  new Date(2013, 11, 3, 10, 30, 0).getTime();
            var soon_date =  new Date(2013, 11, 3, 6, 0, 0).getTime();
            var soon_left = (target_date - soon_date);
        }
    }

};

var jqttooltips = {
    set_button_actions:function(button_name, action, element, param) {
        if ( action == 'cookie_hide' ) {
            $( button_name ).click( function() {

                Common.cookie.set( param, 1 );
                $( element ).slideUp( 400, function() { $( element ).remove(); } );
            });
        }
    },
    __init:function() {
        defaultTipClass =this.tipClass;
        var ao_nr = 0;
        $.each(this.tooltips, function(key, val) {
            if (($(val.element).length > 0) || (val.position == 'above_overlay')) { //overlayben a contentek felett mindig megjelenő kis doboz

                var tooltiptext = val.text;
                if (Object.prototype.toString.call( val.text ) === '[object Array]') {
                    tooltiptext = val.text[Math.floor(Math.random()*val.text.length)];
                }
                $(val.element).attr('title', tooltiptext);
                var arrowClass = '';
                if (val.arrow) {
                    arrowClass = 'jqt-'+val.arrow+'arrow';
                }
                var cssClasses = '';
                if ( val.cssClasses ) {
                    cssClasses = val.cssClasses;
                }
                var newDiv;
                var contentDiv;
                if ( val.position && val.position == 'above_overlay' ) {

                    ao_nr++;
                    if( !Common.cookie.get( 'hide_above_overlay_tooltip_' + key )) {
                        newDiv = $('<div />').addClass('above_overlay').addClass('overlay_tooltip').attr('id', 'above_overlay_div'+ao_nr);
                        contentDiv = $('<div />').addClass('innerDiv').appendTo($(newDiv));
                        if ( val.image ) {
                            $( contentDiv ).append('<img src="'+ Common.parsed_url.host + Common.parsed_url.user + 'assets/images/'+val.image +'" />');
                        }

                        $( contentDiv ).append( '<span />' );
                        $( '.main.page_absolute_wrapper .page_overlay_content').before(newDiv);
                        $( '#above_overlay_div'+ ao_nr + ' span').addClass( 'contentArea' );
                        $( '#above_overlay_div'+ ao_nr + ' .contentArea').html( tooltiptext );
                        if ( val.button && val.button_action ) {
                            $( contentDiv ).append( '<button>' + val.button + '</button>' );
                            jqttooltips.set_button_actions('#above_overlay_div' + ao_nr +' button', val.button_action, '#above_overlay_div' + ao_nr, 'hide_above_overlay_tooltip_'+key);
                        }
                    }
                } else if ( val.position && val.position == 'above' ) { // mindig megjelenő és helyet kérő cucc valami felett
                        if( !Common.cookie.get( 'hide_above_standard_tooltip_'+key)) {
                            newDiv = $('<div />').addClass('standard_notification');
                            contentDiv = $('<div />').addClass('innerDiv').appendTo($(newDiv));
                            if (val.id) {
                                newDiv.attr('id', val.id);
                            }

                            if ( val.image ) {
                                $( contentDiv ).append('<img src="'+ Common.parsed_url.host + Common.parsed_url.user + 'assets/images/'+val.image +'" />');
                            }
                            $( val.element ).before(newDiv);
                            contentDiv.append('<span>'+val.text+'</span>');
                            if ( val.button && val.button_action ) {
                                contentDiv.append('<button>'+ val.button + '</button>');
                                jqttooltips.set_button_actions( '#' + val.id +' button', val.button_action, '#'+val.id, 'hide_above_standard_tooltip_'+key);
                            }
                        }

                } else { //hoverre megjelenő klasszikus tooltip
                        $( val.element ).tooltip( { tipClass:defaultTipClass + ' ' + arrowClass + ' ' + cssClasses, position: val.position, offset: val.offset } );
                }
            }
        });

    },
    tooltips:{
        overlay_close: {
            element: '#page_overlay_close',
            text: [
                'Máskor kattintson akárhova a cikk mellé, és becsukódik.',
                'A cikk becsukására nem csak ez az X jó, elég, ha bárhova mellékattint.',
                'Mi is szeretjük ezt az X-et, de ön kattintson bátran bárhova a cikk mellé, és becsukódik.',
                'A cikk mellett bárhova kattinthat, és becsukódik. Ne fárassza magát ezzel az X-szel.',
                 'Nem muszáj ám erre az X-re kattintani! A cikk mellett bárhova lehet, minden becsukja.'
            ],
            position: 'center left',
            offset: [0,-20],
            arrow: 'right',
            cssClasses: 'jqt-w200'
        },
        lapozos: {
            image: 'tooltip_arrowkeys.png',
            text: 'Lapozgasson a billentyűzet gombjaival, mintha újság volna, remek móka! ',
            button: 'Vettem',
            button_action: 'cookie_hide',
            position: 'above_overlay'
        }
    },

    tipClass: 'jqt-tooltip'
};

/**
 * Mindekozben-t kezelo script
 */
( function() {
    var url_base = '';
    window.Mindekozben = {
        _timeout: null,
        preventLoad: false,
        preventLoadTimeout: 60000,// ms
        __init: function() {
            url_base = 'http://dex.hu/x.php?id=inxbohus&url=';
            Mindekozben.dropdown = $( '#mindekozben-dropdown' ).append(
                crel( 'div', { 'class': 'pp-container' },
                    crel( 'header',
                        crel( 'div', { 'class': 'cell pp-box-header-text' },
                            crel( 'a', { href: url_base + encodeURIComponent( Common.parsed_url.host + Common.parsed_url.user + 'mindekozben/' ) }, 'Mindeközben' )
                        )
                    ),
                    crel( 'div', { 'class': 'new-posts loading' },
                        crel( 'span', { 'class': 'count' } ),
                        'Új hír érkezett, kattintson a megtekintéshez!'
                    ),
                    crel( 'ul', { 'class': 'pp-posts-container' } )
                )
            );
            Mindekozben.postContainer = Mindekozben.dropdown.find( '.pp-posts-container' );
            $('#icon-villam').off('click.loadmindekozben').on('click.loadmindekozben', function () {
                var $this = $(this),
                    load = false;

                load = $this.hasClass('inactive') || (!$this.hasClass('active') && !$this.hasClass('inactive'));
                load && Mindekozben.load();
            });
            if( Page.getLayout() == 'desktop' ) {
                $( '.bom_container span.kep' ).quickEach(function(){
                    this.css( 'background-image', 'url(' + this.data( 'background' ) + ')' ).removeClass( 'hidden' );
                });
            }
        },
        checkMidnight: function(number_of_pp_posts, ppitems) { //ejfelkor uritjuk a tartalmat, ugy vizsgaljuk az ejfelt, hogy a json-ban 1 elem lesz.
            if (number_of_pp_posts == 1 && ppitems.length > 1) {
                $('.main .pp_post').remove();
                return $( '.main .pp_post' ).not( '.fresh_posts' );
            }
            if (ppitems.length == 0 && number_of_pp_posts > 1) {
                return false;
            }
            return ppitems;
        },
        convertDate: function( d ) {
            var ido = d.find( '.ido' );
            if( !ido.length ) {
                return;
            }
            var postTime = new Date();
            var postTimestamp = ido.attr( 'data-timestamp' );
            if( !isNaN( postTimestamp ) ) {
                postTime = parseInt( postTimestamp );
            }
            else {
                var params = ido.html().split( ' ' );
                var dte = params[ 0 ].split( '-' );
                dte[ 1 ] = parseInt( dte[ 1 ] ) - 1;
                postTime.setFullYear.apply( postTime, dte );
                postTime.setHours.apply( postTime, params[ 1 ].split( ':' ) );
                postTime = postTime.getTime();
                ido.attr( 'data-timestamp', postTime );
            }
            var diffMins = Math.round( ( ( new Date() ).getTime() - postTime ) / 60000 );
            if (diffMins < 0) {
                diffMins = 0;
            }
            if( diffMins < 60 ) {
                ido.html( diffMins + ' perce' );
            }
            else if( diffMins < 1440 ) {
                ido.html( Math.round( diffMins / 60 ) + ' órája' );
            }
            return d;
        },

        switchPreventLoad: function () {
            clearTimeout(Mindekozben._timeout);
            Mindekozben._timeout = null;
            Mindekozben.preventLoad = false;
        },
        load: function() {
            if (Mindekozben.preventLoad) {
                return;
            }
            Mindekozben._timeout = setTimeout(Mindekozben.switchPreventLoad, Mindekozben.preventLoadTimeout);
            Mindekozben.preventLoad = true;

            $.ajax( {
                url: Common.parsed_url.host + Common.parsed_url.user + 'assets/static/pepe/mindekozben_cimlaplist.json?v=' + ( new Date() ).getTime(),
                dataType: 'json',
                success: function( r ) {
                    var ppPostObjects = [];
                    $.each( r.posts, function( key, value ) {
                        var post = $( value );

                        post.ido = post.find( '.ido' ).attr( 'data-timestamp' );
                        var link = post.find( '.post-content a' );
                        link.attr( 'href', url_base + encodeURIComponent( link.attr( 'href' ) ) );
                        var img = post.find( '.post-content img' ).removeClass('lazy').addClass('dropdown-lazy');
                        var originial = img.attr( 'data-original' );
                        if( img.length && typeof originial != 'undefined' ) {
                            img.attr( 'src', originial );
                        }
                        ppPostObjects.push( post );
                    } );

                    ppPostObjects = Mindekozben.sortByDate( ppPostObjects );

                    Mindekozben.postContainer.empty();
                    $.each( ppPostObjects, function( key, value ) {
                        Mindekozben.postContainer.prepend( value );
                    } );

                    $.each( Mindekozben.postContainer.find( '.pp-post' ), function( key, item ) {
                        Mindekozben.convertDate( $( item ) );
                    } );
                    Mindekozben.dropdown.find( '.more_link' ).remove();
                    Mindekozben.dropdown.append(
                        crel( 'a', { href: Common.parsed_url.host + Common.parsed_url.user + 'mindekozben', 'class': 'more_link' }, 'tovább...' )
                    );
                    Mindekozben.resize();

                    /*
                    $("#mindekozben-dropdown img.dropdown-lazy").lazy({
                        appendScroll: $("#mindekozben-dropdown .pp-container"),
                        bind: 'event',
                        attribute: 'data-original'
                    });
                    */
                }
            } );
        },
        resize: function() {
            var dropdown_height = Common.dom.window.innerHeight() - ( Common.dom.window.innerWidth() > 700 ) * 32 - $( fixed_header ).outerHeight();
            this.dropdown.height( dropdown_height ).find( '.pp-container' ).first().height( dropdown_height - 36 );
        },
        sortByDate: function( obj ) {
            obj.sort( function( a, b ) {
               return a.ido < b.ido ? -1 : ( a.ido > b.ido ? 1 : 0 );
            } );
            return obj;
        }
    };
    if( Common.topfolder !== 'index2' ) {
        Common.dom.document.on( 'ready', Mindekozben.__init );
    }
} )()

/**
 * Mobil interstitial megjelenites
 * Csak napi egyszer toltjuk be, amit a banneren kivul sutizunk. Igy nem kell
 * third party cookie-ban tarolnia a bannernek a megjelenest, igy minden mobilon
 * szepen mukodik.
 */

$( function() {
    $(document).ready(function(){
        $('.impresszum-fbrovatok').off('click.impresszum').on('click.impresszum', function(){
            var rovatlista = $( '.impresszum-rovatlista' );
            rovatlista.slideToggle(0);
            if( rovatlista.filter( ':visible' ).length) {
                $('.impresszum-rovat-dropdown').addClass("impresszum-rovat-dropdown-opened");
            } else {
                $('.impresszum-rovat-dropdown').removeClass("impresszum-rovat-dropdown-opened");
            }
        });
        Common.ctl.__init( '.gif-load-badge' );
    });
} );

