jQuery(document).ready(function ($) {
  function populateCartItems(items) {
	
	$("#cart-items").empty();
    $.each(items, function (index, item) {
      $("#cart-items").append(`
                <div class="flex pb-4 border-b border-[#0000001A]">
                    <div class="w-[70%] flex items-center gap-5">
                      
                        <img src="${item.image}" alt="Product Image" width="200" height="" >
                      <div class="">
                        <div class="text-[20px] text-[#000000] font-bold">${item.product_title}</div>
                        <div class="text-[20px] text-[#000000] font-bold">Quantity : ${item.quantity}</div>
                        <div class="text-[20px] text-[#000000] font-bold">Price : ${item.variant_title}</div>
                      </div>
                    </div>
                    <div class="w-[30%] flex flex-col justify-between items-end">
                      <a href="">
                        <button type="button" data-item-id="${item.id}" class="text-red-600 hover:text-red-800 remove-item-form-cart">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="red"
                            viewBox="0 0 24 24"
                            stroke="red"
                            class="w-6 h-6"
                          >
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m2 0v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6h16zM10 11v6M14 11v6"></path>
                          </svg>
                        </button>
                      </a>
                    </div>
                  </div>
            `);
    });
  }

  $.ajax({
    type: "GET",
    url: "/cart.js",
    dataType: "json",
    success: function (response) {


	  console.log(response);


	  populateCartItems(response.items);
    },
  });



  $(document).on("click", ".remove-item-form-cart", function (e) {
    e.preventDefault();
    let itemId = $(this).data("item-id");
    let updates = {};
    updates[itemId] = 0;


    $.ajax({
      type: "POST",
      url: "/cart/update.js",

      data: JSON.stringify({updates}),
      dataType: "json",
	  headers: {
        "Content-Type": "application/json",
      },
      success: function (response) {


		populateCartItems(response.items);

      }
    });
  });
});
