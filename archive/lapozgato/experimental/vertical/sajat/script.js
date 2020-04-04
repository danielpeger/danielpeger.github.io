//Initialize, set section z-indexes
var sections = document.getElementsByTagName('section');
for (var i = 0; i < sections.length; i++) {
    sections[i].style.zIndex = sections.length - i;
}
resizeSections();


//Resize sections
window.addEventListener('resize', function(){ resizeSections(); });
function resizeSections(){
    for (var i = 0; i < sections.length; i++) {
        if (i != sections.length-1) {
            sections[i].style.height = "auto";
            sections[i].style.height = sections[i].getBoundingClientRect().height + document.documentElement.clientHeight +'px';
        }
    }
    var hiddenSections = document.getElementsByClassName('hidden');
    for (var i = 0; i < hiddenSections.length; i++) {
        var hiddenSlide = hiddenSections[i].getElementsByClassName('slide')[0];
        hiddenSlide.style.transform = 'translateY('+ -hiddenSlide.getBoundingClientRect().height + 'px)';
    }
}

//Set active section
window.onscroll = function(){ setActiveSection(); };
function setActiveSection(){
    var currentActiveSection = document.getElementsByClassName('active')[0];
    var currentActiveSlide = currentActiveSection.getElementsByClassName('slide')[0];

    if ( currentActiveSlide.getBoundingClientRect().bottom <= 0 ) {
        currentActiveSection.classList.remove('active');
        currentActiveSection.classList.add('hidden');
        currentActiveSection.style.zIndex = -1;
        window.scrollTo(0, 0);
        // currentActiveSection.style.transform = 'translateY('+ -currentActiveSlide.getBoundingClientRect().height + 'px)';
        currentActiveSection.nextElementSibling.classList.add('active');
    }
    console.log(currentActiveSlide.getBoundingClientRect().top);
    // if ( currentActiveSlide.getBoundingClientRect().top >= 0 ) {
    //     currentActiveSection.classList.remove('active');
    //     currentActiveSection.previousElementSibling.classList.remove('hidden');
    //     currentActiveSection.previousElementSibling.classList.add('active');
    //     // currentActiveSection.previousElementSibling.style.zIndex = 5;
    // }
}
