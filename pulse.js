//locating the canvas
let newChart = document.getElementById('pulseChart').getContext('2d');

//creating the chart
let pulsechart = new chartlibrary.Chart(newChart,
    {
        type:'line',
        data:{
            labels:[],
            datasets:[{
                label:'ECG',
                data:[
                ],
                borderWidth:2,
                borderColor:'grey',
                hoverBorderWidth:3,
                hoverBorderColor:'black'
            }]
        },
        options:{
          plugins:{
            title:{
                display:true,
                text:'Your hearth rate over seconds',
                fontSize:25
            },
            legend:{
                position:'right',
                label:{
                  fontColor:'black'
                }
            },
            layout:{
              padding:{
                left:50,
                right:50,
                bottom:50,
                top:50,
              }
            },
            tooltips:{

            }
          },
          animation: {
            duration: 0
        }
        }
    });

//exporting the created instance so other script can use
module.export = pulsechart;