function getQueryParam(param) {
	var urlParams = new URLSearchParams(window.location.search);
	return urlParams.get(param);
}
var dynamicPixel = getQueryParam('pixel');
	
if (dynamicPixel) {
		!function (w, d, t) {
		  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++
)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=i+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
		
		  ttq.load(dynamicPixel);
		  ttq.page();
		}(window, document, 'ttq');
}

window.onload = function() {
	var forms = document.getElementsByTagName('form'); // Получаем все формы на странице
	Array.from(forms).forEach(function(form) { // Преобразуем HTMLCollection в массив и проходим по нему
		form.addEventListener('submit', function(event) {
			var pixel = getQueryParam('pixel'); // Получаем значение пикселя

			if (pixel && window.ttq) {
				ttq.track('SabmitForm');
				ttq
			}

			if (pixel) {
				// Создаем скрытое поле для пикселя
				var pixelInput = document.createElement('input');
				pixelInput.type = 'hidden';
				pixelInput.name = 'pixel';
				pixelInput.value = pixel;

				// Добавляем скрытое поле в форму
				form.appendChild(pixelInput);
			}
		});
	});
};