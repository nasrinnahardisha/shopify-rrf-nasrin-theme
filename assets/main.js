jQuery(document).ready(function ($) {
  $(".cart-drawer-close").on("click", function () {
    $(".cart-drawer").addClass("hidden");
  });

  let wishList = localStorage.getItem("wishList");
  if (!wishList) {
    localStorage.setItem("wishList", JSON.stringify([]));
  } else {
    wishList = JSON.parse(wishList);
    wishList.forEach(function (product_id) {
      let wishListBtnSelector = $(`
			.wishlist-btn[data-product_id= "${product_id}"]`);
      wishListBtnSelector.find(".text").addClass("hidden");
      wishListBtnSelector.find(".wish-listed").removeClass("hidden");
    });

    console.log(wishList.length);
    $(".show-wish-list-btn > span").text(wishList.length);
  }

  $(".wishlist-btn").on("click", function () {
    let product_id = $(this).data("product_id");

    let wishList = localStorage.getItem("wishList");

    if (wishList) {
      wishList = JSON.parse(wishList);

      const index = wishList.indexOf(product_id);

      if (index !== -1) {
        $(this).find(".text").removeClass("hidden");
        $(this).find(".wish-listed").addClass("hidden");

        wishList.splice(index, 1);
      } else {
        $(this).find(".text").addClass("hidden");
        $(this).find(".wish-listed").removeClass("hidden");

        wishList.push(product_id);
      }
    } else {
      wishList = [product_id];
    }
    $(".show-wish-list-btn > span").text(wishList.length);
    localStorage.setItem("wishList", JSON.stringify(wishList));
  });

  $(document).on("click", ".popup-close-button", function () {
    $("#product-info-popup").addClass("hidden");
  });

  $(".quick-view-btn").on("click", function () {
    $(this).find(".text").addClass("hidden");
    $(this).find(".loading-icon").removeClass("hidden");

    let handle = $(this).data("product-handle");

    $.ajax({
      type: "GET",
      url: `/products/${handle}.js`,
      dataType: "json",
      headers: {
        "Content-Type": "application/json",
      },
      success: function (response) {
        console.log(response);
        $("#product-info-popup").removeClass("hidden").empty().append(` 
			 <div class="fixed w-full h-full bg-black z-10 top-0 left-0 opacity-60"></div>
            <div class="fixed left-0 top-24 w-full z-20">
               <div class="p-8 min-w-7xl rounded-2xl max-w-7xl mx-auto bg-white relative">
               <button class="right-0 top-0 p-4 absolute cursor-pointer popup-close-button"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-6">
    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg></button>
               <div class="flex gap-4 items-center">
               <div class="flex-1">
                 <img src="${response.featured_image}" alt="" width="" height="">
                </div>
            <div class="flex-1">
              <h2 class="text-4xl font-bold text-black mb-3">${response.title}</h2>
              <p class="text-xl mb-8">$3,699.00</p>
              <div class="mb-4 ">
			  <span class="text-2xl">${response.description}</span>
                 <br/>     Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo, ullam?    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo, ullam?
              </div>
              <button class="bg-black px-6 py-3 text-lg uppercase text-white rounded ">Add To Cart</button>
            </div>
          </div>
        </div>
      </div>`);

        $(".quick-view-btn .text").removeClass("hidden");
        $(".quick-view-btn .loading-icon").addClass("hidden");
      },
    });
  });
});
