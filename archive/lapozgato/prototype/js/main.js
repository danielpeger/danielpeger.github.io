//Init
var article = document.getElementsByTagName('article')[0];
var sections = article.getElementsByTagName('section');
var portrait= window.getComputedStyle(document.querySelector('body'), ':before').getPropertyValue('content') == "\"portrait\"" ? true : false;
var sectionHeights = [];

window.onload = function(e){ initLapozgato(); };
window.addEventListener('resize', function(){ initLapozgato(); });

function initLapozgato(){
    var st = window.pageYOffset || document.documentElement.scrollTop;
    measureSectionHeights();
    for (var i = 0; i < sections.length; i++) {
        sections[i].style.zIndex = sections.length - i;
        if (i == sections.length-1 ) {
            sections[i].style.height = sectionHeights[i]+'px';
        }else{
            sections[i].style.height =  sumSectionHeight(i,sections.length)+'px';
        }
        if (st <  sumSectionHeight(0, i) && sections[i]) {
            setSectionFixed(sections[i]);
        }else {
            setSectionAbsolute(sections[i]);
        }
    }
    // if (portrait) {
    //     var twoColLayouts = article.getElementsByClassName('layout-2col');
    //     for (var i = 0; i < twoColLayouts.length; i++) {
    //         var frame = twoColLayouts[i].getElementsByClassName('frame')[0];
    //         var articleBody = twoColLayouts[i].getElementsByClassName('article-body')[0];
    //         if (articleBody && frame) {
    //             articleBody.style.marginTop = -(window.innerHeight-(frame.getElementsByTagName('img')[0].offsetHeight))+'px';
    //         }
    //     }
    // }
}

//Bind scroll
var lastScrollTop = 0;
window.addEventListener('scroll', handleScroll);

function handleScroll(){
    var st = window.pageYOffset || document.documentElement.scrollTop;
    var absoluteSections = document.getElementsByClassName('absolute');
    var currentAbsoluteSection = absoluteSections[absoluteSections.length - 1];
    var currentAbsoluteSectionIndex = getElementIndex(currentAbsoluteSection);
    var absoluteSectionsHeight = sumSectionHeight(0, currentAbsoluteSectionIndex+1);

    // playVisibleVideos();

    if ( st > lastScrollTop && st >= absoluteSectionsHeight  ){
       //Scrolling down
       setSectionAbsolute(currentAbsoluteSection.nextElementSibling);
   } else if ( st <= sumSectionHeight(0, currentAbsoluteSectionIndex) && currentAbsoluteSectionIndex > 0 ) {
       //Scrolling up
       setSectionFixed(currentAbsoluteSection);
    }

    lastScrollTop = st;
}

//Bind arrow buttons
window.addEventListener('keydown', function(e){
    e = e || window.event;
    var absoluteSections = document.getElementsByClassName('absolute');
    var currentAbsoluteSection = absoluteSections[absoluteSections.length - 1];
    var currentAbsoluteSectionIndex = getElementIndex(currentAbsoluteSection);
    var nextSectionsHeight = sumSectionHeight(0, currentAbsoluteSectionIndex + 1);
    var prevSectionsHeight = sumSectionHeight(0, currentAbsoluteSectionIndex);

    if (e.keyCode == '38') {
        // up arrow
        e.preventDefault();
        scrollTo(document.documentElement, prevSectionsHeight, 500);
        // window.scrollTo(0, prevSectionsHeight);
        if ( currentAbsoluteSectionIndex > 0 ) {
            setSectionFixed(currentAbsoluteSection);
        }
    }
    else if (e.keyCode == '40') {
        // down arrow
        e.preventDefault();
        scrollTo(document.documentElement, nextSectionsHeight, 500);
        // window.scrollTo(0, nextSectionsHeight);
        if ( currentAbsoluteSectionIndex < absoluteSections.length - 1 ) {
            setSectionAbsolute(currentAbsoluteSection.nextElementSibling);
        }
    }
});


//Set sections as absolute or fixed
function setSectionAbsolute(element){
    var elementIndex = getElementIndex(element);
    element.style.position = 'absolute';
    if (element.nextElementSibling) element.nextElementSibling.style.display = 'initial';
    if (elementIndex > 0) element.style.top = sumSectionHeight(0, elementIndex)+'px';
    element.classList.remove('fixed');
    element.classList.add('absolute');
}

function setSectionFixed(element){
    element.style.top = null;
    element.style.position = 'fixed';
    // TODO: ne rendereljük a 2vel korábbi absolute slideokat se
    if (element.nextElementSibling) element.nextElementSibling.style.display = 'none';
    element.classList.remove('absolute');
    element.classList.add('fixed');
}


//Helper functions
function measureSectionHeights(){
    sectionHeights = [];
    for (var i = 0; i < sections.length; i++) {
        sections[i].style.display = 'initial';
        // if (sections[i].firstElementChild.classList.contains('layout-2col') && portrait) {
        //     sectionHeights.push(sections[i].firstElementChild.offsetHeight + sections[i].getElementsByClassName('frame')[0].offsetHeight);
        // }else{
            sectionHeights.push(sections[i].firstElementChild.offsetHeight);
        // }
    }
}

// function playVisibleVideos(){
//     var st = window.pageYOffset || document.documentElement.scrollTop;
//     for (var i = 0; i < sections.length; i++) {
//         var videosInSection = sections[i].getElementsByTagName('video');
//         if (st >= sumSectionHeight(0, i-1) && st < sumSectionHeight(0, i+1)) {
//             for (var j = 0; j < videosInSection.length; j++) {
//                 if (!videosInSection[j].classList.contains('playing')) {
//                     videosInSection[j].play();
//                     videosInSection[j].classList.add('playing');
//                 }
//             }
//         }else {
//             for (var k = 0; k < videosInSection.length; k++) {
//                 if (videosInSection[k].classList.contains('playing')) {
//                     videosInSection[k].pause();
//                     videosInSection[k].classList.remove('playing');
//                 }
//             }
//         }
//     }
// }

function sumSectionHeight(start, end){
    var sum= 0;
    for (var i = start; i < end; i++) {
        sum += sectionHeights[i];
    }
    return sum;
}

function getElementIndex(node) {
    var index = 0;
    while ( node && node.previousElementSibling && (node = node.previousElementSibling) ) {
        index++;
    }
    return index;
}

function getParentByTagName(node, tagname) {
	var parent;
	if (node === null || tagname === '') return;
	parent  = node.parentNode;
	tagname = tagname.toUpperCase();

	while (parent.tagName !== "HTML") {
		if (parent.tagName === tagname) {
			return parent;
		}
		parent = parent.parentNode;
	}

	return parent;
}

function scrollTo(element, to, duration) {
    var start = element.scrollTop,
        change = to - start,
        currentTime = 0,
        increment = 20;

    var animateScroll = function(){
        currentTime += increment;
        var val = Math.easeInOutQuad(currentTime, start, change, duration);
        element.scrollTop = val;
        if(currentTime < duration) {
            setTimeout(animateScroll, increment);
        }
    };
    animateScroll();
}

//t = current time
//b = start value
//c = change in value
//d = duration
Math.easeInOutQuad = function (t, b, c, d) {
	t /= d/2;
	if (t < 1) return c/2*t*t + b;
	t--;
	return -c/2 * (t*(t-2) - 1) + b;
};
