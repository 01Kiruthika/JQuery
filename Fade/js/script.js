$(document).ready(() => {

    $("#fadein").on("click", () => {
        // alert("hello")
        $(".box1").fadeIn()
        $(".box2").fadeIn(3000)
        $(".box3").fadeIn("slow")
    })

    $("#fadeout").on("click", () => {
        // alert("hello")
        $(".box1").fadeOut(2000)
        $(".box2").fadeOut(3000)
        $(".box3").fadeOut("slow")
    })
    $("#fadeto").on("click", () => {
        // alert("hello")
        $(".box1").fadeTo('fast', 0.5)
        $(".box2").fadeTo('slow', 0.2)
        $(".box3").fadeTo(2000, 0.3)
    })

    $('#empty').on("click", () => {
        $(".container").empty()
    })
    $('#remove').on("click", () => {
        $(".container").remove()
    })

})