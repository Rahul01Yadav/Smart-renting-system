#include <WiFi.h>
#include <HTTPClient.h>

const char* ssid = "YOUR_WIFI";
const char* password = "YOUR_PASS";

int relay = 23;

void setup() {
  pinMode(relay, OUTPUT);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED);
}

void loop() {
  HTTPClient http;
  http.begin("http://YOUR_IP:3000/status");

  int code = http.GET();

  if (code > 0) {
    String data = http.getString();

    if (data.indexOf("ON") != -1) {
      digitalWrite(relay, HIGH);
    } else {
      digitalWrite(relay, LOW);
    }
  }

  http.end();
  delay(5000);
}