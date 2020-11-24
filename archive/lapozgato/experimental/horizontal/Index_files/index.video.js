$( document ).ready( function() {
    var old_embed_iframes = $( 'iframe' ).not( '.indavideo_newembed' ).filter( '[src*="indavideo.hu"]' );
    if ( old_embed_iframes.length ) {
        $( window ).on( 'load resize orientationchange', function(){
            Common.fixIndaIframes( old_embed_iframes);
        } );
    }
} );
