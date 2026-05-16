// upload this code to esp
#include <WiFi.h>
#include <WebServer.h>

#define RELAY_BULB 26
#define RELAY_VALVE 12

const char* ssid = "wifi_name";
const char* password = "wifi_pass";

WebServer server(80);


void handleOFF() {
  digitalWrite(RELAY_BULB, HIGH);   
  digitalWrite(RELAY_VALVE, HIGH);  

  server.send(200, "text/plain", "Power & Water OFF");
}


void handleON() {
  digitalWrite(RELAY_BULB, LOW);    
  digitalWrite(RELAY_VALVE, LOW);   

  server.send(200, "text/plain", "Power & Water ON");
}

void setup() {
  Serial.begin(115200);

  pinMode(RELAY_BULB, OUTPUT);
  pinMode(RELAY_VALVE, OUTPUT);


  digitalWrite(RELAY_BULB, LOW);
  digitalWrite(RELAY_VALVE, LOW);

  WiFi.begin(ssid, password);
  Serial.print("Connecting...");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConnected!");
  Serial.println(WiFi.localIP());

  server.on("/off", handleOFF);
  server.on("/on", handleON);

  server.begin();
}

void loop() {
  server.handleClient();
}
