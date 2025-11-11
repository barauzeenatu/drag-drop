//sortable js for card layout
var cardSortable = document.getElementById('card-sortable');

new Sortable(cardSortable, {
    animation: 350,
    //easing: "cubic-bezier(1, 0, 0, 1)

    ghostClass: "sortable-ghost",  // Class name for the drop placeholder
	chosenClass: "sortable-chosen",  // Class name for the chosen item
	dragClass: "sortable-drag",  // Class name for the dragging item


    
	group: "card-sortable-example",
	store: {
		get: function (sortable) {
			var order = localStorage.getItem(sortable.options.group.name);
			return order ? order.split('|') : [];
		},

		set: function (sortable) {
			var order = sortable.toArray();
			localStorage.setItem(sortable.options.group.name, order.join('|'));
		}
	}
})


