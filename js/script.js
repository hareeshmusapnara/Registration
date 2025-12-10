$(document).ready(function(){
    // Form submission with loading animation
    $("#submitBtn").click(function(e) {
        e.preventDefault();
        
        // Add loading class
        $(this).addClass('loading').text('');
        
        // Simulate form processing
        setTimeout(() => {
            $(this).removeClass('loading').text('Submit');
            alert("Form submitted successfully!");
        }, 2000);
    });
    
    // Add focus animations to labels
    $('input, textarea, select').focus(function() {
        $(this).prev('label').css('color', '#667eea');
    });
    
    $('input, textarea, select').blur(function() {
        $(this).prev('label').css('color', '#555');
    });
});