const song = document.getElementById("audio");

document.getElementById("playMusic").addEventListener("click", function () {
    song.play();
    this.style.display = "none";
});

// Animasi fade
$(window).on("load", function () {

    $(window).scroll(function () {

        var windowBottom = $(this).scrollTop() + $(this).innerHeight();

        $(".fade").each(function () {

            var objectBottom = $(this).offset().top + $(this).outerHeight();

            if (objectBottom < windowBottom) {

                if ($(this).css("opacity") == 0) {
                    $(this).fadeTo(500, 1);
                }

            } else {

                if ($(this).css("opacity") == 1) {
                    $(this).fadeTo(500, 0);
                }

            }

        });

    }).scroll();

});

// Tombol ke Cards
$(".button").click(function () {

    window.location.href = "CardsPage.html";

});