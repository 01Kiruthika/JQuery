$(document).ready(function () {

    // Get the value
    let a = $("h3").text()
    console.log(a);

    let b = $(".box").html()
    console.log(b);

    let c = $(".box h5").text()
    console.log(c);

    let d = $("#name").val()
    console.log(d);


    //Set the value===>Add the value inside the bracket.
    a = $("h3").text("WELCOME TO JQUERY INTRODUCTION CLASS")
    // console.log(a);

    b = $(".box").html("<h4>Hello</h4>  <h5>Hello,Welcome</h5>")
    // console.log(b);

    c = $(".box h5").text("Hi,I am Kalaivani")
    // console.log(c);

    d = $("#name").val("Hi,I am input box")
    // console.log(d);

    //CSS

    //Single Property==>To separate as comma
    $("h1").css('background-color', 'teal')
    $("h1").css('color', 'white')
    $("h1").css('text-align', 'center')


    //Multiple Property==>To use an object
    $("h3").css({
        'background-color': 'blue',
        'color': 'white',
        'text-align': 'center',
        'padding': '5px'
    })


    //Events
    //Single Events
    $("#name").focus(function () {
        $(this).css({
            'background-color': 'red',
            'color': 'white',
        })
    })

    $("#name").blur(function () {
        $(this).css({
            'background-color': 'white',
            'color': 'black',
        })
    })

    $(".add").click(function () {
        $(".box h5").addClass("bg-yellow")
    })

    $(".add").mouseleave(function () {
        $(".box h5").removeClass("bg-yellow")
    })

    $('#toggle').click(function () {
        $(".box h5").toggleClass("bg-yellow")
    })


    //Multiple Events==>To use on for multiple events

    // $('.multipletoggle').on("click",()=>{
    //     $('.box h4').css({
    //         'background-color':'red'
    //     })
    // })

    $('#multipletoggle').on({
        click: function () {
            $('.box h4').css({
                'background-color': 'green',
                'color': 'white',
                'text-align': 'center'
            })
        },

        dblclick: function () {
            $('.box h4').css({
                'background-color': 'red',
                'color': 'white',
                'text-align': 'center'
            })

        },
        mouseleave: function () {
            $('.box h4').css({
                'color': 'black',
                'background-color': 'white',
                'text-align': 'start'
            })
        }
    })




    //Hide ,Show

    $('#hide').on('click', () => {
        $('.box').hide('slow')
    })


    $('#show').on('click', () => {
        $('.box').show(2000)
    })





})