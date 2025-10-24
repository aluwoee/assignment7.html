$(document).ready(function() {
console.log('jQuery loaded successfully');


// Change text and style
$('#btn-text').click(() => $('#demo-text').text('Text successfully changed using jQuery!'));
$('#btn-html').click(() => $('#demo-text').html('<b>Now it includes bold HTML text!</b>'));
$('#btn-style').click(() => $('.note').css({'background':'#f5f5dc','padding':'8px','border-radius':'6px'}).text('Style applied using class selector'));


// Show / Hide / Toggle
$('#hide-btn').click(() => $('#hide-text').hide(400));
$('#show-btn').click(() => $('#hide-text').show(400));
$('#toggle-btn').click(() => $('#hide-text').toggle(400));


// Fade
$('#fade-in').click(() => $('#fade-img').fadeIn(500));
$('#fade-out').click(() => $('#fade-img').fadeOut(500));
$('#fade-toggle').click(() => $('#fade-img').fadeToggle(500));


// Slide
$('#slide-toggle').click(() => $('#slide-panel').slideToggle(400));


// Add / Remove
let count = 3;
$('#add-item').click(() => $('#item-list').append('<li>Guest ' + count++ + '</li>'));
$('#remove-item').click(() => $('#item-list li:last').remove());


// Animation
$('#grow').click(() => $('#box').animate({width: '150px', height: '150px', left: '100px'}, 600));
$('#reset').click(() => $('#box').animate({width: '80px', height: '80px', left: '0'}, 400));


// Accordion
$('.accordion .title').click(function(){
const content = $(this).next('.content');
$('.accordion .content').not(content).slideUp(300);
content.slideToggle(300);
});
});