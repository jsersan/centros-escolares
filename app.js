// This example displays a marker at the center of Australia.
// When the user clicks the marker, an info window opens.

function initMap() {
    var map = new google.maps.Map(document.getElementById("map"), {
        zoom: 9.75,
        center: new google.maps.LatLng(42.9603479, -2.713411),
        mapTypeId: google.maps.MapTypeId.ROADMAP,
    });

    var infowindow = new google.maps.InfoWindow();

    var marker, i;

    for (i = 0; i < centros.length; i++) {
        var utm = "+proj=utm +zone=30";
        var wgs84 = "+proj=longlat +ellps=WGS84 +datum=WGS84 +no_defs";
        var convertido = proj4(utm, wgs84, [centros[i].COOR_X, centros[i].COOR_Y]);
        var lat = convertido[0];
        var long = convertido[1];

        marker = new google.maps.Marker({
            position: new google.maps.LatLng(long, lat),
            map: map,
        });

        google.maps.event.addListener(
            marker,
            "click",
            (function (marker, i) {
                return function () {
                    var contentString =
                        '<div id="content">' +
                        '<div id="siteNotice">' +
                        "</div>" +
                        '<h1 id="firstHeading" class="firstHeading">' +
                        centros[i].NOM +
                        "</h1>" +
                        '<div id="bodyContent">' +
                        "CCEN: " +
                        centros[i].CCEN +
                        "<br/>" +
                        "NOME: " +
                        centros[i].NOME +
                        "<br/>" +
                        "DGENRC: " +
                        centros[i].DGENRC +
                        "<br/>" +
                        "DGENRE: " +
                        centros[i].DGENRE +
                        "<br/>" +
                        "GENR: " +
                        centros[i].GENR +
                        "<br/>" +
                        "MUNI: " +
                        centros[i].MUNI +
                        "<br/>" +
                        "DMUNIC: " +
                        centros[i].DMUNIC +
                        "<br/>" +
                        "DMUNIE: " +
                        centros[i].DMUNIE +
                        "<br/>" +
                        "DTERRC: " +
                        centros[i].DTERRC +
                        "<br/>" +
                        "DTERRE: " +
                        centros[i].DTERRE +
                        "<br/>" +
                        "DEPE: " +
                        centros[i].DEPE +
                        "<br/>" +
                        "DTITUC: " +
                        centros[i].DTITUC +
                        "<br/>" +
                        "DOMI: " +
                        centros[i].DOMI +
                        "<br/>" +
                        "CPOS: " +
                        centros[i].CPOS +
                        "<br/>" +
                        "TEL1: " +
                        centros[i].TEL1 +
                        "<br/>" +
                        "TFAX: " +
                        centros[i].TFAX +
                        "<br/>" +
                        "EMAIL: " +
                        centros[i].EMAIL +
                        "<br/>" +
                        "</div>" +
                        "</div>";
                    infowindow.setContent(contentString);
                    infowindow.open(map, marker);
                };
            })(marker, i)
        );
    }
}