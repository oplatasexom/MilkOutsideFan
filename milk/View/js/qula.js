

    /* fixed header */

    $(function() {
        var header = $("#header"),
        introH = $("#top").innerHeight(),
        scrollOffset = $(window).scrollTop();


        checkScroll(scrollOffset);

        $(window).on("scroll", function() {
            scrollOffset = $(this).scrollTop();

            checkScroll(scrollOffset);


        });

        function checkScroll(scrollOffset) {
            if( scrollOffset >= introH ) {
                header.addClass("fixed");
            } else {
                header.removeClass("fixed");
            }
        }


        /* slider */


        $("[data-slider]").slick({
            infinite: true,
            fade: false, 
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            autoplay: true,
            autoplaySpeed: 3500

        });


        /* nav toggle */

        $("#burger").on("click", function(event) {
            event.preventDefault();

            $(this).toggleClass("burger-active");
            $("#nav-links").toggleClass("active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links2").toggleClass("active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links3").toggleClass("active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links4").toggleClass("active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links5").toggleClass("active");
        });


    });