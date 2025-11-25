// JavaScript for Smart Home Dashboard

document.addEventListener('DOMContentLoaded', () => {
    const appliances = [
        { name: 'Air Conditioner', status: 'On' },
        { name: 'Light', status: 'Off' },
        { name: 'Television', status: 'On' },
        { name: 'Refrigerator', status: 'On' }
    ];

    const applianceList = document.getElementById('appliance-list');
    appliances.forEach(appliance => {
        const li = document.createElement('li');
        li.textContent = `${appliance.name}: ${appliance.status}`;
        applianceList.appendChild(li);
    });

    const weeklyData = [10, 20, 15, 30, 25, 40, 35];
    const monthlyData = [300, 400, 350, 500, 450, 600, 550];

    const usageChart = Highcharts.chart('usage-chart', {
        chart: {
            type: 'line',
            backgroundColor: '#1f1f1f'
        },
        title: {
            text: 'Electricity Usage',
            style: { color: '#ffffff' }
        },
        xAxis: {
            categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            labels: { style: { color: '#ffffff' } }
        },
        yAxis: {
            title: {
                text: 'kWh',
                style: { color: '#ffffff' }
            },
            labels: { style: { color: '#ffffff' } }
        },
        series: [{
            name: 'Weekly Usage',
            data: weeklyData,
            color: '#00ff00'
        }]
    });

    document.getElementById('weekly-btn').addEventListener('click', () => {
        usageChart.series[0].update({ name: 'Weekly Usage', data: weeklyData });
    });

    document.getElementById('monthly-btn').addEventListener('click', () => {
        usageChart.series[0].update({ name: 'Monthly Usage', data: monthlyData });
    });

    document.getElementById('peak-usage-time').textContent = 'Peak Usage Time: 6 PM';
    document.getElementById('highest-appliance').textContent = 'Highest Consumption Appliance: Air Conditioner';
});