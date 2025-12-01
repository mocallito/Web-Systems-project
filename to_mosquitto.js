//Global variables
var mqtt;
var reconnectTimeout = 2000;
var host="192.168.43.165"

var port=9001
var debounce=false
connected_flag=0;

//called when client connect to mosquitto broker
function onConnect(){
    console.log("Connected");
    connected_flag=1;
    sqos=0;
    var subscribe_options={
        qos:sqos,
        };
    mqtt.subscribe("experiment/test",subscribe_options);
    mqtt.subscribe("experiment/user",subscribe_options);
    mqtt.subscribe("device/status",subscribe_options);
    turn_on()

}

//Set up mosquitto broker connection
function MQTTconnect(){
    console.log("connecting to " + host + " " + port);

    mqtt = new Paho.MQTT.Client(host,port,"random-id");
    mqtt.onMessageArrived = onMessageArrived;
    var options = {

        timeout: 300,
        onSuccess: onConnect,
        onFailure: onFailure
    };
    mqtt.onConnectionLost = onConnectionLost;
    mqtt.onMessageArrived = onMessageArrived;
    mqtt.connect(options);
}
function onFailure(message){
    console.log(message)
    setTimeout(MQTTconnect,reconnectTimeout);
}

//called when the client loses connection
function onConnectionLost(responseObject) {
    if (responseObject.errorCode !== 0) {
    console.log("onConnectionLost:"+responseObject.errorMessage);
    const status_field=document.getElementById("status");
    status_field.innerHTML='Website disconnected, please refresh!'
    }
}

//called when there is message from topic experiment/test
var updateCount=0
function pushData(data)
{
    if(data)
    {
        
        if(pulsechart.data.labels.length>15)//>5
        {
            pulsechart.data.labels.shift();
            pulsechart.data.datasets[0].data.shift();
        }
        pulsechart.data.labels.push(data['time'].toString());
        pulsechart.data.datasets[0].data.push(data['value'].toString());
        updateCount++;
        pulsechart.update();
    }

}

//called when a message arrives
function onMessageArrived(message) {
    out_msg="Message recieved " + message.payloadString;

    if (message.destinationName == "device/status"){
        console.log("Topic2: ", message.payloadString);
        const status_field=document.getElementById("status");
        status_field.innerHTML='Heart Sensor ' + message.payloadString
        if(message.payloadString=="DISCONNECTED")
        {
            debounce=false
        }
    }
    else if(message.destinationName == "experiment/test"){
        to_javascript=JSON.parse(message.payloadString)
        pushData(to_javascript);
    }
}

//Functions to send message
function turn_off(){
    if (connected_flag==0){
		out_msg="<b>Not Connected so can't send</b>"
		console.log(out_msg);
        return false;
    }
    var qos=1;
    message = new Paho.MQTT.Message("Stopped");
    message.destinationName = "experiment/user"; //publish to topic
    message.qos=qos;
    mqtt.send(message);
}

function turn_on(){
    if (connected_flag==0){
		out_msg="<b>Not Connected so can't send</b>"
		console.log(out_msg);
        return false;
    }
    var qos=1;
    message = new Paho.MQTT.Message("Scanning");
    message.destinationName = "experiment/user"; //publish to topic
    message.qos=qos;
    mqtt.send(message);
}

function restart(){
    if (connected_flag==0){
		out_msg="<b>Not Connected so can't send</b>"
		console.log(out_msg);
        return false;
    }
    if(debounce==false)
    {
        debounce=true
        var qos=1;
        message = new Paho.MQTT.Message("1");
        message.destinationName = "experiment/user"; //publish to topic
        message.qos=qos;
        mqtt.send(message);
    }
}

//Connecting to mosquitto broker
MQTTconnect();

//Adding event listener to buttons
var off_button = document.getElementsByClassName("off_signal")
for (var i = 0; i<off_button.length;i++)
{
    off_button[i].addEventListener('click',event => {
        turn_off();
    });
}

var on_button = document.getElementById("on_signal")
on_button.addEventListener('click',event => {
    turn_on();
});

var restart_button = document.getElementById("restart_signal")
restart_button.addEventListener('click',event => {
    restart();
});