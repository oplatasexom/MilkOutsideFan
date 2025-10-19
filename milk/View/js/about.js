   
   /* header fixed */
   
   $(function() {
        var header = $("#header"),
        introH = $("#mainText").innerHeight(),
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



        /* nav toggle */

        $("#burger").on("click", function(event) {
            event.preventDefault();

            $(this).toggleClass("burger-active");
            $("#nav-links").toggleClass("nav-active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links2").toggleClass("nav-active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links3").toggleClass("nav-active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links4").toggleClass("nav-active");
        });


        $("#burger").on("click", function(event) {
            event.preventDefault();

            $("#nav-links5").toggleClass("nav-active");
        });

    });