//Init
var article = document.getElementsByTagName('article')[0];
var sections = document.getElementsByTagName('section');

function initLapozgato(){
    var st = window.pageYOffset || document.documentElement.scrollTop;
    // article.style.height = sumSectionHeight(0,sections.length)+"px";
    for (var i = 0; i < sections.length; i++) {
        sections[i].style.zIndex = sections.length - i;
        if (i == sections.length-1 ) {
            sections[i].style.height = sections[i].firstElementChild.scrollHeight + "px";
        }else{
            sections[i].style.height =  sumSectionHeight(i,sections.length)+"px";
        }
        if (st <  sumSectionHeight(0, i) ) {
            setSectionFixed(sections[i]);
        }else {
            setSectionAbsolute(sections[i]);
        }
    }
}
initLapozgato();

window.addEventListener('resize', function(){
    initLapozgato();
});


//Bind scroll
var lastScrollTop = 0;
window.addEventListener('scroll', function(){
    // console.log(article.offsetTop);
    var st = window.pageYOffset || document.documentElement.scrollTop;
    var absoluteSections = document.getElementsByClassName('absolute');
    var currentAbsoluteSection = absoluteSections[absoluteSections.length - 1];
    var currentAbsoluteSectionIndex = getElementIndex(currentAbsoluteSection);
    var absoluteSectionsHeight = sumSectionHeight(0, currentAbsoluteSectionIndex+1);

    if ( st > lastScrollTop && st >= absoluteSectionsHeight+10 && currentAbsoluteSectionIndex < sections.length-2 ){
       //Scrolling dow
       setSectionAbsolute(currentAbsoluteSection.nextElementSibling);
   } else if ( st <= sumSectionHeight(0, currentAbsoluteSectionIndex)+10 && currentAbsoluteSectionIndex > 0 ) {
       //Scrolling up
       setSectionFixed(currentAbsoluteSection);
    }

    lastScrollTop = st;

});


//Set sections as absolute or fixed
function setSectionAbsolute(element){
    var elementIndex = getElementIndex(element);
    element.style.position = 'absolute';
    if (elementIndex > 0) element.style.top = sumSectionHeight(0, elementIndex)+'px';
    element.classList.add('absolute');
}

function setSectionFixed(element){
    element.style.top = null;
    element.style.position = 'fixed';
    element.classList.remove('absolute');
}


//Helper functions
function sumSectionHeight(start, end){
    var sum = 0;
    for (var i = start; i < end; i++) {
        sum += sections[i].firstElementChild.scrollHeight;
    }
    return sum;
}

function getElementIndex(node) {
    var index = 0;
    while ( (node = node.previousElementSibling) ) {
        index++;
    }
    return index;
}
