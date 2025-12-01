//Global variables
var updateInterval = 10;
var numberElements = 30;
//Function to update
function addData(data)
{
    if(data)
    {
        linechart.data.labels=[];
        linechart.data.datasets[0].data=[];
        temp=[];
        temp2=[];
        for(let element of data)
        {
            temp.push(element['time'].toString() + ',');
            temp2.push(element['value']);
        }
        while(temp.length>numberElements)
        {
            temp.shift();
            temp2.shift();
        }
        linechart.data.labels=temp
        linechart.data.datasets[0].data=temp2

        linechart.update();
    }
};

//Function to repeatedly call update
function updateData() {
$.getJSON("messenger.php", addData);
setTimeout(updateData,updateInterval);
}

updateData();