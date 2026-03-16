const client = mqtt.connect("wss://broker.hivemq.com:8884/mqtt");

client.on("connect", function () {
    console.log("Conectado al broker");
    client.subscribe("chat/sala1");
});

client.on("message", function (topic, message) {
    let chat = document.getElementById("chat");
    let li = document.createElement("li");
    li.textContent = message.toString();
    chat.appendChild(li);
});

function enviar() {
    let msg = document.getElementById("mensaje").value;
    client.publish("chat/sala1", msg);
}