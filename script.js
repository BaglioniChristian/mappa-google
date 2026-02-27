let map;
let marker;

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 41.9, lng: 12.5 },
    zoom: 8
  });
}

function getLocation() {
  navigator.geolocation.getCurrentPosition(function(position) {
    const pos = {
      lat: position.coords.latitude,
      lng: position.coords.longitude
    };

    map.setCenter(pos);
    map.setZoom(14);

    if (marker) marker.setMap(null);
    marker = new google.maps.Marker({
      position: pos,
      map: map
    });
  });
}

function loadCoords() {
  const lat = parseFloat(document.getElementById("lat").value);
  const lng = parseFloat(document.getElementById("lng").value);

  const pos = { lat: lat, lng: lng };

  map.setCenter(pos);
  map.setZoom(14);

  if (marker) marker.setMap(null);
  marker = new google.maps.Marker({
    position: pos,
    map: map
  });
}