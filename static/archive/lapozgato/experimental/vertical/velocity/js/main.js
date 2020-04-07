jQuery(document).ready(function($){
	//variables
	var actual = 1,
        animating = false;

    //DOM elements
    var sectionsAvailable = $('.cd-section'),
    	verticalNav = $('.cd-vertical-nav'),
    	prevArrow = verticalNav.find('a.cd-prev'),
    	nextArrow = verticalNav.find('a.cd-next');

    //Detect touch devices
	var touchDevice = false;
    window.addEventListener('touchstart', function onFirstTouch() {
      touchDevice = true;
      console.log("touch");
      window.removeEventListener('touchstart', onFirstTouch, false);
    }, false);

	bindEvents();

	$(window).on('resize', function(){
		bindEvents();
        // scrollAnimation();
        // Set section height
        sectionsAvailable.each(function(){
            $(this).height( $(this).children('div').height() );
        });
        //TODO: window atmeretezes utan belaggol minden
	});

    function bindEvents() {
    	if( touchDevice ) {
            scrollAnimation();
            $(window).on('touchmove', scrollAnimation);
            console.log(touchDevice);
            // 	reset and unbind
            // 	resetSectionStyle();
            // 	$(window).off('DOMMouseScroll mousewheel', "off");
            // 	$(window).off('scroll', scrollAnimation);
            // 	prevArrow.off('click', prevSection);
            // 	nextArrow.off('click', nextSection);
            // 	$(document).off('keydown');

		} else {
            //bind the animation to the window scroll event, arrows click and keyboard
            scrollAnimation();
            $(window).on('scroll', scrollAnimation);
            console.log(touchDevice);
            // TODO: ACCESSIBILITY
            // prevArrow.on('click', prevSection);
            // nextArrow.on('click', nextSection);
            //
            // $(document).on('keydown', function(event){
            // 	if( event.which=='40' && !nextArrow.hasClass('inactive') ) {
            // 		event.preventDefault();
            // 		nextSection();
            // 	} else if( event.which=='38' && (!prevArrow.hasClass('inactive') || (prevArrow.hasClass('inactive') && $(window).scrollTop() != sectionsAvailable.eq(0).offset().top) ) ) {
            // 		event.preventDefault();
            // 		prevSection();
            // 	}
            // });

			//set navigation arrows visibility
			// checkNavigation();
		}
    }

	function scrollAnimation(){
		//normal scroll - use requestAnimationFrame (if defined) to optimize performance
		(!window.requestAnimationFrame) ? animateSection() : window.requestAnimationFrame(animateSection);
	}

	function animateSection() {
		var scrollTop = $(window).scrollTop(),
			windowHeight = $(window).height(),
			windowWidth = $(window).width();

		sectionsAvailable.each(function(){
			var actualBlock = $(this),
				offset = scrollTop - actualBlock.offset().top;
                actualBlock.height( actualBlock.children('div').height());
                // actualBlock.scrollTop( scrollTop );
                // console.log(actualBlock.scrollTop());

			//Define animation parameters
			var animationValues = setSectionAnimation(offset, windowHeight);
            var zIndex = sectionsAvailable.length - actualBlock.index();

			transformSection(actualBlock.children('div'), animationValues[0], animationValues[1], animationValues[2], animationValues[3], animationValues[4], zIndex);
			( offset >= 0 && offset < windowHeight ) ? actualBlock.addClass('visible') : actualBlock.removeClass('visible');
		});

		// checkNavigation();
	}

    function setSectionAnimation(sectionOffset, windowHeight ) {
        // select section animation - normal scroll
        var scale = 1,
            translateY = 100,
            rotateX = '0deg',
            opacity = 1,
            boxShadowBlur = 0;

        // if( sectionOffset >= -windowHeight && sectionOffset <= 0 ) {
        // 	// section entering the viewport
        // 	translateY = (-sectionOffset)*100/windowHeight;
        //
        // } else if( sectionOffset > 0 && sectionOffset <= windowHeight ) {
        // 	//section leaving the viewport - still has the '.visible' class
        //     translateY = 0;
        //
        // } else if( sectionOffset < -windowHeight ) {
        // 	//section not yet visible
        // 	translateY = 100;
        //
        // } else {
        // 	//section not visible anymore
        // 	// translateY = -100;
        //     translateY = 0;
        // }

        if( sectionOffset >= 0 ) {
            // section entering the viewport
            translateY = (-sectionOffset)*100/windowHeight;
        } else {
            //section not visible anymore
            // translateY = -100;
            translateY = 0;
        }

        return [translateY, scale, rotateX, opacity, boxShadowBlur];
    }

	function transformSection(element, translateY, scaleValue, rotateXValue, opacityValue, boxShadow, zIndex) {
		//transform sections - normal scroll
		element.velocity({
			translateY: translateY+'vh',
			scale: scaleValue,
			rotateX: rotateXValue,
			opacity: opacityValue,
			boxShadowBlur: boxShadow+'px',
			translateZ: 0,
            zIndex: zIndex,
		}, 0);
	}

    // function prevSection(event) {
    // 	//go to previous section
    // 	typeof event !== 'undefined' && event.preventDefault();
    //
    // 	var visibleSection = sectionsAvailable.filter('.visible'),
    //         middleScroll = ( $(window).scrollTop() != visibleSection.offset().top) ? true : false;
    //         visibleSection = middleScroll ? visibleSection.next('.cd-section') : visibleSection;
    //
    // 	var animationParams = ['translateNone', 'translateNone', 'translateDown', 800, 'easeInCubic'];
    // 	unbindScroll(visibleSection.prev('.cd-section'), animationParams[3]);
    //
    //     if( !animating && !visibleSection.is(":first-child") ) {
    //     	animating = true;
    //         visibleSection.removeClass('visible').children('div').velocity(animationParams[2], animationParams[3], animationParams[4])
    //         .end().prev('.cd-section').addClass('visible').children('div').velocity(animationParams[0] , animationParams[3], animationParams[4], function(){
    //         	animating = false;
    //         	$(window).on('scroll', scrollAnimation);
    //         });
    //
    //         actual = actual - 1;
    //     }
    //
    //     resetScroll();
    // }
    //
    // function nextSection(event) {
    // 	//go to next section
    // 	typeof event !== 'undefined' && event.preventDefault();
    //
    //     var visibleSection = sectionsAvailable.filter('.visible'),
    // 		middleScroll = ( $(window).scrollTop() != visibleSection.offset().top) ? true : false;
    //
    // 	var animationParams = ['translateNone', 'translateNone', 'translateDown', 800, 'easeInCubic'];
    // 	unbindScroll(visibleSection.next('.cd-section'), animationParams[3]);
    //
    //     if(!animating && !visibleSection.is(":last-of-type") ) {
    //         animating = true;
    //         visibleSection.removeClass('visible').children('div').velocity(animationParams[1], animationParams[3], animationParams[4] )
    //         .end().next('.cd-section').addClass('visible').children('div').velocity(animationParams[0], animationParams[3], animationParams[4], function(){
    //         	animating = false;
    //         	$(window).on('scroll', scrollAnimation);
    //         });
    //
    //         actual = actual +1;
    //     }
    //     resetScroll();
    // }
    //
    // function unbindScroll(section, time) {
    // 	//if clicking on navigation - unbind scroll and animate using custom velocity animation
	// 	$(window).off('scroll', scrollAnimation);
	// 	( animationType == 'catch') ? $('body, html').scrollTop(section.offset().top) : section.velocity("scroll", { duration: time });
    // }
    //
    // function resetScroll() {
    //     checkNavigation();
    // }
    //
    // function checkNavigation() {
    // 	//update navigation arrows visibility
	// 	( sectionsAvailable.filter('.visible').is(':first-of-type') ) ? prevArrow.addClass('inactive') : prevArrow.removeClass('inactive');
	// 	( sectionsAvailable.filter('.visible').is(':last-of-type')  ) ? nextArrow.addClass('inactive') : nextArrow.removeClass('inactive');
	// }
    //
	// function resetSectionStyle() {
	// 	//on mobile - remove style applied with jQuery
	// 	sectionsAvailable.children('div').each(function(){
	// 		$(this).attr('style', '');
	// 	});
	// }
});
