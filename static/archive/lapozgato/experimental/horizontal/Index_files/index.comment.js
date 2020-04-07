( function() {
    window.Comment = {
        author_name_pool: {},
        call_stack: [],
        data: {},
        comment_list: {},
        comment_list_ids: [],
        currentcomment_data: {},
        jq: {},
        pager_store: {},
        htmlcontent_store: {},
        pages_loaded: [],
        status: {
            analytics_enabled: false,
            hidden: true,
            history_enabled: false,
            in_history: false,
            initialized: false,
            is_running: false,
            loaded: false,
            loading: false,
            new_comments: 0,
            need_to_load: 0,
            on_last_page: false,
            rendering: false,
            view: 'paged' // paged|all
        },
        urlbase: '',

        addHistory: function() {
            if( Comment.status.in_history ) {
                return;
            }
            var url = Common.parsed_url.full_path;
            if( !Comment.status.hidden ) {
                if( Comment.status.view === 'all' ) {
                    Common.parsed_url.hash = '#all-comments';
                    url += Common.parsed_url.hash;
                }
                if( Comment.status.view === 'paged' ) {
                    if( !Common.parsed_url.hash.match( /#c\d+/g ) && ( !Common.parsed_url.hash || !Common.parsed_url.hash.match( /#comments?/g ) ) ) {
                        Common.parsed_url.hash = '#comments';
                    }
                    url += '?cp=' + Comment.status.current_page + Common.parsed_url.hash;
                }
            }
            if( Comment.status.history_enabled && document.location.href != url ) {
                history.pushState( { content_mode: 'comments', url: url }, 'Kommentek: ' + Comment.status.current_page + '/' + Comment.data.pages + ' oldal', url );
            }
            return Comment;
        },
        afterRender: function() {
            Comment.status.rendering = false;
            Comment.status.loaded = true;
            $( '.pagination .show-all, .pagination .paginate' ).attr( 'data-view', Comment.status.view ).text( Comment.data.config.dictionary[ Comment.status.view ] );
            $( '*' ).css( 'cursor', '' );
            Comment.handleList( 'show' ).addHistory();
            while( Comment.call_stack.length ) {
                ( Comment.call_stack.shift() )();
            }
            Comment.jq.container.toggleClass( Comment.status.old_mode + '-comments', false ).toggleClass( Comment.status.view + '-comments', true );
            if( Comment.status.on_last_page ) {
                if( !Comment.status.is_running ) {
                    Comment.runner();
                }
            }
            else {
                Comment.stopRunner();
            }
        },
        alertNew: function() {
            if( !Comment.status.new_comments ) {
                return Comment.jq.load_button.removeClass( 'active' );
            }
            if( Comment.status.analytics_enabled ) {
                Analytics.add( 'send', {
                    hitType: 'event',
                    eventCategory: 'comments',
                    eventAction: 'new alert',
                    eventLabel: 'show'
                } );
            }
            Comment.jq.load_button_counter.text( Comment.status.new_comments );
            Comment.jq.load_button.addClass( 'active' );
        },
        bind: {
            cikk: function() {
                Comment.jq.container.on( 'click', '.first-line a, .second-line a', function( e ) {
                    e.preventDefault();
                    var t = $( this );
                    var page = t.attr( 'data-page' );
                    Common.parsed_url.hash = '#' + t.attr( 'href' ).split( '#' ).pop();
                    if( page ) {
                        Comment.setCurrentPage( page );
                    }
                    var label = t.hasClass( '.previous' ) ? 'prev' : ( t.hasClass( '.next' ) ? 'next' : 'number' );
                    if( Comment.status.analytics_enabled ) {
                        Analytics.add( 'send', {
                            hitType: 'event',
                            eventCategory: 'comments',
                            eventAction: 'pager',
                            eventLabel: label
                        } );
                    }
                } ).on( 'click', '.show-all, .paginate', function( e ) {
                    e.preventDefault();
                    var mode = $( this ).attr( 'data-view' );
                    mode = !mode || mode == 'paged' ? 'all' : 'paged';
                    Comment.setView( mode );
                    if( Comment.status.analytics_enabled ) {
                        Analytics.add( 'send', {
                            hitType: 'event',
                            eventCategory: 'comments',
                            eventAction: 'pager',
                            eventLabel: mode.replace( 'paged', 'number' )
                        } );
                    }
                } ).on( 'click', '.commentsubmit .submit', function( e ) {
                    e.preventDefault();
                    if( !Comment.status.on_last_page ) {
                        Comment.setCurrentPage( Comment.data.pages );
                    }
                    var form = $( '.commentform' );
                    var data = {
                        renewed: Comment.data.renewed
                    };
                    form.find( 'input[type=hidden], textarea' ).each( function( k, item ) {
                        data[ item.name ] = item.value;
                    } );
                    if( !data.szoveg.trim().length ) {
                        return;
                    }
                    $( '.commentform *' ).attr( 'disabled', 'disabled' );
                    if( Comment.status.analytics_enabled ) {
                        Analytics.add( 'send', {
                            hitType: 'event',
                            eventCategory: 'comments',
                            eventAction: 'new comment'
                        } );
                    }
                    $.ajax( {
                        data: data,
                        dataType: 'json',
                        success: function( r ) {
                            $( '.commentform *' ).attr( 'disabled', null );
                            if( r && r.comment_list ) {
                                $( '.commentform textarea' ).val( '' );
                                if( Common.parsed_url.hash !== '#comment' ) {
                                    Common.parsed_url.hash = '#comment';
                                }
                                Comment.call_stack.push( Comment.scrollToHash );
                                var htmlcache_key = 'all' + Comment.data.renewed;
                                if( typeof Comment.htmlcontent_store[ htmlcache_key ] !== 'undefined' ) {
                                    delete Comment.htmlcontent_store[ htmlcache_key ];
                                }
                                Comment.data.renewed = r.renewed;
                                Comment.process( r, null, -1 );
                            }
                            if( document.domain == 'inforadio.hu' ) {
                                if(!$('.question-has-been-sent').hasClass('isActive')) {
                                    $('.question-has-been-sent').addClass('isActive');
                                }
                            }
                        },
                        type: 'post',
                        url: form.attr( 'action' )
                    } );
                } );
                $( '.add-comment-button' ).on( 'click', function( e ) {
                    e.preventDefault();
                    if( !Comment.jq.container.hasClass( 'active' ) ) {
                        Comment.jq.comment_toggler.trigger( 'click' );
                    }
                    Common.parsed_url.hash = '#comment';
                    if( Comment.status.history_enabled ) {
                        history.pushState( null, null, Common.parsed_url.hash );
                    }
                    else {
                        document.location.hash = Common.parsed_url.hash;
                    }
                    Comment.scrollToHash();
                } );
                Comment.jq.comment_toggler.on( 'click', function( e ) {
                    e.preventDefault();
                    if( Comment.status.analytics_enabled ) {
                        Analytics.add( 'send', {
                            hitType: 'event',
                            eventCategory: 'comments',
                            eventAction: Comment.jq.container.hasClass( 'active' ) ? 'hide' : 'show'
                        } );
                    }
                    Comment.setCurrentPage( null, true );
                } );
                Comment.jq.load_button.on( 'click', function( e ) {
                    e.preventDefault();
                    Comment.call_stack.push( Comment.scrollToHash );
                    if( Comment.status.analytics_enabled ) {
                        Analytics.add( 'send', {
                            hitType: 'event',
                            eventCategory: 'comments',
                            eventAction: 'new alert',
                            eventLabel: 'click'
                        } );
                    }
                    Comment.showNewComments();
                    Comment.status.new_comments = 0;
                    Comment.alertNew();
                } );
            },
            rovat: function() {

            }
        },
        checkUrl: function( r ) {
            if( Common.parsed_url.hash === null || typeof Common.parsed_url.hash === 'undefined' ) {
                Common.parsed_url.hash = '';
            }
            if( Common.parsed_url.hash.match( /#subscribe-feed?/g ) ) {
                return;
            }
            if( typeof Common.parsed_url.params.cp !== 'undefined' && !isNaN( Common.parsed_url.params.cp ) ) {
                Comment.status.current_page = parseInt( Common.parsed_url.params.cp );
                Comment.status.on_last_page = Comment.status.current_page == Math.max( 1, Comment.data.pages );
                if( !Common.parsed_url.hash || Common.parsed_url.hash.length == 1 || Common.parsed_url.hash === '#all-comments' ) {
                    Common.parsed_url.hash = '#comments';
                }
            }
            else {
                if( Common.parsed_url.hash && Common.parsed_url.hash.length > 1 && !Common.parsed_url.hash.match( /#(all-|)c(\d+|omments?)/g ) ) {
                    Common.parsed_url.hash = '#comments';
                    if( Comment.status.history_enabled ) {
                        history.pushState( null, null, Common.parsed_url.hash );
                    }
                    else {
                        document.location.hash = Common.parsed_url.hash;
                    }
                }
            }

            // hash formatum:
            // #c{szam}  direkt link az adott commentre, szam = comment_id
            // #comment  a kommentek aljahoz anchor
            // #comments a kommentek tetejehez anchor
            if( Common.parsed_url.hash && Common.parsed_url.hash.match( /#(all-|)c(\d+|omments?)/g ) ) {
                if( Common.parsed_url.hash.match( /#c\d+/g ) ) {
                    $.ajax( {
                        data: {
                            v: ( new Date() ).getTime()
                        },
                        dataType: 'html',
                        success: function( r ) {
                            if( !isNaN( r ) ) {
                                Comment.setCurrentPage( r, true );
                            }
                        },
                        url: Common.parsed_url.full_path + 'commentpage/' + Common.parsed_url.hash.replace( '#c', '' )
                    } );
                }
                else {
                    if( Comment.status.loaded ) {
                        Comment.status.in_history = true;
                        if( Common.parsed_url.hash === '#all-comments' ) {
                            Comment.setView( 'all' );
                        }
                        else {
                            Comment.setCurrentPage( null, false );
                        }
                    }
                    else {
                        if( Common.parsed_url.hash === '#all-comments' ) {
                            Comment.status.view = 'all';
                        }
                        $( window ).on( 'load', function() {
                            Comment.jq.comment_toggler.trigger( 'click' );
                        } );
                    }
                }
            }
            else {
                Comment.jq.container.toggleClass( 'active', false );
                Comment.handleList( 'hide' );
            }
        },
        //d14_comments.php-ban használjuk
        getClassString: function( nick_id, state ) {
            var classes = [];
            if( Comment.data.user_aliases.indexOf( parseInt( nick_id ) ) !== -1 ) {
                classes.push( 'owncomment' );
            }
            if( typeof state !== 'undefined' ) {
                switch( state ) {
                    case 1: {
                        classes.push( 'deleted' );
                    }; break;
                    case 2: {
                        classes.push( 'to-be-approved' );
                    }; break;
                }
            }
            return classes.length ? ' class="' + classes.join( ' ' ) + '"' : '';
        },
        handleList: function( state ) {
            Comment.status.hidden = state !== 'show';
            var paddingTop = 0;
            var height = 0;
            if( state === 'show' ) {
                $( '#comment_list_container > *' ).each( function() {
                    if( this.tagName !== 'SCRIPT' ) {
                        height += $( this ).outerHeight( true );
                    }
                } );
                paddingTop = 0;
            }
            Comment.jq.comment_list.animate( {
                height: height,
                'padding-top': paddingTop
            }, 384 );
            return Comment;
        },
        init: function( data ) {
            if( Comment.status.initialized || typeof data !== 'object' || typeof data.config !== 'object' ) {
                return;
            }
            Comment.status.initialized = true;
            Comment.status.analytics_enabled = typeof Analytics === 'object' && Analytics !== null;
            Comment.data = data;
            // fallback default ertek, ha valami baj lenne a szerver oldalrol jovovel
            if( !Comment.data.config.frequency ) {
                Comment.data.config.frequency = 30000;
            }
            Comment.jq = {
                comment_counter: $( '.comments-button span' ).first(),
                comment_list: $( '#comment_list_container' ),
                comment_toggler: $( '.comments-button' ),
                container: $( '.comments-container' ),  // .all-comments
                list: $( '#comment_list' ),
                load_button: $( '.new-comments-button' ),
                load_button_counter: $( '.new-comments-button span' )
            };
            Comment.data.template = Comment.jq.list.html().trim().replace( /(^<\!--|-->$)/g, '' );
            Comment.status.current_page = Comment.data.pages;
            Comment.status.on_last_page = true;
            if( Comment.status.history_enabled = window.history && typeof history.pushState === 'function' ) {
                $( window ).on( 'popstate', function( e ) {
                    if( history.state && history.state.url && history.state.content_mode == 'comments' ) {
                        Common.parseUrl();
                        Comment.checkUrl();
                    }
                } );
            }
            Comment.comment_list_ids = new Array( Comment.data.count );
            for( var i = 0; i < Comment.data.count; i++ ) {
                Comment.comment_list_ids[ i ] = 0;
            }
            Comment.urlbase = Common.parsed_url.host + Common.parsed_url.user + 'assets/comments/' + Comment.data.config.content + '/';
            if( $( 'body' ).hasClass( 'rovat' ) ) {
                Comment.bind.rovat();
            }
            else {
                Comment.bind.cikk();
            }
            Comment.checkUrl();
        },
        loadPage: function( page, callback ) {
            if( typeof callback !== 'undefined' ) {
                Comment.call_stack.push( callback );
            }
            Comment.pages_loaded.push( page );
            ++Comment.status.need_to_load;
            $.ajax( {
                data: {
                    v: ( new Date() ).getTime()
                },
                dataType: 'json',
                success: function( data ) {
                    --Comment.status.need_to_load;
                    Comment.process( data, page );
                },
                url: Comment.urlbase + ( page == Comment.data.pages ? 'latest' : ( '000' + page ).substr( -4 ) ) + '.json'
            } );
        },
        loadPager: function( page, callback ) {
            if( typeof Comment.pager_store[ page ] === 'undefined' ) {
                $.ajax( {
                    data: {
                        v: ( new Date() ).getTime()
                    },
                    dataType: 'html',
                    success: function( r ) {
                        Comment.pager_store[ page ] = r;
                        if( typeof callback !== 'undefined' && page == Comment.status.current_page ) {
                            callback( page );
                        }
                    },
                    url: Comment.urlbase + 'pager/' + ( '000' + page ).substr( -4 ) + '.html'
                } );
            }
            else {
                if( typeof callback !== 'undefined' && page == Comment.status.current_page ) {
                    callback( page );
                }
            }
        },
        morphToBottomPager: function( html ) {
            return ( '' + html ).replace( /#comments/g, '#comment' );
        },
        process: function( data, page, new_comments ) {
            new_comments = typeof new_comments !== 'undefined' && new_comments;
            var page_ids = []
            for( var i in data.comment_list ) {
                data.comment_list[ i ].szoveg = data.comment_list[ i ].szoveg
                                                    .replace( /\n/g, ' <br />' )
                                                    .replace( /<a ?(.*?)href="([^"]+)"([^>]+)>([^<]+)<\/a>/g, ' <a $1 href="$2" $3 rel="nofollow" title="$2">$4</a>' );
                                                    /*.replace( /(https?|http|ftp|)(:\/\/|)([a-z0-9-_]+\.[^\.\s][^\s]+)/ig, function( url ) {
                                                        return '<a href="//' + url.replace( /^http?:\/\/|^\/+|\/+$/g, '' ) + '" target="_blank">[link]</a>';
                                                    } );*/
                if( typeof Comment.comment_list[ i ] === 'undefined' ) {
                    page_ids.push( i );
                }
                else {
                    delete data.comment_list[ i ];
                }
            }
            if( Comment.status.view !== 'all' ) {
                delete Comment.htmlcontent_store[ Comment.status.view + Comment.status.current_page ];
            }
            page_ids.unshift( page_ids.length * !new_comments );
            page_ids.unshift( new_comments ? Comment.comment_list_ids.length : ( page - 1 ) * Comment.data.config.page_size );
            Array.prototype.splice.apply( Comment.comment_list_ids, page_ids );
            $.extend( Comment.comment_list, data.comment_list );
            $.extend( Comment.author_name_pool, data.author_name_pool );
            if( !Comment.status.need_to_load && !new_comments ) {
                Comment.render();
            }
            if( new_comments ) {
                if( new_comments < 0 ) {
                    Comment.showNewComments();
                }
                else {
                    Comment.alertNew();
                }
            }
        },
        render: function() {
            if( Comment.status.rendering ) {
                return;
            }
            Comment.data.count = Comment.comment_list_ids.length;
            Comment.status.rendering = true;
            var html = '';
            var store_key = Comment.status.view + ( Comment.status.view !== 'all' ? Comment.status.current_page : Comment.data.renewed );
            if( typeof Comment.htmlcontent_store[ store_key ] !== 'undefined' ) {
                html = Comment.htmlcontent_store[ store_key ];
            }
            else {
                var start = 0;
                var end = Comment.data.count;
                if( Comment.status.view === 'paged' ) {
                    end = Math.min( Comment.data.count, end - ( Comment.data.pages - Comment.status.current_page ) * Comment.data.config.page_size );
                    start = Math.max( 0, end - Comment.data.config.page_size );
                }
                for( var index = start; index < end; index++ ) {
                    Comment.currentcomment_time = Comment.comment_list_ids[ index ];
                    Comment.currentcomment_data = Comment.comment_list[ Comment.currentcomment_time ];
                    html += Comment.data.template.replace( /(\{\{(.*?)\}\})/g, function( match, str ) {
                        return eval( str );
                    } );
                }
                if( !Math.abs( end - start ) ) {
                    html = '<li class="emptylist">' + Comment.data.config.dictionary.no_comments_found + '</li>';
                }
                if( Comment.status.view === 'all' || Comment.status.current_page !== Comment.data.pages ) {
                    Comment.htmlcontent_store[ store_key ] = html;
                }
            }
            Comment.jq.list.html( html );
            Comment.syncPager();
        },
        renderPager: function() {
            $( '#comment_list_container .pagination' ).remove();
            Comment.jq.list.before( Comment.pager_store[ Comment.status.current_page ] ).after( Comment.morphToBottomPager( Comment.pager_store[ Comment.status.current_page ] ) );
            Comment.afterRender();
        },
        runner: function() {
            Comment.status.is_running = true;
            Comment.status.runner_number = setInterval( function() {
                $.ajax( {
                    data: {
                        v: ( new Date() ).getTime()
                    },
                    dataType: 'html',
                    success: function( time ) {
                        if( isNaN( time ) || Comment.data.renewed >= parseInt( time ) ) {
                            return;
                        }
                        var htmlcache_key = 'all' + Comment.data.renewed;
                        if( typeof Comment.htmlcontent_store[ htmlcache_key ] !== 'undefined' ) {
                            delete Comment.htmlcontent_store[ htmlcache_key ];
                        }
                        Comment.data.renewed = parseInt( time );
                        $.ajax( {
                            data: {
                                v: ( new Date() ).getTime()
                            },
                            dataType: 'json',
                            success: Comment.runnerTick,
                            url: Comment.urlbase + 'latest.json'
                        } );
                    },
                    type: 'post',
                    url: Comment.urlbase + 'renewed.time'
                } );
            }, Comment.data.config.frequency );
        },
        runnerTick: function( data ) {
            if( typeof data !== 'object' || typeof data.comment_list !== 'object' ) {
                return;
            }
            var current_state = Comment.status.new_comments;
            for( var i in data.comment_list ) {
                if( typeof Comment.comment_list[ i ] === 'undefined' ) {
                    ++Comment.status.new_comments;
                }
            }
            if( current_state != Comment.status.new_comments ) {
                Comment.process( data, null, true );
            }
            else {
                Comment.alertNew();
            }
        },
        scrollToHash: function() {
            if( !Common.parsed_url.hash.length ) {
                return;
            }
            var target = $( Common.parsed_url.hash.replace( /^#all-/g, '#' ) );
            if( Common.parsed_url.hash === '#comment' && typeof target[ 0 ] === 'undefined' ) {
                target = $( '#ip_form' );
            }
            var top = target.offset().top;
            if( Common.parsed_url.hash === '#comment' ) {
                top += target.outerHeight() - $( window ).innerHeight();
            }
            else {
                top -= $( '#_iph_fixed-header' ).outerHeight();
            }
            var diff = Math.abs( $( document ).scrollTop() - top );
            var duration = Math.min( 768, diff / 2 );
            if( Common.parsed_url.hash === '#comment' ) {
                duration = 0;
            }
            if( diff ) {
                if( Comment.status.in_history ) {
                    $( 'body' ).scrollTop( top );
                    Comment.status.in_history = false;
                }
                $( 'body' ).animate( { scrollTop: top + 'px' }, duration );
            }
        },
        setCurrentPage: function( page, toggle ) {
            if( typeof toggle !== 'undefined' ) {
                if( toggle ) {
                    var active = Comment.jq.container.hasClass( 'active' );
                    Comment.jq.container.toggleClass( 'active' );
                    if( active ) {
                        return Comment.handleList( 'hide' ).addHistory().stopRunner();
                    }
                }
                else {
                    Comment.jq.container.toggleClass( 'active', true );
                }
            }
            $( '*' ).css( 'cursor', 'wait' );
            if( isNaN( page ) || !page ) {
                if( !Comment.status.current_page ) {
                    Comment.status.current_page = Comment.data.pages;
                }
            }
            else {
                Comment.status.current_page = parseInt( page );
            }
            Comment.call_stack.push( Comment.scrollToHash );
            var start_page = 1;
            var end_page = Comment.data.pages;
            if( Comment.status.view === 'paged' ) {
                Comment.status.current_page = Math.max( 1, Math.min( Comment.data.pages, Comment.status.current_page ) );
                Comment.status.on_last_page = Comment.status.current_page == Math.max( 1, Comment.data.pages );
                start_page = Math.max( 1, Comment.status.current_page - 1 );
                end_page = Math.min( Comment.data.pages, Comment.status.current_page + 1 );
            }
            if( Comment.status.view === 'all' ) {
                Comment.status.on_last_page = true;
            }
            var loaded = 0;
            for( var i = start_page; i <= end_page; i++ ) {
                if( Comment.pages_loaded.indexOf( i ) === -1 ) {
                    Comment.loadPage( i );
                    ++loaded;
                }
            }
            if( !loaded ) {
                Comment.render();
            }
        },
        setView: function( mode ) {
            var valid = [ 'paged', 'all' ];
            Comment.status.old_mode = Comment.status.view;
            Comment.status.view = valid[ Math.max( valid.indexOf( mode ), 0 ) ];
            if( Comment.status.view === Comment.status.old_mode ) {
                return;
            }
            Comment.setCurrentPage( null, false );
        },
        showNewComments: function() {
            var page_count = Math.ceil( Comment.comment_list_ids.length / Comment.data.config.page_size );
            var old_count = Comment.data.pages;
            Comment.status.current_page = Comment.data.pages = page_count;
            Comment.data.count = Comment.comment_list_ids.length;
            Comment.syncCounter();
            if( page_count > old_count && Comment.data.count > Comment.data.config.page_size ) {
                Comment.pager_store = {};
                for( var i = old_count + 1; i <= page_count; i++ ) {
                    Comment.pages_loaded.push( i );
                    Comment.loadPager( i, Comment.renderPager );
                }
            }
            Comment.render();
        },
        stopRunner: function() {
            Comment.status.is_running = false;
            return clearInterval( Comment.status.runner_number );
        },
        syncCounter: function() {
            Comment.jq.comment_counter.text( Comment.data.count );
        },
        syncPager: function() {
            if( Comment.data.pages < 2 ) {
                return Comment.afterRender();
            }
            for( var i = Math.max( 1, Comment.status.current_page - 1 ); i <= Math.min( Comment.data.pages, Comment.status.current_page + 1 ); i++ ) {
                if( typeof Comment.pager_store[ i ] === 'undefined' ) {
                    Comment.loadPager( i, Comment.renderPager );
                }
                else {
                    if( i == Comment.status.current_page ) {
                        Comment.renderPager( i );
                    }
                }
            }
        }
    };
} )();
