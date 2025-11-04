<?php
if (isset($_GET['city'])) {
    $city = urlencode($_GET['city']);
    $apiKey = "0ac4a31676a14dd7ab0113349250411";
    $url = "https://api.weatherapi.com/v1/current.json?key={$apiKey}&q={$city}";

    $response = @file_get_contents($url);

    if ($response === FALSE) {
        http_response_code(500);
        echo json_encode(["error" => "Failed to fetch data."]);
    } else {
        echo $response;
    }
}
?>
