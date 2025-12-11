<?php
session_start();
header("Content-Type: text/html; charset=utf-8");
$ip_client = $_SERVER['REMOTE_ADDR'];
$url = $_SERVER['HTTP_REFERER'];
if(strpos($url, "?") === false){$urlRex = $url;}else{$urlRex = strstr($url, '?', true);}
$name = $_POST['name']; 
$phone = $_POST['phone'];
$api_token = 'g1jtKt4VVxSrLoN1w7pVYKLeVxiBORlW8ou1SqwIY1JfkPbohNU4mW7DRIBO';
$sale_type_id = 1; 
$source_id = 311;
$offer_id = 17274; 
$price = 89.99; 
$quantity = 1;


if (!preg_match("/^\+375(29|25|33|44)\d{7}$/", $phone)) {
  echo "<h1> Ошибка! Неверный формат телефона. Вернитесь <a style='color: blue;' onclick='javascript:history.back();'>НАЗАД</a>, проверьте данные и попытайтесь снова.</h1>";
  exit();
}

if (isset($_SESSION['form_submitted_OPY5UQ511237']) && $_SESSION['form_submitted_OPY5UQ511237'] === true) {
  die("Вы уже отправили заявку.");
} else {
  $_SESSION['form_submitted_OPY5UQ511237'] = true;
}


$message = [
    'api_token' => $api_token,
    'order' => [
        'phone' => $phone, 
        'name' => $name, 
        'source_id' => $source_id,
		'sale_type_id' => $sale_type_id,
		    'customFields' =>[
				'132' => $urlRex,
        '133' => $ip_client,
			],
        'products' => [
          [
              'offer_id' => $offer_id, 
              'price' => $price, 
              'quantity' => $quantity, 
          ]
            
        ]
    ],
];

$curl = curl_init();
curl_setopt($curl, CURLOPT_URL, 'https://lux.spstudio.by/api/orders');
curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
curl_setopt($curl, CURLOPT_POST, true);
curl_setopt($curl, CURLOPT_POSTFIELDS, http_build_query($message));
$result = json_decode(curl_exec($curl), true);

$pixel = $_POST['pixel'];
header("Location: thank.html?pixel=" . $pixel);


?>
