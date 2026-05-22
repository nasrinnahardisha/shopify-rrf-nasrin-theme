jQuery(document).ready(function ($) {
  let addToCartForm = document.querySelector('form[action$="/cart/add"]');

  $(addToCartForm).on("submit", function (e) {
    e.preventDefault();
    console.log("form submitted");

    $(this).find("button[type=submit]").empty().append(`
            <svg class="animate-spin h-5 w-5 mr-2 text-center" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0116 0 8 8 0 01-16 0zm2 0a6 6 0 01-12 0z"></path>
            </svg>
        `);

    let formData = {
      items: [
        {
          id: $("#variants_id").val(),
          quantity: $("input[name=quantity]").val(),
        },
      ],
    };

    $.ajax({
      type: "POST",
      url: "/cart/add.js",
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify(formData),
      dataType: "json",
      success: function (response) {


        
        $.ajax({
          type: "GET",
          url: "/cart.js",
          success: function (response) {
            console.log(response);
          },
        });

        // $("#cart-drawer-items").empty();

        // $.each(response.items, function (index, item) {
        //   console.log(item);
        //   $("#cart-drawer-items").append(`
        //       <div class="flex gap-3 mb-6">
        //       <div class="w-24 mb-3 mr-3">
        //         <img
        //           src=" ${item.image}"
        //           width=""
        //           height=""
        //           alt="logo"
        //         >
        //       </div>
        //       <div class="ml-3">
        //         <h3> ${item.product_title}</h3>
        //         <p> ${item.variant_title}<br/> Quantity:${item.quantity} </p>
        //       </div>
        //     </div>

        //   `);
        // });

        // $(addToCartForm).find("button[type=submit]").text("Add to cart");

        // window.location.href = "/cart";

        $(".cart-drawer").removeClass("hidden");
      },
      error: function (error) {
        console.log(error);
        $(addToCartForm).find("button[type=submit]").text("Add to cart");
      },
    });
  });
});

// jquery(document).ready(function($) {
//     let addToCartForm =document.querySelector('form[action$="/cart/add"]');

//     $(addToCartForm).on("submit", function(e) {
//         e.preventDefault();
//         console.log("form submitted");

//         $(this).find('button[type=submit]').text('Loading...');

//         let formData={
//             items:[
//                 {
//                     id: $("#variants_id").val(),
//                     quantity: $("input[name=quantity]").val()
//                 }
//             ]
//         };

//         $.ajax({
//             type: "POST",
//             url: "/cart/add.js",
//             headers:{
//                 "Content-Type":"application/json",
//             },
//             data: JSON.stringify(formData),
//             dataType:"json",
//             success: function(response){
//                 console.log(response);

//                 $(addToCartForm).find('button[type=submit]').text('add to cart');
//                 window.location.href = "/cart";
//             },

//             error: function(error){
//                 console.log(error);

//                 $(addToCartForm).find('button[type=submit]').text('add to cart');
//             }
//         });
//     })
// })
