(function () {
	var buttons = document.querySelectorAll('.tab-button');
	var panels = document.querySelectorAll('.tab-panel');

	function show(id) {
		buttons.forEach(function (button) {
			var on = button.getAttribute('data-tab') === id;
			button.classList.toggle('is-active', on);
			button.setAttribute('aria-selected', on ? 'true' : 'false');
		});

		panels.forEach(function (panel) {
			panel.classList.toggle('is-active', panel.id === id);
		});
	}

	buttons.forEach(function (button) {
		button.addEventListener('click', function () {
			show(button.getAttribute('data-tab'));
		});
	});
}());
