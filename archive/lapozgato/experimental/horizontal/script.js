$(document).ready(function() {
    var $lapozgato = $('.flickity').flickity({
        // freeScroll: true,
        // arrowShape: "M35.504 85.282 0.5 50.278 35.504 15.274 42.506 22.277 19.455 45.328 99.5 45.328 99.5 55.232 19.458 55.232 42.506 78.279 35.504 85.282",
        //setGallerySize: false,
        pageDots: false,
        draggable: false,
        selectedAttraction: 1,
        friction: 1,
        // selectedAttraction: 0.05,
        // friction: 0.45,
        contain: true,
        adaptiveHeight: true,
        // imagesLoaded: true,
    });

    $lapozgato.flickity('resize');

    function indicateLapozgatoProgress(){
        // $('.lapozgato-progressbar').css( 'transform', 'scaleX( ' + $lapozgato.data('flickity').selectedIndex / ($lapozgato.data('flickity').cells.length - 1) + ' )' );
        $( '.progress-count' ).html( ($lapozgato.data('flickity').selectedIndex + 1) + ' / ' + $lapozgato.data('flickity').cells.length );

        var $vw = $( window ).width();
        var $containerEnd;
        if ($vw > 1244) {
            $containerEnd = Math.round(1124 + (( $vw - 1140 ) / 2));
        }
        else if ($vw > 1023) {
            $containerEnd = Math.round(992 + (( $vw - 1008 ) / 2));
        }
        else {
            $containerEnd = $vw - 16;
        }

        $('.lapozgato-progressbar').attr('width', $vw );
        $('.lapozgato-progressbar path').attr('d', 'M0 2 L' + ( $containerEnd - 74 ) + ' 2 L' + ( $containerEnd - 74 ) + ' 38 L' + $containerEnd + ' 38 L' + $containerEnd + ' 2 L' + $vw + ' 2' );

        var fill = document.querySelector('.lapozgato-progressbar .fill');
        var length = fill.getTotalLength();
        fill.style.strokeDasharray = length + ' ' + length;
        fill.getBoundingClientRect();
        fill.style.strokeDashoffset = length - (($lapozgato.data('flickity').selectedIndex / ($lapozgato.data('flickity').cells.length - 1)) * length);
    }
    indicateLapozgatoProgress();
    $lapozgato.on( 'select.flickity', function() {
        indicateLapozgatoProgress();
        if ($lapozgato.data('flickity').selectedIndex > 0) {
            $('.flickity-prev-next-button svg').css('animation-play-state','paused');
        }
    });
    // $('.flickity-prev-next-button svg').on('animationiteration webkitAnimationIteration oanimationiteration MSAnimationIteration', function () {
    //     $('.flickity-prev-next-button svg').css('animation','none');
    // });

    function onLoadeddata( event ) {
      var cell = $lapozgato.flickity( 'getParentCell', event.target );
      $lapozgato.flickity( 'cellSizeChange', cell && cell.element );
    }

    $lapozgato.find('video').each( function( i, video ) {
      video.play();
      $( video ).on( 'loadeddata', onLoadeddata );
    });

    $('.lapozgato-progressbar').show();
    $('.flickity').focus();
});
