//importing Chart library from html
let chartlibrary = window.Chart

//locating the canvas
let myChart = document.getElementById('myChart').getContext('2d');

//creating the chart
let linechart = new chartlibrary.Chart(myChart,
    {
        type:'line',
        data:{
            labels:[],
            datasets:[{
                label:'Hearth Rate',
                data:[
                ],
                backgroundColor:'green',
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
          }
        }
    });

//exporting the created instance so other script can use
module.export = linechart;