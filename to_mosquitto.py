import paho.mqtt.client as mqtt
import RPi.GPIO as GPIO
import explorerhat
import time
import os
import MySQLdb
import json
import math

#Defining variables
stop=True
advanced=False
UpperThreshold = 2.6
LowerThreshold = 2.4
LastTime=0
BPMTiming=False
BeatComplete=False
BPM=0
ipaddress="192.168.43.165"

#Setting up database connection
db = MySQLdb.connect(
	host=ipaddress,
	user="root",
	passwd="",
	db="webproject")

#Callback functions
def on_connect(client, userdata, flags, rc):
	if rc == 0:
		mqttc.subscribe('experiment/test')
		mqttc.subscribe('experiment/user')
		mqttc.subscribe('device/status')
		mqttc.publish('device/status', "ONLINE", qos=1)
		print("Connected")
	else:
		print("Connect - Error")

def on_disconnect(client, userdata, rc):
	if rc != 0:
		mqttc.publish('device/status', "OFFLINE", qos=1)

def on_message(client, obj, msg):
	global waiting, warning, blocking, stop, advanced

	if(msg.topic == 'experiment/user'):
		if(msg.payload=='Stopped'):
			explorerhat.output.one.off()
			stop=True
		elif(msg.payload=='Scanning'):
			explorerhat.output.one.on()
			stop=False

def on_publish(client, obj, mid):
	print("on_publish callback: " + str(mid))

def on_subscribe(client, obj, mid, granted_qos):
	print("Subscribed: " + str(mid) + " " + str(granted_qos))

#Calculate function
def BPMcalculate(sekund,value):
	global LastTime, BPMTiming, BeatComplete, BPM, LowerThreshold, UpperThreshold
	if value>UpperThreshold and value<4:
		if BeatComplete:
			BPM=sekund-LastTime
			BPM=int(60*1/BPM)
			BPMTiming=False
			BeatComplete=False
		if BPMTiming==False:
			LastTime=sekund
			BPMTiming=True
	if(value<LowerThreshold and value > 2)&BPMTiming:
		BeatComplete=True
	#return BPM

#Setting up mosquitto broker connection
mqttc = mqtt.Client()

#Attaching routines
mqttc.on_connect    = on_connect
mqttc.on_disconnect = on_disconnect
mqttc.on_subscribe  = on_subscribe
mqttc.on_message    = on_message
mqttc.on_publish   = on_publish

#Connect to mosquitto broker
mqttc.will_set("device/status", "DISCONNECTED", qos=1)
mqttc.reconnect_delay_set(min_delay=1, max_delay=20)
mqttc.connect(ipaddress, 1883, 10)

#Mosquitto broker loop start
mqttc.loop_start()

def mainloop():
	#Starting the timing
	start_time = time.time()
	interval=0.05
	repition=10/interval#times it will run under 10 seconds
	count=0
	while True:
		if (stop == False):
			#Reading from sensor and time alive
			sensor  = explorerhat.analog.one.read()
			check = time.time()
			second=check-start_time
			count+=1
			BPMcalculate(second,sensor)
			if count==repition:#each 10 seconds
				count=0
				#Connecting to database
				cur = db.cursor()
				cur.execute("INSERT INTO sensordata (value) VALUES (%s)", [BPM])
				cur.close()
				db.commit()
			if sensor > 1:
				data=json.JSONEncoder().encode({"time":second,"value":sensor})
				mqttc.publish('experiment/test', data, qos=0, retain=True)
			if(stop==True):
				break
		#Loop delay
		time.sleep(interval)

#Calling the most important function
mainloop()