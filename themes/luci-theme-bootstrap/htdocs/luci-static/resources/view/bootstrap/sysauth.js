'use strict';
'require ui';
'require view';

return view.extend({
	render() {
		const section = document.querySelector('section');
		const form = document.querySelector('form');
		const btn = form.querySelector('button[type="submit"]');

		section.removeAttribute('hidden');

		form.addEventListener('submit', () => {
			btn.disabled = true;
			btn.textContent = _('Logging in…');
		});

		document.querySelector('input[type="password"]').focus();

		return section;
	},
	addFooter() {},
});
