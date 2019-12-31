$(document).ready(function() {
    $('article').fullpage({
        scrollOverflow: true,
        // scrollingSpeed: 500,
        normalScrollElements: '.sticky',
        scrollOverflowOptions:{
            scrollbars: false
        },
        onLeave: function(index, nextIndex, direction){
            document.getElementsByClassName('progress')[0].innerHTML = nextIndex + ' / ' + document.getElementsByTagName('section').length;
            if (nextIndex == 1) {
                document.getElementsByClassName('article-title')[0].classList.add('hidden');
            }else {
                document.getElementsByClassName('article-title')[0].classList.remove('hidden');
            }
        }
    });

    // var toAnim = document.getElementsByClassName('to-anim');
    // for (var i = 0; i < toAnim.length; i++) {
    //     if (toAnim[i].classList.contains('to-anim')) {
    //         toAnim[i].classList.add('anim-ready');
    //     }
    // }
});

$(document).on('click', '.arrow-down', function(){
  $.fn.fullpage.moveSectionDown();
});


//Sticky element
window.addEventListener('wheel', handleScroll);
function handleScroll(){
    var sticky = document.getElementsByClassName('sticky')[0];
    if (findAncestor(sticky, 'fp-scroller').style.transform != 'translate(0px, 0px) translateZ(0px)') {
        var endSlice = getPosition(findAncestor(sticky, 'fp-scroller').style.transform, 'px', 2);
        var scrollerTransformY = Number(findAncestor(sticky, 'fp-scroller').style.transform.slice(15,endSlice));
        sticky.style.transform = 'translate(0px, '+ -scrollerTransformY +'px) translateZ(0px)';
    }
}

function findAncestor (el, cls) {
    while ((el = el.parentElement) && !el.classList.contains(cls));
    return el;
}

function getPosition(string, subString, index) {
   return string.split(subString, index).join(subString).length;
}
